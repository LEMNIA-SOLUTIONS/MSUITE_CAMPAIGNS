# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""How the filters of a Recipient List import are combined."""

from __future__ import annotations

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1 import recipient_list as api
from msuite_campaigns.audience.services.import_filters import combine_filters

DOCTYPE = "Contact"


class TestImportFilters(IntegrationTestCase):
	"""Five contacts: who, department, designation."""

	PEOPLE = (
		("ann", "Manufacturing", "Owner"),
		("bob", "Education", "Owner"),
		("cat", "Education", "Clerk"),
		("dan", "Retail", "Owner"),
		("eve", None, "Owner"),
	)

	def setUp(self):
		super().setUp()
		self.key = frappe.generate_hash(length=10)
		for person, department, designation in self.PEOPLE:
			doc = frappe.new_doc(DOCTYPE)
			doc.update({"name": f"{person} {self.key}", "first_name": person, "company_name": self.key})
			doc.update({"department": department, "designation": designation})
			doc.update({"email_id": f"{person}.{self.key}@example.com"})
			doc.db_insert()

	def matches(self, *filters: tuple) -> list[str]:
		"""Return who an import, its count and the form's count find, which must agree."""
		conditions = [[DOCTYPE, "company_name", "=", self.key], *([DOCTYPE, *f] for f in filters)]
		form = {
			"doctype": "Recipient List",
			"source": "DocType Import",
			"doctype_to_import": DOCTYPE,
			"name_field": "first_name",
			"email_field": "email_id",
			"import_filters": json.dumps(conditions),
		}
		found = sorted(row["full_name"] for row in api.preview_doctype_import(form)["contacts"])
		self.assertEqual(api.count_doctype_import(form), len(found))
		self.assertEqual(api.count_matching_records(DOCTYPE, json.dumps(conditions)), len(found))
		return found

	def test_two_values_of_one_field_match_either(self):
		either = (("department", "=", "Manufacturing"), ("department", "=", "Education"))
		self.assertEqual(self.matches(*either), ["ann", "bob", "cat"])
		self.assertEqual(self.matches(("department", "like", "%Manu%"), either[1]), ["ann", "bob", "cat"])
		self.assertEqual(self.matches(("department", "is", "not set"), either[0]), ["ann", "eve"])

	def test_another_field_must_match_too_in_any_order(self):
		owner = ("designation", "=", "Owner")
		one, two = ("department", "=", "Manufacturing"), ("department", "=", "Education")
		for filters in ((one, two, owner), (owner, one, two), (one, owner, two)):
			with self.subTest(filters=filters):
				self.assertEqual(self.matches(*filters), ["ann", "bob"])

	def test_filters_that_exclude_must_all_match(self):
		self.assertEqual(
			self.matches(
				("department", "is", "set"),
				("department", "!=", "Manufacturing"),
				("department", "!=", "Education"),
			),
			["dan"],
		)

	def test_a_row_without_a_value_yet_adds_nobody(self):
		filled = ("department", "=", "Education")
		self.assertEqual(self.matches(filled, ("department", "=", "")), ["bob", "cat"])
		self.assertEqual(self.matches(filled, ("department", "like", "%%")), ["bob", "cat"])

	def test_only_one_field_asked_for_twice(self):
		one, two = [DOCTYPE, "department", "=", "A"], [DOCTYPE, "department", "=", "B"]
		self.assertEqual(combine_filters([one, two]), [one, "or", two])
		self.assertEqual(combine_filters([[*one, False], [*two, False]]), [one, "or", two])
		self.assertEqual(combine_filters([one, [DOCTYPE, "department", "=", ""]]), [one])

	def test_other_filters_stay_as_saved(self):
		for filters in ({"department": "A"}, [], {}, [["department", "=", "A"], ["designation", "=", "B"]]):
			with self.subTest(filters=filters):
				self.assertEqual(combine_filters(filters), filters)

	def test_the_count_needs_permission(self):
		with self.set_user("Guest"), self.assertRaises(frappe.PermissionError):
			api.count_matching_records(DOCTYPE)
