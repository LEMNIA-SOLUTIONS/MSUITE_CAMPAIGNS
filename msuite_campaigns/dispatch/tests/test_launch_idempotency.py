# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Idempotency, atomic claim, and stale-lock recovery tests for campaign launch."""

from __future__ import annotations

import json
from contextlib import ExitStack
from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.dispatch import hub
from msuite_campaigns.dispatch.api.v1 import campaign as campaign_api


class TestLaunchIdempotency(IntegrationTestCase):
	"""Verify atomic launch claiming, deduplicated enqueueing, and crash recovery."""

	def setUp(self):
		super().setUp()
		frappe.set_user("Administrator")
		self.audience = "AUD-IDEMPOTENCY-TEST"
		self.campaign = self._create_campaign("Idempotency Campaign")

	def _create_campaign(self, title: str, launch_status: str = "") -> str:
		mc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"{title} {frappe.generate_hash(length=6)}",
				"status": "In Progress",
				"start_date": frappe.utils.today(),
				"end_date": frappe.utils.add_days(frappe.utils.today(), 7),
				"launch_status": launch_status,
			}
		).insert(ignore_permissions=True)
		return mc.name

	def _payload(self, campaign: str | None = None, **overrides) -> dict:
		data = {
			"audience": self.audience,
			"marketing_campaign": campaign or self.campaign,
			"channels": {"whatsapp": {"template": "T1"}},
		}
		data.update(overrides)
		return data

	def _mock_hub_deps(self, stack: ExitStack):
		fake_audience = frappe._dict(
			{
				"name": self.audience,
				"validate_members": MagicMock(),
				"reload": MagicMock(),
			}
		)
		stack.enter_context(
			patch.object(hub, "available_channels", return_value=["whatsapp", "sms", "email", "ai_call"])
		)
		stack.enter_context(patch.object(hub, "_authorize"))
		stack.enter_context(patch.object(hub, "_load_audience", return_value=fake_audience))
		stack.enter_context(
			patch("msuite_core.services.plans.plan_enforcer.is_bulk_enabled", return_value=True)
		)
		return fake_audience

	def test_second_launch_while_preparing_returns_already_running_and_enqueues_once(self):
		"""Two consecutive API launch calls on the same campaign enqueue only once."""
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			first = campaign_api.launch(payload)
			second = campaign_api.launch(payload)

		self.assertEqual(first["status"], "queued")
		self.assertEqual(first["campaign"], self.campaign)
		self.assertEqual(second["status"], "already_running")
		self.assertEqual(second["campaign"], self.campaign)
		mock_enqueue.assert_called_once()

	def test_launch_after_failed_run_is_allowed(self):
		"""A campaign whose previous launch failed can be re-launched."""
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			{"launch_status": "Failed", "launch_error": "Previous error"},
		)
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()
		self.assertEqual(
			frappe.db.get_value("Marketing Campaign", self.campaign, "launch_status"),
			"Preparing",
		)

	def test_launch_after_launched_is_rejected(self):
		"""A campaign already in Launched state must not enqueue or create duplicate blasts."""
		frappe.db.set_value("Marketing Campaign", self.campaign, "launch_status", "Launched")
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "already_running")
		mock_enqueue.assert_not_called()

	def test_stale_preparing_claim_is_reclaimable(self):
		"""A Preparing claim older than the stale window is reclaimable."""
		stale_seconds = hub.LAUNCH_CLAIM_STALE_SECONDS
		stale_time = frappe.utils.add_to_date(
			frappe.utils.now_datetime(), seconds=-(stale_seconds + 60)
		)
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			"launch_status",
			"Preparing",
			update_modified=False,
		)
		frappe.db.sql(
			"UPDATE `tabMarketing Campaign` SET modified = %s WHERE name = %s",
			(stale_time, self.campaign),
		)

		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_site_config_overrides_stale_window(self):
		"""Site config key `msuite_launch_claim_stale_seconds` overrides default stale window."""
		old_time = frappe.utils.add_to_date(frappe.utils.now_datetime(), seconds=-15)
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			"launch_status",
			"Preparing",
			update_modified=False,
		)
		frappe.db.sql(
			"UPDATE `tabMarketing Campaign` SET modified = %s WHERE name = %s",
			(old_time, self.campaign),
		)

		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			stack.enter_context(patch.dict(frappe.conf, {"msuite_launch_claim_stale_seconds": 5}))
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_launch_async_failure_marks_failed_and_releases(self):
		"""If launch_async crashes, launch_status moves to Failed so the campaign is not locked."""
		payload = self._payload()
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			hub.prepare(payload)

		with (
			patch.object(hub, "available_channels", return_value=["whatsapp"]),
			patch.object(hub, "_load_audience", side_effect=RuntimeError("boom")),
			patch("frappe.db.rollback"),
			patch("frappe.db.commit"),
			patch("frappe.log_error"),
		):
			hub.launch_async(payload, self.campaign)

		row = frappe.db.get_value(
			"Marketing Campaign",
			self.campaign,
			["launch_status", "launch_error"],
			as_dict=True,
		)
		self.assertEqual(row.launch_status, "Failed")
		self.assertIn("boom", row.launch_error)

		# Can now re-launch
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(json.dumps(payload))
		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_enqueue_called_with_stable_job_id_and_deduplicate(self):
		"""frappe.enqueue uses stable job_id and deduplicate=True (no deprecated job_name)."""
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			campaign_api.launch(payload)

		mock_enqueue.assert_called_once()
		_, kwargs = mock_enqueue.call_args
		self.assertEqual(kwargs.get("job_id"), f"campaign_launch_{self.campaign}")
		self.assertTrue(kwargs.get("deduplicate"))
		self.assertTrue(kwargs.get("enqueue_after_commit"))
		self.assertNotIn("job_name", kwargs)

	def test_each_channel_materialized_once_under_double_submit(self):
		"""Calling hub.launch twice on the same campaign materializes each channel only once."""
		payload = self._payload(
			channels={
				"whatsapp": {"template": "T1"},
				"email": {"template": "E1", "account": "A1"},
			}
		)
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_launch_one = stack.enter_context(
				patch.object(
					hub,
					"_launch_one",
					return_value={"name": "BLAST-1", "queued": 1, "dropped": 0, "status": "Queued"},
				)
			)
			stack.enter_context(patch.object(hub, "_link_blasts"))
			first = hub.launch(payload)
			second = hub.launch(payload)

		self.assertEqual(mock_launch_one.call_count, 2)
		self.assertEqual(first["queued_total"], 2)
		self.assertEqual(second["status"], "already_running")

	def test_missing_campaign_raises(self):
		"""Launching against a non-existent marketing_campaign raises ValidationError."""
		payload = json.dumps(self._payload(campaign="NON-EXISTENT-CAMPAIGN-XYZ"))
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			with self.assertRaises(frappe.ValidationError):
				campaign_api.launch(payload)
		mock_enqueue.assert_not_called()

	def test_empty_channels_raises(self):
		"""Launching with empty channels raises ValidationError and does not claim or enqueue."""
		payload = json.dumps(self._payload(channels={}))
		with patch("frappe.enqueue") as mock_enqueue:
			with self.assertRaises(frappe.ValidationError):
				campaign_api.launch(payload)
		mock_enqueue.assert_not_called()

	def test_dry_run_path_untouched(self):
		"""dry_run delegates to preview without claiming or enqueueing."""
		payload = json.dumps(self._payload(dry_run=True))
		expected = {"audience": self.audience, "total_members": 1, "channels": {}}
		with (
			patch.object(hub, "preview", return_value=expected) as mock_preview,
			patch("frappe.enqueue") as mock_enqueue,
		):
			res = campaign_api.launch(payload)

		mock_preview.assert_called_once()
		mock_enqueue.assert_not_called()
		self.assertEqual(res, expected)
		self.assertFalse(
			frappe.db.get_value("Marketing Campaign", self.campaign, "launch_status")
		)
