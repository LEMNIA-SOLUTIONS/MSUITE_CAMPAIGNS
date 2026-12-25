# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Saving a Recipient List: its phone region, bad phones and duplicates. And the check of one phone."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1.recipient_list import save_recipient_list, validate_phone
from msuite_campaigns.audience.services.contact_sync_service import record_channel_opt_in, record_channel_opt_out

SITE_REGION = "msuite_core.services.validation.phone.get_system_default_region"
US_LOCAL, US_E164 = "4155552671", "+14155552671"


class TestSaveRecipientList(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")
		self.addCleanup(frappe.db.rollback)

	def save(self, contacts: list[dict], **values) -> tuple[dict, frappe.model.document.Document]:
		"""Save a list, and return the answer of the API and the saved document."""
		answer = save_recipient_list(
			{"list_name": f"ZZ region {frappe.generate_hash(length=8)}", "contacts": contacts, **values}
		)
		return answer, frappe.get_doc("Recipient List", answer["name"])

	def test_a_local_number_is_read_in_the_region_of_the_list(self):
		for region, e164 in (("US", US_E164), ("us ", US_E164), ("IN", "+914155552671")):
			with self.subTest(region):
				_, doc = self.save([{"raw_phone": US_LOCAL}], default_region=region)
				self.assertEqual(doc.default_region, region.strip().upper())
				self.assertEqual(doc.contacts[0].phone_e164, e164)

	def test_a_list_without_a_region_takes_the_region_of_the_site(self):
		for blank in ("", None, "  "):
			with self.subTest(blank), patch(SITE_REGION, return_value="US"):
				_, doc = self.save([{"raw_phone": US_LOCAL}], default_region=blank)
				self.assertEqual((doc.default_region, doc.contacts[0].phone_e164), ("US", US_E164))

	def test_a_list_made_in_desk_takes_the_region_of_the_site(self):
		with patch(SITE_REGION, return_value="US"):
			doc = frappe.new_doc("Recipient List")
			self.assertFalse(doc.default_region)
			doc.update({"list_name": f"ZZ region {frappe.generate_hash(length=8)}"})
			doc.append("contacts", {"raw_phone": US_LOCAL})
			doc.insert()
		self.assertEqual((doc.default_region, doc.contacts[0].phone_e164), ("US", US_E164))

	def test_an_update_without_a_region_keeps_the_region_of_the_list(self):
		_, doc = self.save([{"raw_phone": US_LOCAL}], default_region="US")
		save_recipient_list({"name": doc.name, "description": "changed", "contacts": [{"raw_phone": US_LOCAL}]})
		doc.reload()
		self.assertEqual((doc.default_region, doc.contacts[0].phone_e164), ("US", US_E164))

	def test_a_number_with_a_country_code_does_not_need_the_region(self):
		for region in ("IN", "US"):
			_, doc = self.save([{"raw_phone": "+1 (415) 555-2671"}, {"raw_phone": "+919876543210"}], default_region=region)
			self.assertEqual([c.phone_e164 for c in doc.contacts], [US_E164, "+919876543210"])

	def test_a_region_that_does_not_exist_is_refused(self):
		for region in ("ZZ", "INDIA", "1", "<b>"):
			with self.subTest(region), self.assertRaisesRegex(frappe.ValidationError, "two-letter country code"):
				self.save([{"raw_phone": US_LOCAL}], default_region=region)

	def test_a_wrong_region_in_the_settings_does_not_stop_a_new_list(self):
		with patch(SITE_REGION, return_value="INDIA"):
			_, doc = self.save([{"raw_phone": "+919876543210"}])
		self.assertEqual(doc.contacts[0].phone_status, "Valid")

	def test_an_old_list_with_a_wrong_region_can_still_be_saved(self):
		_, doc = self.save([{"raw_phone": "+919876543210"}], default_region="IN")
		doc.db_set("default_region", "India")
		doc.reload()
		doc.description = "changed"
		doc.save()

	def test_a_bad_phone_marks_only_its_contact(self):
		answer, doc = self.save(
			[
				{"full_name": "Asha", "raw_phone": "+919876543210"},
				{"full_name": "Ravi", "raw_phone": "N/A", "raw_email": "ravi@example.com"},
				{"full_name": "Meena", "raw_phone": "+919876543212"},
			],
			default_region="IN",
		)
		self.assertEqual([c.full_name for c in doc.contacts], ["Asha", "Ravi", "Meena"])
		self.assertEqual([c.phone_status for c in doc.contacts], ["Valid", "Unparseable", "Valid"])
		self.assertEqual((doc.valid_phone_count, answer["duplicates"]), (2, 0))

	def test_two_people_with_one_email_both_stay(self):
		answer, doc = self.save(
			[
				{"full_name": "Father", "raw_phone": "+919876543210", "raw_email": "home@example.com"},
				{"full_name": "Son", "raw_phone": "+919876543211", "raw_email": "Home@Example.com"},
			]
		)
		self.assertEqual([c.full_name for c in doc.contacts], ["Father", "Son"])
		self.assertEqual((doc.valid_phone_count, answer["duplicates"]), (2, 0))

	def test_people_with_a_bad_phone_are_duplicates_only_when_the_phone_is_the_same(self):
		rows = [
			{"full_name": "Ravi", "raw_phone": "N/A", "raw_email": "home@example.com"},
			{"full_name": "Sita", "raw_phone": "123", "raw_email": "home@example.com"},
			{"full_name": "Ravi again", "raw_phone": "N/A", "raw_email": "home@example.com"},
			{"full_name": "Asha", "raw_phone": "N/A"},
			{"full_name": "Meena", "raw_phone": "N/A"},
			{"full_name": "Bad email", "raw_phone": "+919876543210", "raw_email": "abc@"},
		]
		answer, doc = self.save(rows)
		names = ["Ravi", "Sita", "Asha", "Meena", "Bad email"]
		self.assertEqual(([c.full_name for c in doc.contacts], answer["duplicates"]), (names, 1))
		# the same people once more: those with an address are found, whatever is wrong with the rest
		self.assertEqual(doc.add_contacts([rows[0], rows[1], rows[5]]), 0)

	def test_the_first_of_real_duplicates_stays_and_the_rest_are_counted(self):
		answer, doc = self.save(
			[
				{"full_name": "First", "raw_phone": "+91 98765 43210", "raw_email": "a@example.com"},
				{"full_name": "Again", "raw_phone": "+919876543210", "raw_email": "A@example.com"},
				{"full_name": "Only email", "raw_email": "a@example.com"},
				{"full_name": "No address"},
				{"full_name": "Third time", "raw_phone": "919876543210", "raw_email": "a@example.com"},
			]
		)
		self.assertEqual([c.full_name for c in doc.contacts], ["First", "Only email"])
		self.assertEqual(answer["duplicates"], 2)

	def test_an_address_in_two_rows_counts_once_as_valid(self):
		_, doc = self.save(
			[
				{"raw_phone": "+919876543210", "raw_email": "a@example.com"},
				{"raw_phone": "+919876543211", "raw_email": "a@example.com"},
				{"raw_phone": "+919876543211", "raw_email": "b@example.com"},
			]
		)
		for contact in doc.contacts:
			contact.email_status = "ok"
		doc.recompute_rollups()
		self.assertEqual((doc.total_contacts, doc.valid_phone_count, doc.valid_email_count), (3, 2, 2))


class TestValidatePhone(IntegrationTestCase):
	def test_answers(self):
		for raw, region, status, e164 in (
			(US_LOCAL, "US", "Valid", US_E164),
			("+91 98765-43210", "US", "Valid", "+919876543210"),
			("1234567", "IN", "Invalid", ""),
			("+1 555 025 3483", "US", "Invalid", ""),
			("", "IN", "Unparseable", ""),
			("N/A", "IN", "Unparseable", ""),
			("9" * 5000, "IN", "Unparseable", ""),
			("+919876543210", "ZZ", "Valid", "+919876543210"),
		):
			with self.subTest(raw[:20], region=region):
				answer = validate_phone(raw, region)
				self.assertEqual((answer["status"], answer["e164"]), (status, e164))
				self.assertEqual(bool(answer["reason"]), status != "Valid")

	def test_no_region_means_the_region_of_the_site(self):
		for blank in ("", None, "  "):
			with self.subTest(blank), patch(SITE_REGION, return_value="US"):
				self.assertEqual(validate_phone(US_LOCAL, blank)["e164"], US_E164)
		self.assertEqual(validate_phone(US_LOCAL, " us ")["e164"], US_E164)

	def test_a_guest_is_refused(self):
		self.addCleanup(frappe.set_user, "Administrator")
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			validate_phone("+919876543210")


class TestOptOutRegion(IntegrationTestCase):
	def test_a_local_number_opts_out_in_the_region_of_the_site(self):
		self.addCleanup(frappe.db.rollback)
		contact = frappe.get_doc({"doctype": "Contact", "first_name": "ZZ opt out"}).insert(ignore_permissions=True)
		contact.db_set("phone_e164", US_E164)
		with patch(SITE_REGION, return_value="US"):
			for change in (record_channel_opt_out, record_channel_opt_in):
				self.assertTrue(change("WhatsApp", US_LOCAL))
