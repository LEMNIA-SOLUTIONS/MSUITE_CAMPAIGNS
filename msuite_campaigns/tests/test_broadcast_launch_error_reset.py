# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""An error from an earlier failed launch is cleared once a launch goes out."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import hub

OLD_ERROR = "module 'msuite_core.services.validation.email' has no attribute 'is_well_formed'"


def _broadcast(status: str = "Draft") -> str:
	doc = frappe.get_doc(
		{
			"doctype": "Broadcast",
			"title": f"ZZTestLE {frappe.generate_hash(length=6)}",
			"recipient_source": "Individual",
			"channels": [{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": "Y"}],
		}
	)
	doc.flags.ignore_permissions = True
	doc.flags.ignore_links = True
	doc.insert()
	frappe.db.set_value("Broadcast", doc.name, {"launch_error": OLD_ERROR, "status": status})
	frappe.db.set_value("Broadcast Channel", doc.channels[0].name, {"launch_error": OLD_ERROR, "status": status})
	return doc.name


class TestLaunchErrorReset(IntegrationTestCase):
	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def _launch(self, name: str, materialize_result: dict):
		with (
			patch("msuite_campaigns.broadcast.adapters.require_channel_adapter", return_value={}),
			patch("msuite_campaigns.broadcast.materializer.materialize", return_value=materialize_result),
			patch("msuite_campaigns.broadcast.lifecycle.launch", return_value={"Email": "Queued"}),
			patch.object(hub, "start_channel"),
		):
			return hub.launch(name)

	def test_successful_launch_clears_old_error(self):
		name = _broadcast()
		self._launch(name, {"queued": 2, "dropped": 0})
		self.assertFalse(frappe.db.get_value("Broadcast", name, "launch_error"))
		self.assertFalse(frappe.db.get_value("Broadcast Channel", {"parent": name}, "launch_error"))

	def test_failed_launch_keeps_its_error(self):
		name = _broadcast()
		with (
			patch("msuite_campaigns.broadcast.adapters.require_channel_adapter", return_value={}),
			patch("msuite_campaigns.broadcast.materializer.materialize", side_effect=ValueError("boom")),
		):
			hub.launch(name)
		self.assertEqual(frappe.db.get_value("Broadcast", name, "launch_error"), "boom")

	def test_patch_clears_completed_broadcasts_only(self):
		from msuite_campaigns.patches.clear_stale_broadcast_launch_errors import execute

		completed = _broadcast("Completed")
		failed = _broadcast("Failed")
		execute()
		self.assertFalse(frappe.db.get_value("Broadcast", completed, "launch_error"))
		self.assertFalse(frappe.db.get_value("Broadcast Channel", {"parent": completed}, "launch_error"))
		self.assertEqual(frappe.db.get_value("Broadcast", failed, "launch_error"), OLD_ERROR)
