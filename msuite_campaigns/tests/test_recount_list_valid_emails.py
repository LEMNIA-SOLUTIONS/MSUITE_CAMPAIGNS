# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The patch that counts the valid phones and emails of the lists again."""

from __future__ import annotations

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.patches import recount_list_valid_emails


class TestRecount(IntegrationTestCase):
	def test_the_patch_counts_as_a_save_does(self):
		self.addCleanup(frappe.db.rollback)
		doc = frappe.new_doc("Recipient List")
		doc.update({"list_name": f"ZZ recount {frappe.generate_hash(length=8)}", "default_region": "IN"})
		doc.add_contacts(
			[
				{"raw_phone": "+919876543210", "raw_email": "a@example.com"},
				{"raw_phone": "+919876543211", "raw_email": "A@example.com"},
				{"raw_phone": "+919876543211", "raw_email": "b@example.com"},
				{"raw_phone": "+919876543212", "raw_email": "c@example.com"},
				{"raw_phone": "N/A", "raw_email": "d@example.com"},
				{"raw_phone": "+912223456789"},
			]
		)
		for contact, status in zip(doc.contacts, ("ok", "ok", "ok", "ok", "catch_all"), strict=False):
			contact.email_status = status
		doc.contacts[3].unsubscribed_whatsapp = doc.contacts[3].unsubscribed_email = 1
		doc.insert()
		expected = (doc.valid_phone_count, doc.valid_email_count)
		self.assertEqual(expected, (2, 2))

		# everybody unsubscribed who has this address, in any letter case. A blank address is nobody
		contact = doc.contacts[2]
		for email in (contact.email_normalized.upper(), ""):
			unsubscribed = frappe.get_doc({"doctype": "Email Unsubscribe", "email": email, "global_unsubscribe": 1})
			unsubscribed.name = frappe.generate_hash()
			unsubscribed.db_insert()
		expected = (2, 1)

		empty = frappe.get_doc({"doctype": "Recipient List", "list_name": f"{doc.list_name} empty"}).insert()
		for name in (doc.name, empty.name):
			frappe.db.set_value("Recipient List", name, {"valid_phone_count": 99, "valid_email_count": 99})
		for _run in range(2):
			recount_list_valid_emails.execute()
			counts = [
				frappe.db.get_value("Recipient List", name, ["valid_phone_count", "valid_email_count"])
				for name in (doc.name, empty.name)
			]
			self.assertEqual(counts, [expected, (0, 0)])
			flags = frappe.get_all(
				"Recipient Contact", {"parent": doc.name}, "unsubscribed_email", order_by="idx", pluck="unsubscribed_email"
			)
			self.assertEqual(flags, [0, 0, 1, 1, 0, 0])
