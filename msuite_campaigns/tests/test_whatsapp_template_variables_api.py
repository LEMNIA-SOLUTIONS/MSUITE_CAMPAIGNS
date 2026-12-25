# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""`whatsapp_template_variables`: the variables the broadcast form offers to fill."""

from __future__ import annotations

import unittest
from unittest.mock import patch

import frappe

from msuite_campaigns.broadcast.api.v1.broadcast import whatsapp_template_variables


@unittest.skipUnless("msuite_whatsapp" in frappe.get_installed_apps(), "needs msuite_whatsapp")
class TestWhatsAppTemplateVariables(unittest.TestCase):
	def _template(self, **values):
		doc = frappe.new_doc("WhatsApp Templates")
		doc.update({"parameter_format": "POSITIONAL", **values})
		return patch.object(frappe, "get_doc", return_value=doc)

	def test_lists_each_variable_with_the_field_the_template_maps_it_to(self):
		with self._template(template="Hi {{1}}, {{2}}. {{1}}!", field_names="first_name", for_doctype="CRM Lead"):
			self.assertEqual(
				whatsapp_template_variables("Any"),
				{
					"variables": [{"variable": "1", "field": "first_name"}, {"variable": "2", "field": ""}],
					"reference_doctype": "CRM Lead",
				},
			)

	def test_gives_the_fixed_text_of_a_variable(self):
		values = '{"2": "Growth, yearly", "3": " ", "9": "not in the message"}'
		with self._template(template="Hi {{1}}, {{2}}, {{3}}", msuite_fixed_values=values):
			self.assertEqual(
				whatsapp_template_variables("Any")["variables"],
				[
					{"variable": "1", "field": ""},
					{"variable": "2", "field": "", "value": "Growth, yearly"},
					{"variable": "3", "field": ""},
				],
			)

	def test_unreadable_fixed_values_are_ignored(self):
		for values in ("not json", "[1]", None):
			with self.subTest(values=values), self._template(template="Hi {{1}}", msuite_fixed_values=values):
				self.assertEqual(whatsapp_template_variables("Any")["variables"], [{"variable": "1", "field": ""}])

	def test_a_message_without_variables_has_none(self):
		with self._template(template="Hello"):
			self.assertEqual(whatsapp_template_variables("Any"), {"variables": [], "reference_doctype": ""})

	def test_no_template_has_no_variables(self):
		self.assertEqual(whatsapp_template_variables(""), {"variables": [], "reference_doctype": ""})

	def test_a_template_the_user_cannot_read_is_refused(self):
		self.addCleanup(frappe.set_user, frappe.session.user)
		with self._template(template="Hi {{1}}"):
			frappe.set_user("Guest")
			with self.assertRaises(frappe.PermissionError):
				whatsapp_template_variables("Any")
