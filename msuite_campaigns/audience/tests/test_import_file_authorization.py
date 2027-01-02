# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Integration tests for H10: audience import file authorization and size/row caps."""

from __future__ import annotations

import uuid
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils.file_manager import save_file

from msuite_campaigns.audience.api.v1 import recipient_list
from msuite_core.services.permissions.roles import CAMPAIGN_MANAGER


def _make_user(role: str, prefix: str) -> str:
	email = f"{prefix}-{uuid.uuid4().hex[:8]}@example.com"
	u = frappe.get_doc(
		{
			"doctype": "User",
			"email": email,
			"first_name": prefix,
			"send_welcome_email": 0,
		}
	).insert(ignore_permissions=True)
	u.add_roles(role)
	return email


class TestImportFileAuthorization(IntegrationTestCase):
	"""Verify private-file authorization and byte/row limits on audience import."""

	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		frappe.set_user("Administrator")
		cls.user_a = _make_user(CAMPAIGN_MANAGER, "imp-a")
		cls.user_b = _make_user(CAMPAIGN_MANAGER, "imp-b")

	@classmethod
	def tearDownClass(cls):
		frappe.set_user("Administrator")
		for email in (cls.user_b, cls.user_a):
			if frappe.db.exists("User", email):
				frappe.delete_doc("User", email, force=True, ignore_permissions=True)
		super().tearDownClass()

	def setUp(self):
		super().setUp()
		self.created_docs: list[tuple[str, str]] = []

		self.csv_body_a = b"Mobile,Full Name\n+919876543210,Secret Alice\n"
		frappe.set_user(self.user_a)
		self.file_a = save_file(
			fname=f"secret_a_{uuid.uuid4().hex[:6]}.csv",
			content=self.csv_body_a,
			dt=None,
			dn=None,
			is_private=1,
		)
		self.created_docs.append(("File", self.file_a.name))

		self.csv_body_b = b"Mobile,Full Name\n+919876500001,Bob Contact\n"
		frappe.set_user(self.user_b)
		self.file_b = save_file(
			fname=f"own_b_{uuid.uuid4().hex[:6]}.csv",
			content=self.csv_body_b,
			dt=None,
			dn=None,
			is_private=1,
		)
		self.created_docs.append(("File", self.file_b.name))

	def tearDown(self):
		frappe.set_user("Administrator")
		for dt, name in reversed(self.created_docs):
			if frappe.db.exists(dt, name):
				frappe.delete_doc(dt, name, force=True, ignore_permissions=True)
		super().tearDown()

	def test_user_b_denied_on_user_a_private_file(self):
		"""User B cannot preview or parse User A's private file."""
		frappe.set_user(self.user_b)
		with self.assertRaises(frappe.PermissionError) as ctx_prev:
			recipient_list.preview_file(self.file_a.file_url)
		self.assertNotIn("Secret Alice", str(ctx_prev.exception))

		with self.assertRaises(frappe.PermissionError) as ctx_parse:
			recipient_list.parse_file_rows(self.file_a.file_url)
		self.assertNotIn("Secret Alice", str(ctx_parse.exception))

	def test_owners_can_preview_and_parse_own_private_files(self):
		"""Both User A and User B can preview and parse their own private files."""
		frappe.set_user(self.user_a)
		prev_a = recipient_list.preview_file(self.file_a.file_url)
		self.assertEqual(prev_a["total_rows"], 1)
		rows_a = recipient_list.parse_file_rows(self.file_a.file_url)
		self.assertEqual(len(rows_a), 1)
		self.assertEqual(rows_a[0]["full_name"], "Secret Alice")

		frappe.set_user(self.user_b)
		prev_b = recipient_list.preview_file(self.file_b.file_url)
		self.assertEqual(prev_b["total_rows"], 1)
		rows_b = recipient_list.parse_file_rows(self.file_b.file_url)
		self.assertEqual(len(rows_b), 1)
		self.assertEqual(rows_b[0]["full_name"], "Bob Contact")

	def test_shared_private_file_allowed_for_recipient(self):
		"""A private file explicitly shared via DocShare with User B can be imported by User B."""
		frappe.set_user(self.user_a)
		frappe.share.add("File", self.file_a.name, self.user_b, read=1, flags={"ignore_share_permission": True})

		frappe.set_user(self.user_b)
		prev = recipient_list.preview_file(self.file_a.file_url)
		self.assertEqual(prev["total_rows"], 1)
		rows = recipient_list.parse_file_rows(self.file_a.file_url)
		self.assertEqual(len(rows), 1)
		self.assertEqual(rows[0]["full_name"], "Secret Alice")

	def test_oversize_file_boundary(self):
		"""Files at AUDIENCE_IMPORT_MAX_BYTES succeed; 1 byte over is rejected."""
		frappe.set_user(self.user_b)
		exact_len = len(self.csv_body_b)

		with patch.dict(frappe.conf, {"audience_import_max_bytes": exact_len}):
			prev = recipient_list.preview_file(self.file_b.file_url)
			self.assertEqual(prev["total_rows"], 1)

		with patch.dict(frappe.conf, {"audience_import_max_bytes": exact_len - 1}):
			with self.assertRaises(frappe.ValidationError):
				recipient_list.preview_file(self.file_b.file_url)
			with self.assertRaises(frappe.ValidationError):
				recipient_list.parse_file_rows(self.file_b.file_url)

	def test_row_cap_boundary(self):
		"""Parsing stops at AUDIENCE_IMPORT_MAX_ROWS (exact succeeds, one over stops at cap)."""
		frappe.set_user(self.user_b)
		three_row_csv = (
			b"Mobile,Full Name\n"
			b"+919876500001,Row One\n"
			b"+919876500002,Row Two\n"
			b"+919876500003,Row Three\n"
		)
		file_3 = save_file(
			fname=f"rows_b_{uuid.uuid4().hex[:6]}.csv",
			content=three_row_csv,
			dt=None,
			dn=None,
			is_private=1,
		)
		self.created_docs.append(("File", file_3.name))

		with patch.dict(frappe.conf, {"audience_import_max_rows": 3}):
			rows_exact = recipient_list.parse_file_rows(file_3.file_url)
			self.assertEqual(len(rows_exact), 3)

		with patch.dict(frappe.conf, {"audience_import_max_rows": 2}):
			prev_capped = recipient_list.preview_file(file_3.file_url)
			self.assertEqual(prev_capped["total_rows"], 2)
			rows_capped = recipient_list.parse_file_rows(file_3.file_url)
			self.assertEqual(len(rows_capped), 2)
			self.assertEqual([r["full_name"] for r in rows_capped], ["Row One", "Row Two"])
