# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.unsubscribes import get_unsubscribe, get_unsubscribes

EMAIL = "unsub-list-test@example.com"


class TestUnsubscribesApi(IntegrationTestCase):
	def setUp(self):
		frappe.set_user("Administrator")
		if not frappe.db.exists("Email Unsubscribe", {"email": EMAIL}):
			frappe.get_doc({"doctype": "Email Unsubscribe", "email": EMAIL, "global_unsubscribe": 1}).insert(
				ignore_permissions=True
			)

	def tearDown(self):
		frappe.set_user("Administrator")

	def test_search_finds_the_address_and_counts_it(self):
		res = get_unsubscribes(search="unsub-list-test")
		self.assertEqual(res["total"], 1)
		self.assertEqual(res["rows"][0]["email"], EMAIL)
		self.assertTrue(res["rows"][0]["unsubscribed_at"])

	def test_page_length_is_capped(self):
		res = get_unsubscribes(length=100000)
		self.assertLessEqual(len(res["rows"]), 100)

	def test_needs_broadcast_read_permission(self):
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			get_unsubscribes()

	def test_one_record_has_its_details(self):
		name = frappe.db.get_value("Email Unsubscribe", {"email": EMAIL})
		res = get_unsubscribe(name)
		self.assertEqual(res["email"], EMAIL)
		self.assertEqual(res["global_unsubscribe"], 1)
		self.assertTrue(res["unsubscribed_at"])
		self.assertIsNone(res["source_broadcast"])
		# Administrator may change and delete Email Unsubscribe records
		self.assertTrue(res["can_edit"])
		self.assertTrue(res["can_delete"])

	def test_one_record_needs_broadcast_read_permission(self):
		name = frappe.db.get_value("Email Unsubscribe", {"email": EMAIL})
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			get_unsubscribe(name)
