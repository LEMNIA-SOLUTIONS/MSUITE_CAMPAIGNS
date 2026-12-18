# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for Task 4: unsupported Email Account fallback to Standard with reason logging and Comment."""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase
from msuite_core.constants import EmailBulkEngine
from msuite_core.services.plans import plan_enforcer

from msuite_campaigns.aws_pipeline import dispatch
from msuite_campaigns.broadcast import aws as broadcast_aws

TEST_SMTP_HOST = "smtp.office365.com"
TEST_SMTP_PASSWORD = "secret-password-should-never-appear"
TEST_CONNECTED_APP = "Microsoft-OAuth-App"
TEST_CONNECTED_USER = "mohmad.nihal@example.com"
ABOVE_THRESHOLD = 10


def _make_account(
	name: str,
	provider: str | None = "SMTP/IMAP",
	status: str = "Active",
	auth_method: str = "Basic",
	smtp_server: str = TEST_SMTP_HOST,
	password: str = TEST_SMTP_PASSWORD,
	connected_app: str | None = None,
	connected_user: str | None = None,
	needs_reauth: int = 0,
	enable_outgoing: int = 0,
) -> MagicMock:
	"""Build a mock Email Account document for routing fallback tests.

	Args:
		name: Email Account document name.
		provider: MSuite provider string.
		status: Account lifecycle status.
		auth_method: Frappe auth method ('Basic' or 'OAuth').
		smtp_server: Outgoing SMTP host.
		password: Password returned by get_password().
		connected_app: Linked Connected App name.
		connected_user: Linked user on Connected App.
		needs_reauth: Reauthorisation required flag.
		enable_outgoing: Outgoing enabled flag.

	Returns:
		MagicMock: Mock Email Account document.

	Raises:
		None.

	Side effects:
		None.
	"""
	fields = {
		"name": name,
		"email_id": name,
		"provider": provider,
		"status": status,
		"auth_method": auth_method,
		"smtp_server": smtp_server,
		"connected_app": connected_app,
		"connected_user": connected_user,
		"needs_reauth": needs_reauth,
		"enable_outgoing": enable_outgoing,
	}
	acc = MagicMock()
	for key, val in fields.items():
		setattr(acc, key, val)
	acc.get.side_effect = lambda key, default=None: fields.get(key, default)
	acc.get_password.return_value = password
	return acc


class TestUnsupportedMailboxFallback(IntegrationTestCase):
	"""Verify unsupported Email Accounts route to Standard with a visible reason."""

	def test_unsupported_account_routes_standard_logs_and_comments_broadcast(self):
		"""Unsupported account returns True from email_routes_to_standard, False from should_use_aws, logs, and comments."""
		unsupported_accounts = [
			_make_account(name="nopass@example.com", auth_method="Basic", password=""),
			_make_account(
				name="reauth@example.com",
				auth_method="OAuth",
				connected_app=TEST_CONNECTED_APP,
				connected_user=TEST_CONNECTED_USER,
				needs_reauth=1,
				enable_outgoing=1,
				password="",
			),
			_make_account(name="noprovider@example.com", provider="", enable_outgoing=0, password=""),
		]
		plan_data = {
			"email_bulk_engine": EmailBulkEngine.SES,
			"email_ses_domain_verified": False,
			"aws_min_recipient_threshold": 0,
		}

		for acc in unsupported_accounts:
			with self.subTest(account=acc.name):
				broadcast_doc = MagicMock()
				broadcast_doc.name = f"BC-{acc.name}"
				channel_row = frappe._dict(
					channel="Email",
					delivery_engine="AWS",
					email_account=acc,
					recipient_count=ABOVE_THRESHOLD,
				)
				mock_logger = MagicMock()

				with (
					patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
					patch.object(broadcast_aws, "get_min_recipient_threshold", return_value=0),
					patch.object(broadcast_aws, "is_ready", return_value=True),
					patch("frappe.db.exists", return_value=False),
					patch("frappe.logger", return_value=mock_logger),
				):
					self.assertTrue(dispatch.email_routes_to_standard(acc, broadcast_doc=broadcast_doc))
					self.assertFalse(broadcast_aws.should_use_aws(broadcast_doc, channel_row))

				mock_logger.warning.assert_called()
				logged_msg = str(mock_logger.warning.call_args.args[0])
				self.assertIn(acc.name, logged_msg)
				self.assertNotIn(TEST_SMTP_PASSWORD, logged_msg)

				broadcast_doc.add_comment.assert_called()
				comment_type, comment_text = broadcast_doc.add_comment.call_args.args
				self.assertEqual(comment_type, "Info")
				self.assertIn(acc.name, comment_text)
				self.assertNotIn(TEST_SMTP_PASSWORD, comment_text)

	def test_legacy_path_without_broadcast_doc_does_not_raise(self):
		"""Legacy Bulk Email Message path (no Broadcast doc) routes Standard without raising."""
		acc = _make_account(name="legacy-nopass@example.com", auth_method="Basic", password="")
		bulk_doc = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-LEGACY-FALLBACK",
			delivery_engine="AWS",
			email_account=acc,
			recipients=["r1@example.com", "r2@example.com"],
		)
		plan_data = {
			"email_bulk_engine": EmailBulkEngine.SES,
			"email_ses_domain_verified": False,
			"aws_min_recipient_threshold": 0,
		}
		mock_logger = MagicMock()

		with (
			patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
			patch.object(dispatch, "is_ready", return_value=True),
			patch("frappe.logger", return_value=mock_logger),
		):
			self.assertTrue(dispatch.email_routes_to_standard(acc))
			self.assertFalse(dispatch.should_use_aws(bulk_doc))

		mock_logger.warning.assert_called()
		self.assertIn(acc.name, str(mock_logger.warning.call_args.args[0]))

	def test_client_oauth_and_smtp_password_keep_existing_aws_routing(self):
		"""Supported client_oauth and smtp_password accounts keep existing AWS routing under SES."""
		supported_accounts = [
			_make_account(
				name="echopeak@example.com",
				provider="SMTP/IMAP",
				auth_method="OAuth",
				connected_app=TEST_CONNECTED_APP,
				connected_user=TEST_CONNECTED_USER,
				needs_reauth=0,
				enable_outgoing=1,
				password="",
			),
			_make_account(
				name="smtp-basic@example.com",
				provider="SMTP/IMAP",
				auth_method="Basic",
				smtp_server=TEST_SMTP_HOST,
				password=TEST_SMTP_PASSWORD,
			),
		]
		ses_plan = {
			"email_bulk_engine": EmailBulkEngine.SES,
			"email_ses_domain_verified": True,
			"aws_min_recipient_threshold": 0,
		}
		relay_plan = {
			"email_bulk_engine": EmailBulkEngine.RELAY,
			"email_ses_domain_verified": False,
			"aws_min_recipient_threshold": 0,
		}

		for acc in supported_accounts:
			with self.subTest(account=acc.name):
				broadcast_doc = MagicMock()
				broadcast_doc.name = f"BC-{acc.name}"
				channel_row = frappe._dict(
					channel="Email",
					delivery_engine="AWS",
					email_account=acc,
					recipient_count=ABOVE_THRESHOLD,
				)
				bulk_doc = frappe._dict(
					doctype="Bulk Email Message",
					name=f"BEM-{acc.name}",
					delivery_engine="AWS",
					email_account=acc,
					recipients=["r1@example.com", "r2@example.com"],
				)

				with (
					patch.object(plan_enforcer, "get_plan_data", return_value=ses_plan),
					patch.object(broadcast_aws, "get_min_recipient_threshold", return_value=0),
					patch.object(broadcast_aws, "is_ready", return_value=True),
					patch.object(dispatch, "is_ready", return_value=True),
				):
					self.assertFalse(dispatch.email_routes_to_standard(acc, broadcast_doc=broadcast_doc))
					self.assertTrue(broadcast_aws.should_use_aws(broadcast_doc, channel_row))
					self.assertTrue(dispatch.should_use_aws(bulk_doc))
					broadcast_doc.add_comment.assert_not_called()

				# Existing Relay rule still routes Standard for supported accounts.
				with (
					patch.object(plan_enforcer, "get_plan_data", return_value=relay_plan),
					patch.object(broadcast_aws, "get_min_recipient_threshold", return_value=0),
					patch.object(broadcast_aws, "is_ready", return_value=True),
				):
					self.assertTrue(dispatch.email_routes_to_standard(acc, broadcast_doc=broadcast_doc))
					self.assertFalse(broadcast_aws.should_use_aws(broadcast_doc, channel_row))
