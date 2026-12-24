# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for broadcast recipients stored as Channel Messages."""

from __future__ import annotations

from unittest.mock import DEFAULT, Mock, patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import now_datetime

from msuite_campaigns.broadcast import aws, enqueue, hub, lifecycle, recipients
from msuite_campaigns.broadcast.constants import RECIPIENT_NAME_LENGTH
from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.recipients import (
	bulk_insert_recipients,
	count_recipients,
	get_recipient,
	get_recipients,
	requeue_failed_recipient,
	requeue_failed_recipients,
)
from msuite_campaigns.tests.recipient_rows import apply_by_id

ADDRESS = "person@example.com"
MESSAGE = "Channel Message"
OLD_DOCTYPE = "Broadcast Recipient"


class TestBroadcastMessages(IntegrationTestCase):
	"""One Channel Message per person, broadcast and channel."""

	def setUp(self) -> None:
		"""Create a broadcast on two channels."""
		super().setUp()
		if not frappe.db.exists("DocType", MESSAGE):
			self.skipTest("msuite_inbox is not installed")
		self.old_rows = frappe.db.count(OLD_DOCTYPE)
		self.broadcast = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": "Messages test",
				"recipient_source": "Individual",
				"channels": [{"channel": "Email"}, {"channel": "WhatsApp"}],
			}
		).insert(ignore_links=True, ignore_mandatory=True)

	def tearDown(self) -> None:
		"""Discard everything the test created; the old record is never written."""
		old_rows = frappe.db.count(OLD_DOCTYPE)
		frappe.db.rollback()
		self.assertEqual(old_rows, self.old_rows)
		super().tearDown()

	def _add(self, channel: str = "Email", address: str = ADDRESS, **values) -> frappe._dict:
		"""Add one recipient and return it."""
		bulk_insert_recipients(self.broadcast.name, channel, [{"address": address, **values}])
		return get_recipient({"broadcast": self.broadcast.name, "channel": channel, "address": address})

	def _start(self, channel: str, status: str = "In Progress") -> None:
		"""Set the channel's status. A chunk may send while it is In Progress."""
		frappe.db.set_value(
			"Broadcast Channel", {"parent": self.broadcast.name, "channel": channel}, "status", status
		)

	def _commit_for_a_second_connection(self) -> None:
		"""Commit the broadcast for a second connection, which is the send job. It is deleted after the test."""

		def clean_up() -> None:
			"""Delete what this test committed, on the connection the other tests use."""
			frappe.local.db = self._primary_connection
			frappe.db.sql("SET SESSION innodb_lock_wait_timeout = DEFAULT")
			frappe.db.delete(MESSAGE, {"broadcast": self.broadcast.name})
			frappe.db.delete("Broadcast Channel", {"parent": self.broadcast.name})
			frappe.db.delete("Broadcast", {"name": self.broadcast.name})
			frappe.db.commit()

		self.addCleanup(clean_up)
		frappe.db.commit()
		frappe.db.sql("SET SESSION innodb_lock_wait_timeout = 1")

	def _statuses(self, channel: str = "Email") -> list[str]:
		"""Return the status of each recipient of a channel, sorted by name."""
		rows = get_recipients({"broadcast": self.broadcast.name, "channel": channel}, order_by="name asc")
		return [row.status for row in rows]

	def test_a_name_does_not_repeat_on_a_large_site(self) -> None:
		"""The insert ignores a name that exists already, so that person would get nothing."""
		self.assertEqual(len(self._add().name), RECIPIENT_NAME_LENGTH)
		self.assertGreaterEqual(RECIPIENT_NAME_LENGTH, 20)

	def test_insert_adds_a_queued_message_without_a_conversation(self) -> None:
		"""The stored row is an outbound message of the broadcast that nobody got yet."""
		recipient = self._add(recipient_name="Asha", recipient_data={"city": "Pune"}, filled_from="{}")
		row = frappe.db.get_value(MESSAGE, recipient.name, "*", as_dict=True)
		self.assertEqual(
			(row.status, row.direction, row.channel_type, row.reference_doctype, row.reference_name, row.broadcast),
			("queued", "Outbound", "Email", "Broadcast", self.broadcast.name, self.broadcast.name),
		)
		self.assertIsNone(row.conversation)
		self.assertEqual((row.recipient_address, row.recipient_name), (ADDRESS, "Asha"))
		self.assertEqual(frappe.parse_json(row.recipient_data), {"city": "Pune"})
		self.assertEqual((recipient.status, recipient.retry_count), ("Queued", 0))
		self.assertIsNone(recipient.sent_at)
		# until the provider gives one, results find the row by its own name
		self.assertEqual(recipient.provider_message_id, recipient.name)

	def test_second_launch_adds_nobody(self) -> None:
		"""The unique index keeps one row per person, and the first row stays."""
		first = self._add()
		again = bulk_insert_recipients(self.broadcast.name, "Email", [{"address": f" {ADDRESS} "}, {"address": "  "}])
		self.assertEqual(again, 0)
		self.assertEqual(self._add().name, first.name)

	def test_same_person_on_two_channels(self) -> None:
		"""Each channel has its own row, and a result updates only its own."""
		self._add("Email", "same")
		self._add("WhatsApp", "same", provider_message_id="wamid.1")
		self.assertTrue(apply_by_id(self.broadcast.name, "WhatsApp", "wamid.1", "Delivered"))
		self.assertEqual(
			{r.channel: r.status for r in get_recipients({"broadcast": self.broadcast.name})},
			{"Email": "Queued", "WhatsApp": "Delivered"},
		)

	def test_insert_without_the_inbox_app(self) -> None:
		"""Launch stops with a clear error, and reading finds nobody."""
		with patch.object(recipients, "has_message_log", return_value=False):
			with self.assertRaisesRegex(frappe.ValidationError, "Inbox"):
				bulk_insert_recipients(self.broadcast.name, "Email", [{"address": ADDRESS}])
			self.assertEqual(get_recipients({"broadcast": self.broadcast.name}), [])
			self.assertEqual(count_recipients({"broadcast": self.broadcast.name}), 0)
			self.assertFalse(recipients.apply_result("x", "Sent"))
			self.assertEqual(refresh_counters(self.broadcast.name, "Email")["recipient_count"], 0)

	def test_a_reply_is_not_a_recipient(self) -> None:
		"""A reply carries the broadcast too, but has no recipient address."""
		self._add()
		frappe.db.bulk_insert(
			MESSAGE,
			["name", "broadcast", "channel_type", "direction", "status"],
			[("ZZ-REPLY", self.broadcast.name, "Email", "Inbound", "received")],
		)
		self.assertEqual(count_recipients({"broadcast": self.broadcast.name}), 1)
		self.assertEqual(refresh_counters(self.broadcast.name, "Email")["recipient_count"], 1)

	def test_filters_use_the_recipient_words(self) -> None:
		"""Status words, lists and empty checks work on the recipient names."""
		self._add(address="a@example.com")
		self._add(address="b@example.com", provider_message_id="ses-b")
		apply_by_id(self.broadcast.name, "Email", "ses-b", "Failed", is_retryable=True)
		base = [["broadcast", "=", self.broadcast.name]]
		for condition, expected in (
			(["status", "in", ["Failed", "Bounced"]], ["b@example.com"]),
			(["status", "not in", ["Failed"]], ["a@example.com"]),
			(["opened_at", "is", "not set"], ["a@example.com", "b@example.com"]),
			(["address", "like", "a@%"], ["a@example.com"]),
		):
			with self.subTest(condition=condition):
				rows = get_recipients([*base, condition], ["address"], order_by="recipient_address asc")
				self.assertEqual([r.address for r in rows], expected)

	def test_an_email_open_is_the_read_time(self) -> None:
		"""Opened is for email only: a read WhatsApp message is not an opened one."""
		self._add("Email", provider_message_id="ses-1")
		self._add("WhatsApp", "+919800000001", provider_message_id="wamid.1")
		opened_at = now_datetime().replace(microsecond=0)
		self.assertTrue(apply_by_id(self.broadcast.name, "Email", "ses-1", None, opened_at=opened_at))
		apply_by_id(self.broadcast.name, "WhatsApp", "wamid.1", "Read")

		email = get_recipient({"broadcast": self.broadcast.name, "channel": "Email"})
		whatsapp = get_recipient({"broadcast": self.broadcast.name, "channel": "WhatsApp"})
		self.assertEqual((email.opened_at, email.read_at), (opened_at, opened_at))
		self.assertIsNone(whatsapp.opened_at)
		self.assertIsNotNone(whatsapp.read_at)
		opened = get_recipients([["broadcast", "=", self.broadcast.name], ["opened_at", "is", "set"]])
		self.assertEqual([r.name for r in opened], [email.name])
		self.assertEqual(refresh_counters(self.broadcast.name, "Email")["opened_count"], 1)
		self.assertEqual(refresh_counters(self.broadcast.name, "WhatsApp")["opened_count"], 0)

	def test_late_and_repeated_results_are_ignored(self) -> None:
		"""A status never moves backwards, and an unknown id changes nothing."""
		self._add(provider_message_id="ses-1")

		def update(status: str, message: str = "ses-1") -> bool:
			"""Report a status for a message id."""
			return apply_by_id(self.broadcast.name, "Email", message, status)

		self.assertTrue(update("Delivered"))
		self.assertFalse(update("Sent"))
		self.assertFalse(update("Delivered"))
		self.assertFalse(update("Bounced", "someone-else"))
		self.assertTrue(update("Bounced"))
		self.assertFalse(update("Read"))
		row = get_recipient({"broadcast": self.broadcast.name})
		self.assertEqual(row.status, "Bounced")
		self.assertIsNotNone(frappe.db.get_value(MESSAGE, row.name, "failed_at"))

	def test_retry_reuses_the_row(self) -> None:
		"""Retry failed clears the error on the same row and leaves final failures alone."""
		self._add(provider_message_id="ses-1")
		self._add(address="bad@example.com", provider_message_id="ses-2")
		apply_by_id(
			self.broadcast.name, "Email", "ses-1", "Failed", failure_reason="Busy", error_code="X", is_retryable=True
		)
		apply_by_id(self.broadcast.name, "Email", "ses-2", "Failed", error_code="INVALID_ADDRESS")
		self.assertEqual(requeue_failed_recipients(self.broadcast.name, "Email"), 1)
		bad = get_recipient({"broadcast": self.broadcast.name, "address": "bad@example.com"})
		self.assertIsNone(requeue_failed_recipient(self.broadcast.name, bad.name))
		row = get_recipient({"broadcast": self.broadcast.name, "address": ADDRESS})
		self.assertEqual((row.status, row.retry_count, row.failure_reason, row.error_code), ("Retrying", 1, None, None))
		self.assertIsNone(frappe.db.get_value(MESSAGE, row.name, "failed_at"))
		self.assertEqual(count_recipients({"broadcast": self.broadcast.name}), 2)

	def test_a_chunk_that_runs_twice_sends_once(self) -> None:
		"""A second run, or one that read its list before the first finished, sends nobody again."""
		row = self._add()
		self._start("Email")
		sent: list[str] = []

		def send_one(broadcast_doc, channel_row, recipient) -> dict:
			"""Record the send."""
			sent.append(recipient["address"])
			return {"status": "Sent", "provider_message_id": f"ses-{len(sent)}"}

		stale = get_recipients({"broadcast": self.broadcast.name})
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={"send_one": send_one}):
			enqueue.run_chunk(self.broadcast.name, "Email", row.name, row.name)
			with patch.object(enqueue, "get_recipients", return_value=stale):
				result = enqueue.run_chunk(self.broadcast.name, "Email", row.name, row.name)
		self.assertEqual(sent, [ADDRESS])
		self.assertEqual((result["sent"], result["failed"]), (0, 0))
		self.assertEqual(get_recipient({"broadcast": self.broadcast.name}).provider_message_id, "ses-1")

	def _run_chunk(self, name: str, send_one) -> dict:
		"""Run the send job for one recipient with this adapter."""
		self._start("Email")
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={"send_one": send_one}):
			return enqueue.run_chunk(self.broadcast.name, "Email", name, name)

	def test_an_error_after_the_provider_took_it_never_sends_again(self) -> None:
		"""The send is saved first, so what fails after it cannot turn it into a failed one."""
		for message_id in ("ses-1", ""):
			with self.subTest(message_id=message_id):
				row = self._add(address=f"{message_id or 'no-id'}@example.com")
				sends: list[str] = []

				def send_one(broadcast_doc, channel_row, recipient, sends=sends, message_id=message_id) -> dict:
					"""Send, save it, then break."""
					sends.append(recipient["name"])
					recipients.save_sent(recipient["name"], message_id)
					raise RuntimeError("template counter is locked")

				self.assertEqual(self._run_chunk(row.name, send_one), {"sent": 1, "failed": 0, "stopped": False})
				self._run_chunk(row.name, send_one)
				self.assertEqual(sends, [row.name])
				row = get_recipient({"name": row.name})
				self.assertEqual((row.status, row.provider_message_id), ("Sent", message_id or row.name))
				self.assertIsNotNone(row.sent_at)

	def test_a_failure_does_not_replace_what_another_job_sent(self) -> None:
		"""A failed send frees the row before its failure is saved, so another job may send it then."""
		row = self._add()

		def send_one(broadcast_doc, channel_row, recipient) -> dict:
			"""Fail, while another job sends the same message."""
			recipients.save_sent(recipient["name"], "ses-other")
			return {"status": "Failed", "failure_reason": "Busy", "is_retryable": True}

		with patch.object(enqueue, "lock_recipient", wraps=recipients.lock_recipient) as lock:
			self.assertEqual(self._run_chunk(row.name, send_one), {"sent": 1, "failed": 0, "stopped": False})
		lock.assert_called_once_with(row.name)  # reads what the other job has saved
		row = get_recipient({"name": row.name})
		self.assertEqual((row.status, row.provider_message_id), ("Sent", "ses-other"))

	def test_a_recipient_deleted_during_the_send_does_not_stop_the_others(self) -> None:
		"""Someone can delete the broadcast's messages while a job sends them."""
		names = sorted(self._add(address=f"{i}@example.com").name for i in range(2))
		sends: list[str] = []

		def send_one(broadcast_doc, channel_row, recipient) -> dict:
			"""Send, while the first message is deleted."""
			sends.append(recipient["name"])
			frappe.db.delete(MESSAGE, {"name": names[0]})
			return {"status": "Failed" if len(sends) == 1 else "Sent"}

		self._start("Email")
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={"send_one": send_one}):
			enqueue.run_chunk(self.broadcast.name, "Email", names[0], names[1])
		self.assertEqual(sends, names)
		self.assertEqual([r.status for r in get_recipients({"broadcast": self.broadcast.name})], ["Sent"])

	def test_cancel_skips_only_who_still_waits(self) -> None:
		"""A result that is there already is kept, and so is the other channel."""
		statuses = ["Queued", "Retrying", "Queued", "Sent", "Read", "Failed", "Unsubscribed"]
		names = sorted(self._add(address=f"{i}@example.com").name for i in range(len(statuses)))
		for name, status in zip(names, statuses, strict=True):
			frappe.db.set_value(MESSAGE, name, "status", status.lower())
		self._add("WhatsApp", "+919812345678")
		with patch.object(recipients, "RECIPIENT_INSERT_BATCH", 1):  # more than one step
			self.assertEqual(hub.cancel(self.broadcast.name, "Email"), {"Email": "Cancelled"})
		self.assertEqual(self._statuses(), ["Skipped", "Skipped", "Skipped", *statuses[3:]])
		self.assertEqual(get_recipient({"name": names[0]}).failure_reason, "Cancelled before it was sent")
		self.assertEqual(self._statuses("WhatsApp"), ["Queued"])

	def test_cancel_does_not_wait_for_a_message_that_is_being_sent(self) -> None:
		"""Waiting ends in a deadlock with the send job, and a message that left shows as Failed."""
		names = sorted(self._add(address=f"{i}@example.com").name for i in range(2))
		self._commit_for_a_second_connection()
		with self.secondary_connection():
			self.assertTrue(recipients.claim_for_send(names[0]))
		with self.primary_connection(), patch("msuite_campaigns.broadcast.counters.request_counter_refresh"):
			hub.cancel(self.broadcast.name, "Email")
			self.assertEqual(self._statuses(), ["Queued", "Skipped"])
			frappe.db.commit()
		with self.secondary_connection():
			recipients.save_sent(names[0], "ses-1")
			frappe.db.commit()
		with self.primary_connection():
			self.assertEqual(self._statuses(), ["Sent", "Skipped"])

	def test_cancel_right_after_a_pause_leaves_nobody_waiting(self) -> None:
		"""Cancel steps over the message that a job has locked, and that job has seen only the pause."""
		name = self._add().name
		self._start("Email", "Paused")
		self._commit_for_a_second_connection()
		with self.secondary_connection():
			self.assertTrue(recipients.claim_for_send(name))
			self.assertFalse(enqueue._is_channel_active(self.broadcast.name, "Email"))
		with self.primary_connection(), patch("msuite_campaigns.broadcast.counters.request_counter_refresh"):
			hub.cancel(self.broadcast.name, "Email")
			self.assertEqual(self._statuses(), ["Queued"])
			frappe.db.commit()
		with self.secondary_connection(), patch.object(
			recipients, "commit_progress", side_effect=lambda: frappe.db.commit()
		):
			recipients.skip_cancelled_recipients(self.broadcast.name, "Email")
			frappe.db.commit()
		with self.primary_connection():
			self.assertEqual(self._statuses(), ["Skipped"])

	def test_pause_and_cancel_are_not_refused_while_sends_are_counted(self) -> None:
		"""SMS counts each send on the row that the click locks, and MariaDB then refuses the click."""
		clash = frappe.QueryDeadlockError("1020")
		self._start("Email")
		for action, status in (("pause", "Paused"), ("cancel", "Cancelled")):
			real = getattr(lifecycle, action)
			with self.subTest(action=action), patch.object(
				lifecycle, action, wraps=real, side_effect=[clash, DEFAULT]
			) as click:
				self.assertEqual(getattr(hub, action)(self.broadcast.name, "Email"), {"Email": status})
				self.assertEqual(click.call_count, 2)

	def test_a_job_that_stops_leaves_nobody_waiting_on_a_cancelled_channel(self) -> None:
		"""Cancel leaves out the message the job had locked, so the job skips it. A pause keeps it."""
		for channel, status, after in (("Email", "Cancelled", "Skipped"), ("WhatsApp", "Paused", "Queued")):
			names = sorted(self._add(channel, f"+91981234567{i}").name for i in range(3))

			def send_one(broadcast_doc, channel_row, recipient, channel=channel, status=status) -> dict:
				"""Send, while someone stops the channel."""
				self._start(channel, status)
				return {"status": "Sent"}

			self._start(channel)
			with self.subTest(status=status), patch(
				"msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={"send_one": send_one}
			):
				result = enqueue.run_chunk(self.broadcast.name, channel, names[0], names[-1])
				self.assertEqual(result, {"sent": 1, "failed": 0, "stopped": True})
				self.assertEqual(self._statuses(channel), ["Sent", after, after])

				# the next job starts after the cancel or pause
				frappe.db.set_value(MESSAGE, names[1], "status", "retrying")
				result = enqueue.run_chunk(self.broadcast.name, channel, names[0], names[-1])
				self.assertEqual(result, {"sent": 0, "failed": 0, "stopped": True})
				self.assertEqual(self._statuses(channel)[1], "Skipped" if after == "Skipped" else "Retrying")

	def test_a_clash_while_a_send_is_saved_does_not_make_it_a_failed_one(self) -> None:
		"""MariaDB can roll the job back at that moment, but the message has left."""
		row = self._add()

		def send_one(broadcast_doc, channel_row, recipient) -> dict:
			"""Send and save it."""
			recipients.save_sent(recipient["name"], "ses-1")
			return {"status": "Sent", "provider_message_id": "ses-1"}

		clash = frappe.QueryDeadlockError("1213")
		with patch.object(
			recipients, "update_recipient", wraps=recipients.update_recipient, side_effect=[clash, clash, DEFAULT]
		):
			result = self._run_chunk(row.name, send_one)
		self.assertEqual(result, {"sent": 1, "failed": 0, "stopped": False})
		row = get_recipient({"name": row.name})
		self.assertEqual((row.status, row.provider_message_id), ("Sent", "ses-1"))

	def test_a_failure_is_shown_in_the_inbox_too(self) -> None:
		"""The report reads the reason from one column, and the chat from the other."""
		row = self._add()
		self.assertTrue(recipients.update_recipient(row.name, "Failed", failure_reason="Busy", error_code="X"))
		self.assertEqual(
			frappe.db.get_value(MESSAGE, row.name, ["failure_reason", "status_error"]), ("Busy", "Busy")
		)

	def test_a_later_try_can_replace_a_failure(self) -> None:
		"""Only when the caller says so, and then nothing of the failure is left."""
		row = self._add(provider_message_id="wamid.1")
		recipients.update_recipient(row.name, "Failed", failure_reason="Busy", error_code="X", is_retryable=True)
		self.assertFalse(recipients.update_recipient(row.name, "Delivered", "wamid.1"))
		self.assertTrue(recipients.update_recipient(row.name, "Delivered", "wamid.2", replace_failure=True))
		row = get_recipient({"name": row.name})
		self.assertEqual((row.status, row.provider_message_id, row.is_retryable), ("Delivered", "wamid.2", 0))
		self.assertIsNotNone(row.delivered_at)
		self.assertEqual(
			frappe.db.get_value(MESSAGE, row.name, ["failure_reason", "status_error", "error_code", "failed_at"]),
			(None, None, None, None),
		)
		# but it still does not go backwards
		self.assertFalse(recipients.update_recipient(row.name, "Sent", "wamid.2", replace_failure=True))

	def test_a_failure_is_saved_when_the_id_changed_during_the_send(self) -> None:
		"""The result goes to the message, whatever provider id it has by then."""
		row = self._add()

		def send_one(broadcast_doc, channel_row, recipient) -> dict:
			"""Get an id, then fail."""
			frappe.db.set_value(MESSAGE, recipient["name"], "platform_message_id", "wamid.1")
			return {"status": "Failed", "failure_reason": "Busy", "is_retryable": True}

		self.assertEqual(self._run_chunk(row.name, send_one)["failed"], 1)
		row = get_recipient({"name": row.name})
		self.assertEqual((row.status, row.failure_reason, row.is_retryable), ("Failed", "Busy", 1))

	def test_a_late_result_of_a_failed_try_is_ignored_after_a_retry(self) -> None:
		"""A retry forgets the old provider id, so its results no longer find the message."""
		for retry_one in (False, True):
			with self.subTest(retry_one=retry_one):
				row = self._add(address=f"{retry_one}@example.com", provider_message_id=f"ses-{retry_one}")
				old_id = row.provider_message_id
				apply_by_id(self.broadcast.name, "Email", old_id, "Failed", is_retryable=True)
				if retry_one:
					requeue_failed_recipient(self.broadcast.name, row.name)
				else:
					requeue_failed_recipients(self.broadcast.name, "Email")
				self.assertFalse(apply_by_id(self.broadcast.name, "Email", old_id, "Bounced"))
				row = get_recipient({"name": row.name})
				self.assertEqual((row.status, row.provider_message_id), ("Retrying", row.name))

	def test_a_webhook_result_is_stored_and_counted(self) -> None:
		"""It finds the message by name, keeps the provider's id with it, and refreshes the counts on a change only."""
		row = self._add()
		with patch("msuite_campaigns.broadcast.counters.request_counter_refresh") as refresh:
			self.assertTrue(recipients.apply_result(row.name, "Delivered", "ses-1", sent_at=now_datetime()))
			refresh.assert_called_once_with(self.broadcast.name, "Email")
			# the same result again, and a late one
			self.assertFalse(recipients.apply_result(row.name, "Delivered"))
			self.assertFalse(recipients.apply_result(row.name, "Sent", ""))
			self.assertTrue(recipients.apply_result(row.name, None, opened_at=now_datetime()))
			self.assertEqual(refresh.call_count, 2)
		row = get_recipient({"name": row.name})
		self.assertEqual((row.status, row.provider_message_id), ("Delivered", "ses-1"))
		self.assertIsNotNone(row.sent_at)
		self.assertIsNotNone(row.opened_at)

	def test_a_webhook_result_for_nobody_is_ignored(self) -> None:
		"""An unknown name, no name, and a reply to the broadcast are not recipients."""
		frappe.db.bulk_insert(
			MESSAGE,
			["name", "broadcast", "channel_type", "direction", "status"],
			[("ZZ-REPLY", self.broadcast.name, "Email", "Inbound", "received")],
		)
		with patch("msuite_campaigns.broadcast.counters.request_counter_refresh") as refresh:
			for name in ("ZZ-NOBODY", "", None, "ZZ-REPLY"):
				with self.subTest(name=name):
					self.assertFalse(recipients.apply_result(name, "Read"))
			refresh.assert_not_called()
		self.assertEqual(frappe.db.get_value(MESSAGE, "ZZ-REPLY", "status"), "received")

	def test_a_status_reaches_the_open_chat(self) -> None:
		"""A result written to the table still updates the Inbox, but only for a message in a chat."""
		row = self._add(provider_message_id="ses-1")
		with patch("msuite_inbox.inbox.doctype.channel_message.channel_message.ChannelMessage.publish_status") as publish:
			apply_by_id(self.broadcast.name, "Email", "ses-1", "Sent")
			publish.assert_not_called()
			frappe.db.set_value(MESSAGE, row.name, "conversation", "ZZ-CONV", update_modified=False)
			apply_by_id(self.broadcast.name, "Email", "ses-1", "Delivered")
			apply_by_id(self.broadcast.name, "Email", "ses-1", "Sent")
			publish.assert_called_once_with()

	def test_bookkeeping_is_repeated_when_another_job_was_faster(self) -> None:
		"""A clash on a shared row is tried again; any other error is logged and never raised."""
		clash = frappe.QueryDeadlockError("1020")
		for errors, calls, logged in (([], 1, 0), ([clash], 2, 0), ([clash] * 9, 5, 1), ([ValueError("x")], 1, 1)):
			with self.subTest(errors=len(errors)):
				step = Mock(side_effect=[*errors, "done"])
				with patch.object(recipients.frappe, "log_error") as log:
					result = recipients.run_bookkeeping(step, "Not recorded")
				self.assertEqual(step.call_count, calls)
				self.assertEqual(log.call_count, logged)
				self.assertEqual(result, None if logged else "done")

	def test_aws_messages_are_recorded_once_each(self) -> None:
		"""The job skips people AWS does not send to, survives one error and is safe to run again."""
		names = {
			address: self._add(address=f"{address}@example.com").name
			for address in ("ok", "breaks", "in-chat", "opted-out", "skipped")
		}
		for address, values in (
			("in-chat", {"conversation": "ZZ-CONV"}),
			("opted-out", {"status": "unsubscribed"}),
			("skipped", {"status": "skipped"}),
		):
			frappe.db.set_value(MESSAGE, names[address], values, update_modified=False)
		recorded: list[str] = []

		def record(broadcast_doc, channel_row, recipient) -> None:
			"""Put one message in a chat, or fail."""
			self.assertEqual((broadcast_doc.name, channel_row.channel), (self.broadcast.name, "Email"))
			if recipient.address.startswith("breaks"):
				raise ValueError("no account")
			recorded.append(recipient.address)
			frappe.db.set_value(MESSAGE, recipient.name, "conversation", "ZZ-CONV", update_modified=False)

		with patch.object(aws, "_get_channel_adapter", return_value={"record_outbound": record}), patch.object(
			recipients.frappe, "log_error"
		) as log:
			aws.record_outbound(self.broadcast.name, "Email")
			aws.record_outbound(self.broadcast.name, "Email")
		self.assertEqual(recorded, ["ok@example.com"])
		self.assertEqual(log.call_count, 2)

	def test_aws_recording_goes_on_in_a_new_job_after_each_page(self) -> None:
		"""One job for a large list would run out of time, and keep other sends waiting."""
		for i in range(3):
			self._add(address=f"{i}@example.com")
		names = [row.name for row in get_recipients({"broadcast": self.broadcast.name}, order_by="name asc")]
		recorded: list[str] = []
		record = Mock(side_effect=lambda broadcast_doc, channel_row, recipient: recorded.append(recipient.name))
		with patch.object(aws, "_get_channel_adapter", return_value={"record_outbound": record}), patch.object(
			aws, "RECIPIENT_INSERT_BATCH", 2
		), patch.object(aws.frappe, "enqueue") as queue:
			aws.record_outbound(self.broadcast.name, "Email")
			self.assertEqual(recorded, names[:2])
			queue.assert_called_once()
			self.assertIs(queue.call_args.args[0], aws.record_outbound)
			job = dict(queue.call_args.kwargs)
			options = [job.pop(option) for option in ("queue", "timeout", "enqueue_after_commit")]
			self.assertEqual(options, [aws.SEND_QUEUE, aws.SEND_TIMEOUT, True])
			aws.record_outbound(**job)
			self.assertEqual(recorded, names)
			queue.assert_called_once()  # nobody is left, so the last page queues nothing

	def test_aws_recording_leaves_nobody_waiting_on_a_cancelled_channel(self) -> None:
		"""Cancel leaves out the message this job had locked too."""
		self._add()
		self._start("Email", "Cancelled")
		with patch.object(aws, "_get_channel_adapter", return_value={"record_outbound": Mock()}):
			aws.record_outbound(self.broadcast.name, "Email")
		self.assertEqual(self._statuses(), ["Skipped"])

	def test_delete_unsent_keeps_messages_in_a_conversation(self) -> None:
		"""Only rows that never reached the Inbox go with the broadcast."""
		self._add(address="unsent@example.com")
		kept = self._add(address="sent@example.com")
		frappe.db.set_value(MESSAGE, kept.name, "conversation", "ZZ-CONV", update_modified=False)
		recipients.delete_unsent_recipients(self.broadcast.name)
		self.assertEqual([r.name for r in get_recipients({"broadcast": self.broadcast.name})], [kept.name])
