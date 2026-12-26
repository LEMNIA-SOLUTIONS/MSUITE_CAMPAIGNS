# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A launch warns when a WhatsApp message would have an empty variable."""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import template_check
from msuite_campaigns.broadcast.api.v1.broadcast import launch_warnings
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE

ASHA = {"address": "+919812345670", "recipient_name": "Asha Rao"}
NAMELESS = {"address": "+919812345671", "recipient_name": ""}


class TestWhatsAppBlankVariables(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		if not frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
			self.skipTest("msuite_whatsapp is not installed")

	def _template(self, message: str = "Hello {{1}}") -> str:
		doc = frappe.new_doc(TEMPLATE_DOCTYPE)
		doc.update({"template_name": "blank_test", "status": "APPROVED", "template": message})
		doc.name = f"blank_test-{frappe.generate_hash(length=8)}"
		doc.db_insert()
		return doc.name

	def _warning(self, variables: list[dict], people: list[dict], message: str = "Hello {{1}}", **values) -> str:
		doc = {
			"title": "Blank test",
			"status": "Draft",
			"recipient_source": "Individual",
			"template_variable_map": variables,
			"channels": [{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": self._template(message)}],
			**values,
		}
		return launch_warnings(json.dumps(doc), json.dumps(people))["blank_variables"]

	def test_unmapped_variable_warns(self) -> None:
		warning = self._warning([], [ASHA])
		self.assertIn("{{1}}: empty for 1 of 1 recipients (+919812345670)", warning)
		self.assertIn("WhatsApp refuses", warning)

	def test_fixed_text_fills_it(self) -> None:
		self.assertEqual(self._warning([{"variable": "1", "fill_type": "Fixed text", "value": "friend"}], [NAMELESS]), "")

	def test_only_people_without_a_value_are_counted(self) -> None:
		field = [{"variable": "1", "fill_type": "Field", "field": "first_name"}]
		warning = self._warning(field, [ASHA, NAMELESS], reference_doctype="CRM Lead")
		self.assertIn("{{1}}: empty for 1 of 2 recipients (+919812345671)", warning)
		self.assertEqual(self._warning(field, [ASHA], reference_doctype="CRM Lead"), "")

	def test_template_without_variables_and_bad_numbers(self) -> None:
		self.assertEqual(self._warning([], [ASHA], message="Hello"), "")
		self.assertEqual(self._warning([], [{"address": "a@example.com"}]), "")

	def test_launch_is_refused_until_allowed(self) -> None:
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"recipient_source": "Individual",
				"channels": [{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": self._template()}],
			}
		)
		with self.assertRaises(template_check.BlankTemplateVariables):
			doc.check_variables_filled([ASHA])
		doc.check_variables_filled([ASHA], allow_blank=True)

	def test_email_and_whatsapp_are_both_named(self) -> None:
		email = frappe.get_doc(
			{
				"doctype": "Email Template",
				"name": f"ZZBlank {frappe.generate_hash(length=6)}",
				"subject": "Hi",
				"use_html": 1,
				"response_html": "<p>{{ company }}</p>",
				"enabled": 1,
			}
		).insert()
		channels = [
			{"channel": "Email", "status": "Draft", "email_template": email.name},
			{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": self._template()},
		]
		warning = self._warning([], [ASHA, {"address": "a@example.com"}], channels=channels)
		self.assertIn("{{ company }}", warning)
		self.assertIn("{{1}}: empty for 1 of 1", warning)

	def test_values_as_the_send_reads_them(self) -> None:
		people = [{**ASHA, "recipient_data": {"1": "column", "city": " "}}]

		def empty(names: list[str], mapping: dict) -> list[str]:
			return list(template_check.empty_whatsapp_recipients(names, mapping, people))

		# a column with the variable's name is not used by a WhatsApp send
		self.assertEqual(empty(["1"], {}), ["1"])
		self.assertEqual(empty(["1"], {"1": {"type": "field", "value": "city"}}), ["1"])
		self.assertEqual(empty(["1"], {"1": {"type": "field", "value": "mobile_number"}}), [])
		self.assertEqual(empty(["name"], {"1": {"type": "static", "value": "x"}}), [])
