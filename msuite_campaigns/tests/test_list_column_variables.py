# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Columns of a Recipient List fill template variables, for people who are not leads."""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1.recipient_list import get_list_columns
from msuite_campaigns.broadcast.api.v1.broadcast import launch_warnings, preview_whatsapp
from msuite_campaigns.broadcast.template_check import empty_variables
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE

ASHA = {"Name": "Asha Rao", "Mobile": "9812345670", "City": "Mysuru", "Offer": "20% off"}
RAVI = {"Name": "Ravi K", "Mobile": "9812345671", "City": "", "Offer": "10% off"}


class TestListColumnVariables(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		self.addCleanup(frappe.set_user, "Administrator")

	def _list(self, *people: dict, **values) -> str:
		"""Save a Recipient List with these rows of a file."""
		doc = frappe.get_doc(
			{
				"doctype": "Recipient List",
				"list_name": f"ZZColumns {frappe.generate_hash(length=8)}",
				"source": "CSV Upload",
				"default_region": "IN",
				**values,
			}
		)
		doc.add_contacts(
			[{"full_name": p.get("Name"), "raw_phone": p["Mobile"], "recipient_data": p} for p in people]
		)
		return doc.insert(ignore_permissions=True).name

	def _broadcast(self, recipient_list: str, message: str, columns: list[str]) -> str:
		"""An unsaved broadcast whose variables 1, 2... are filled from these columns, as JSON."""
		if not frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
			self.skipTest("msuite_whatsapp is not installed")
		template = frappe.new_doc(TEMPLATE_DOCTYPE)
		template.update({"template_name": "column_test", "status": "APPROVED", "template": message})
		template.name = f"column_test-{frappe.generate_hash(length=8)}"
		template.db_insert()
		return json.dumps(
			{
				"title": "Column test",
				"status": "Draft",
				"recipient_source": "Recipient List",
				"recipient_list": recipient_list,
				"template_variable_map": [
					{"variable": str(place), "fill_type": "List column", "field": column}
					for place, column in enumerate(columns, start=1)
				],
				"channels": [{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": template.name}],
			}
		)

	def test_columns_of_a_file_are_offered_without_the_name(self) -> None:
		columns = get_list_columns(self._list(ASHA, RAVI))
		self.assertEqual([c["value"] for c in columns], ["Mobile", "City", "Offer"])

	def test_a_name_column_that_differs_from_the_name_is_offered(self) -> None:
		name = self._list(ASHA)
		frappe.db.set_value("Recipient Contact", {"parent": name}, "full_name", "Asha")
		self.assertIn("Name", [c["value"] for c in get_list_columns(name)])

	def test_extra_data_of_a_list_from_records_has_its_label(self) -> None:
		person = {"Mobile": "9812345670", "first_name": "Asha"}
		name = self._list(person)
		frappe.db.set_value("Recipient List", name, "doctype_to_import", "Contact")
		label = frappe.get_meta("Contact").get_label("first_name")
		self.assertIn({"value": "first_name", "label": label}, get_list_columns(name))

	def test_columns_need_read_access_to_the_list(self) -> None:
		name = self._list(ASHA)
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			get_list_columns(name)

	def test_people_who_are_not_leads_get_their_own_text(self) -> None:
		doc = self._broadcast(self._list(ASHA), "Hi {{1}} from {{2}}, take {{3}}", ["recipient_name", "City", "Offer"])
		self.assertEqual(launch_warnings(doc)["blank_variables"], "")
		message = json.dumps(preview_whatsapp(doc), default=str)
		self.assertIn("Hi Asha Rao from Mysuru, take 20% off", message)

	def test_a_person_with_an_empty_column_is_counted(self) -> None:
		doc = self._broadcast(self._list(ASHA, RAVI), "From {{1}}", ["City"])
		self.assertIn("{{1}}: empty for 1 of 2 recipients (+919812345671)", launch_warnings(doc)["blank_variables"])

	def test_an_email_variable_filled_with_the_name_is_not_empty(self) -> None:
		mapping = {"customer": {"type": "field", "value": "recipient_name"}}
		people = [{"address": "a@example.com", "recipient_name": "Asha Rao", "recipient_data": "{}"}]
		self.assertEqual(empty_variables({"customer"}, mapping, people), {})
