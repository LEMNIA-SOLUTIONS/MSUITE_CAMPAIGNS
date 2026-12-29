# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A launch warns when a WhatsApp message would have an empty variable."""

from __future__ import annotations

import json
from unittest.mock import patch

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

	def _draft(self, variables: list[dict], **values):
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"recipient_source": "Individual",
				"template_variable_map": variables,
				"channels": [{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": self._template()}],
				**values,
			}
		)
		doc._compile_template_variables()
		return doc

	def _launch_check(self, doc, people: list[dict], **options) -> None:
		"""Run the launch check without the WhatsApp account's own checks."""
		doc.channels[0].whatsapp_account = "any"
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value={}):
			doc.check_ready_to_launch(people, **options)

	def test_a_variable_that_is_empty_for_everyone_stops_the_launch(self) -> None:
		field = [{"variable": "1", "fill_type": "Field", "field": "first_name"}]
		for doc in (self._draft([]), self._draft(field, reference_doctype="CRM Lead")):
			with self.subTest(variables=doc.template_variable_map):
				for allowed in (False, True):
					with self.assertRaisesRegex(frappe.ValidationError, r"have no value: \{\{1\}\}"):
						self._launch_check(doc, [NAMELESS], allow_blank_variables=allowed)
				problem = launch_warnings(doc.as_json(), json.dumps([NAMELESS]))["template_problem"]
				self.assertIn("{{1}}", problem)

	def test_people_without_a_value_can_be_left_out(self) -> None:
		field = [{"variable": "1", "fill_type": "Field", "field": "first_name"}]
		doc = self._draft(field, reference_doctype="CRM Lead")
		with self.assertRaises(template_check.BlankTemplateVariables) as caught:
			self._launch_check(doc, [ASHA, NAMELESS])
		self.assertIn("those people get no WhatsApp message", str(caught.exception))
		self._launch_check(doc, [ASHA, NAMELESS], allow_blank_variables=True)
		self._launch_check(doc, [ASHA])

	def test_a_launch_without_that_check_is_refused_too(self) -> None:
		"""A campaign launches its broadcasts through the hub."""
		with self.assertRaisesRegex(frappe.ValidationError, r"\{\{1\}\}"):
			template_check.check_whatsapp_mapped(self._draft([]).channels[0])
		fixed = self._draft([{"variable": "1", "fill_type": "Fixed text", "value": "friend"}])
		template_check.check_whatsapp_mapped(fixed.channels[0])
		template_check.check_whatsapp_mapped(frappe._dict(channel="Email"))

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
