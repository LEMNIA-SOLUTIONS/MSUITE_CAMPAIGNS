"""Tests for the shared Email routing guard used by the legacy and Broadcast AWS paths.

Behaviour under test: ``plan_enforcer.email_oauth_requires_relay`` (an absent or invalid
checkbox key, as sent by an older provider, keeps OAuth mailboxes on Relay),
``dispatch.email_routes_to_standard`` (engine x checkbox x provider), and its use by
``broadcast.aws.should_use_aws``. Existing tests: ``test_should_use_aws_email_sender.py``
(legacy path matrix). All plan data and lookups are mocked.
"""

from __future__ import annotations

import unittest
from unittest.mock import patch

import frappe
from msuite_core.constants import EmailBulkEngine
from msuite_core.services.plans import plan_enforcer

from msuite_campaigns.aws_pipeline import dispatch
from msuite_campaigns.broadcast import aws as broadcast_aws

SMTP = "SMTP/IMAP"
OAUTH_PROVIDERS = ("Gmail OAuth", "Outlook OAuth")
ABOVE_THRESHOLD = 11


class TestOauthRequiresRelay(unittest.TestCase):
	"""``email_oauth_requires_relay`` reads the checkbox, treating absence as 'older provider'."""

	def test_cases(self):
		"""Only an explicit unchecked value lets OAuth mailboxes use the mailbox sender."""
		cases = [
			({"email_ses_domain_verified": False}, False),
			({"email_ses_domain_verified": 0}, False),
			({"email_ses_domain_verified": True}, True),
			({"email_ses_domain_verified": 1}, True),
			({}, True),
			(None, True),
			({"email_ses_domain_verified": "0"}, True),
			({"email_ses_domain_verified": None}, True),
			({"email_ses_domain_verified": 2}, True),
		]
		for plan_data, expected in cases:
			with self.subTest(plan_data=plan_data):
				with patch.object(plan_enforcer, "get_plan_data", return_value=plan_data):
					self.assertIs(plan_enforcer.email_oauth_requires_relay(), expected)

	def test_lookup_failure_keeps_relay(self):
		"""A failing plan lookup must not open the AWS path."""
		with patch.object(plan_enforcer, "get_plan_data", side_effect=RuntimeError("db down")):
			self.assertTrue(plan_enforcer.email_oauth_requires_relay())


class TestEmailRoutesToStandard(unittest.TestCase):
	"""Full engine x checkbox x provider matrix for the shared guard."""

	def test_matrix(self):
		"""Relay engine always stays Standard; SES keeps OAuth on Relay unless the box is explicitly unchecked."""
		matrix = [
			# (engine, plan checkbox value, provider, expected_standard)
			(EmailBulkEngine.RELAY, False, "Gmail OAuth", True),
			(EmailBulkEngine.RELAY, True, SMTP, True),
			(EmailBulkEngine.SES, False, "Gmail OAuth", False),
			(EmailBulkEngine.SES, False, "Outlook OAuth", False),
			(EmailBulkEngine.SES, False, SMTP, False),
			(EmailBulkEngine.SES, True, "Gmail OAuth", True),
			(EmailBulkEngine.SES, True, "Outlook OAuth", True),
			(EmailBulkEngine.SES, True, SMTP, False),
			(EmailBulkEngine.SES, None, "Gmail OAuth", True),  # key absent: older provider
			(EmailBulkEngine.SES, None, SMTP, False),
			(None, False, "Gmail OAuth", False),  # no pushed engine: caller keeps the row's own engine
			(None, True, "Gmail OAuth", False),
		]
		for engine, checkbox, provider, expected in matrix:
			with self.subTest(engine=engine, checkbox=checkbox, provider=provider):
				plan_data = {}
				if engine is not None:
					plan_data["email_bulk_engine"] = engine
				if checkbox is not None:
					plan_data["email_ses_domain_verified"] = checkbox
				auth_mode = "msuite_oauth" if provider in OAUTH_PROVIDERS else "smtp_password"
				with (
					patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
					patch.object(dispatch, "_get_email_account_provider", return_value=provider),
					patch.object(
						dispatch,
						"_classify_email_account",
						return_value=frappe._dict(mode=auth_mode, reason=""),
					),
				):
					self.assertIs(dispatch.email_routes_to_standard("ACC"), expected)


class TestBroadcastPathUsesGuard(unittest.TestCase):
	"""``broadcast.aws.should_use_aws`` applies the same guard to Email rows only."""

	def _row(self, channel: str = "Email"):
		"""Build a Broadcast Channel row on the AWS engine."""
		return frappe._dict(
			channel=channel,
			delivery_engine="AWS",
			email_account="ACC",
			recipient_count=ABOVE_THRESHOLD,
		)

	def _route(self, plan_data: dict, provider: str, channel: str = "Email") -> bool:
		"""Run Broadcast routing with mocked plan data, provider, threshold and readiness."""
		auth_mode = "msuite_oauth" if provider in OAUTH_PROVIDERS else "smtp_password"
		with (
			patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
			patch.object(dispatch, "_get_email_account_provider", return_value=provider),
			patch.object(
				dispatch,
				"_classify_email_account",
				return_value=frappe._dict(mode=auth_mode, reason=""),
			),
			patch.object(broadcast_aws, "get_min_recipient_threshold", return_value=0),
			patch.object(broadcast_aws, "is_ready", return_value=True),
		):
			return broadcast_aws.should_use_aws(frappe._dict(name="BC"), self._row(channel))

	def test_relay_engine_keeps_email_off_aws(self):
		"""A pushed Relay engine now applies to Broadcast Email rows too."""
		self.assertFalse(self._route({"email_bulk_engine": EmailBulkEngine.RELAY}, SMTP))

	def test_checked_box_keeps_oauth_off_aws(self):
		"""Checked box + OAuth mailbox stays on Relay: SES cannot send for that address."""
		plan = {"email_bulk_engine": EmailBulkEngine.SES, "email_ses_domain_verified": True}
		for provider in OAUTH_PROVIDERS:
			with self.subTest(provider=provider):
				self.assertFalse(self._route(plan, provider))

	def test_absent_box_from_older_provider_keeps_oauth_off_aws(self):
		"""An older provider sends no checkbox key; OAuth stays on Relay."""
		plan = {"email_bulk_engine": EmailBulkEngine.SES}
		for provider in OAUTH_PROVIDERS:
			with self.subTest(provider=provider):
				self.assertFalse(self._route(plan, provider))

	def test_unchecked_box_lets_oauth_use_aws_mailbox_sender(self):
		"""Unchecked box + OAuth mailbox goes to AWS (mailbox sender)."""
		plan = {"email_bulk_engine": EmailBulkEngine.SES, "email_ses_domain_verified": False}
		for provider in OAUTH_PROVIDERS:
			with self.subTest(provider=provider):
				self.assertTrue(self._route(plan, provider))

	def test_smtp_imap_unaffected_by_checkbox(self):
		"""SMTP/IMAP always keeps AWS under the SES engine."""
		for checked in (True, False):
			with self.subTest(checked=checked):
				plan = {"email_bulk_engine": EmailBulkEngine.SES, "email_ses_domain_verified": checked}
				self.assertTrue(self._route(plan, SMTP))

	def test_no_pushed_engine_is_unchanged(self):
		"""Without a pushed engine (older provider), the row's own engine decides."""
		self.assertTrue(self._route({}, "Gmail OAuth"))

	def test_other_channels_ignore_the_email_engine(self):
		"""SMS and WhatsApp rows never read the Email engine."""
		plan = {"email_bulk_engine": EmailBulkEngine.RELAY}
		for channel in ("SMS", "WhatsApp"):
			with self.subTest(channel=channel):
				self.assertTrue(self._route(plan, SMTP, channel=channel))
