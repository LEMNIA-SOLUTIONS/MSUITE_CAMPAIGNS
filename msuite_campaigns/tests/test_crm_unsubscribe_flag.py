# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.crm_unsubscribe_flag import FIELDNAME, add_to_data_tab, backfill

EMAIL = "flag-test@example.com"


class TestCrmUnsubscribeFlag(IntegrationTestCase):
	def _lead(self, email=EMAIL):
		return frappe.get_doc({"doctype": "CRM Lead", "first_name": "Flag Test", "email": email}).insert(
			ignore_permissions=True
		)

	def _flag(self, lead):
		return frappe.db.get_value("CRM Lead", lead.name, FIELDNAME)

	def _unsubscribe(self, email=EMAIL):
		return frappe.get_doc({"doctype": "Email Unsubscribe", "email": email, "global_unsubscribe": 1}).insert(
			ignore_permissions=True
		)

	def test_unsubscribing_ticks_existing_lead_and_deleting_unticks(self):
		lead = self._lead()
		self.assertEqual(self._flag(lead), 0)
		record = self._unsubscribe()
		self.assertEqual(self._flag(lead), 1)
		frappe.delete_doc("Email Unsubscribe", record.name, ignore_permissions=True)
		self.assertEqual(self._flag(lead), 0)

	def test_new_lead_with_unsubscribed_email_is_ticked(self):
		self._unsubscribe("Flag-Test2@example.com".lower())
		lead = self._lead("FLAG-TEST2@example.com")
		self.assertEqual(self._flag(lead), 1)

	def test_changing_the_unsubscribe_email_moves_the_tick(self):
		old_lead = self._lead("flag-old@example.com")
		new_lead = self._lead("flag-new@example.com")
		record = self._unsubscribe("flag-old@example.com")
		record.email = "flag-new@example.com"
		record.save(ignore_permissions=True)
		self.assertEqual(self._flag(old_lead), 0)
		self.assertEqual(self._flag(new_lead), 1)

	def test_backfill_and_layout_are_repeatable(self):
		lead = self._lead("flag-backfill@example.com")
		self._unsubscribe("flag-backfill@example.com")
		frappe.db.set_value("CRM Lead", lead.name, FIELDNAME, 0, update_modified=False)
		backfill()
		self.assertEqual(self._flag(lead), 1)
		add_to_data_tab()
		add_to_data_tab()
		layout = frappe.db.get_value("CRM Fields Layout", {"dt": "CRM Lead", "type": "Data Fields"}, "layout")
		if layout:
			self.assertEqual(layout.count(FIELDNAME), 1)

	def _save_flag(self, lead, value):
		lead.reload()
		lead.set(FIELDNAME, value)
		lead.save(ignore_permissions=True)
		return self._flag(lead)

	def test_ticking_on_the_lead_unsubscribes_the_address(self):
		lead = self._lead("flag-tick@example.com")
		self.assertEqual(self._save_flag(lead, 1), 1)
		record = frappe.db.get_value(
			"Email Unsubscribe",
			{"email": "flag-tick@example.com", "global_unsubscribe": 1},
			["reference_doctype", "reference_name"],
			as_dict=True,
		)
		self.assertEqual((record.reference_doctype, record.reference_name), ("CRM Lead", lead.name))

	def test_unticking_on_the_lead_resubscribes_the_address(self):
		lead = self._lead("flag-untick@example.com")
		self._unsubscribe("flag-untick@example.com")
		self.assertEqual(self._save_flag(lead, 0), 0)
		self.assertFalse(frappe.db.exists("Email Unsubscribe", {"email": "flag-untick@example.com"}))

	def test_unticking_needs_the_right_to_delete_unsubscribes(self):
		lead = self._lead("flag-noright@example.com")
		self._unsubscribe("flag-noright@example.com")
		lead.reload()
		lead.set(FIELDNAME, 0)
		from unittest.mock import patch

		with patch("frappe.has_permission", return_value=False):
			with self.assertRaises(frappe.PermissionError):
				lead.save(ignore_permissions=True)
		self.assertTrue(frappe.db.exists("Email Unsubscribe", {"email": "flag-noright@example.com"}))

	def test_other_edits_leave_the_flag_alone(self):
		lead = self._lead("flag-other@example.com")
		self._unsubscribe("flag-other@example.com")
		lead.reload()
		lead.last_name = "Changed"
		lead.save(ignore_permissions=True)
		self.assertEqual(self._flag(lead), 1)
		self.assertTrue(frappe.db.exists("Email Unsubscribe", {"email": "flag-other@example.com"}))


class TestBlockEmailToUnsubscribed(IntegrationTestCase):
	"""CRM's New Email / Reply to an unsubscribed lead."""

	def setUp(self):
		frappe.set_user("Administrator")

	def _lead(self, email):
		return frappe.get_doc({"doctype": "CRM Lead", "first_name": "Block", "email": email}).insert(
			ignore_permissions=True
		)

	def _send(self, lead, to, **extra):
		from frappe.core.doctype.communication.email import make

		return make(
			recipients=to,
			subject="Great connecting with you",
			content="<p>hi</p>",
			doctype="CRM Lead",
			name=lead.name,
			send_email=0,
			**extra,
		)

	def test_email_to_globally_unsubscribed_lead_is_refused(self):
		lead = self._lead("block-global@example.com")
		frappe.get_doc(
			{"doctype": "Email Unsubscribe", "email": "block-global@example.com", "global_unsubscribe": 1}
		).insert(ignore_permissions=True)
		with self.assertRaises(frappe.ValidationError) as ctx:
			self._send(lead, "Block Global <BLOCK-GLOBAL@example.com>")
		self.assertIn("block-global@example.com", str(ctx.exception))

	def test_email_to_contact_opted_out_address_is_refused(self):
		email = "block-contact@example.com"
		lead = self._lead(email)
		contact = frappe.get_doc(
			{"doctype": "Contact", "first_name": "Block", "email_ids": [{"email_id": email, "is_primary": 1}]}
		).insert(ignore_permissions=True)
		frappe.db.set_value("Contact", contact.name, "unsubscribed", 1)
		with self.assertRaises(frappe.ValidationError):
			self._send(lead, email)

	def test_cc_to_unsubscribed_is_refused(self):
		lead = self._lead("block-ok@example.com")
		frappe.get_doc(
			{"doctype": "Email Unsubscribe", "email": "block-cc@example.com", "global_unsubscribe": 1}
		).insert(ignore_permissions=True)
		with self.assertRaises(frappe.ValidationError):
			self._send(lead, "block-ok@example.com", cc="block-cc@example.com")

	def test_email_to_subscribed_lead_goes(self):
		lead = self._lead("block-fine@example.com")
		self.assertTrue(self._send(lead, "block-fine@example.com")["name"])

	def test_received_email_from_unsubscribed_is_kept(self):
		email = "block-received@example.com"
		lead = self._lead(email)
		frappe.get_doc({"doctype": "Email Unsubscribe", "email": email, "global_unsubscribe": 1}).insert(
			ignore_permissions=True
		)
		comm = frappe.get_doc(
			{
				"doctype": "Communication",
				"communication_type": "Communication",
				"communication_medium": "Email",
				"sent_or_received": "Received",
				"sender": email,
				"recipients": "sales@example.com",
				"subject": "Re: hi",
				"reference_doctype": "CRM Lead",
				"reference_name": lead.name,
			}
		).insert(ignore_permissions=True)
		self.assertTrue(comm.name)
