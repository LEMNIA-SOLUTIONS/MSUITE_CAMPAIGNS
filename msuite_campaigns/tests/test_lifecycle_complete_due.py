# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for the cron that completes Marketing Campaigns whose end date has passed (UAT ADM3-016).

All events are mocked or harmless; no live requests.
"""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_days, add_to_date, now_datetime

from msuite_campaigns.campaign.services import lifecycle

_MARK = "TestDueDone"


class TestCompleteDueMarketingCampaigns(IntegrationTestCase):
	"""complete_due_marketing_campaigns completes Active/Paused campaigns past their end and nothing else."""

	def setUp(self) -> None:
		"""Keep the lifecycle code from committing and remove test campaigns afterwards.

		Side effects:
			Patches ``frappe.db.commit``; registers cleanup of every campaign this test creates.
		"""
		super().setUp()
		frappe.set_user("Administrator")
		commit_patcher = patch.object(frappe.db, "commit")
		commit_patcher.start()
		self.addCleanup(commit_patcher.stop)
		# A real rollback would also discard the uncommitted fixtures; tests assert it was asked for.
		rollback_patcher = patch.object(frappe.db, "rollback")
		self.rollback = rollback_patcher.start()
		self.addCleanup(rollback_patcher.stop)
		self.addCleanup(self._remove_campaigns)

	def _remove_campaigns(self) -> None:
		"""Delete the campaigns created by the test.

		Side effects:
			Deletes Marketing Campaign rows whose name carries the test mark.
		"""
		frappe.db.delete("Marketing Campaign", {"campaign_name": ["like", f"{_MARK}%"]})

	def _make(self, status: str, end_offset_days: int | None, label: str = "") -> str:
		"""Insert a campaign in ``status`` ending ``end_offset_days`` from now (negative = already ended).

		Args:
			status: Campaign status to store.
			end_offset_days: Days from now for the end date; None keeps a far-future end.
			label: Distinguishes campaigns within a test.

		Returns:
			str: Name of the campaign.
		"""
		doc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"{_MARK} {label} {frappe.generate_hash(length=6)}",
				"status": "Draft",
				"start_date": add_days(now_datetime(), -30),
				"end_date": add_days(now_datetime(), 30),
			}
		).insert(ignore_permissions=True)
		values = {"status": status}
		if end_offset_days is not None:
			values["end_date"] = add_days(now_datetime(), end_offset_days)
		frappe.db.set_value("Marketing Campaign", doc.name, values, update_modified=False)
		return doc.name

	def _status(self, name: str) -> str:
		"""Return the stored status of a campaign."""
		return frappe.db.get_value("Marketing Campaign", name, "status")

	def test_active_campaign_past_end_completed(self) -> None:
		name = self._make("Active", -1)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Completed")

	def test_paused_campaign_past_end_completed(self) -> None:
		name = self._make("Paused", -1)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Completed")

	def test_draft_campaign_never_auto_changed(self) -> None:
		name = self._make("Draft", -1)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Draft")

	def test_scheduled_campaign_is_not_completed_by_this_cron(self) -> None:
		name = self._make("Scheduled", -1)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Scheduled")

	def test_future_end_untouched(self) -> None:
		name = self._make("Active", 5)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Active")

	def test_terminal_campaigns_are_left_alone(self) -> None:
		names = [self._make(status, -1, status) for status in ("Completed", "Cancelled", "Archived")]

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual([self._status(n) for n in names], ["Completed", "Cancelled", "Archived"])

	def test_second_run_is_noop(self) -> None:
		name = self._make("Active", -1)
		lifecycle.complete_due_marketing_campaigns()

		with patch.object(lifecycle, "emit") as emit:
			lifecycle.complete_due_marketing_campaigns()

		emit.assert_not_called()
		self.assertEqual(self._status(name), "Completed")

	def test_completion_emits_the_completed_event_once(self) -> None:
		name = self._make("Active", -1)

		with patch.object(lifecycle, "emit") as emit:
			lifecycle.complete_due_marketing_campaigns()

		emit.assert_called_once_with(lifecycle.CampaignEvent.COMPLETED, name)

	def test_event_failure_does_not_stop_loop(self) -> None:
		first = self._make("Active", -2, "first")
		second = self._make("Active", -1, "second")
		real_complete = lifecycle.complete_campaign

		def fail_for_first(campaign: str) -> dict:
			if campaign == first:
				raise RuntimeError("listener exploded")
			return real_complete(campaign)

		with patch.object(lifecycle, "complete_campaign", side_effect=fail_for_first):
			lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(second), "Completed")

	def test_failure_rolls_back_before_the_next_campaign_commits(self) -> None:
		first = self._make("Active", -2, "first")
		second = self._make("Active", -1, "second")
		real_complete = lifecycle.complete_campaign

		def write_then_fail(campaign: str) -> dict:
			if campaign == first:
				frappe.db.set_value("Marketing Campaign", first, "status", "Completed")
				raise RuntimeError("listener exploded")
			return real_complete(campaign)

		with patch.object(lifecycle, "complete_campaign", side_effect=write_then_fail):
			lifecycle.complete_due_marketing_campaigns()

		self.rollback.assert_called_once()
		self.assertEqual(self._status(second), "Completed")

	def test_end_one_second_in_the_past_counts_as_due(self) -> None:
		name = self._make("Active", None)
		frappe.db.set_value(
			"Marketing Campaign", name, "end_date", add_to_date(now_datetime(), seconds=-1), update_modified=False
		)

		lifecycle.complete_due_marketing_campaigns()

		self.assertEqual(self._status(name), "Completed")
