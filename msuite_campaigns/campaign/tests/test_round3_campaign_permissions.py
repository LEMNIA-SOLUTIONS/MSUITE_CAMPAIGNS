# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Phase 3 Round 3 authorization tests for msuite_campaigns (M21, M22, M23)."""

from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import patch
from uuid import uuid4

import frappe
from frappe.permissions import add_permission, add_user_permission, update_permission_property
from frappe.tests import IntegrationTestCase

from msuite_campaigns.campaign.api.v1.composer import (
	duplicate_campaign,
	list_channels,
	list_whatsapp_blasts,
)
from msuite_core.constants import API_LIST_MAX_PAGE_LENGTH_DEFAULT, SocialAccountStatus
from msuite_core.services.permissions.roles import (
	ADS_USER,
	CAMPAIGN_MANAGER,
	CAMPAIGN_USER,
	EMAIL_USER,
	SOCIAL_USER,
	WA_USER,
)

_ADMINISTRATOR_USER = "Administrator"
_DEFAULT_WA_LIMIT = 50
_SOCIAL_POST_DOCTYPE = "Social Post"
_AD_CAMPAIGN_DOCTYPE = "Ad Campaign"
_AD_SET_DOCTYPE = "Ad Set"
_AD_DOCTYPE = "Ad"
_BULK_WA_DOCTYPE = "Bulk WhatsApp Message"
_EMAIL_CAMPAIGN_DOCTYPE = "Email Campaign"
_BROADCAST_DOCTYPE = "Broadcast"


def _create_user(roles: tuple[str, ...]) -> str:
	"""Create an enabled System User with the given roles.

	Args:
		roles: Role names to assign to the user.

	Returns:
		str: Email address (name) of the created User document.

	Raises:
		None.

	Side effects:
		Inserts a User document into the database with ``ignore_permissions=True``.
	"""
	email = f"r3-camp-{uuid4().hex[:8]}@example.com"
	with patch("frappe.core.doctype.user.user.throttle_user_creation"):
		user_doc = frappe.get_doc(
			{
				"doctype": "User",
				"email": email,
				"first_name": "R3",
				"last_name": "Campaign",
				"enabled": 1,
				"user_type": "System User",
				"send_welcome_email": 0,
			}
		).insert(ignore_permissions=True)
	if roles:
		user_doc.add_roles(*roles)
	return email


def _create_campaign(label: str = "R3-MC") -> str:
	"""Create a Marketing Campaign fixture.

	Args:
		label: Prefix for the campaign name.

	Returns:
		str: Document name of the created Marketing Campaign.

	Raises:
		None.

	Side effects:
		Inserts a Marketing Campaign document with ``ignore_permissions=True``.
	"""
	doc = frappe.get_doc(
		{
			"doctype": "Marketing Campaign",
			"campaign_name": f"{label}-{uuid4().hex[:8]}",
			"status": "Draft",
			"objective": "Leads",
			"start_date": frappe.utils.now_datetime(),
			"end_date": frappe.utils.add_days(frappe.utils.now_datetime(), 7),
		}
	).insert(ignore_permissions=True)
	return doc.name


def _create_custom_dup_role(
	read_only_doctype: str,
	read_create_doctypes: tuple[str, ...],
) -> str:
	"""Create a test Role with Marketing Campaign read+create, read-only on one child, and read+create on prerequisites.

	Args:
		read_only_doctype: Child DocType granted read without create.
		read_create_doctypes: Earlier child DocTypes granted read and create.

	Returns:
		str: Created Role name.

	Raises:
		None.

	Side effects:
		Inserts a Role and Custom DocPerm rows into the database.
	"""
	role_name = f"_Test R3 Dup {uuid4().hex[:8]}"
	frappe.get_doc({"doctype": "Role", "role_name": role_name, "desk_access": 1}).insert(
		ignore_permissions=True
	)
	for dt in ("Marketing Campaign", *read_create_doctypes):
		if not frappe.db.exists("DocType", dt):
			continue
		add_permission(dt, role_name, permlevel=0)
		update_permission_property(dt, role_name, 0, "read", 1)
		update_permission_property(dt, role_name, 0, "create", 1)
		update_permission_property(dt, role_name, 0, "write", 1)

	if frappe.db.exists("DocType", read_only_doctype):
		add_permission(read_only_doctype, role_name, permlevel=0)
		update_permission_property(read_only_doctype, role_name, 0, "read", 1)
		update_permission_property(read_only_doctype, role_name, 0, "create", 0)
	return role_name


class TestRound3CampaignPermissions(IntegrationTestCase):
	"""Verify M21 (list_channels), M22 (duplicate_campaign), and M23 (list_whatsapp_blasts)."""

	def setUp(self) -> None:
		"""Reset session user to Administrator before each test.

		Args:
			None.

		Returns:
			None.

		Raises:
			None.

		Side effects:
			Sets ``frappe.session.user`` to Administrator.
		"""
		super().setUp()
		frappe.set_user(_ADMINISTRATOR_USER)

	def _create_social_account(self, account_name: str) -> str:
		"""Create a Social Account fixture.

		Args:
			account_name: Human-readable account label.

		Returns:
			str: Document name of the Social Account.

		Raises:
			None.

		Side effects:
			Inserts a Social Account document.
		"""
		doc = frappe.get_doc(
			{
				"doctype": "Social Account",
				"account_name": account_name,
				"platform": "Facebook",
				"account_id": f"fb_{uuid4().hex[:10]}",
				"status": SocialAccountStatus.ACTIVE,
			}
		).insert(ignore_permissions=True)
		return doc.name

	def _create_social_post(self, campaign: str, account: str | None = None) -> str:
		"""Create a Social Post linked to a Marketing Campaign.

		Args:
			campaign: Marketing Campaign name.
			account: Optional Social Account name for a destination row.

		Returns:
			str: Document name of the created Social Post.

		Raises:
			None.

		Side effects:
			Inserts a Social Post document.
		"""
		payload = {
			"doctype": "Social Post",
			"title": f"R3 Post {uuid4().hex[:6]}",
			"caption": "Test caption",
			"campaign": campaign,
		}
		if account:
			payload["posts"] = [{"platform": "Facebook", "social_account": account}]
		doc = frappe.get_doc(payload).insert(ignore_permissions=True)
		return doc.name

	def _create_ad_bundle(self, campaign: str) -> tuple[str, str, str]:
		"""Create Ad Campaign, Ad Set, and Ad linked to a Marketing Campaign.

		Args:
			campaign: Marketing Campaign name.

		Returns:
			tuple[str, str, str]: Names of (Ad Campaign, Ad Set, Ad).

		Raises:
			None.

		Side effects:
			Inserts Ad Account, Ad Campaign, Ad Set, and Ad documents.
		"""
		ad_account = frappe.get_doc(
			{
				"doctype": "Ad Account",
				"account_name": f"R3 Ad Acct {uuid4().hex[:6]}",
				"platform": "Meta",
				"account_id": f"act_{uuid4().hex[:10]}",
				"account_status": "Active",
				"currency": "USD",
			}
		).insert(ignore_permissions=True)
		ac = frappe.get_doc(
			{
				"doctype": "Ad Campaign",
				"campaign_name": f"R3 AdCamp {uuid4().hex[:6]}",
				"platform": "Meta",
				"ad_account": ad_account.name,
				"objective": "OUTCOME_LEADS",
				"daily_budget": 100,
				"campaign": campaign,
			}
		).insert(ignore_permissions=True)
		ad_set = frappe.get_doc(
			{
				"doctype": "Ad Set",
				"adset_name": f"R3 AdSet {uuid4().hex[:6]}",
				"ad_campaign": ac.name,
				"optimization_goal": "LINK_CLICKS",
			}
		).insert(ignore_permissions=True)
		creative = frappe.get_doc(
			{
				"doctype": "Ad Creative",
				"creative_name": f"R3 Creative {uuid4().hex[:6]}",
				"platform": "Meta",
				"ad_account": ad_account.name,
			}
		).insert(ignore_permissions=True)
		ad = frappe.get_doc(
			{
				"doctype": "Ad",
				"ad_name": f"R3 Ad {uuid4().hex[:6]}",
				"ad_set": ad_set.name,
				"ad_creative": creative.name,
			}
		).insert(ignore_permissions=True)
		return ac.name, ad_set.name, ad.name

	def _create_broadcast(self, campaign: str) -> str:
		"""Create a Broadcast linked to a Marketing Campaign.

		Args:
			campaign: Marketing Campaign name.

		Returns:
			str: Document name of the created Broadcast.

		Raises:
			None.

		Side effects:
			Inserts a Broadcast document.
		"""
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"R3 Broadcast {uuid4().hex[:6]}",
				"campaign": campaign,
				"channels": [{"channel": "WhatsApp", "status": "Draft"}],
			}
		)
		doc.flags.ignore_validate = True
		doc.insert(ignore_permissions=True)
		return doc.name

	def _create_email_campaign(self, campaign: str) -> str:
		"""Create an Email Campaign linked to a Marketing Campaign.

		Args:
			campaign: Marketing Campaign name.

		Returns:
			str: Document name of the created Email Campaign.

		Raises:
			None.

		Side effects:
			Inserts a Campaign and Email Campaign document.
		"""
		if not frappe.db.exists("Campaign", campaign):
			frappe.get_doc({"doctype": "Campaign", "campaign_name": campaign}).insert(
				ignore_permissions=True
			)
		sender = frappe.db.get_value("User", {"enabled": 1}, "name") or "Administrator"
		doc = frappe.get_doc(
			{
				"doctype": "Email Campaign",
				"campaign_name": campaign,
				"email_campaign_for": "Lead",
				"start_date": frappe.utils.nowdate(),
				"sender": sender,
			}
		)
		doc.flags.ignore_validate = True
		doc.flags.ignore_mandatory = True
		doc.insert(ignore_permissions=True)
		return doc.name

	# ------------------------------------------------------------------
	# M21: list_channels
	# ------------------------------------------------------------------

	def test_list_channels_campaign_user_sees_social_posts_with_account_id_fallback(self) -> None:
		"""Campaign User reads Social Posts in list_channels, but account_label falls back to account id.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If Social Post is missing or Social Account label leaks.

		Side effects:
			Switches session user to Campaign User.
		"""
		mc = _create_campaign("M21-CampUser")
		secret_label = f"Secret Brand Page {uuid4().hex[:6]}"
		sa = self._create_social_account(secret_label)
		sp = self._create_social_post(mc, sa)
		self._create_ad_bundle(mc)
		user = _create_user((CAMPAIGN_USER,))

		frappe.set_user(user)
		res = list_channels(mc)

		social_names = [row["name"] for row in res["social"]]
		self.assertIn(sp, social_names)
		post_entry = next(r for r in res["social"] if r["name"] == sp)
		self.assertEqual(len(post_entry["posts"]), 1)
		self.assertEqual(post_entry["posts"][0]["account"], sa)
		self.assertEqual(post_entry["posts"][0]["account_label"], sa)
		self.assertNotEqual(post_entry["posts"][0]["account_label"], secret_label)
		# Campaign User lacks Ad Campaign read, so ads must be empty (not an error)
		self.assertEqual(res["ads"], [])

	def test_list_channels_without_social_post_read_returns_empty_social_list(self) -> None:
		"""A user with Marketing Campaign read but no Social Post read gets social=[], not PermissionError.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If list_channels raises or leaks Social Posts.

		Side effects:
			Switches session user to Email User (has Marketing Campaign read, no Social Post read).
		"""
		mc = _create_campaign("M21-NoSocial")
		sa = self._create_social_account(f"Page {uuid4().hex[:6]}")
		self._create_social_post(mc, sa)
		email_user = _create_user((EMAIL_USER,))
		self.assertTrue(frappe.has_permission("Marketing Campaign", "read", doc=mc, user=email_user))
		self.assertFalse(frappe.has_permission("Social Post", "read", user=email_user))

		frappe.set_user(email_user)
		res = list_channels(mc)
		self.assertEqual(res["social"], [])
		self.assertEqual(res["ads"], [])
		self.assertEqual(res["whatsapp"], [])

	def test_list_channels_social_user_sees_account_label_and_ads_user_sees_ads(self) -> None:
		"""Social User sees account_name label; Ads User sees Ad Campaigns but not Social Posts/WA.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If permitted channel rows or labels are missing.

		Side effects:
			Switches session user between Social User and Ads User.
		"""
		mc = _create_campaign("M21-ChannelUsers")
		label = f"Visible Brand Page {uuid4().hex[:6]}"
		sa = self._create_social_account(label)
		sp = self._create_social_post(mc, sa)
		ac, _ad_set, _ad = self._create_ad_bundle(mc)

		social_user = _create_user((SOCIAL_USER,))
		frappe.set_user(social_user)
		social_res = list_channels(mc)
		self.assertEqual([r["name"] for r in social_res["social"]], [sp])
		self.assertEqual(social_res["social"][0]["posts"][0]["account_label"], label)
		self.assertEqual(social_res["ads"], [])

		ads_user = _create_user((ADS_USER,))
		frappe.set_user(ads_user)
		ads_res = list_channels(mc)
		self.assertEqual([r["name"] for r in ads_res["ads"]], [ac])
		self.assertEqual(ads_res["social"], [])

	# ------------------------------------------------------------------
	# M23: list_whatsapp_blasts
	# ------------------------------------------------------------------

	def test_list_whatsapp_blasts_without_campaign_denies_user_lacking_read(self) -> None:
		"""list_whatsapp_blasts without campaign refuses a user lacking Bulk WhatsApp Message read.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If PermissionError is not raised.

		Side effects:
			Switches session user to Campaign User with mocked DocType existence.
		"""
		user = _create_user((CAMPAIGN_USER,))
		frappe.set_user(user)
		real_hp = frappe.has_permission

		def _fake_hp(doctype, ptype="read", doc=None, user=None, throw=False, *args, **kwargs):
			if doctype == _BULK_WA_DOCTYPE:
				if throw:
					frappe.throw("No read permission for Bulk WhatsApp Message", frappe.PermissionError)
				return False
			return real_hp(doctype, ptype=ptype, doc=doc, user=user, throw=throw, *args, **kwargs)

		fake_meta = SimpleNamespace(has_field=lambda field: field in {"scheduled_time", "recipient_count"})
		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.has_permission", side_effect=_fake_hp),
			patch("frappe.get_meta", return_value=fake_meta),
			patch("frappe.get_list", return_value=[]),
			patch("frappe.get_all", return_value=[]),
		):
			with self.assertRaises(frappe.PermissionError):
				list_whatsapp_blasts()

	def test_list_whatsapp_blasts_without_campaign_scopes_and_clamps_limit(self) -> None:
		"""list_whatsapp_blasts uses get_list and clamps limit across edge inputs.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If get_list is not used or limit is not clamped.

		Side effects:
			Mocks Bulk WhatsApp Message DocType existence and meta for limit verification.
		"""
		wa_user = _create_user((WA_USER,))
		frappe.set_user(wa_user)

		fake_meta = SimpleNamespace(has_field=lambda field: field in {"scheduled_time", "recipient_count"})
		limit_cases = [
			(None, _DEFAULT_WA_LIMIT),
			("", _DEFAULT_WA_LIMIT),
			("abc", _DEFAULT_WA_LIMIT),
			(-5, _DEFAULT_WA_LIMIT),
			(0, _DEFAULT_WA_LIMIT),
			(10**12, API_LIST_MAX_PAGE_LENGTH_DEFAULT),
		]
		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.has_permission", return_value=True),
			patch("frappe.get_meta", return_value=fake_meta),
		):
			for raw_limit, expected_limit in limit_cases:
				with self.subTest(raw_limit=raw_limit):
					with patch("frappe.get_list", return_value=[]) as mock_get_list:
						list_whatsapp_blasts(limit=raw_limit)
						self.assertEqual(mock_get_list.call_count, 1)
						self.assertEqual(mock_get_list.call_args.kwargs.get("limit"), expected_limit)

	def test_list_whatsapp_blasts_scoped_user_sees_only_permitted_rows(self) -> None:
		"""list_whatsapp_blasts without campaign passes user-permission-scoped get_list results.

		Args:
			None.

		Returns:
			None.

		Raises:
			AssertionError: If get_list is not called or returns wrong rows.

		Side effects:
			Switches session user to WA_USER and verifies get_list is used.
		"""
		wa_user = _create_user((WA_USER,))
		frappe.set_user(wa_user)

		fake_meta = SimpleNamespace(has_field=lambda field: field in {"scheduled_time", "recipient_count"})
		permitted_row = {
			"name": "BWM-ALLOWED",
			"title": "Allowed Blast",
			"status": "Draft",
			"recipient_count": 5,
			"campaign": "",
			"scheduled_time": None,
		}
		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.has_permission", return_value=True),
			patch("frappe.get_meta", return_value=fake_meta),
			patch("frappe.get_list", return_value=[permitted_row]) as mock_get_list,
		):
			res = list_whatsapp_blasts()
		self.assertEqual(mock_get_list.call_count, 1)
		self.assertEqual([r["name"] for r in res["rows"]], ["BWM-ALLOWED"])

	# ------------------------------------------------------------------
	# M22: duplicate_campaign regression tests (one per child type)
	# ------------------------------------------------------------------

	def _assert_duplicate_refused(self, mc: str, user: str, child_doctype: str) -> None:
		"""Assert duplicate_campaign refuses and inserts zero Marketing Campaigns or children.

		Args:
			mc: Marketing Campaign name to duplicate.
			user: User email to run as.
			child_doctype: Child DocType whose create permission is denied.

		Returns:
			None.

		Raises:
			AssertionError: If PermissionError is not raised or any row is inserted.

		Side effects:
			Switches session user and invokes duplicate_campaign.
		"""
		frappe.set_user(_ADMINISTRATOR_USER)
		before_mc = frappe.db.count("Marketing Campaign")
		before_child = frappe.db.count(child_doctype) if frappe.db.exists("DocType", child_doctype) else 0

		frappe.set_user(user)
		with self.assertRaises(frappe.PermissionError):
			duplicate_campaign(mc, duplicate_children=1)

		frappe.set_user(_ADMINISTRATOR_USER)
		self.assertEqual(frappe.db.count("Marketing Campaign"), before_mc)
		if frappe.db.exists("DocType", child_doctype):
			self.assertEqual(frappe.db.count(child_doctype), before_child)

	def test_duplicate_campaign_refuses_social_post_read_only(self) -> None:
		"""M22: Social Post read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-SP")
		self._create_social_post(mc)
		user = _create_user((CAMPAIGN_MANAGER,))
		self.assertTrue(frappe.has_permission(_SOCIAL_POST_DOCTYPE, "read", user=user))
		self.assertFalse(frappe.has_permission(_SOCIAL_POST_DOCTYPE, "create", user=user))
		self._assert_duplicate_refused(mc, user, _SOCIAL_POST_DOCTYPE)

	def test_duplicate_campaign_refuses_ad_campaign_read_only(self) -> None:
		"""M22: Ad Campaign read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-AC")
		self._create_ad_bundle(mc)
		role = _create_custom_dup_role(_AD_CAMPAIGN_DOCTYPE, ())
		user = _create_user((role,))
		self._assert_duplicate_refused(mc, user, _AD_CAMPAIGN_DOCTYPE)

	def test_duplicate_campaign_refuses_ad_set_read_only(self) -> None:
		"""M22: Ad Set read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-AS")
		self._create_ad_bundle(mc)
		role = _create_custom_dup_role(_AD_SET_DOCTYPE, (_AD_CAMPAIGN_DOCTYPE,))
		user = _create_user((role,))
		self._assert_duplicate_refused(mc, user, _AD_SET_DOCTYPE)

	def test_duplicate_campaign_refuses_ad_read_only(self) -> None:
		"""M22: Ad read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-AD")
		self._create_ad_bundle(mc)
		role = _create_custom_dup_role(_AD_DOCTYPE, (_AD_CAMPAIGN_DOCTYPE, _AD_SET_DOCTYPE))
		user = _create_user((role,))
		self._assert_duplicate_refused(mc, user, _AD_DOCTYPE)

	def test_duplicate_campaign_refuses_bulk_whatsapp_message_read_only(self) -> None:
		"""M22: Bulk WhatsApp Message read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-BWM")
		user = _create_user((CAMPAIGN_MANAGER,))
		before_mc = frappe.db.count("Marketing Campaign")

		real_exists = frappe.db.exists
		real_get_all = frappe.get_all

		def _fake_exists(dt, name=None, *args, **kwargs):
			if dt == "DocType" and name == _BULK_WA_DOCTYPE:
				return True
			return real_exists(dt, name, *args, **kwargs)

		def _fake_get_all(doctype, *args, **kwargs):
			if doctype == _BULK_WA_DOCTYPE:
				return ["BWM-FAKE-001"]
			return real_get_all(doctype, *args, **kwargs)

		def _fake_hp(doctype, ptype="read", doc=None, user=None, throw=False, *args, **kwargs):
			if doctype == _BULK_WA_DOCTYPE:
				if ptype == "read":
					return True
				if throw:
					frappe.throw("No create permission for Bulk WhatsApp Message", frappe.PermissionError)
				return False
			return real_hp(doctype, ptype=ptype, doc=doc, user=user, throw=throw, *args, **kwargs)

		real_hp = frappe.has_permission
		frappe.set_user(user)
		with (
			patch("frappe.db.exists", side_effect=_fake_exists),
			patch("frappe.get_all", side_effect=_fake_get_all),
			patch("frappe.has_permission", side_effect=_fake_hp),
		):
			with self.assertRaises(frappe.PermissionError):
				duplicate_campaign(mc, duplicate_children=1)

		frappe.set_user(_ADMINISTRATOR_USER)
		self.assertEqual(frappe.db.count("Marketing Campaign"), before_mc)

	def test_duplicate_campaign_refuses_email_campaign_read_only(self) -> None:
		"""M22: Email Campaign read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-EC")
		self._create_email_campaign(mc)
		role = _create_custom_dup_role(_EMAIL_CAMPAIGN_DOCTYPE, ())
		user = _create_user((role,))
		self._assert_duplicate_refused(mc, user, _EMAIL_CAMPAIGN_DOCTYPE)

	def test_duplicate_campaign_refuses_broadcast_read_only(self) -> None:
		"""M22: Broadcast read allowed + create denied refuses before first insert."""
		mc = _create_campaign("M22-BC")
		self._create_broadcast(mc)
		role = _create_custom_dup_role(_BROADCAST_DOCTYPE, ())
		user = _create_user((role,))
		self._assert_duplicate_refused(mc, user, _BROADCAST_DOCTYPE)
