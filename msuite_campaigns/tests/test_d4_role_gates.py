"""D4 role-gate tests for msuite_campaigns."""

from __future__ import annotations

import uuid
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.permissions import has_permission, recipient_has_permission
from msuite_core.services.permissions.roles import (
	ADMIN,
	CAMPAIGN_MANAGER,
	CAMPAIGN_USER,
	WA_MANAGER,
	WA_USER,
)


def _make_user(prefix: str, roles: list[str]) -> str:
	email = f"{prefix}-{uuid.uuid4().hex[:8]}@example.com"
	doc = frappe.get_doc(
		{
			"doctype": "User",
			"email": email,
			"first_name": prefix,
			"enabled": 1,
			"user_type": "System User",
			"roles": [{"role": r} for r in roles],
		}
	)
	doc.insert(ignore_permissions=True)
	return email


class TestD4RoleGatesCampaigns(IntegrationTestCase):
	"""Verify Broadcast & Broadcast Recipient permission hooks enforce Manager-only writes."""

	def setUp(self):
		super().setUp()
		self.created_users: list[str] = []
		self.wa_mgr = _make_user("d4-wa-mgr", [WA_MANAGER])
		self.wa_user = _make_user("d4-wa-usr", [WA_USER])
		self.camp_mgr = _make_user("d4-camp-mgr", [CAMPAIGN_MANAGER])
		self.camp_user = _make_user("d4-camp-usr", [CAMPAIGN_USER])
		self.admin_user = _make_user("d4-admin", [ADMIN])
		self.no_role_user = _make_user("d4-norole", [])
		self.created_users.extend(
			[self.wa_mgr, self.wa_user, self.camp_mgr, self.camp_user, self.admin_user, self.no_role_user]
		)

	def tearDown(self):
		frappe.set_user("Administrator")
		for email in self.created_users:
			if frappe.db.exists("User", email):
				frappe.delete_doc("User", email, force=True, ignore_permissions=True)
		super().tearDown()

	def test_broadcast_has_permission_write_requires_manager(self):
		doc = frappe._dict({"doctype": "Broadcast", "channels": [frappe._dict({"channel": "WhatsApp"})]})
		for ptype in ("create", "write", "delete", "submit", "cancel"):
			self.assertTrue(has_permission(doc, ptype, user=self.wa_mgr), f"{ptype} failed for WA Manager")
			self.assertTrue(has_permission(doc, ptype, user=self.camp_mgr), f"{ptype} failed for Campaign Manager")
			self.assertTrue(has_permission(doc, ptype, user=self.admin_user), f"{ptype} failed for MSuite Admin")
			self.assertFalse(has_permission(doc, ptype, user=self.wa_user), f"{ptype} allowed for WA User")
			self.assertFalse(has_permission(doc, ptype, user=self.camp_user), f"{ptype} allowed for Campaign User")
			self.assertFalse(has_permission(doc, ptype, user=self.no_role_user), f"{ptype} allowed for no-role")

		self.assertTrue(has_permission(doc, "read", user=self.wa_user))
		self.assertTrue(has_permission(doc, "read", user=self.camp_user))
		self.assertFalse(has_permission(doc, "read", user=self.no_role_user))

	def test_broadcast_recipient_has_permission_write_requires_manager(self):
		doc = frappe._dict({"doctype": "Broadcast Recipient", "channel": "WhatsApp"})
		for ptype in ("create", "write", "delete"):
			self.assertTrue(
				recipient_has_permission(doc, ptype, user=self.wa_mgr), f"{ptype} failed for WA Manager"
			)
			self.assertTrue(
				recipient_has_permission(doc, ptype, user=self.camp_mgr), f"{ptype} failed for Campaign Manager"
			)
			self.assertTrue(
				recipient_has_permission(doc, ptype, user=self.admin_user), f"{ptype} failed for MSuite Admin"
			)
			self.assertFalse(
				recipient_has_permission(doc, ptype, user=self.wa_user), f"{ptype} allowed for WA User"
			)
			self.assertFalse(
				recipient_has_permission(doc, ptype, user=self.camp_user), f"{ptype} allowed for Campaign User"
			)
			self.assertFalse(
				recipient_has_permission(doc, ptype, user=self.no_role_user), f"{ptype} allowed for no-role"
			)

		self.assertTrue(recipient_has_permission(doc, "read", user=self.wa_user))
		self.assertTrue(recipient_has_permission(doc, "read", user=self.camp_user))
		self.assertFalse(recipient_has_permission(doc, "read", user=self.no_role_user))
