# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Phase 3 Round 1 tests for M10: atomic campaign cascade deletion with savepoints."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests.classes.integration_test_case import IntegrationTestCase

from msuite_campaigns.audience.api.v1.audience import bulk_delete_broadcasts

PREFIX = "TEST-P3-M10-"


class TestPhase3CampaignDelete(IntegrationTestCase):
	"""Verify savepoint rollback and failed list in bulk_delete_broadcasts (M10)."""

	def setUp(self):
		super().setUp()
		self.created_campaigns: list[str] = []
		self.created_posts: list[str] = []

	def tearDown(self):
		for post_name in self.created_posts:
			if frappe.db.exists("Social Post", post_name):
				frappe.delete_doc("Social Post", post_name, force=True, ignore_permissions=True)
		for camp_name in self.created_campaigns:
			if frappe.db.exists("Marketing Campaign", camp_name):
				frappe.delete_doc("Marketing Campaign", camp_name, force=True, ignore_permissions=True)
		frappe.db.commit()
		super().tearDown()

	def _make_campaign(self, suffix: str) -> str:
		doc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"{PREFIX}{suffix}",
				"status": "Draft",
				"start_date": frappe.utils.now_datetime(),
				"end_date": frappe.utils.add_days(frappe.utils.now_datetime(), 7),
			}
		).insert(ignore_permissions=True)
		self.created_campaigns.append(doc.name)
		return doc.name

	def _make_social_post(self, campaign_name: str, suffix: str) -> str:
		doc = frappe.get_doc(
			{
				"doctype": "Social Post",
				"title": f"{PREFIX}Post-{suffix}",
				"status": "Draft",
				"post_type": "Text Post",
				"campaign": campaign_name,
			}
		).insert(ignore_permissions=True)
		self.created_posts.append(doc.name)
		return doc.name

	def test_child_failure_rolls_back_parent_and_children_and_reports_failed(self):
		"""When deleting a second child fails, the first child and parent campaign are rolled back."""
		camp = self._make_campaign("A")
		post1 = self._make_social_post(camp, "1")
		post2 = self._make_social_post(camp, "2")
		frappe.db.commit()

		real_delete_doc = frappe.delete_doc

		def selective_delete(doctype, name=None, **kwargs):
			if doctype == "Social Post" and name == post2:
				raise RuntimeError("child delete blocked")
			return real_delete_doc(doctype, name, **kwargs)

		with (
			patch("frappe.has_permission", return_value=True),
			patch("frappe.delete_doc", side_effect=selective_delete),
		):
			res = bulk_delete_broadcasts(json.dumps([{"doctype": "Marketing Campaign", "name": camp}]))

		self.assertEqual(res["deleted"], 0)
		self.assertEqual(res["denied"], 0)
		self.assertIn("failed", res)
		self.assertEqual(len(res["failed"]), 1)
		self.assertEqual(res["failed"][0]["name"], camp)
		self.assertIn("child delete blocked", res["failed"][0]["reason"])
		# Both the parent and the already-deleted first child must still exist
		self.assertTrue(frappe.db.exists("Marketing Campaign", camp))
		self.assertTrue(frappe.db.exists("Social Post", post1))
		self.assertTrue(frappe.db.exists("Social Post", post2))

	def test_second_campaign_still_deletes_when_first_fails(self):
		"""A failure on one campaign rolls back only that campaign; subsequent campaigns still delete."""
		camp1 = self._make_campaign("B1")
		post1 = self._make_social_post(camp1, "B1")
		camp2 = self._make_campaign("B2")
		post2 = self._make_social_post(camp2, "B2")
		frappe.db.commit()

		real_delete_doc = frappe.delete_doc

		def selective_delete(doctype, name=None, **kwargs):
			if doctype == "Social Post" and name == post1:
				raise RuntimeError("boom on B1")
			return real_delete_doc(doctype, name, **kwargs)

		with (
			patch("frappe.has_permission", return_value=True),
			patch("frappe.delete_doc", side_effect=selective_delete),
		):
			res = bulk_delete_broadcasts(
				json.dumps(
					[
						{"doctype": "Marketing Campaign", "name": camp1},
						{"doctype": "Marketing Campaign", "name": camp2},
					]
				)
			)

		self.assertEqual(res["deleted"], 1)
		self.assertEqual(len(res["failed"]), 1)
		self.assertEqual(res["failed"][0]["name"], camp1)
		self.assertTrue(frappe.db.exists("Marketing Campaign", camp1))
		self.assertTrue(frappe.db.exists("Social Post", post1))
		self.assertFalse(frappe.db.exists("Marketing Campaign", camp2))
		self.assertFalse(frappe.db.exists("Social Post", post2))

	def test_empty_items_returns_zero_counts_and_empty_failed(self):
		"""Empty items list returns zero counts and an empty failed list."""
		res = bulk_delete_broadcasts("[]")
		self.assertEqual(res, {"ok": True, "deleted": 0, "denied": 0, "failed": []})
