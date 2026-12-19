# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for email bulk engine routing, threshold evaluation, and OAuth fallback.

Verifies:
1. Provider-pushed Relay engine forces Bulk Email Message to Standard delivery.
2. Provider-pushed SES falls back to Relay when sender Email Account uses Gmail/Outlook OAuth.
3. Provider-pushed SES allows AWS send when sender Email Account uses SMTP/IMAP.
4. Absence of pushed engine preserves document delivery_engine field.
5. Unrecognised pushed engine values are ignored.
6. SMS and WhatsApp bulk message routing remains unaffected by email bulk engine.
7. Boundary threshold: recipient count equal to threshold routes to Standard, above routes to AWS.
"""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase
from msuite_core.services.plans import plan_enforcer

from msuite_campaigns.aws_pipeline import dispatch

TEST_THRESHOLD_LIMIT = 10
EXACT_THRESHOLD_COUNT = 10
ABOVE_THRESHOLD_COUNT = 11


class TestEmailEngineRouting(IntegrationTestCase):
	"""Test suite for Bulk Email Message engine routing per provider pushed plan data."""

	def setUp(self):
		super().setUp()
		self.patch_is_ready = patch.object(dispatch, "is_ready", return_value=True)
		self.mock_is_ready = self.patch_is_ready.start()
		self.addCleanup(self.patch_is_ready.stop)
		self.patch_classifier = patch.object(
			dispatch,
			"_classify_email_account",
			return_value=frappe._dict(mode="smtp_password", reason=""),
		)
		self.patch_classifier.start()
		self.addCleanup(self.patch_classifier.stop)

	def test_pushed_relay_overrides_doc_aws_engine(self):
		"""Pushed Relay engine must force Bulk Email Message to Standard (return False)."""
		doc = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-RELAY-OVERRIDE",
			delivery_engine="AWS",
			email_account="ACC-SMTP-1",
			recipients=["r1@example.com", "r2@example.com"],
		)
		with patch.object(
			plan_enforcer,
			"get_plan_data",
			return_value={"email_bulk_engine": "Relay", "aws_min_recipient_threshold": 0},
		):
			self.assertFalse(dispatch.should_use_aws(doc))

	def test_pushed_ses_with_oauth_gmail_account_falls_back_to_relay(self):
		"""Pushed SES engine must fall back to Relay (False) when account uses Gmail or Outlook OAuth."""
		for oauth_provider in ("Gmail OAuth", "Outlook OAuth"):
			doc = frappe._dict(
				doctype="Bulk Email Message",
				name=f"BEM-OAUTH-{oauth_provider.replace(' ', '-')}",
				delivery_engine="AWS",
				email_account="ACC-OAUTH",
				recipients=["r1@example.com", "r2@example.com"],
			)
			with (
				patch.object(
					plan_enforcer,
					"get_plan_data",
					return_value={
						"email_bulk_engine": "SES",
						"email_ses_domain_verified": True,
						"aws_min_recipient_threshold": 0,
					},
				),
				patch.object(
					dispatch,
					"_get_email_account_provider",
					return_value=oauth_provider,
				),
				patch("frappe.logger") as mock_logger,
			):
				self.assertFalse(dispatch.should_use_aws(doc))
				mock_logger.return_value.warning.assert_called()

	def test_pushed_ses_with_oauth_plain_dict_doc_falls_back_without_raising(self):
		"""Plain dict doc with pushed SES and OAuth sender must return False without raising.

		:return: None.
		:raises: AssertionError if routing does not return False.
		:side effects: Logs warning via frappe.logger.
		"""
		dict_doc = {
			"doctype": "Bulk Email Message",
			"name": "BEM-DICT-OAUTH",
			"delivery_engine": "AWS",
			"email_account": "ACC-OAUTH",
			"recipients": ["r1@example.com", "r2@example.com"],
		}
		with (
			patch.object(
				plan_enforcer,
				"get_plan_data",
				return_value={
					"email_bulk_engine": "SES",
					"email_ses_domain_verified": True,
					"aws_min_recipient_threshold": 0,
				},
			),
			patch.object(
				dispatch,
				"_get_email_account_provider",
				return_value="Gmail OAuth",
			),
			patch("frappe.logger") as mock_logger,
		):
			self.assertFalse(dispatch.should_use_aws(dict_doc))
			mock_logger.return_value.warning.assert_called()

	def test_pushed_ses_with_smtp_account_uses_aws_when_ready(self):
		"""Pushed SES engine routes to AWS (True) when account uses SMTP/IMAP and AWS is ready."""
		doc = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-SMTP-READY",
			delivery_engine="AWS",
			email_account="ACC-SMTP-VALID",
			recipients=["r1@example.com", "r2@example.com"],
		)
		with (
			patch.object(
				plan_enforcer,
				"get_plan_data",
				return_value={
					"email_bulk_engine": "SES",
					"email_ses_domain_verified": True,
					"aws_min_recipient_threshold": 0,
				},
			),
			patch.object(
				dispatch,
				"_get_email_account_provider",
				return_value="SMTP/IMAP",
			),
		):
			self.assertTrue(dispatch.should_use_aws(doc))

	def test_no_pushed_engine_keeps_doc_delivery_engine(self):
		"""When no engine is pushed, document delivery_engine decides routing."""
		doc_standard = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-DOC-STD",
			delivery_engine="Standard",
			email_account="ACC-SMTP-1",
			recipients=["r1@example.com", "r2@example.com"],
		)
		doc_aws = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-DOC-AWS",
			delivery_engine="AWS",
			email_account="ACC-SMTP-1",
			recipients=["r1@example.com", "r2@example.com"],
		)
		with patch.object(plan_enforcer, "get_plan_data", return_value={}):
			self.assertFalse(dispatch.should_use_aws(doc_standard))
			self.assertTrue(dispatch.should_use_aws(doc_aws))

	def test_pushed_garbage_engine_is_ignored(self):
		"""Unrecognised engine string is ignored and falls back to document delivery_engine."""
		doc_aws = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-GARBAGE-AWS",
			delivery_engine="AWS",
			email_account="ACC-SMTP-1",
			recipients=["r1@example.com", "r2@example.com"],
		)
		doc_std = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-GARBAGE-STD",
			delivery_engine="Standard",
			email_account="ACC-SMTP-1",
			recipients=["r1@example.com", "r2@example.com"],
		)
		with patch.object(
			plan_enforcer,
			"get_plan_data",
			return_value={"email_bulk_engine": "UNKNOWN_ENGINE"},
		):
			self.assertIsNone(plan_enforcer.get_email_bulk_engine())
			self.assertTrue(dispatch.should_use_aws(doc_aws))
			self.assertFalse(dispatch.should_use_aws(doc_std))

	def test_sms_and_whatsapp_docs_unaffected_by_email_engine(self):
		"""SMS and WhatsApp bulk messages are not affected by email bulk engine settings."""
		sms_doc = frappe._dict(
			doctype="Bulk SMS Message",
			name="BSM-UNAFFECTED",
			delivery_engine="AWS",
			recipients=["1234567890"],
		)
		wa_doc = frappe._dict(
			doctype="Bulk WhatsApp Message",
			name="BWM-UNAFFECTED",
			delivery_engine="AWS",
			recipients=["1234567890"],
		)
		# The WhatsApp count reads child rows from the database, which is not what this test is about.
		with patch.object(
			plan_enforcer,
			"get_plan_data",
			return_value={"email_bulk_engine": "Relay", "aws_min_recipient_threshold": 0},
		), patch.object(dispatch, "resolve_recipient_count", return_value=1):
			self.assertTrue(dispatch.should_use_aws(sms_doc))
			self.assertTrue(dispatch.should_use_aws(wa_doc))

	def test_threshold_boundary_equal_routes_standard_above_routes_aws(self):
		"""Recipient count == threshold routes Standard; count > threshold routes AWS."""
		equal_recipients = [f"rec{i}@example.com" for i in range(EXACT_THRESHOLD_COUNT)]
		above_recipients = [f"rec{i}@example.com" for i in range(ABOVE_THRESHOLD_COUNT)]

		doc_equal = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-THRESH-EQ",
			delivery_engine="AWS",
			email_account="ACC-SMTP-1",
			recipients=equal_recipients,
		)
		doc_above = frappe._dict(
			doctype="Bulk Email Message",
			name="BEM-THRESH-ABOVE",
			delivery_engine="AWS",
			email_account="ACC-SMTP-1",
			recipients=above_recipients,
		)
		with (
			patch.object(
				plan_enforcer,
				"get_plan_data",
				return_value={
					"email_bulk_engine": "SES",
					"aws_min_recipient_threshold": TEST_THRESHOLD_LIMIT,
				},
			),
			patch.object(
				dispatch,
				"_get_email_account_provider",
				return_value="SMTP/IMAP",
			),
		):
			self.assertFalse(dispatch.should_use_aws(doc_equal))
			self.assertTrue(dispatch.should_use_aws(doc_above))

	def test_get_min_recipient_threshold_logs_warning_on_exception(self):
		"""Exception in get_min_recipient_threshold logs a warning and returns 0.

		:return: None.
		:raises: AssertionError if return is non-zero or warning is not logged.
		:side effects: Logs warning via frappe.logger.
		"""
		with (
			patch(
				"msuite_core.services.plans.plan_enforcer.get_aws_min_recipient_threshold",
				side_effect=RuntimeError("threshold lookup failed"),
			),
			patch("frappe.logger") as mock_logger,
		):
			threshold = dispatch.get_min_recipient_threshold()
			self.assertEqual(threshold, 0)
			mock_logger.return_value.warning.assert_called()

	def test_get_email_account_provider_logs_warning_on_exception(self):
		"""Exception in _get_email_account_provider logs a warning and returns None.

		:return: None.
		:raises: AssertionError if return is not None or warning is not logged.
		:side effects: Logs warning via frappe.logger.
		"""
		with (
			patch(
				"frappe.get_cached_value",
				side_effect=RuntimeError("db connection failed"),
			),
			patch("frappe.logger") as mock_logger,
		):
			provider = dispatch._get_email_account_provider("ACC-NONEXISTENT")
			self.assertIsNone(provider)
			mock_logger.return_value.warning.assert_called()
