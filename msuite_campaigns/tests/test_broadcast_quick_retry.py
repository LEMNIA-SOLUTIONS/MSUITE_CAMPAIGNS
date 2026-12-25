# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A retry of one WhatsApp message is sent, or Failed again, within a few seconds."""

from __future__ import annotations

import time
from unittest.mock import Mock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import enqueue, hub, quick_retry
from msuite_campaigns.broadcast.api.v1.broadcast import get_retry_result
from msuite_campaigns.broadcast.constants import RETRY_WAIT_SECONDS
from msuite_campaigns.broadcast.recipients import bulk_insert_recipients, get_recipient

FIRST, SECOND = "+919876543210", "+919876543211"


class TestQuickRetry(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		if not frappe.db.exists("DocType", "Channel Message"):
			self.skipTest("msuite_inbox is not installed")
		self.broadcast = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": "Quick retry test",
				"recipient_source": "Individual",
				"channels": [{"channel": "WhatsApp"}],
			}
		).insert(ignore_links=True, ignore_mandatory=True)
		bulk_insert_recipients(self.broadcast.name, "WhatsApp", [{"address": FIRST}, {"address": SECOND}])
		frappe.db.set_value("Channel Message", {"broadcast": self.broadcast.name}, "status", "failed")
		# AWS sent the broadcast: the retry does not go there
		frappe.db.set_value(
			"Broadcast Channel",
			{"parent": self.broadcast.name},
			{"status": "Failed", "delivery_engine": "AWS"},
		)
		frappe.db.set_value("Broadcast", self.broadcast.name, "status", "Failed")
		self.message = get_recipient({"broadcast": self.broadcast.name, "address": FIRST}).name

	def _retry(self) -> dict:
		"""Retry the message and return the job that was queued for it."""
		with (
			patch.object(quick_retry.frappe, "enqueue") as queued,
			patch("msuite_campaigns.broadcast.aws.export_and_enqueue_channel") as aws,
		):
			hub.retry_recipient(self.broadcast.name, self.message)
		aws.assert_not_called()
		job = next(c for c in queued.call_args_list if c.args and c.args[0] is enqueue.run_chunk)
		return {k: job.kwargs[k] for k in ("broadcast", "channel", "first_name", "last_name")}

	def _run(self, job: dict, answer: dict) -> Mock:
		send = Mock(return_value=answer)
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={"send_one": send}):
			enqueue.run_chunk(**job)
		return send

	def _later(self):
		return patch.object(quick_retry.time, "time", return_value=time.time() + RETRY_WAIT_SECONDS + 1)

	def _channel_status(self) -> str:
		return frappe.db.get_value("Broadcast Channel", {"parent": self.broadcast.name}, "status")

	def test_a_sent_retry_shows_sent(self) -> None:
		send = self._run(self._retry(), {"status": "Sent", "provider_message_id": "wamid.1"})
		self.assertEqual([c.args[2]["address"] for c in send.call_args_list], [FIRST])
		with self._later():
			self.assertEqual(get_retry_result(self.broadcast.name, self.message)["status"], "Sent")

	def test_a_refused_retry_shows_the_reason(self) -> None:
		self._run(self._retry(), {"status": "Failed", "failure_reason": "Template is paused"})
		result = get_retry_result(self.broadcast.name, self.message)
		self.assertEqual((result["status"], result["failure_label"]), ("Failed", "Template is paused"))

	def test_it_waits_before_it_gives_up(self) -> None:
		self._retry()
		self.assertEqual(get_retry_result(self.broadcast.name, self.message)["status"], "Retrying")

	def test_a_retry_that_nobody_sent_fails_and_is_never_sent_later(self) -> None:
		job = self._retry()
		with self._later():
			result = get_retry_result(self.broadcast.name, self.message)
		self.assertEqual((result["status"], result["failure_label"]), ("Failed", "Not sent within 5 seconds"))
		self.assertEqual(self._channel_status(), "Failed")
		self._run(job, {"status": "Sent"}).assert_not_called()
		# and it can be tried again
		self._run(self._retry(), {"status": "Sent"}).assert_called_once()

	def test_a_message_that_is_going_out_is_not_failed(self) -> None:
		self._retry()
		read = frappe.db.get_value

		def locked(*args, **kwargs):
			return None if kwargs.get("skip_locked") else read(*args, **kwargs)

		with self._later(), patch.object(frappe.db, "get_value", side_effect=locked):
			self.assertEqual(get_retry_result(self.broadcast.name, self.message)["status"], "Retrying")

	def test_an_older_time_limit_does_not_stop_a_later_retry(self) -> None:
		self._retry()
		frappe.db.set_value("Channel Message", self.message, "retry_count", 9)
		with self._later():
			self.assertEqual(get_retry_result(self.broadcast.name, self.message)["status"], "Retrying")

	def test_a_message_of_another_broadcast_is_refused(self) -> None:
		other = frappe.copy_doc(self.broadcast).insert(ignore_links=True, ignore_mandatory=True)
		with self.assertRaises(frappe.DoesNotExistError):
			get_retry_result(other.name, self.message)
