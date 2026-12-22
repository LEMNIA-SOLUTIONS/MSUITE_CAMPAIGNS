# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Deleting a broadcast that sent messages: refused while a Channel Message
points at it, and allowed with unlink, which keeps the message but clears
its reference to the broadcast.
"""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.broadcast import delete_broadcasts


class TestBroadcastDeleteUnlink(IntegrationTestCase):
	"""delete_broadcasts with and without unlink."""

	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")

	def tearDown(self) -> None:
		frappe.db.rollback()
		super().tearDown()

	def _broadcast(self) -> str:
		doc = frappe.get_doc({
			"doctype": "Broadcast",
			"title": f"ZZTestUnlink {frappe.generate_hash(length=6)}",
			"recipient_source": "Individual",
			"status": "Completed",
			"channels": [{
				"channel": "WhatsApp",
				"status": "Completed",
				"whatsapp_account": "WA-ACC-001",
				"whatsapp_template": "tpl_wa_001",
				"delivery_engine": "Standard",
			}],
		})
		doc.insert(ignore_links=True)
		return doc.name

	def _message_for(self, broadcast: str) -> str:
		msg = frappe.get_doc({
			"doctype": "Channel Message",
			"conversation": "ZZ-CONV",
			"inbox": "ZZ-INBOX",
			"channel_type": "WhatsApp",
			"direction": "Outbound",
			"broadcast": broadcast,
			"reference_doctype": "Broadcast",
			"reference_name": broadcast,
		})
		msg.flags.ignore_links = True
		msg.flags.ignore_mandatory = True
		msg.set_new_name()
		msg.db_insert()
		return msg.name

	def test_linked_message_blocks_delete_and_is_flagged(self) -> None:
		name = self._broadcast()
		self._message_for(name)

		result = delete_broadcasts(json.dumps([name]))

		self.assertEqual(result["deleted"], [])
		self.assertEqual(result["failed"][0]["name"], name)
		self.assertTrue(result["failed"][0].get("linked"))
		self.assertTrue(frappe.db.exists("Broadcast", name))

	def test_unlink_keeps_the_message_and_deletes_the_broadcast(self) -> None:
		name = self._broadcast()
		message = self._message_for(name)

		result = delete_broadcasts(json.dumps([name]), unlink=1)

		self.assertEqual(result, {"deleted": [name], "failed": []})
		self.assertFalse(frappe.db.exists("Broadcast", name))
		self.assertEqual(
			frappe.db.get_value("Channel Message", message, ["broadcast", "reference_doctype", "reference_name"]),
			(None, None, None),
		)
