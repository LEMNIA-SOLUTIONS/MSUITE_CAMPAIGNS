# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Phase 3 Round 2 tests for msuite_campaigns bounds (M11, M28)."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1 import audience as audience_api
from msuite_campaigns.audience.api.v1 import recipient_list as rl_api
from msuite_core.constants import API_LIST_MAX_PAGE_LENGTH_DEFAULT, BULK_DELETE_MAX_ITEMS_CONF


class TestPhase3Round2CampaignBounds(IntegrationTestCase):
	"""TDD tests for M11 (audience list/bulk-delete) and M28 (fetch_doctype_contacts)."""

	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")

	def test_list_audiences_limit_matrix(self) -> None:
		"""list_audiences clamps limit across bad/edge values without raising or scanning unbounded."""
		cases = [
			(None, 100),
			("", 100),
			("abc", 100),
			(-5, 100),
			(0, 100),
			(1.9, 100),
			("30", 30),
			(API_LIST_MAX_PAGE_LENGTH_DEFAULT, API_LIST_MAX_PAGE_LENGTH_DEFAULT),
			(API_LIST_MAX_PAGE_LENGTH_DEFAULT + 1, API_LIST_MAX_PAGE_LENGTH_DEFAULT),
			(10**12, API_LIST_MAX_PAGE_LENGTH_DEFAULT),
		]
		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.has_permission", return_value=True),
		):
			for raw_limit, expected_limit in cases:
				with self.subTest(raw_limit=raw_limit):
					with patch("frappe.get_list", return_value=[]) as mock_get_list:
						audience_api.list_audiences(limit=raw_limit)
						aud_calls = [c for c in mock_get_list.call_args_list if c.args and c.args[0] == "Audience"]
						self.assertEqual(len(aud_calls), 1)
						self.assertEqual(aud_calls[0].kwargs.get("limit"), expected_limit)

	def test_bulk_delete_audiences_enforces_max_items(self) -> None:
		"""bulk_delete_audiences allows 100 items and refuses 101 before deleting anything."""
		ok_names = json.dumps([f"AUD-{i}" for i in range(100)])
		too_many = json.dumps([f"AUD-{i}" for i in range(101)])

		with (
			patch("frappe.db.exists", return_value=False),
			patch("frappe.delete_doc") as mock_del,
		):
			res = audience_api.bulk_delete_audiences(ok_names)
			self.assertEqual(res.get("deleted"), 0)
			mock_del.assert_not_called()

		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.delete_doc") as mock_del,
		):
			with self.assertRaises(frappe.ValidationError):
				audience_api.bulk_delete_audiences(too_many)
			mock_del.assert_not_called()

	def test_bulk_delete_broadcasts_enforces_max_items(self) -> None:
		"""bulk_delete_broadcasts allows 100 items and refuses 101 before deleting anything."""
		ok_items = json.dumps([f"BC-{i}" for i in range(100)])
		too_many = json.dumps([f"BC-{i}" for i in range(101)])

		with (
			patch("frappe.db.exists", return_value=False),
			patch("frappe.db.savepoint") as mock_sp,
		):
			res = audience_api.bulk_delete_broadcasts(ok_items)
			self.assertTrue(res.get("ok"))
			mock_sp.assert_not_called()

		with patch("frappe.db.savepoint") as mock_sp:
			with self.assertRaises(frappe.ValidationError):
				audience_api.bulk_delete_broadcasts(too_many)
			mock_sp.assert_not_called()

		# Site config override is respected
		with patch.dict(frappe.conf, {BULK_DELETE_MAX_ITEMS_CONF: 2}):
			with patch("frappe.db.savepoint") as mock_sp:
				with self.assertRaises(frappe.ValidationError):
					audience_api.bulk_delete_broadcasts(json.dumps(["A", "B", "C"]))
				mock_sp.assert_not_called()

	def test_fetch_doctype_contacts_limit_matrix_and_truncation(self) -> None:
		"""fetch_doctype_contacts clamps limits to MAX_LIST_LIMIT, queries limit+1, returns {rows, truncated}."""
		max_limit = rl_api.MAX_LIST_LIMIT
		cases = [
			(None, max_limit),
			("", max_limit),
			("abc", max_limit),
			(-5, max_limit),
			(0, max_limit),
			(1.9, max_limit),
			("30", 30),
			(max_limit, max_limit),
			(max_limit + 1, max_limit),
			(10**12, max_limit),
		]
		for raw_limit, expected_limit in cases:
			with self.subTest(raw_limit=raw_limit):
				with patch("frappe.get_list", return_value=[]) as mock_get_list:
					res = rl_api.fetch_doctype_contacts("Contact", limit=raw_limit)
					self.assertEqual(res, {"rows": [], "truncated": False})
					contact_calls = [c for c in mock_get_list.call_args_list if c.args and c.args[0] == "Contact"]
					self.assertTrue(contact_calls)
					self.assertEqual(contact_calls[-1].kwargs.get("limit"), expected_limit + 1)

	def test_fetch_doctype_contacts_truncated_true_and_false(self) -> None:
		"""1001 matching rows returns 1000 rows with truncated=True; 3 rows returns truncated=False."""
		rows_1001 = [{"name": f"C-{i}", "mobile_no": f"900000{i:04d}"} for i in range(1001)]
		with patch(
			"frappe.get_list",
			side_effect=lambda dt, **kw: rows_1001 if dt == "Contact" else [],
		):
			res = rl_api.fetch_doctype_contacts("Contact", phone_field="mobile_no", limit=0)
			self.assertEqual(len(res["rows"]), 1000)
			self.assertTrue(res["truncated"])

		rows_3 = [{"name": f"C-{i}", "mobile_no": f"900000{i:04d}"} for i in range(3)]
		with patch(
			"frappe.get_list",
			side_effect=lambda dt, **kw: rows_3 if dt == "Contact" else [],
		):
			res = rl_api.fetch_doctype_contacts("Contact", phone_field="mobile_no", limit=0)
			self.assertEqual(len(res["rows"]), 3)
			self.assertFalse(res["truncated"])


class TestLegacyFetchDoctypeMembersBounded(IntegrationTestCase):
	"""The legacy ``audience.fetch_doctype_members`` shares the bounds of ``fetch_doctype_contacts``."""

	def test_delegates_and_returns_plain_list(self):
		from unittest.mock import patch

		from msuite_campaigns.audience.api.v1 import audience

		rows = [{"full_name": "A", "raw_phone": "", "raw_email": "", "recipient_data": "{}"}]
		with patch(
			"msuite_campaigns.audience.api.v1.recipient_list.fetch_doctype_contacts",
			return_value={"rows": rows, "truncated": True},
		) as mocked:
			out = audience.fetch_doctype_members("Contact", limit=10**12)
		self.assertEqual(out, rows)
		self.assertEqual(mocked.call_args.kwargs["limit"], 10**12)
