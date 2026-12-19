# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for Broadcast Template Variables: filled from a field or with fixed text."""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase


def _broadcast(variables: list[dict], reference_doctype: str | None = None):
	return frappe.get_doc(
		{
			"doctype": "Broadcast",
			"title": f"ZZTestTV {frappe.generate_hash(length=6)}",
			"recipient_source": "Individual",
			"status": "Draft",
			"reference_doctype": reference_doctype,
			"template_variable_map": variables,
			"channels": [{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": "Y"}],
		}
	)


class TestBroadcastTemplateVariables(IntegrationTestCase):
	"""Template Variables compile into the mapping the channel senders read."""

	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def _compiled(self, doc) -> dict:
		doc._compile_template_variables()
		return json.loads(doc.channels[0].template_variables)

	def test_fixed_text_compiles_to_static_without_reference_doctype(self):
		"""Fixed-text rows need no Reference Doctype and compile to static entries."""
		doc = _broadcast(
			[
				{"variable": "event_name", "fill_type": "Fixed text", "value": "Broadcast Best Practices Webinar"},
				{"variable": "event_date", "fill_type": "Fixed text", "value": "20 Dec 2026"},
			]
		)
		self.assertEqual(
			self._compiled(doc),
			{
				"event_name": {"type": "static", "value": "Broadcast Best Practices Webinar"},
				"event_date": {"type": "static", "value": "20 Dec 2026"},
			},
		)

	def test_field_and_fixed_rows_mix(self):
		"""Field rows keep compiling to field entries beside fixed text."""
		doc = _broadcast(
			[
				{"variable": "first_name", "fill_type": "Field", "field": "first_name"},
				{"variable": "event_name", "fill_type": "Fixed text", "value": "Webinar"},
			],
			reference_doctype="CRM Lead",
		)
		compiled = self._compiled(doc)
		self.assertEqual(compiled["first_name"], {"type": "field", "value": "first_name"})
		self.assertEqual(compiled["event_name"], {"type": "static", "value": "Webinar"})

	def test_fixed_text_without_text_and_field_row_without_doctype_are_refused(self):
		"""Empty fixed text, or a field row with no Reference Doctype, raise."""
		with self.assertRaises(frappe.ValidationError):
			self._compiled(_broadcast([{"variable": "event_name", "fill_type": "Fixed text", "value": " "}]))
		with self.assertRaises(frappe.ValidationError):
			self._compiled(_broadcast([{"variable": "first_name", "fill_type": "Field", "field": "first_name"}]))

	def test_email_resolves_static_and_field_values(self):
		"""The Email sender fills static values for everyone and field values per recipient."""
		from msuite_email.msuite_email.broadcast_channel import _mapped_variables

		mapping = json.dumps(
			{
				"event_name": {"type": "static", "value": "Webinar"},
				"first_name": {"type": "field", "value": "first_name"},
			}
		)
		self.assertEqual(
			_mapped_variables(mapping, {"first_name": "Soumya"}),
			{"event_name": "Webinar", "first_name": "Soumya"},
		)
