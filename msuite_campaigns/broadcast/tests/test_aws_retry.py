# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Retry of a broadcast that AWS sent, and the report of AWS that a whole file was not sent."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_to_date, now_datetime

from msuite_campaigns.broadcast import hub, quick_retry
from msuite_campaigns.broadcast.api.v1 import aws_results
from msuite_campaigns.broadcast.api.v1.broadcast import retry_broadcast_recipient, retry_failed_broadcast
from msuite_campaigns.broadcast.aws import export_and_enqueue_channel, forget_launch
from msuite_campaigns.broadcast.constants import (
	AWS_META_LIMIT_RETRY_HOURS,
	MAX_FAILURES_PER_REQUEST,
	META_LIMIT_ERROR_CODE,
)
from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.enqueue import run_chunk
from msuite_campaigns.tests import recipient_rows

CLIENT = "msuite_campaigns.aws_pipeline.client"
CHANNEL = "WhatsApp"


class AwsBroadcastCase(IntegrationTestCase):
	"""A broadcast on AWS. Uploads are kept in `self.files`; nothing leaves the site."""

	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")
		self.files: list[list[dict]] = []
		adapter = {
			"channel": CHANNEL,
			"manifest_header": lambda doc, row: {"category": "marketing"},
			"manifest_row": lambda doc, row, r: {"recipient_id": r["name"]},
		}
		for patcher in (
			patch(f"{CLIENT}.request_upload_url", side_effect=lambda *a: {"url": "u", "key": f"file-{len(self.files) + 1}"}),
			patch(f"{CLIENT}.upload_manifest", side_effect=self._keep_file),
			patch(f"{CLIENT}.trigger_campaign", return_value={"message_id": "m"}),
			patch("msuite_campaigns.broadcast.aws._require_feature"),
			patch("msuite_campaigns.broadcast.aws._get_channel_adapter", return_value=adapter),
		):
			patcher.start()
			self.addCleanup(patcher.stop)

	def _keep_file(self, _url: str, body: str) -> None:
		self.files.append([json.loads(line) for line in body.split("\n")])

	def make(self, status: str = "Partially Failed", engine: str = "AWS") -> str:
		"""Make a broadcast whose WhatsApp channel has this status, and return its name."""
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZ AWS retry {frappe.generate_hash(length=6)}",
				"recipient_source": "Individual",
				"channels": [{"channel": CHANNEL, "whatsapp_account": "A", "whatsapp_template": "T", "delivery_engine": engine}],
			}
		).insert(ignore_links=True)
		frappe.db.set_value("Broadcast Channel", doc.channels[0].name, "status", status)
		frappe.db.set_value("Broadcast", doc.name, "status", status)
		self.addCleanup(forget_launch, doc.name, CHANNEL)
		return doc.name

	def person(self, broadcast: str, status: str = "Failed", hours_ago: float = 1, **values) -> recipient_rows.Recipient:
		"""Add a recipient. A failed one can be sent again, unless `values` say otherwise."""
		row = recipient_rows.insert(
			broadcast=broadcast,
			channel=CHANNEL,
			address=f"+9198{frappe.generate_hash(length=8)}",
			status=status,
			**{"is_retryable": 1, "error_code": "131026", **values},
		)
		if status == "Failed":
			frappe.db.set_value("Channel Message", row.name, "failed_at", add_to_date(now_datetime(), hours=-hours_ago))
		return row

	def status(self, broadcast: str) -> str:
		return frappe.db.get_value("Broadcast Channel", {"parent": broadcast, "channel": CHANNEL}, "status")


class TestAwsRetry(AwsBroadcastCase):
	def test_retry_failed_uploads_only_the_retried_people_as_a_new_try(self):
		name = self.make(status="Queued")
		failing, sent = self.person(name, status="Queued"), self.person(name, status="Queued")
		hub.start_channel(name, CHANNEL)
		self.assertEqual([row.get("send_try") for row in self.files[0][1:]], [None, None])

		sent.db_set("status", "Delivered")
		failing.db_set({"status": "Failed", "is_retryable": 1})
		frappe.db.set_value("Broadcast Channel", {"parent": name}, "status", "Partially Failed")
		self.assertEqual(retry_failed_broadcast(name), {CHANNEL: "Queued"})
		self.assertEqual(self.files[1][1:], [{"recipient_id": failing.name, "send_try": 1}])
		self.assertEqual(self.status(name), "In Progress")

		# A second click, and a job that runs twice, send nothing more
		self.assertEqual(retry_failed_broadcast(name), {})
		export_and_enqueue_channel(name, CHANNEL)
		self.assertEqual(len(self.files), 2)

	def test_a_retry_of_one_message_goes_out_from_the_site_and_counts_as_a_try(self):
		name = self.make()
		person, other = self.person(name), self.person(name)
		frappe.db.set_value("Broadcast", name, "launch_error", "the first launch failed")
		with patch.object(quick_retry.frappe, "enqueue") as queued:
			retry_broadcast_recipient(name, person.name)
		jobs = [c.kwargs for c in queued.call_args_list if c.args and c.args[0] is run_chunk]
		self.assertEqual([(job["first_name"], job["last_name"]) for job in jobs], [(person.name, person.name)])
		self.assertEqual(self.files, [])
		self.assertFalse(frappe.db.get_value("Broadcast", name, "launch_error"))
		other.reload()
		self.assertEqual((other.status, other.retry_count), ("Failed", 0))

		# AWS sends each try of a person once, so the next Retry must not carry the same number
		person.db_set("status", "Failed")
		frappe.db.set_value("Broadcast Channel", {"parent": name}, "status", "Partially Failed")
		retry_failed_broadcast(name)
		tries = {row["recipient_id"]: row["send_try"] for row in self.files[0][1:]}
		self.assertEqual(tries, {person.name: 2, other.name: 1})

	def test_meta_limit_is_left_to_aws_for_72_hours(self):
		just_under, just_over = AWS_META_LIMIT_RETRY_HOURS - 0.1, AWS_META_LIMIT_RETRY_HOURS + 0.1
		name = self.make()
		held = self.person(name, hours_ago=just_under, error_code=META_LIMIT_ERROR_CODE)
		free = self.person(name, hours_ago=just_over, error_code=META_LIMIT_ERROR_CODE)
		other = self.person(name)
		permanent = self.person(name, is_retryable=0)

		with self.assertRaisesRegex(frappe.ValidationError, "AWS"):
			retry_broadcast_recipient(name, held.name)
		self.assertEqual(self.files, [])
		self.assertEqual(self.status(name), "Partially Failed")

		retry_failed_broadcast(name)
		self.assertEqual({row["recipient_id"] for row in self.files[0][1:]}, {free.name, other.name})
		for person in (held, permanent):
			person.reload()
			self.assertEqual((person.status, person.retry_count), ("Failed", 0))

	def test_nobody_to_send_to_says_so_and_changes_nothing(self):
		for values in ({"error_code": META_LIMIT_ERROR_CODE}, {"is_retryable": 0}):
			name = self.make()
			self.person(name, **values)
			with self.assertRaisesRegex(frappe.ValidationError, "None of the failed messages"):
				retry_failed_broadcast(name)
			self.assertEqual(self.status(name), "Partially Failed")
		self.assertEqual(self.files, [])

	def test_people_who_still_wait_are_sent_after_a_failed_launch(self):
		name = self.make(status="Failed")
		waiting = self.person(name, status="Queued")
		retry_failed_broadcast(name)
		self.assertEqual(self.files[0][1:], [{"recipient_id": waiting.name}])

	def test_the_limit_does_not_hold_back_a_broadcast_without_aws(self):
		name = self.make(engine="Standard")
		person = self.person(name, error_code=META_LIMIT_ERROR_CODE)
		with patch("msuite_campaigns.broadcast.hub.start_channel"):
			retry_broadcast_recipient(name, person.name)
			person.reload()
			self.assertEqual(person.status, "Retrying")

	def test_an_invalid_address_is_never_sent_again(self):
		name = self.make()
		person = self.person(name, error_code="INVALID_ADDRESS")
		with self.assertRaises(frappe.ValidationError):
			retry_broadcast_recipient(name, person.name)
		self.assertEqual(self.files, [])

	def test_retry_needs_write_permission(self):
		name = self.make()
		person = self.person(name)
		self.addCleanup(frappe.set_user, "Administrator")
		frappe.set_user("Guest")
		for call in (lambda: retry_failed_broadcast(name), lambda: retry_broadcast_recipient(name, person.name)):
			with self.assertRaises(frappe.PermissionError):
				call()
		self.assertEqual(self.files, [])

	def test_an_error_of_aws_shows_and_the_next_retry_sends(self):
		name = self.make()
		self.person(name)
		with patch(f"{CLIENT}.trigger_campaign", side_effect=frappe.ValidationError("provider down")):
			with self.assertRaisesRegex(frappe.ValidationError, "provider down"):
				retry_failed_broadcast(name)
		self.assertEqual(self.status(name), "Failed")
		retry_failed_broadcast(name)
		self.assertEqual(len(self.files), 2)
		self.assertEqual(self.files[0], self.files[1])  # the same try: AWS sends it once
		self.assertFalse(frappe.db.get_value("Broadcast", name, "launch_error"))


class TestRejectedFile(AwsBroadcastCase):
	def launch(self) -> tuple[str, recipient_rows.Recipient]:
		"""Hand a broadcast with one person to AWS."""
		name = self.make(status="Queued")
		person = self.person(name, status="Queued", is_retryable=0, error_code=None)
		hub.start_channel(name, CHANNEL)
		return name, person

	def report(self, broadcast: str, **values) -> dict:
		"""Report the last file, as AWS does."""
		data = {
			"bulk_doctype": "Broadcast", "bulk_doc_name": broadcast, "channel": "whatsapp",
			"s3_key": f"file-{len(self.files)}", "reason": "Invalid message category: undefined", "some_queued": False,
		}
		return aws_results.apply_rejected_file({**data, **values})

	def test_the_channel_fails_with_the_reason_and_retry_works(self):
		name, person = self.launch()
		self.assertEqual(self.report(name)["status"], "ok")
		self.assertEqual(self.status(name), "Failed")
		self.assertIn("category", frappe.db.get_value("Broadcast", name, "launch_error"))
		self.assertIn("category", frappe.db.get_value("Broadcast Channel", {"parent": name}, "launch_error"))
		person.reload()
		self.assertEqual((person.status, person.is_retryable), ("Failed", 1))
		self.assertIn("category", person.failure_reason)

		# SQS can deliver a report twice
		self.assertEqual(self.report(name)["status"], "ignored")

		retry_failed_broadcast(name)
		self.assertEqual(self.files[1][1:], [{"recipient_id": person.name, "send_try": 1}])
		self.assertFalse(frappe.db.get_value("Broadcast", name, "launch_error"))

		# The report of the first file comes late: the second one is still being sent
		self.assertEqual(self.report(name, s3_key="file-1")["status"], "ignored")
		self.assertEqual(self.status(name), "In Progress")

	def test_nobody_is_failed_when_some_may_be_queued(self):
		for some_queued in (True, None, "false", 0):
			name, person = self.launch()
			self.assertEqual(self.report(name, some_queued=some_queued)["status"], "ok")
			person.reload()
			self.assertEqual((person.status, self.status(name)), ("Queued", "In Progress"))
			self.assertIn("category", frappe.db.get_value("Broadcast", name, "launch_error"))

	def test_a_second_report_keeps_the_first_reason(self):
		name, person = self.launch()
		self.report(name, reason="Throttled", some_queued=True)
		self.report(name, reason="AWS stopped", some_queued=True)
		for doctype, filters in (("Broadcast", name), ("Broadcast Channel", {"parent": name})):
			self.assertIn("Throttled", frappe.db.get_value(doctype, filters, "launch_error"))
		self.assertEqual(self.status(name), "In Progress")

		# The first report could not tell whether somebody was queued, this one can
		self.assertEqual(self.report(name, reason="AWS stopped", some_queued=False)["status"], "ok")
		person.reload()
		self.assertEqual((person.status, self.status(name)), ("Failed", "Failed"))
		self.assertIn("Throttled", person.failure_reason)

		# A Retry starts afresh
		retry_failed_broadcast(name)
		self.report(name, reason="Another error", some_queued=True)
		self.assertIn("Another error", frappe.db.get_value("Broadcast", name, "launch_error"))
		self.assertNotIn("Throttled", frappe.db.get_value("Broadcast Channel", {"parent": name}, "launch_error"))

	def test_the_message_does_not_say_that_nobody_got_it_when_some_may_have(self):
		name, _person = self.launch()
		self.report(name, some_queued=True)
		self.assertIn("may not have sent this broadcast to everyone", frappe.db.get_value("Broadcast", name, "launch_error"))

	def test_a_late_report_does_not_stop_the_retry_of_one_person(self):
		# AWS reports a failed file, and once more 16 minutes later
		for some_queued in (False, True):
			name, person = self.launch()
			self.report(name)
			with patch.object(quick_retry.frappe, "enqueue"):
				retry_broadcast_recipient(name, person.name)
			self.assertEqual(self.report(name, some_queued=some_queued)["status"], "ignored")
			person.reload()
			self.assertEqual((person.status, self.status(name)), ("Retrying", "In Progress"))
			for doctype, filters in (("Broadcast", name), ("Broadcast Channel", {"parent": name})):
				self.assertFalse(frappe.db.get_value(doctype, filters, "launch_error"))

			# Retry failed still sends through AWS after that
			person.db_set("status", "Failed")
			frappe.db.set_value("Broadcast Channel", {"parent": name}, "status", "Failed")
			files = len(self.files)
			retry_failed_broadcast(name)
			self.assertEqual(len(self.files), files + 1)
			self.assertEqual(self.report(name, some_queued=True)["status"], "ok")

	def test_a_retry_of_one_channel_keeps_the_reason_of_another(self):
		name, _person = self.launch()
		self.report(name, some_queued=True)
		doc = frappe.get_doc("Broadcast", name)
		email = doc.append("channels", {"channel": "Email", "status": "Failed", "delivery_engine": "Standard", "launch_error": "SMTP down"})
		email.db_insert()
		frappe.db.set_value("Broadcast", name, "launch_error", "SMTP down")
		with patch("msuite_campaigns.broadcast.hub.start_channel"):
			retry_failed_broadcast(name, channel="Email")
		self.assertIn("category", frappe.db.get_value("Broadcast", name, "launch_error"))
		self.assertFalse(frappe.db.get_value("Broadcast Channel", email.name, "launch_error"))

	def test_a_rejected_retry_keeps_the_people_who_got_the_message(self):
		name = self.make()
		delivered, failed = self.person(name, status="Delivered"), self.person(name)
		retry_failed_broadcast(name)
		self.report(name)
		self.assertEqual(self.status(name), "Partially Failed")
		delivered.reload()
		failed.reload()
		self.assertEqual((delivered.status, failed.status), ("Delivered", "Failed"))

	def test_reports_that_do_not_fit_are_ignored(self):
		name, person = self.launch()
		for values in (
			{"bulk_doc_name": "BC-NOT-THERE"}, {"bulk_doc_name": ""}, {"bulk_doc_name": ["x"]},
			{"bulk_doctype": "Bulk WhatsApp Message"}, {"channel": "email"}, {"channel": "fax"}, {"channel": None},
		):
			with self.subTest(values):
				self.assertEqual(self.report(name, **values)["status"], "ignored")
		for status in ("Cancelled", "Completed", "Failed"):
			frappe.db.set_value("Broadcast Channel", {"parent": name}, "status", status)
			self.assertEqual(self.report(name)["status"], "ignored")
		person.reload()
		self.assertEqual(person.status, "Queued")
		for data in (None, [], "x", {}):
			self.assertEqual(aws_results.apply_rejected_file(data)["status"], "ignored")

	def test_a_long_or_empty_reason_is_safe(self):
		for reason in ("x" * 5000, "", None, {"a": 1}):
			name, _person = self.launch()
			self.assertEqual(self.report(name, reason=reason)["status"], "ok")
			self.assertTrue(frappe.db.get_value("Broadcast", name, "launch_error"))

	def test_a_wrong_signature_changes_nothing(self):
		with patch(
			"msuite_core.integrations.provider_auth.validate_provider_auth", side_effect=frappe.AuthenticationError
		), patch.object(aws_results, "apply_rejected_file") as apply:
			with self.assertRaises(frappe.AuthenticationError):
				aws_results.receive_rejected_file()
			apply.assert_not_called()


class TestSendFailures(AwsBroadcastCase):
	"""What AWS reports about people it gave up on, on a channel whose results come by webhook."""

	def setUp(self) -> None:
		super().setUp()
		self.name = self.make(status="In Progress")
		self.waiting = self.person(self.name, status="Queued", is_retryable=0, error_code=None)

	def report(self, *people, **values) -> dict:
		"""Report people as AWS does, and run the refresh of the counts."""
		data = {
			"bulk_doctype": "Broadcast", "bulk_doc_name": self.name, "channel": "whatsapp", "status": "Failed",
			"send_try": 0, "error_code": "SUPPRESSED_COOLDOWN", "is_retryable": True,
		}
		body = {"results": [{**data, "recipient_id": person.name, **values} for person in people]}
		with patch("msuite_campaigns.broadcast.counters.request_counter_refresh", side_effect=refresh_counters):
			return aws_results.apply_send_failures(body)

	def test_the_last_failure_finishes_the_broadcast(self):
		self.person(self.name, status="Delivered")
		second = self.person(self.name, status="Queued", is_retryable=0, error_code=None)
		self.assertEqual(self.report(self.waiting), {"status": "ok", "applied": 1, "skipped": 0})
		self.assertEqual(self.status(self.name), "In Progress")
		self.report(second, error_code="131008", failure_reason="Parameter missing", is_retryable=False)
		self.assertEqual(self.status(self.name), "Partially Failed")

		self.waiting.reload()
		second.reload()
		self.assertEqual((self.waiting.status, self.waiting.is_retryable), ("Failed", 1))
		self.assertIn("Meta's marketing limit", self.waiting.failure_reason)
		self.assertEqual((second.status, second.is_retryable, second.error_code), ("Failed", 0, "131008"))
		self.assertEqual(second.failure_reason, "Parameter missing")

	def test_a_repeated_report_changes_nothing(self):
		self.report(self.waiting)
		self.assertEqual(self.report(self.waiting, error_code="131008"), {"status": "ok", "applied": 0, "skipped": 1})
		self.waiting.reload()
		self.assertEqual(self.waiting.error_code, "SUPPRESSED_COOLDOWN")

	def test_a_person_who_got_the_message_stays_as_they_are(self):
		for status in ("Sent", "Delivered", "Read", "Skipped", "Unsubscribed"):
			person = self.person(self.name, status=status)
			self.assertEqual(self.report(person)["applied"], 0)
			person.reload()
			self.assertEqual(person.status, status)

	def test_a_report_of_an_older_try_is_ignored(self):
		self.waiting.db_set({"status": "Retrying", "retry_count": 2})
		for send_try in (0, 1, 3, None, "2", True):
			self.assertEqual(self.report(self.waiting, send_try=send_try)["applied"], 0, send_try)
		self.assertEqual(self.report(self.waiting, send_try=2)["applied"], 1)

	def test_reports_that_do_not_fit_are_ignored(self):
		other = self.make(status="In Progress")
		for values in (
			{"bulk_doc_name": other}, {"bulk_doc_name": None}, {"bulk_doctype": "Bulk WhatsApp Message"},
			{"channel": "sms"}, {"channel": None}, {"status": "Sent"}, {"recipient_id": "not-there"},
			{"recipient_id": ""}, {"recipient_id": ["x"]}, {"recipient_id": {"a": 1}},
		):
			with self.subTest(values):
				self.assertEqual(self.report(self.waiting, **values), {"status": "ok", "applied": 0, "skipped": 1})
		for body in (None, [], "x", {}, {"results": []}, {"results": "x"}):
			self.assertEqual(aws_results.apply_send_failures(body)["status"], "ignored")
		self.assertEqual(aws_results.apply_send_failures({"results": [None, "x", 1]})["skipped"], 3)
		self.waiting.reload()
		self.assertEqual(self.waiting.status, "Queued")

	def test_too_many_people_are_refused(self):
		with self.assertRaisesRegex(frappe.ValidationError, "Too many"):
			aws_results.apply_send_failures({"results": [{}] * (MAX_FAILURES_PER_REQUEST + 1)})

	def test_an_odd_reason_or_code_is_safe(self):
		for values in (
			{"failure_reason": "a\x00b\ud800 \n c" * 2000}, {"failure_reason": {"a": 1}}, {"error_code": None},
			{"error_code": "x" * 500}, {"error_code": 131008},
		):
			person = self.person(self.name, status="Queued", is_retryable=0, error_code=None)
			self.assertEqual(self.report(person, **values)["applied"], 1)
			person.reload()
			self.assertEqual(person.status, "Failed")
			self.assertTrue(person.failure_reason)

	def test_only_a_clear_yes_lets_retry_failed_send_again(self):
		for is_retryable in (False, None, "true", 1):
			person = self.person(self.name, status="Queued", is_retryable=0, error_code=None)
			self.report(person, error_code="NETWORK", is_retryable=is_retryable)
			person.reload()
			self.assertEqual(person.is_retryable, 0)

	def test_a_message_that_arrives_after_all_replaces_the_failure(self):
		# Meta can take a message although its answer to AWS timed out
		if "msuite_whatsapp" not in frappe.get_installed_apps():
			self.skipTest("msuite_whatsapp is not installed")
		from msuite_whatsapp.services.webhooks.inbound_webhook import _apply_broadcast_delivery_status

		self.report(self.waiting, error_code="NETWORK", failure_reason="TimeoutError: aborted", is_retryable=False)
		for status in ("sent", "delivered", "read"):
			_apply_broadcast_delivery_status(self.waiting.name, "wamid.late", status, {"timestamp": "1798272938"})
		self.waiting.reload()
		self.assertEqual((self.waiting.status, self.waiting.failure_reason), ("Read", None))

	def test_a_wrong_signature_changes_nothing(self):
		with patch(
			"msuite_core.integrations.provider_auth.validate_provider_auth", side_effect=frappe.AuthenticationError
		), patch.object(aws_results, "apply_send_failures") as apply:
			with self.assertRaises(frappe.AuthenticationError):
				aws_results.receive_send_failures()
			apply.assert_not_called()

	def test_a_paused_person_is_retried_by_aws_which_knows_the_pause(self):
		self.report(self.waiting)
		with patch.object(quick_retry, "send_alone") as send_alone:
			retry_broadcast_recipient(self.name, self.waiting.name)
		send_alone.assert_not_called()
		self.assertEqual(self.files[0][1:], [{"recipient_id": self.waiting.name, "send_try": 1}])

		# Still too early: AWS refuses again
		self.assertEqual(self.report(self.waiting, send_try=1)["applied"], 1)
		self.assertEqual(self.status(self.name), "Failed")
		retry_failed_broadcast(self.name)
		self.assertEqual(self.files[1][1:], [{"recipient_id": self.waiting.name, "send_try": 2}])

	def test_people_who_opted_out_or_have_an_invalid_number_are_never_retried(self):
		for code, words in (("SUPPRESSED_OPT_OUT", "Opted out"), ("SUPPRESSED_INVALID", "cannot get WhatsApp")):
			person = self.person(self.name, status="Queued", is_retryable=0, error_code=None)
			self.report(person, error_code=code, is_retryable=False)
			frappe.db.set_value("Broadcast Channel", {"parent": self.name}, "status", "Partially Failed")
			person.reload()
			self.assertIn(words, person.failure_reason)
			with self.assertRaisesRegex(frappe.ValidationError, "cannot be sent again"):
				retry_broadcast_recipient(self.name, person.name)
			frappe.db.set_value("Broadcast Channel", {"parent": self.name}, "status", "In Progress")
		self.assertEqual(self.files, [])
