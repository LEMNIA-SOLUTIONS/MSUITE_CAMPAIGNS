# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

import json

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.crm_ext import get_list_quick_filters


class TestListQuickFilters(IntegrationTestCase):
	def setUp(self):
		if not frappe.db.exists("DocType", "CRM Global Settings"):
			self.skipTest("CRM is not installed")
		frappe.set_user("Administrator")

	def test_not_customized_returns_no_fields(self):
		frappe.db.delete("CRM Global Settings", {"dt": "Recipient List", "type": "Quick Filters"})
		self.assertEqual(get_list_quick_filters("Recipient List"), {"customized": False, "filters": []})

	def test_customized_returns_the_saved_fields(self):
		frappe.db.delete("CRM Global Settings", {"dt": "Recipient List", "type": "Quick Filters"})
		frappe.get_doc(
			{"doctype": "CRM Global Settings", "dt": "Recipient List", "type": "Quick Filters", "json": json.dumps(["source"])}
		).insert(ignore_permissions=True)
		res = get_list_quick_filters("Recipient List")
		self.assertTrue(res["customized"])
		self.assertEqual([f["fieldname"] for f in res["filters"]], ["source"])

	def test_other_doctypes_are_refused(self):
		with self.assertRaises(frappe.ValidationError):
			get_list_quick_filters("User")
