# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The fixed texts of a WhatsApp template: typed in the variables table (Desk) or saved by a web editor."""

from __future__ import annotations

import json
import unittest
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.broadcast import whatsapp_template_variables
from msuite_campaigns.broadcast.template_fixed_values import FIELDNAME, ROW_FIELDNAME, sync_custom_field


@unittest.skipUnless("msuite_whatsapp" in frappe.get_installed_apps(), "needs msuite_whatsapp")
class TestTemplateFixedValues(IntegrationTestCase):
	@classmethod
	def setUpClass(cls) -> None:
		super().setUpClass()
		sync_custom_field()

	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")
		self.addCleanup(frappe.db.rollback)
		patcher = patch("msuite_whatsapp.services.templates.template_service.push_to_meta")
		patcher.start()  # an insert sends the template to Meta in tests
		self.addCleanup(patcher.stop)

	def template(self, message: str = "Hi {{1}}, {{2}} and {{3}}", **values):
		"""Insert a template and return it."""
		name = f"zz_fixed_{frappe.generate_hash(length=8)}"
		account = frappe.get_doc({"doctype": "WhatsApp Account", "account_name": name, "status": "Active"})
		account.name = name
		account.db_insert()
		return frappe.get_doc(
			{
				"doctype": "WhatsApp Templates",
				"template_name": name,
				"category": "MARKETING",
				"language": "en",
				"status": "Draft",
				"template": message,
				"whatsapp_account": account.name,
				**values,
			}
		).insert()

	def assert_texts(self, doc, expected: dict[str, str]) -> None:
		"""Check that the saved field, the table and the broadcast form have the same texts."""
		doc = frappe.get_doc(doc.doctype, doc.name)
		self.assertEqual(json.loads(doc.get(FIELDNAME) or "{}"), expected)
		rows = {row.variable_name: row.get(ROW_FIELDNAME) for row in doc.template_variables}
		self.assertEqual({name: text for name, text in rows.items() if text}, expected)
		offered = whatsapp_template_variables(doc.name)["variables"]
		self.assertEqual({row["variable"]: row["value"] for row in offered if "value" in row}, expected)

	def type_in_table(self, doc, **texts) -> None:
		"""Save texts from the table, as Desk does. A key is `v` and the variable."""
		doc = frappe.get_doc(doc.doctype, doc.name)
		for row in doc.template_variables:
			if f"v{row.variable_name}" in texts:
				row.set(ROW_FIELDNAME, texts[f"v{row.variable_name}"])
		doc.save()

	def test_a_text_typed_in_desk_is_used_in_a_broadcast(self):
		doc = self.template()
		self.assert_texts(doc, {})
		self.type_in_table(doc, v2="Growth, yearly", v3="  50% \"off\" 🎉 ")
		self.assert_texts(doc, {"2": "Growth, yearly", "3": '50% "off" 🎉'})

	def test_a_text_of_a_new_template(self):
		rows = [{"variable_name": "1"}, {"variable_name": "2", ROW_FIELDNAME: "Diwali"}]
		self.assert_texts(self.template("Hi {{1}}, {{2}}", template_variables=rows), {"2": "Diwali"})

	def test_a_web_editor_save_fills_the_table(self):
		doc = self.template(**{FIELDNAME: '{"1": "Asha"}'})
		self.assert_texts(doc, {"1": "Asha"})
		doc = frappe.get_doc(doc.doctype, doc.name)
		doc.set(FIELDNAME, '{"2": "Ravi", "1": " "}')  # its rows still hold the text from before
		doc.save()
		self.assert_texts(doc, {"2": "Ravi"})

	def test_one_changed_row_leaves_the_other_texts(self):
		doc = self.template(**{FIELDNAME: '{"1": "Asha", "2": "Ravi"}'})
		# a template from before the table had this column
		frappe.db.set_value("WhatsApp Template Variable", {"parent": doc.name}, ROW_FIELDNAME, "")
		self.type_in_table(doc, v3="Meena")
		self.assert_texts(doc, {"1": "Asha", "2": "Ravi", "3": "Meena"})
		self.type_in_table(doc, v1="")
		self.assert_texts(doc, {"2": "Ravi", "3": "Meena"})

	def test_a_text_goes_with_its_variable(self):
		doc = self.template(**{FIELDNAME: '{"1": "Asha", "3": "Meena", "9": "not in the message"}'})
		self.assert_texts(doc, {"1": "Asha", "3": "Meena"})
		doc = frappe.get_doc(doc.doctype, doc.name)
		doc.template = "Hi {{1}} and {{2}}"
		doc.save()
		self.assert_texts(doc, {"1": "Asha"})

	def test_a_long_text_and_a_named_variable(self):
		text = "x" * 900
		doc = self.template("Hi {{first_name}}", parameter_format="NAMED")
		self.type_in_table(doc, vfirst_name=text)
		self.assert_texts(doc, {"first_name": text})

	def test_unreadable_saved_texts_do_not_stop_a_save(self):
		doc = self.template()
		doc.db_set(FIELDNAME, "not json")
		self.type_in_table(doc, v1="Asha")
		self.assert_texts(doc, {"1": "Asha"})

	def test_a_text_is_no_change_for_meta(self):
		doc = self.template()
		doc.db_set({"id": "123", "status": "APPROVED"})
		self.type_in_table(doc, v1="Asha")
		self.assertFalse(frappe.db.get_value(doc.doctype, doc.name, "has_unsent_changes"))

	def test_a_user_who_may_only_read_cannot_change_a_text(self):
		doc = self.template()
		user = frappe.get_doc(
			{"doctype": "User", "email": f"{doc.template_name}@example.com", "first_name": "ZZ", "send_welcome_email": 0}
		).insert(ignore_permissions=True)
		user.add_roles("WhatsApp User")
		self.addCleanup(frappe.set_user, "Administrator")
		frappe.set_user(user.name)
		with self.assertRaises(frappe.PermissionError):
			self.type_in_table(doc, v1="Asha")
