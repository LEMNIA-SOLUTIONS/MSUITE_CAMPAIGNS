# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Permission tests for campaign, broadcast, import, dispatch, and audience actions (D2 T1)."""

from __future__ import annotations

import json
import uuid
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1.audience import list_audiences
from msuite_campaigns.broadcast.api.v1.broadcast import launch_ai_call_broadcast
from msuite_campaigns.campaign.api.bulk_import import import_csv_to_campaign
from msuite_campaigns.campaign.api.v1.calendar import reschedule_event
from msuite_campaigns.campaign.api.v1.composer import (
	bulk_delete_campaigns,
	bulk_duplicate_campaigns,
	delete_campaign,
	duplicate_campaign,
)
from msuite_campaigns.dispatch.api.v1.campaign import launch as dispatch_launch
from msuite_core.services.permissions.roles import (
	ADMIN,
	AI_CALLING_USER,
	CAMPAIGN_MANAGER,
	VIEWER,
	WA_MANAGER,
)


def _uid(prefix: str) -> str:
	return f"{prefix}-{uuid.uuid4().hex[:8]}"


def _create_user(roles: tuple[str, ...], label: str) -> str:
	"""Create an enabled System User with exact roles, bypassing user-creation throttle."""
	email = f"perm-{label}-{uuid.uuid4().hex[:8]}@example.com"
	prev_user = frappe.session.user
	prev_in_import = frappe.flags.in_import
	frappe.set_user("Administrator")
	frappe.flags.in_import = True
	try:
		user_doc = frappe.get_doc(
			{
				"doctype": "User",
				"email": email,
				"first_name": f"Perm {label}"[:140],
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


def _deny_permission(real_has_permission, blocked_doctype: str, blocked_ptype: str):
	"""Return a has_permission wrapper that denies one (doctype, ptype) and delegates the rest."""

	def _wrapper(doctype, ptype="read", doc=None, user=None, throw=False, *args, **kwargs):
		if doctype == blocked_doctype and ptype == blocked_ptype:
			if throw:
				frappe.throw(
					f"No {ptype} permission for {doctype}",
					frappe.PermissionError,
				)
			return False
		return real_has_permission(doctype, ptype=ptype, doc=doc, user=user, throw=throw, *args, **kwargs)

	return _wrapper


class TestCampaignActionPermissions(IntegrationTestCase):
	"""Verify action-level permission checks across msuite_campaigns endpoints."""

	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		frappe.set_user("Administrator")
		cls.created_users: list[str] = []

		cls.viewer_user = _create_user((VIEWER,), "viewer")
		cls.campaign_user = _create_user((CAMPAIGN_MANAGER,), "campaign-mgr")
		cls.wa_user = _create_user((WA_MANAGER,), "wa-mgr")
		cls.ai_wa_user = _create_user((WA_MANAGER, AI_CALLING_USER), "ai-wa-mgr")
		cls.admin_user = _create_user((ADMIN,), "admin")
		cls.no_role_user = _create_user((), "no-role")

		cls.created_users.extend(
			[
				cls.viewer_user,
				cls.campaign_user,
				cls.wa_user,
				cls.ai_wa_user,
				cls.admin_user,
				cls.no_role_user,
			]
		)
		frappe.db.commit()

	@classmethod
	def tearDownClass(cls):
		frappe.db.rollback()
		frappe.set_user("Administrator")
		for email in getattr(cls, "created_users", []):
			if frappe.db.exists("User", email):
				frappe.delete_doc("User", email, ignore_permissions=True, force=True)
		frappe.db.commit()
		super().tearDownClass()

	def setUp(self):
		super().setUp()
		frappe.set_user("Administrator")

	def _make_campaign(self, prefix: str = "PermMC", owner: str | None = None) -> str:
		doc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": _uid(prefix),
				"status": "Draft",
				"start_date": frappe.utils.today(),
				"end_date": frappe.utils.add_days(frappe.utils.today(), 7),
			}
		)
		if owner:
			doc.owner = owner
		doc.insert(ignore_permissions=True, ignore_links=True, ignore_mandatory=True)
		return doc.name

	def _make_ad_campaign(self, campaign_name: str) -> str:
		doc = frappe.get_doc(
			{
				"doctype": "Ad Campaign",
				"campaign_name": _uid("PermAdCamp"),
				"campaign": campaign_name,
				"objective": "OUTCOME_AWARENESS",
				"budget_type": "DAILY",
				"daily_budget": 1000,
				"status": "Draft",
			}
		).insert(ignore_permissions=True, ignore_links=True, ignore_mandatory=True)
		return doc.name

	# ------------------------------------------------------------------
	# G2-3: calendar.reschedule_event
	# ------------------------------------------------------------------

	def test_reschedule_event_meeting_denied_for_viewer(self):
		ev = frappe.get_doc(
			{
				"doctype": "Event",
				"subject": _uid("PermMeeting"),
				"starts_on": "2026-06-01 09:00:00",
				"ends_on": "2026-06-01 10:00:00",
				"event_type": "Private",
			}
		).insert(ignore_permissions=True)

		frappe.set_user(self.viewer_user)
		with self.assertRaises(frappe.PermissionError):
			reschedule_event("Meeting", ev.name, "2026-06-02 10:00:00", "2026-06-02 11:00:00")

		frappe.set_user("Administrator")
		ev.reload()
		self.assertEqual(str(ev.starts_on), "2026-06-01 09:00:00")

	# ------------------------------------------------------------------
	# G2-4: broadcast.launch_ai_call_broadcast
	# ------------------------------------------------------------------

	def _make_recipient_list(self) -> str:
		rl = frappe.get_doc(
			{
				"doctype": "Recipient List",
				"list_name": _uid("PermRL"),
				"default_region": "IN",
				"source": "Manual",
			}
		).insert(ignore_permissions=True)
		rl.add_contacts([{"full_name": "Test Contact", "raw_phone": "+919876543210"}])
		rl.save(ignore_permissions=True)
		return rl.name

	def _error_text(self, exc: Exception) -> str:
		msgs = [str(m.get("message", "")) for m in getattr(frappe.local, "message_log", []) or []]
		return f"{exc} {' '.join(msgs)}"

	def test_launch_ai_call_broadcast_requires_ai_calling_role(self):
		rl_name = self._make_recipient_list()
		payload = json.dumps({"recipient_list": rl_name, "config": {}})
		fake_adapter = {
			"ai_call": {
				"build": lambda *a, **kw: {"name": "AICB-TEST"},
				"launch": lambda *a, **kw: None,
			}
		}

		frappe.set_user(self.wa_user)
		frappe.local.message_log = []
		with patch("msuite_campaigns.campaign.services.relationships.get_adapters", return_value=fake_adapter):
			with self.assertRaises(frappe.PermissionError) as ctx:
				launch_ai_call_broadcast(payload=payload)
		self.assertIn("AI Calling", self._error_text(ctx.exception))

	def test_launch_ai_call_broadcast_requires_recipient_list_read(self):
		rl_name = self._make_recipient_list()
		payload = json.dumps({"recipient_list": rl_name, "config": {}})
		fake_adapter = {
			"ai_call": {
				"build": lambda *a, **kw: {"name": "AICB-TEST"},
				"launch": lambda *a, **kw: None,
			}
		}

		frappe.set_user(self.ai_wa_user)
		frappe.local.message_log = []
		real_hp = frappe.has_permission
		with (
			patch("msuite_campaigns.campaign.services.relationships.get_adapters", return_value=fake_adapter),
			patch("frappe.has_permission", side_effect=_deny_permission(real_hp, "Recipient List", "read")),
		):
			with self.assertRaises(frappe.PermissionError) as ctx:
				launch_ai_call_broadcast(payload=payload)
		self.assertIn("Recipient List", self._error_text(ctx.exception))

	def test_launch_ai_call_broadcast_requires_campaign_write(self):
		rl_name = self._make_recipient_list()
		mc_name = self._make_campaign("PermAICamp")
		payload = json.dumps({"recipient_list": rl_name, "campaign": mc_name, "config": {}})
		fake_adapter = {
			"ai_call": {
				"build": lambda *a, **kw: {"name": "AICB-TEST"},
				"launch": lambda *a, **kw: None,
			}
		}

		frappe.set_user(self.ai_wa_user)
		frappe.local.message_log = []
		with patch("msuite_campaigns.campaign.services.relationships.get_adapters", return_value=fake_adapter):
			with self.assertRaises(frappe.PermissionError) as ctx:
				launch_ai_call_broadcast(payload=payload)
		self.assertIn("Marketing Campaign", self._error_text(ctx.exception))

	# ------------------------------------------------------------------
	# G2-5: composer.duplicate_campaign / bulk_duplicate_campaigns
	# ------------------------------------------------------------------

	def test_duplicate_campaign_with_children_denied_when_child_create_missing(self):
		mc_name = self._make_campaign("PermDupParent")
		self._make_ad_campaign(mc_name)
		before_mc = frappe.db.count("Marketing Campaign")
		before_ac = frappe.db.count("Ad Campaign")

		frappe.set_user(self.campaign_user)
		with self.assertRaises(frappe.PermissionError):
			duplicate_campaign(mc_name, duplicate_children=1)

		frappe.set_user("Administrator")
		self.assertEqual(frappe.db.count("Marketing Campaign"), before_mc)
		self.assertEqual(frappe.db.count("Ad Campaign"), before_ac)

	def test_bulk_duplicate_campaigns_refuses_all_if_one_child_denied(self):
		mc_clean = self._make_campaign("PermDupClean")
		mc_bad = self._make_campaign("PermDupBad")
		self._make_ad_campaign(mc_bad)
		before_mc = frappe.db.count("Marketing Campaign")
		before_ac = frappe.db.count("Ad Campaign")

		frappe.set_user(self.campaign_user)
		with self.assertRaises(frappe.PermissionError):
			bulk_duplicate_campaigns(json.dumps([mc_clean, mc_bad]), duplicate_children=1)

		frappe.set_user("Administrator")
		self.assertEqual(frappe.db.count("Marketing Campaign"), before_mc)
		self.assertEqual(frappe.db.count("Ad Campaign"), before_ac)

	# ------------------------------------------------------------------
	# G2-6: composer.delete_campaign / bulk_delete_campaigns
	# ------------------------------------------------------------------

	def test_delete_campaign_cascade_denied_when_child_delete_missing(self):
		mc_name = self._make_campaign("PermDelParent")
		ac_name = self._make_ad_campaign(mc_name)

		frappe.set_user(self.admin_user)
		real_hp = frappe.has_permission
		with patch("frappe.has_permission", side_effect=_deny_permission(real_hp, "Ad Campaign", "delete")):
			with self.assertRaises(frappe.PermissionError):
				delete_campaign(mc_name, cascade=1)

		frappe.set_user("Administrator")
		self.assertTrue(frappe.db.exists("Marketing Campaign", mc_name))
		self.assertTrue(frappe.db.exists("Ad Campaign", ac_name))

	def test_delete_campaign_cascade_denied_when_ad_set_delete_missing(self):
		"""Ad Campaign on_trash removes Ad Sets unchecked, so Ad Set delete is checked up front."""
		mc_name = self._make_campaign("PermDelAdSet")
		ac_name = self._make_ad_campaign(mc_name)

		frappe.set_user(self.admin_user)
		real_hp = frappe.has_permission
		real_get_all = frappe.get_all

		def fake_get_all(doctype, *args, **kwargs):
			if doctype == "Ad Set":
				return ["fake-ad-set"]
			return real_get_all(doctype, *args, **kwargs)

		with (
			patch("frappe.get_all", side_effect=fake_get_all),
			patch(
				"frappe.has_permission",
				side_effect=_deny_permission(real_hp, "Ad Set", "delete"),
			),
		):
			with self.assertRaises(frappe.PermissionError):
				delete_campaign(mc_name, cascade=1)

		frappe.set_user("Administrator")
		self.assertTrue(frappe.db.exists("Marketing Campaign", mc_name))
		self.assertTrue(frappe.db.exists("Ad Campaign", ac_name))

	def test_bulk_delete_campaigns_cascade_refuses_all_if_one_child_denied(self):
		mc_clean = self._make_campaign("PermDelClean")
		mc_bad = self._make_campaign("PermDelBad")
		ac_name = self._make_ad_campaign(mc_bad)

		frappe.set_user(self.admin_user)
		real_hp = frappe.has_permission
		with patch("frappe.has_permission", side_effect=_deny_permission(real_hp, "Ad Campaign", "delete")):
			with self.assertRaises(frappe.PermissionError):
				bulk_delete_campaigns(json.dumps([mc_clean, mc_bad]), cascade=1)

		frappe.set_user("Administrator")
		self.assertTrue(frappe.db.exists("Marketing Campaign", mc_clean))
		self.assertTrue(frappe.db.exists("Marketing Campaign", mc_bad))
		self.assertTrue(frappe.db.exists("Ad Campaign", ac_name))

	# ------------------------------------------------------------------
	# G2-7: bulk_import.import_csv_to_campaign
	# ------------------------------------------------------------------

	def test_import_csv_to_campaign_requires_social_post_create(self):
		mc_name = self._make_campaign("PermImportMC", owner=self.campaign_user)
		before_sp = frappe.db.count("Social Post")

		frappe.set_user(self.campaign_user)
		frappe.local.message_log = []
		with (
			patch("msuite_core.services.plans.plan_enforcer.check_feature_or_throw"),
			patch(
				"msuite_campaigns.campaign.api.bulk_import._read_csv",
				return_value=[{"account": "@brand", "caption": "hello"}],
			),
		):
			with self.assertRaises(frappe.PermissionError) as ctx:
				import_csv_to_campaign(mc_name, _uid("PermSP"), "/files/fake.csv")
		self.assertIn("Social Post", self._error_text(ctx.exception))

		frappe.set_user("Administrator")
		self.assertEqual(frappe.db.count("Social Post"), before_sp)

	# ------------------------------------------------------------------
	# G2-8: dispatch.api.v1.campaign.launch (hub._authorize)
	# ------------------------------------------------------------------

	def test_dispatch_launch_without_campaign_requires_mc_create(self):
		rl_name = self._make_recipient_list()
		before_mc = frappe.db.count("Marketing Campaign")

		frappe.set_user(self.wa_user)
		frappe.local.message_log = []
		with (
			patch("msuite_campaigns.dispatch.hub.AUDIENCE_DOCTYPE", "Recipient List"),
			patch("msuite_campaigns.dispatch.materializer.CHANNEL_DOCTYPE", {"whatsapp": "Broadcast"}),
			patch("msuite_campaigns.dispatch.hub.materializer.is_offered", return_value=True),
		):
			with self.assertRaises(frappe.PermissionError) as ctx:
				dispatch_launch(json.dumps({"audience": rl_name, "channels": {"whatsapp": {}}}))
		self.assertIn("Marketing Campaign", self._error_text(ctx.exception))

		frappe.set_user("Administrator")
		self.assertEqual(frappe.db.count("Marketing Campaign"), before_mc)

	# ------------------------------------------------------------------
	# Extra: audience.list_audiences
	# ------------------------------------------------------------------

	def test_list_audiences_checks_permission_even_when_doctype_missing(self):
		real_exists = frappe.db.exists

		def fake_exists(dt, name=None, *args, **kwargs):
			if dt == "DocType" and name == "Audience":
				return False
			return real_exists(dt, name, *args, **kwargs)

		frappe.set_user(self.no_role_user)
		with patch.object(frappe.db, "exists", side_effect=fake_exists):
			with self.assertRaises(frappe.PermissionError):
				list_audiences()

		frappe.set_user(self.campaign_user)
		with patch.object(frappe.db, "exists", side_effect=fake_exists):
			self.assertEqual(list_audiences(), [])
