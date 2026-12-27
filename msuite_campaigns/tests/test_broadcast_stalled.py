# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A channel whose send job is gone ends, and the people who still waited can be retried."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_to_date, now_datetime

from msuite_campaigns.broadcast import scheduler
from msuite_campaigns.broadcast.failure_reasons import failure_label
from msuite_campaigns.broadcast.recipients import has_message_log
from msuite_campaigns.tests import recipient_rows


class TestStalledBroadcast(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		if not has_message_log():
			self.skipTest("msuite_inbox is not installed")
		self.addCleanup(frappe.db.rollback)
		# the site's own broadcasts stay as they are: nothing here is committed
		self.jobs: list[str] = []
		for target in (
			patch.object(frappe.db, "commit"),
			patch("frappe.utils.background_jobs.get_jobs", lambda **kwargs: {frappe.local.site: self.jobs}),
		):
			target.start()
			self.addCleanup(target.stop)

	def _broadcast(self, hours: float, statuses: tuple = ("Sent", "Queued"), **channel) -> str:
		"""A sending broadcast on which nothing changed for some hours."""
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": "Stalled test",
				"recipient_source": "Individual",
				"channels": [{"channel": "Email"}],
			}
		).insert(ignore_links=True, ignore_mandatory=True)
		at = add_to_date(now_datetime(), hours=-hours)
		for number, status in enumerate(statuses):
			row = recipient_rows.insert(
				broadcast=doc.name, channel="Email", address=f"p{number}@example.com", status=status
			)
			frappe.db.set_value("Channel Message", row.name, "modified", at, update_modified=False)
		values = {"status": "In Progress", "recipient_count": len(statuses), "delivery_engine": "Standard", **channel}
		frappe.db.set_value("Broadcast Channel", doc.channels[0].name, {**values, "modified": at}, update_modified=False)
		frappe.db.set_value("Broadcast", doc.name, "status", "In Progress")
		return doc.name

	def _run(self, name: str) -> tuple:
		scheduler.finish_stalled_channels()
		status = frappe.db.get_value("Broadcast", name, "status")
		return status, [r.status for r in recipient_rows.get_all({"broadcast": name}, order_by="recipient_address asc")]

	def test_the_people_left_are_failed_and_can_be_retried(self) -> None:
		name = self._broadcast(hours=7)
		self.assertEqual(self._run(name), ("Partially Failed", ["Sent", "Failed"]))
		row = recipient_rows.get_all({"broadcast": name, "status": "Failed"})[0]
		self.assertEqual(row.is_retryable, 1)
		self.assertIn("Not sent", failure_label(row.failure_reason, row.error_code))

	def test_a_channel_that_only_lost_its_last_count_ends(self) -> None:
		self.assertEqual(self._run(self._broadcast(hours=7, statuses=("Sent",))), ("Completed", ["Sent"]))

	def test_one_that_may_still_send_is_left_alone(self) -> None:
		still = ("In Progress", ["Sent", "Queued"])
		self.assertEqual(self._run(self._broadcast(hours=5)), still)
		with_job = self._broadcast(hours=7)
		self.jobs = [with_job]
		self.assertEqual(self._run(with_job), still)
		self.assertEqual(self._run(self._broadcast(hours=90, delivery_engine="AWS")), still)
		paused = self._broadcast(hours=7, status="Paused")
		self.assertEqual(self._run(paused)[1], ["Sent", "Queued"])

	def test_a_recent_message_counts_as_progress(self) -> None:
		name = self._broadcast(hours=7)
		row = recipient_rows.get_all({"broadcast": name, "status": "Sent"})[0]
		frappe.db.set_value("Channel Message", row.name, "modified", now_datetime(), update_modified=False)
		self.assertEqual(self._run(name), ("In Progress", ["Sent", "Queued"]))

	def test_aws_may_have_sent_it_so_retry_failed_leaves_it_out(self) -> None:
		name = self._broadcast(hours=100, delivery_engine="AWS")
		self.assertEqual(self._run(name), ("Partially Failed", ["Sent", "Failed"]))
		row = recipient_rows.get_all({"broadcast": name, "status": "Failed"})[0]
		self.assertEqual(row.is_retryable, 0)
		self.assertIn("may have been sent", failure_label(row.failure_reason, row.error_code))
