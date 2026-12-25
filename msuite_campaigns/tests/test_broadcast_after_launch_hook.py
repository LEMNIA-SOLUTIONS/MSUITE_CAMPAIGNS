# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A launch calls the broadcast_after_launch hooks with the channels that got recipients."""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import hub


def _broadcast() -> str:
	doc = frappe.get_doc(
		{
			"doctype": "Broadcast",
			"title": f"ZZTestAL {frappe.generate_hash(length=6)}",
			"recipient_source": "Individual",
			"channels": [
				{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": "Y"},
				{"channel": "WhatsApp", "status": "Draft", "whatsapp_account": "X", "whatsapp_template": "Y"},
			],
		}
	)
	doc.flags.ignore_permissions = True
	doc.flags.ignore_links = True
	doc.insert()
	return doc.name


class TestAfterLaunchHook(IntegrationTestCase):
	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def _launch(self, name: str, queued: dict[str, int], hook: MagicMock):
		def materialize(broadcast, channel, individual_rows=None):
			return {"queued": queued.get(channel, 0), "dropped": 0}

		def get_hooks(hook_name, *args, **kwargs):
			if hook_name == hub.AFTER_LAUNCH_HOOK:
				return ["some_app.leads.after_launch"]
			return original_get_hooks(hook_name, *args, **kwargs)

		def get_attr(path):
			return hook if path == "some_app.leads.after_launch" else original_get_attr(path)

		original_get_hooks = frappe.get_hooks
		original_get_attr = frappe.get_attr
		with (
			patch("msuite_campaigns.broadcast.adapters.require_channel_adapter", return_value={}),
			patch("msuite_campaigns.broadcast.materializer.materialize", side_effect=materialize),
			patch("msuite_campaigns.broadcast.recipients.set_inbox"),
			patch.object(hub, "_ensure_inbox", return_value="INBOX"),
			patch("msuite_campaigns.broadcast.lifecycle.launch", side_effect=lambda b, c: {c: "Queued"}),
			patch.object(hub, "start_channel"),
			patch.object(hub.frappe, "get_hooks", side_effect=get_hooks),
			patch.object(hub.frappe, "get_attr", side_effect=get_attr),
		):
			return hub.launch(name)

	def test_hook_gets_the_channels_with_recipients(self):
		name = _broadcast()
		hook = MagicMock()
		self._launch(name, {"Email": 3, "WhatsApp": 0}, hook)
		hook.assert_called_once_with(name, ["Email"])

	def test_hook_not_called_when_no_channel_got_recipients(self):
		name = _broadcast()
		hook = MagicMock()
		self._launch(name, {}, hook)
		hook.assert_not_called()

	def test_failing_hook_does_not_fail_the_launch(self):
		name = _broadcast()
		hook = MagicMock(side_effect=RuntimeError("crm down"))
		results = self._launch(name, {"Email": 2, "WhatsApp": 1}, hook)
		hook.assert_called_once_with(name, ["Email", "WhatsApp"])
		self.assertEqual(
			results["Email"]["status"],
			frappe.db.get_value("Broadcast Channel", {"parent": name, "channel": "Email"}, "status"),
		)
		self.assertIsNone(results["Email"]["error"])
		self.assertIsNone(results["WhatsApp"]["error"])
