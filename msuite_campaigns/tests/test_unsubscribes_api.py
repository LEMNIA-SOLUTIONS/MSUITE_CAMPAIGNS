# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

import json
from types import SimpleNamespace

import frappe
from frappe.handler import is_valid_http_method
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.unsubscribes import (
	delete_unsubscribes,
	get_unsubscribe,
	get_unsubscribes,
	save_unsubscribe,
)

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

	def _global(self, email, reference=("User", "Administrator")):
		return frappe.get_doc(
			{
				"doctype": "Email Unsubscribe",
				"email": email,
				"global_unsubscribe": 1,
				"reference_doctype": reference[0] if reference else None,
				"reference_name": reference[1] if reference else None,
			}
		).insert(ignore_permissions=True)

	def test_save_changes_fields(self):
		doc = self._global("save-edit@example.com")
		res = save_unsubscribe(doc.name, {"email": "save-edit2@example.com"})
		self.assertEqual(res["name"], doc.name)
		self.assertEqual(frappe.db.get_value("Email Unsubscribe", doc.name, "email"), "save-edit2@example.com")

	def test_unticking_global_keeps_only_the_reference_and_clears_contact_opt_out(self):
		email = "save-untick@example.com"
		doc = self._global(email)
		contact = frappe.get_doc(
			{"doctype": "Contact", "first_name": "Untick", "email_ids": [{"email_id": email, "is_primary": 1}]}
		).insert(ignore_permissions=True)
		frappe.db.set_value("Contact", contact.name, "unsubscribed", 1)

		res = save_unsubscribe(doc.name, {"global_unsubscribe": 0})

		self.assertNotEqual(res["name"], doc.name)
		self.assertFalse(frappe.db.exists("Email Unsubscribe", doc.name))
		new = frappe.get_doc("Email Unsubscribe", res["name"])
		self.assertEqual((new.email, new.global_unsubscribe), (email, 0))
		self.assertEqual((new.reference_doctype, new.reference_name), ("User", "Administrator"))
		self.assertEqual(frappe.db.get_value("Contact", contact.name, "unsubscribed"), 0)

	def test_unticking_without_a_reference_is_refused(self):
		doc = self._global("save-noref@example.com", reference=None)
		with self.assertRaises(frappe.ValidationError):
			save_unsubscribe(doc.name, {"global_unsubscribe": 0})
		self.assertTrue(frappe.db.get_value("Email Unsubscribe", doc.name, "global_unsubscribe"))

	def test_broadcast_filter_matches_title_or_id(self):
		broadcast = frappe.get_doc(
			{"doctype": "Broadcast", "title": "Filter Target Title"}
		).insert(ignore_permissions=True, ignore_mandatory=True, ignore_links=True)
		doc = self._global("bfilter@example.com")
		frappe.db.set_value("Email Unsubscribe", doc.name, "source_broadcast", broadcast.name)
		for term in ("Target Title", broadcast.name):
			names = [r["name"] for r in get_unsubscribes(broadcast=term)["rows"]]
			self.assertIn(doc.name, names)
		self.assertNotIn(doc.name, [r["name"] for r in get_unsubscribes(broadcast="no such broadcast")["rows"]])

	def test_delete_resubscribes_and_clears_contact_opt_out(self):
		email = "bulk-delete@example.com"
		doc = self._global(email)
		contact = frappe.get_doc(
			{"doctype": "Contact", "first_name": "Bulk", "email_ids": [{"email_id": email, "is_primary": 1}]}
		).insert(ignore_permissions=True)
		frappe.db.set_value("Contact", contact.name, "unsubscribed", 1)

		res = delete_unsubscribes([doc.name])

		self.assertEqual(res, {"deleted": [doc.name], "failed": []})
		self.assertFalse(frappe.db.exists("Email Unsubscribe", {"email": email}))
		self.assertEqual(frappe.db.get_value("Contact", contact.name, "unsubscribed"), 0)

	def test_delete_reports_records_the_user_may_not_delete(self):
		doc = self._global("bulk-denied@example.com")
		from unittest.mock import patch

		with patch("frappe.has_permission", return_value=False):
			res = delete_unsubscribes([doc.name])
		self.assertEqual([f["name"] for f in res["failed"]], [doc.name])
		self.assertTrue(frappe.db.exists("Email Unsubscribe", doc.name))

	def test_quick_filters_match_by_field(self):
		doc = self._global("qf-match@example.com")
		frappe.db.set_value("Email Unsubscribe", doc.name, "reference_name", "QF-REF-1")
		names = lambda f: [r["name"] for r in get_unsubscribes(filters=json.dumps(f))["rows"]]
		self.assertIn(doc.name, names({"email": "qf-match", "reference_name": "QF-REF"}))
		self.assertNotIn(doc.name, names({"email": "qf-match", "reference_name": "OTHER"}))
		# not a field of Email Unsubscribe: ignored, not an error
		self.assertIn(doc.name, names({"email": "qf-match", "no_such_field": "x"}))

	def test_export_writes_the_filtered_rows(self):
		from msuite_campaigns.broadcast.api.v1.unsubscribes import export_unsubscribes

		self._global("export-row@example.com")
		export_unsubscribes(file_format="CSV", filters=json.dumps({"email": "export-row"}))
		content = frappe.response["result"]
		self.assertIn("export-row@example.com", content)
		self.assertIn("Email", content.splitlines()[0])

	def test_export_of_selected_rows_only(self):
		from msuite_campaigns.broadcast.api.v1.unsubscribes import export_unsubscribes

		picked = self._global("export-picked@example.com")
		self._global("export-not-picked@example.com")
		export_unsubscribes(file_format="CSV", names=json.dumps([picked.name]))
		content = frappe.response["result"]
		self.assertIn("export-picked@example.com", content)
		self.assertNotIn("export-not-picked@example.com", content)

	def test_save_unsubscribe_requires_post(self):
		"""Verify save_unsubscribe is whitelisted for POST only and rejects GET via Frappe's check.

		Params:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If GET is accepted, POST is rejected, or allowed methods differ from ('POST',).

		Side effects:
			Temporarily replaces frappe.local.request and restores it in a finally block.
		"""
		self.assertIn(save_unsubscribe, frappe.whitelisted)
		self.assertEqual(
			frappe.allowed_http_methods_for_whitelisted_func.get(save_unsubscribe),
			("POST",),
		)

		missing = object()
		prev_request = getattr(frappe.local, "request", missing)
		try:
			frappe.local.request = SimpleNamespace(method="GET")
			with self.assertRaises(frappe.PermissionError):
				is_valid_http_method(save_unsubscribe)

			frappe.local.request = SimpleNamespace(method="POST")
			is_valid_http_method(save_unsubscribe)
		finally:
			if prev_request is missing:
				if hasattr(frappe.local, "request"):
					del frappe.local.request
			else:
				frappe.local.request = prev_request
