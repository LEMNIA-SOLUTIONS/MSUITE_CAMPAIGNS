# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for broadcast.api.v1.broadcast.get_available_channels.

Channels come from the adapter registries, filtered by the plan, the caller's roles
and the connected accounts. Guest and role-less users get nothing; a registered
AI Call adapter adds `ai_call` only for users who may write Broadcasts.
"""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1 import broadcast as broadcast_api

ADAPTERS = "msuite_campaigns.broadcast.adapters.get_channel_adapters"
CAMPAIGN_ADAPTERS = "msuite_campaigns.campaign.services.relationships.get_adapters"
CALLING_ACCESS = "msuite_campaigns.broadcast.api.v1.broadcast._can_use_ai_calling"
BULK_ENABLED = "msuite_core.services.plans.plan_enforcer.is_bulk_enabled"
ACCOUNTS = "msuite_campaigns.broadcast.accounts.sending_accounts"
ALL_ADAPTERS = {"WhatsApp": {}, "Email": {}, "SMS": {}}


class AvailableChannelsCase(IntegrationTestCase):
	"""Every channel is in the plan and has an account, unless a test says otherwise."""

	def setUp(self):
		super().setUp()
		for target, value in ((BULK_ENABLED, True), (ACCOUNTS, ["Some Account"])):
			patcher = patch(target, return_value=value)
			patcher.start()
			self.addCleanup(patcher.stop)


class TestAvailableChannels(AvailableChannelsCase):
	"""Role and adapter combinations for get_available_channels."""

	def test_administrator_gets_every_registered_channel_and_ai_call(self):
		frappe.set_user("Administrator")
		with patch(ADAPTERS, return_value=ALL_ADAPTERS), patch(CAMPAIGN_ADAPTERS, return_value={"ai_call": {"key": "ai_call"}}), patch(CALLING_ACCESS, return_value=True):
			result = broadcast_api.get_available_channels()
		self.assertEqual(result, {"channels": ["whatsapp", "email", "sms", "ai_call"]})

	def test_unregistered_channels_are_left_out(self):
		frappe.set_user("Administrator")
		with patch(ADAPTERS, return_value={"WhatsApp": {}}), patch(CAMPAIGN_ADAPTERS, return_value={}):
			result = broadcast_api.get_available_channels()
		self.assertEqual(result, {"channels": ["whatsapp"]})

	def test_guest_gets_nothing(self):
		frappe.set_user("Guest")
		try:
			with patch(ADAPTERS, return_value=ALL_ADAPTERS), patch(CAMPAIGN_ADAPTERS, return_value={"ai_call": {"key": "ai_call"}}), patch(CALLING_ACCESS, return_value=False):
				result = broadcast_api.get_available_channels()
		finally:
			frappe.set_user("Administrator")
		self.assertEqual(result, {"channels": []})


class TestAvailableChannelsByAccount(AvailableChannelsCase):
	"""A channel without an account that can send is not offered."""

	def _channels_with_accounts_on(self, *connected: str) -> list[str]:
		"""Run the endpoint as Administrator, with accounts on these channels only."""
		with (
			patch(ADAPTERS, return_value=ALL_ADAPTERS),
			patch(CAMPAIGN_ADAPTERS, return_value={"ai_call": {"key": "ai_call"}}),
			patch(CALLING_ACCESS, return_value=True),
			patch(ACCOUNTS, side_effect=lambda channel: ["Some Account"] if channel in connected else []),
		):
			return broadcast_api.get_available_channels()["channels"]

	def test_only_channels_with_an_account_are_offered(self):
		self.assertEqual(self._channels_with_accounts_on("Email"), ["email", "ai_call"])
		self.assertEqual(self._channels_with_accounts_on("WhatsApp", "SMS"), ["whatsapp", "sms", "ai_call"])

	def test_no_account_leaves_only_ai_call(self):
		self.assertEqual(self._channels_with_accounts_on(), ["ai_call"])

	def test_a_channel_outside_the_plan_stays_out_with_an_account(self):
		with patch(BULK_ENABLED, side_effect=lambda channel: channel != "whatsapp"):
			self.assertEqual(self._channels_with_accounts_on("WhatsApp", "Email"), ["email", "ai_call"])


class TestAvailableChannelsByRole(AvailableChannelsCase):
	"""Non-admin callers are offered only the channels they may create on."""

	def _channels_for(self, roles: list[str], calling_access: bool = True) -> list[str]:
		"""Run the endpoint as a non-admin user holding exactly `roles`."""
		frappe.set_user("test@example.com")
		try:
			with (
				patch(ADAPTERS, return_value=ALL_ADAPTERS),
				patch(CAMPAIGN_ADAPTERS, return_value={"ai_call": {"key": "ai_call"}}),
				patch(CALLING_ACCESS, return_value=calling_access),
				patch.object(frappe, "get_roles", return_value=roles),
			):
				return broadcast_api.get_available_channels()["channels"]
		finally:
			frappe.set_user("Administrator")

	def test_channel_manager_gets_only_own_channel_and_ai_call(self):
		self.assertEqual(self._channels_for(["WhatsApp Manager"]), ["whatsapp", "ai_call"])

	def test_campaign_manager_gets_every_channel(self):
		self.assertEqual(self._channels_for(["Campaign Manager"]), ["whatsapp", "email", "sms", "ai_call"])

	def test_plain_users_may_not_create_and_get_no_channel(self):
		for role in ("WhatsApp User", "Campaign User"):
			self.assertEqual(self._channels_for([role], calling_access=False), [], role)

	def test_read_only_viewer_gets_nothing(self):
		self.assertEqual(self._channels_for(["MSuite Viewer"], calling_access=False), [])

	def test_ai_call_withheld_without_a_calling_role(self):
		self.assertEqual(self._channels_for(["WhatsApp Manager"], calling_access=False), ["whatsapp"])

	def test_adapter_names_match_case_insensitively(self):
		frappe.set_user("Administrator")
		with patch(ADAPTERS, return_value={"whatsapp": {}}), patch(CAMPAIGN_ADAPTERS, return_value={}):
			self.assertEqual(broadcast_api.get_available_channels(), {"channels": ["whatsapp"]})
