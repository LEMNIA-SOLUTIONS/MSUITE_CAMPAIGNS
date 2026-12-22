# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""`record_fields.fill_from_records`: a variable filled from a field shows each
recipient's own value, read from their record, though the list did not keep it."""

from __future__ import annotations

import json
import random

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.record_fields import fill_from_records

_RUN = random.randrange(10**6)


class TestBroadcastRecordFields(IntegrationTestCase):
	def setUp(self):
		self.leads = {}
		for key, org, role in (("a", "Walue Technologies", "QA Lead"), ("b", "Acme", "CTO")):
			email = f"soumya-{key}-{_RUN}@example.com"
			lead = frappe.get_doc(
				{
					"doctype": "CRM Lead",
					"first_name": "Soumya",
					"email": email,
					"organization": org,
					"job_title": role,
				}
			).insert(ignore_permissions=True, ignore_mandatory=True)
			self.leads[key] = (email, lead)

	def tearDown(self):
		frappe.db.rollback()

	def _broadcast(self, *rows):
		return frappe._dict(
			reference_doctype="CRM Lead",
			template_variable_map=[frappe._dict(r) for r in rows],
		)

	def test_each_recipient_gets_their_own_lead_values(self):
		b = self._broadcast(
			{"variable": "organization", "fill_type": "Field", "field": "organization"},
			{"variable": "job_title", "fill_type": "Field", "field": "job_title"},
		)
		rows = [
			{"address": self.leads["a"][0], "recipient_data": "{}"},
			{"address": self.leads["b"][0].upper(), "recipient_data": None},
		]
		fill_from_records(b, "Email", rows)
		self.assertEqual(
			json.loads(rows[0]["recipient_data"]), {"organization": "Walue Technologies", "job_title": "QA Lead"}
		)
		self.assertEqual(json.loads(rows[1]["recipient_data"]), {"organization": "Acme", "job_title": "CTO"})

	def test_a_value_the_list_holds_is_kept(self):
		b = self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"})
		rows = [{"address": self.leads["a"][0], "recipient_data": json.dumps({"organization": "From the list"})}]
		fill_from_records(b, "Email", rows)
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {"organization": "From the list"})

	def test_no_record_or_only_fixed_text_changes_nothing(self):
		rows = [{"address": f"nobody-{_RUN}@example.com", "recipient_data": "{}"}]
		fill_from_records(
			self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"}), "Email", rows
		)
		self.assertEqual(rows[0]["recipient_data"], "{}")
		fill_from_records(
			self._broadcast({"variable": "x", "fill_type": "Fixed text", "value": "Hi"}), "Email", rows
		)
		self.assertEqual(rows[0]["recipient_data"], "{}")
