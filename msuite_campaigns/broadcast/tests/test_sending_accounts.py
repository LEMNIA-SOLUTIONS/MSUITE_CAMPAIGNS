# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Which accounts can send a broadcast, and the "Send from" list that uses the rule."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.accounts import sending_accounts
from msuite_campaigns.broadcast.adapters import get_channel_adapter
from msuite_campaigns.broadcast.api.v1.broadcast import sending_email_accounts
from msuite_core.services.permissions.roles import CAMPAIGN_MANAGER

TEMPLATE_CHECK = (
	"msuite_whatsapp.services.channels.broadcast_channel.bulk_message_validator.validate_template_approved"
)

# (account values, can send)
STATES = {
	"Email": (
		# MSuite sends for a connected mailbox itself, so its outgoing email stays off
		({"provider": "SMTP/IMAP", "status": "Active", "enable_outgoing": 0}, True),
		({"provider": "Gmail OAuth", "status": "Active", "enable_outgoing": 1}, True),
		({"provider": "SMTP/IMAP", "status": "Disconnected", "enable_outgoing": 1}, False),
		({"provider": "Outlook OAuth", "status": "Reconnect Required", "enable_outgoing": 1}, False),
		({"provider": "SMTP/IMAP", "status": "Paused", "enable_outgoing": 0}, False),
		({"provider": "SMTP/IMAP", "status": None, "enable_outgoing": 1}, False),
		({"provider": "", "status": "", "enable_outgoing": 1}, True),
		({"provider": None, "status": None, "enable_outgoing": 1}, True),
		({"provider": "", "status": "Active", "enable_outgoing": 0}, False),
	),
	"WhatsApp": (
		({"status": "Active", "needs_reauth": 0}, True),
		({"status": "Active", "needs_reauth": 1}, False),
		({"status": "Inactive", "needs_reauth": 0}, False),
		({"status": "Expired", "needs_reauth": 0}, False),
		({"status": "Revoked", "needs_reauth": 0}, False),
		({"status": "Reconnect Required", "needs_reauth": 0}, False),
		({"status": "Disconnected", "needs_reauth": 0}, False),
	),
	"SMS": (
		({"status": "Active"}, True),
		({"status": "Disabled"}, False),
		({"status": "Needs Reauth"}, False),
	),
}
# What each app says at launch about an account that cannot send
REFUSALS = ("is not active", "outgoing email enabled", "is disconnected or needs reauthorization")


def insert_account(channel: str, **values) -> str:
	"""Insert an account as it is, without the checks and calls of a real connection."""
	account = frappe.new_doc(f"{channel} Account")
	account.update(values)
	account.name = f"ZZ {channel} {frappe.generate_hash(length=8)}"
	account.db_insert()
	return account.name


class SendingAccountsCase(IntegrationTestCase):
	"""Rolls back after each test."""

	def tearDown(self):
		frappe.set_user("Administrator")
		frappe.db.rollback()
		super().tearDown()


class TestSendingAccounts(SendingAccountsCase):
	"""One rule per channel, the same as the check at launch."""

	def setUp(self):
		super().setUp()
		for channel in STATES:
			if not get_channel_adapter(channel):
				self.skipTest(f"{channel} is not installed on this site")

	def launch_refuses(self, channel: str, account: str) -> bool:
		"""Whether the channel app refuses the account when a broadcast is launched."""
		row = frappe.new_doc("Broadcast Channel")
		row.update({"channel": channel, f"{channel.lower()}_account": account})
		if channel == "WhatsApp":
			template = frappe.new_doc("WhatsApp Templates")
			template.name = f"ZZ {frappe.generate_hash(length=8)}"
			template.db_insert()
			row.whatsapp_template = template.name
		with patch(TEMPLATE_CHECK), self.assertRaises(frappe.ValidationError) as refusal:
			# stops at the account, or later at the missing template or token
			get_channel_adapter(channel)["validate_channel"](frappe.new_doc("Broadcast"), row)
		return any(text in str(refusal.exception) for text in REFUSALS)

	def test_each_state_gives_the_same_answer_as_launch(self):
		for channel, states in STATES.items():
			for values, can_send in states:
				with self.subTest(channel=channel, **values):
					account = insert_account(channel, **values)
					self.assertEqual(account in sending_accounts(channel), can_send)
					self.assertEqual(self.launch_refuses(channel, account), not can_send)

	def test_no_account_at_all(self):
		for channel in STATES:
			frappe.db.delete(f"{channel} Account")
			self.assertEqual(sending_accounts(channel), [], channel)

	def test_a_user_who_cannot_read_accounts_still_gets_the_answer(self):
		account = insert_account("SMS", status="Active")
		frappe.set_user("Guest")
		self.assertIn(account, sending_accounts("SMS"))


class TestSendFromList(SendingAccountsCase):
	"""The "Send from" list of the CRM broadcast form."""

	def setUp(self):
		super().setUp()
		if not get_channel_adapter("Email"):
			self.skipTest("Email is not installed on this site")
		self.key = f"zz{frappe.generate_hash(length=8)}"
		self.connected = self.mailbox("connected", provider="SMTP/IMAP", status="Active", enable_outgoing=0)
		self.standard = self.mailbox("standard", provider="", enable_outgoing=1)
		self.mailbox("lost", provider="SMTP/IMAP", status="Disconnected", enable_outgoing=1)
		self.mailbox("receiving", provider="", enable_outgoing=0)

	def mailbox(self, label: str, **values) -> str:
		"""Insert a mailbox whose address holds this test's key."""
		return insert_account("Email", email_id=f"{label}@{self.key}.test", **values)

	def search(self, txt: str, start: int = 0, page_len: int = 20) -> list:
		"""Run the search as the form does."""
		return sending_email_accounts("Email Account", txt, "name", start, page_len)

	def test_shows_connected_mailboxes_and_leaves_out_those_that_cannot_send(self):
		self.assertEqual(
			sorted(address for _name, address in self.search(self.key)),
			[f"connected@{self.key}.test", f"standard@{self.key}.test"],
		)

	def test_searches_by_name_and_by_address(self):
		self.assertEqual([row[0] for row in self.search(self.connected)], [self.connected])
		self.assertEqual([row[0] for row in self.search(f"standard@{self.key}")], [self.standard])
		self.assertEqual(list(self.search("no such mailbox")), [])

	def test_pages(self):
		both = [row[0] for row in self.search(self.key)]
		self.assertEqual([row[0] for row in self.search(self.key, page_len=1)], both[:1])
		self.assertEqual([row[0] for row in self.search(self.key, start=1, page_len=1)], both[1:])

	def test_an_empty_search_with_no_account_shows_nothing(self):
		frappe.db.delete("Email Account")
		self.assertEqual(list(self.search("")), [])

	def test_without_the_email_app_shows_nothing(self):
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapters", return_value={}):
			self.assertEqual(list(self.search(self.key)), [])

	def test_a_text_with_sql_in_it_is_only_text(self):
		self.assertEqual(list(self.search("%' or 1=1 -- ")), [])

	def test_keeps_the_read_permission_of_email_account(self):
		user = frappe.get_doc(
			{
				"doctype": "User",
				"email": f"{self.key}@example.com",
				"first_name": "ZZ",
				"send_welcome_email": 0,
			}
		).insert(ignore_permissions=True)
		user.add_roles(CAMPAIGN_MANAGER)
		frappe.set_user(user.name)
		if frappe.has_permission("Email Account", "read"):
			self.assertEqual(len(self.search(self.key)), 2)
		else:
			self.assertRaises(frappe.PermissionError, self.search, self.key)
