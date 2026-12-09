# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Permission and User Permission tests for campaign composer list and save endpoints."""

from __future__ import annotations

import json
from unittest.mock import patch
from uuid import uuid4

import frappe
from frappe.model.document import Document
from frappe.custom.doctype.property_setter.property_setter import make_property_setter
from frappe.permissions import add_user_permission
from frappe.tests import IntegrationTestCase

from msuite_campaigns.campaign.api.v1.composer import (
	bulk_update_campaign_status,
	count_marketing_campaigns,
	list_marketing_campaigns,
	save_campaign,
)
from msuite_core.constants import API_LIST_MAX_PAGE_LENGTH_DEFAULT
from msuite_core.services.permissions.roles import CAMPAIGN_MANAGER, CAMPAIGN_USER

_ADMIN_USER = "Administrator"
_CAMPAIGN_DOCTYPE = "Marketing Campaign"
_RESTRICTED_FIELD = "goal"
_RESTRICTED_PERMLEVEL = 1
_OVERSIZE_LIMIT = 9999


def _create_user(roles: tuple[str, ...], label: str) -> str:
	"""Create an enabled System User with exact roles, bypassing throttle.

	Args:
		roles: Role names to assign to the user.
		label: Short label for the test email address.

	Returns:
		str: Email address (name) of the created User document.

	Raises:
		None.

	Side effects:
		Inserts a User document into the database with ``ignore_permissions=True``.
	"""
	email = f"comp-perm-{label}-{uuid4().hex[:8]}@example.com"
	prev_user = frappe.session.user
	prev_in_import = frappe.flags.in_import
	frappe.set_user(_ADMIN_USER)
	frappe.flags.in_import = True
	try:
		user_doc = frappe.get_doc(
			{
				"doctype": "User",
				"email": email,
				"first_name": f"CompPerm {label}"[:140],
				"enabled": 1,
				"user_type": "System User",
				"send_welcome_email": 0,
			}
		)
		for role in roles:
			user_doc.append("roles", {"role": role})
		user_doc.insert(ignore_permissions=True)

		allowed = set(roles) | {"Desk User"}
		if any(r.role not in allowed for r in user_doc.roles):
			user_doc.roles = [r for r in user_doc.roles if r.role in allowed]
			user_doc.save(ignore_permissions=True)
	finally:
		frappe.flags.in_import = prev_in_import
		frappe.set_user(prev_user)
	return email


def _create_campaign(label: str, status: str = "Draft") -> str:
	"""Create a Marketing Campaign fixture for permission tests.

	Args:
		label: Prefix for the campaign name.
		status: Initial campaign status.

	Returns:
		str: Document name of the created Marketing Campaign.

	Raises:
		None.

	Side effects:
		Inserts a Marketing Campaign document with ``ignore_permissions=True``.
	"""
	doc = frappe.get_doc(
		{
			"doctype": _CAMPAIGN_DOCTYPE,
			"campaign_name": f"{label}-{uuid4().hex[:8]}",
			"status": status,
			"objective": "Leads",
			"goal": "Secret Goal Value",
			"start_date": frappe.utils.now_datetime(),
			"end_date": frappe.utils.add_days(frappe.utils.now_datetime(), 7),
		}
	).insert(ignore_permissions=True)
	return doc.name


class TestComposerPermissions(IntegrationTestCase):
	"""Verify User Permissions, field-level read gates, and non-bypassing saves in composer.py."""

	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		frappe.set_user(_ADMIN_USER)
		cls.created_users: list[str] = []
		cls.created_campaigns: list[str] = []

		cls.manager_user = _create_user((CAMPAIGN_MANAGER,), "mgr")
		cls.campaign_user = _create_user((CAMPAIGN_USER,), "user")
		cls.no_role_user = _create_user((), "none")
		cls.scoped_user = _create_user((CAMPAIGN_USER,), "scoped-user")
		cls.scoped_manager = _create_user((CAMPAIGN_MANAGER,), "scoped-mgr")
		cls.created_users.extend(
			[
				cls.manager_user,
				cls.campaign_user,
				cls.no_role_user,
				cls.scoped_user,
				cls.scoped_manager,
			]
		)

		cls.mc_allowed = _create_campaign("CompPermAllowed", status="Draft")
		cls.mc_denied = _create_campaign("CompPermDenied", status="Draft")
		cls.created_campaigns.extend([cls.mc_allowed, cls.mc_denied])

		add_user_permission(_CAMPAIGN_DOCTYPE, cls.mc_allowed, cls.scoped_user, ignore_permissions=True)
		add_user_permission(_CAMPAIGN_DOCTYPE, cls.mc_allowed, cls.scoped_manager, ignore_permissions=True)
		frappe.db.commit()

	@classmethod
	def tearDownClass(cls):
		frappe.set_user(_ADMIN_USER)
		for user in cls.created_users:
			for up_name in frappe.get_all(
				"User Permission",
				filters={"user": user, "allow": _CAMPAIGN_DOCTYPE},
				pluck="name",
			):
				frappe.delete_doc("User Permission", up_name, ignore_permissions=True, force=True)
		for name in cls.created_campaigns:
			if frappe.db.exists(_CAMPAIGN_DOCTYPE, name):
				frappe.delete_doc(_CAMPAIGN_DOCTYPE, name, ignore_permissions=True, force=True)
		for user in cls.created_users:
			if frappe.db.exists("User", user):
				frappe.delete_doc("User", user, ignore_permissions=True, force=True)
		frappe.db.commit()
		super().tearDownClass()

	def setUp(self):
		super().setUp()
		frappe.set_user(_ADMIN_USER)

	def tearDown(self):
		frappe.set_user(_ADMIN_USER)
		super().tearDown()

	def test_list_and_count_respect_user_permissions(self):
		"""User with a User Permission on Marketing Campaign sees only permitted rows."""
		frappe.set_user(self.scoped_user)
		rows = list_marketing_campaigns(
			filters=json.dumps([["name", "in", [self.mc_allowed, self.mc_denied]]])
		)
		returned_names = {r["name"] for r in rows}
		self.assertEqual(returned_names, {self.mc_allowed})

		counts = count_marketing_campaigns(
			filters=json.dumps([["name", "in", [self.mc_allowed, self.mc_denied]]])
		)
		self.assertEqual(counts["total"], 1)
		self.assertEqual(counts["by_status"].get("Draft"), 1)

	def test_list_and_count_refuse_no_role_user(self):
		"""User without Marketing Campaign read permission gets PermissionError."""
		frappe.set_user(self.no_role_user)
		with self.assertRaises(frappe.PermissionError):
			list_marketing_campaigns()
		with self.assertRaises(frappe.PermissionError):
			count_marketing_campaigns()

	def test_list_and_count_refuse_unreadable_fields_and_filters(self):
		"""Caller-chosen fields and filters naming a hidden (permlevel>0) field are refused."""
		ps = make_property_setter(
			_CAMPAIGN_DOCTYPE,
			_RESTRICTED_FIELD,
			"permlevel",
			str(_RESTRICTED_PERMLEVEL),
			"Int",
			validate_fields_for_doctype=False,
		)
		frappe.clear_cache(doctype=_CAMPAIGN_DOCTYPE)
		try:
			frappe.set_user(self.campaign_user)
			with self.assertRaises(frappe.PermissionError):
				list_marketing_campaigns(fields=json.dumps(["name", _RESTRICTED_FIELD]))

			with self.assertRaises(frappe.PermissionError):
				list_marketing_campaigns(filters=json.dumps([[_RESTRICTED_FIELD, "=", "Secret Goal Value"]]))

			with self.assertRaises(frappe.PermissionError):
				list_marketing_campaigns(filters=json.dumps({_RESTRICTED_FIELD: "Secret Goal Value"}))

			with self.assertRaises(frappe.PermissionError):
				count_marketing_campaigns(filters=json.dumps([[_RESTRICTED_FIELD, "=", "Secret Goal Value"]]))

			# Permitted fields still work for Campaign User.
			ok_rows = list_marketing_campaigns(
				filters=json.dumps([["name", "=", self.mc_allowed]]),
				fields=json.dumps(["name", "campaign_name"]),
			)
			self.assertEqual(len(ok_rows), 1)
			self.assertEqual(ok_rows[0]["name"], self.mc_allowed)
		finally:
			frappe.set_user(_ADMIN_USER)
			if ps and frappe.db.exists("Property Setter", ps.name):
				frappe.delete_doc("Property Setter", ps.name, ignore_permissions=True, force=True)
			frappe.clear_cache(doctype=_CAMPAIGN_DOCTYPE)

	def test_list_clamps_page_length(self):
		"""list_marketing_campaigns clamps requested limit to API_LIST_MAX_PAGE_LENGTH_DEFAULT."""
		frappe.set_user(self.campaign_user)
		with patch("frappe.get_list", wraps=frappe.get_list) as mock_get_list:
			list_marketing_campaigns(limit=_OVERSIZE_LIMIT)
			mock_get_list.assert_called_once()
			_, kwargs = mock_get_list.call_args
			self.assertEqual(kwargs["limit"], API_LIST_MAX_PAGE_LENGTH_DEFAULT)

	def test_save_campaign_manager_allowed_user_refused(self):
		"""save_campaign works for Campaign Manager without ignore_permissions and refuses Campaign User."""
		frappe.set_user(self.campaign_user)
		with self.assertRaises(frappe.PermissionError):
			save_campaign(
				name="",
				payload=json.dumps(
					{
						"campaign_name": f"DeniedCreate-{uuid4().hex[:6]}",
						"objective": "Leads",
						"start_date": str(frappe.utils.now_datetime()),
						"end_date": str(frappe.utils.add_days(frappe.utils.now_datetime(), 5)),
					}
				),
			)

		original_goal = frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "goal")
		with self.assertRaises(frappe.PermissionError):
			save_campaign(name=self.mc_allowed, payload=json.dumps({"goal": "Tampered"}))
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "goal"), original_goal)

		# Scoped Campaign Manager cannot write a campaign excluded by User Permission.
		frappe.set_user(self.scoped_manager)
		denied_goal = frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_denied, "goal")
		with self.assertRaises(frappe.PermissionError):
			save_campaign(name=self.mc_denied, payload=json.dumps({"goal": "TamperedByScopedMgr"}))
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_denied, "goal"), denied_goal)

		# Unscoped Campaign Manager can create and update without ignore_permissions=True.
		frappe.set_user(self.manager_user)
		created = save_campaign(
			name="",
			payload=json.dumps(
				{
					"campaign_name": f"MgrCreate-{uuid4().hex[:6]}",
					"objective": "Leads",
					"start_date": str(frappe.utils.now_datetime()),
					"end_date": str(frappe.utils.add_days(frappe.utils.now_datetime(), 5)),
				}
			),
		)
		created_name = created["name"]
		self.created_campaigns.append(created_name)
		updated = save_campaign(name=created_name, payload=json.dumps({"goal": "UpdatedByMgr"}))
		self.assertEqual(updated["goal"], "UpdatedByMgr")

	def test_writers_do_not_bypass_permissions(self):
		"""save_campaign and bulk_update_campaign_status save with real permissions (no ignore_permissions).

		Proof 1: a Campaign Manager cannot change a field raised to permlevel 1 (a bypass would let it through).
		Proof 2: no Marketing Campaign ``Document.save`` from either writer passes ``ignore_permissions=True``.
		"""
		ps = make_property_setter(
			_CAMPAIGN_DOCTYPE,
			_RESTRICTED_FIELD,
			"permlevel",
			str(_RESTRICTED_PERMLEVEL),
			"Int",
			validate_fields_for_doctype=False,
		)
		frappe.clear_cache(doctype=_CAMPAIGN_DOCTYPE)
		original_goal = frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, _RESTRICTED_FIELD)
		original_save = Document.save
		save_flags: list[object] = []

		def _spy(doc, *args, **kwargs):
			if doc.doctype == _CAMPAIGN_DOCTYPE:
				save_flags.append(kwargs.get("ignore_permissions"))
			return original_save(doc, *args, **kwargs)

		try:
			frappe.set_user(self.manager_user)
			# Frappe resets a permlevel-1 value the user cannot write instead of raising.
			save_campaign(name=self.mc_allowed, payload=json.dumps({_RESTRICTED_FIELD: "Tampered"}))
			self.assertEqual(
				frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, _RESTRICTED_FIELD), original_goal
			)

			with patch.object(Document, "save", _spy):
				save_campaign(name=self.mc_allowed, payload=json.dumps({"campaign_name": "RenamedByMgr"}))
				bulk_update_campaign_status(names=json.dumps([self.mc_allowed]), status="Active")
			self.assertTrue(save_flags, "writers did not save through Document.save")
			self.assertNotIn(True, save_flags)
		finally:
			frappe.set_user(_ADMIN_USER)
			frappe.db.set_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "status", "Draft")
			if ps and frappe.db.exists("Property Setter", ps.name):
				frappe.delete_doc("Property Setter", ps.name, ignore_permissions=True, force=True)
			frappe.clear_cache(doctype=_CAMPAIGN_DOCTYPE)
			frappe.db.commit()

	def test_bulk_update_campaign_status_permissions_and_reporting(self):
		"""bulk_update_campaign_status refuses Campaign User, respects User Permissions, and updates for Manager."""
		# Campaign User: all items fail, no row modified.
		frappe.set_user(self.campaign_user)
		res_user = bulk_update_campaign_status(
			names=json.dumps([self.mc_allowed, self.mc_denied]),
			status="Active",
		)
		self.assertEqual(len(res_user), 2)
		self.assertTrue(all(not r["success"] for r in res_user))
		self.assertEqual([r["name"] for r in res_user], [self.mc_allowed, self.mc_denied])
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "status"), "Draft")
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_denied, "status"), "Draft")

		# Scoped Campaign Manager: permitted row succeeds, excluded row fails and stays Draft.
		frappe.set_user(self.scoped_manager)
		res_scoped = bulk_update_campaign_status(
			names=json.dumps([self.mc_allowed, self.mc_denied]),
			status="Active",
		)
		by_name = {r["name"]: r for r in res_scoped}
		self.assertTrue(by_name[self.mc_allowed]["success"])
		self.assertFalse(by_name[self.mc_denied]["success"])
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "status"), "Active")
		self.assertEqual(frappe.db.get_value(_CAMPAIGN_DOCTYPE, self.mc_denied, "status"), "Draft")

		# Reset mc_allowed back to Draft for clean state.
		frappe.set_user(_ADMIN_USER)
		frappe.db.set_value(_CAMPAIGN_DOCTYPE, self.mc_allowed, "status", "Draft")
		frappe.db.commit()
