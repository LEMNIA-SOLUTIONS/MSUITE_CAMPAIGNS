# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Deleting a recipient list a broadcast uses: refused and flagged as linked,
and allowed with unlink, which keeps the broadcast but clears its list. A
broadcast that is sending keeps its list.
"""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1.recipient_list import bulk_delete_recipient_lists


class TestRecipientListUnlink(IntegrationTestCase):
	"""bulk_delete_recipient_lists with and without unlink."""

	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")

	def tearDown(self) -> None:
		frappe.db.rollback()
		super().tearDown()

	def _list(self) -> str:
		doc = frappe.get_doc({
			"doctype": "Recipient List",
			"list_name": f"ZZTestUnlink {frappe.generate_hash(length=6)}",
		})
		doc.insert(ignore_mandatory=True)
		return doc.name

	def _broadcast(self, recipient_list: str, status: str = "Completed") -> str:
		doc = frappe.get_doc({
			"doctype": "Broadcast",
			"title": f"ZZTestUnlink {frappe.generate_hash(length=6)}",
			"recipient_source": "Recipient List",
			"recipient_list": recipient_list,
			"status": status,
			"channels": [{
				"channel": "WhatsApp",
				"status": status,
				"whatsapp_account": "WA-ACC-001",
				"whatsapp_template": "tpl_wa_001",
				"delivery_engine": "Standard",
			}],
		})
		doc.insert(ignore_links=True)
		return doc.name

	def test_used_list_is_refused_and_flagged(self) -> None:
		name = self._list()
		self._broadcast(name)

		result = bulk_delete_recipient_lists(json.dumps([name]))

		self.assertEqual(result["deleted"], 0)
		self.assertTrue(result["failed"][0].get("linked"))
		self.assertTrue(frappe.db.exists("Recipient List", name))

	def test_unlink_clears_the_broadcast_and_deletes_the_list(self) -> None:
		name = self._list()
		broadcast = self._broadcast(name)

		result = bulk_delete_recipient_lists(json.dumps([name]), unlink=1)

		self.assertEqual((result["deleted"], result["failed"]), (1, []))
		self.assertFalse(frappe.db.exists("Recipient List", name))
		self.assertIsNone(frappe.db.get_value("Broadcast", broadcast, "recipient_list"))

	def test_sending_broadcast_keeps_its_list(self) -> None:
		name = self._list()
		broadcast = self._broadcast(name, status="In Progress")

		result = bulk_delete_recipient_lists(json.dumps([name]), unlink=1)

		self.assertEqual(result["deleted"], 0)
		self.assertTrue(frappe.db.exists("Recipient List", name))
		self.assertEqual(frappe.db.get_value("Broadcast", broadcast, "recipient_list"), name)
