# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for Task 5: should_use_aws honors email_ses_domain_verified checkbox."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from msuite_core.constants import EmailBulkEngine
from msuite_core.services.plans import plan_enforcer

from msuite_campaigns.aws_pipeline import dispatch
from msuite_campaigns.broadcast import aws as broadcast_aws

SMTP_PROVIDER = "SMTP/IMAP"
THRESHOLD_LIMIT = 10
BELOW_OR_EQUAL_THRESHOLD = 10
ABOVE_THRESHOLD = 11


def _make_bulk_email_doc(
	name: str = "BEM-TEST",
	delivery_engine: str = "AWS",
	recipient_count: int = ABOVE_THRESHOLD,
) -> frappe._dict:
	"""Create an in-memory Bulk Email Message dict for routing tests.

	Args:
		name: Document name identifier.
		delivery_engine: Document-level delivery engine ('AWS' or 'Standard').
		recipient_count: Number of synthetic recipients to attach.

	Returns:
		frappe._dict: Mock Bulk Email Message document.

	Raises:
		None.

	Side effects:
		None.
	"""
	return frappe._dict(
		doctype="Bulk Email Message",
		name=name,
		delivery_engine=delivery_engine,
		email_account="ACC-EMAIL-TEST",
		recipients=[f"user{i}@example.com" for i in range(recipient_count)],
	)


class TestShouldUseAwsEmailSender(IntegrationTestCase):
	"""Verify should_use_aws honors email_ses_domain_verified across providers and engines."""

	def setUp(self):
		"""Set up mock is_ready patch for routing tests.

		Returns:
			None.

		Raises:
			None.

		Side effects:
			Patches dispatch.is_ready to return True for isolated routing checks.
		"""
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

	def test_get_email_ses_domain_verified_getter(self):
		"""get_email_ses_domain_verified returns bool and defaults to False on absent or invalid values.

		Returns:
			None.

		Raises:
			AssertionError: If getter returns unexpected boolean for valid, missing, or invalid inputs.

		Side effects:
			None.
		"""
		cases = [
			({"email_ses_domain_verified": True}, True),
			({"email_ses_domain_verified": 1}, True),
			({"email_ses_domain_verified": False}, False),
			({"email_ses_domain_verified": 0}, False),
			({}, False),
			(None, False),
			({"email_ses_domain_verified": "invalid"}, False),
			({"email_ses_domain_verified": ""}, False),
			({"email_ses_domain_verified": ["yes"]}, False),
		]
		for plan_data, expected in cases:
			with self.subTest(plan_data=plan_data):
				with patch.object(plan_enforcer, "get_plan_data", return_value=plan_data):
					result = plan_enforcer.get_email_ses_domain_verified()
					self.assertIs(result, expected)

	def test_routing_matrix_provider_by_checkbox_by_engine(self):
		"""Parametrized check over provider x checkbox x engine for dispatch.should_use_aws.

		Returns:
			None.

		Raises:
			AssertionError: If routing result or warning logging does not match expected matrix.

		Side effects:
			None.
		"""
		matrix = [
			# engine Relay -> never AWS regardless of provider or checkbox
			(EmailBulkEngine.RELAY, False, "Gmail OAuth", False, False),
			(EmailBulkEngine.RELAY, True, "Gmail OAuth", False, False),
			(EmailBulkEngine.RELAY, False, "Outlook OAuth", False, False),
			(EmailBulkEngine.RELAY, True, "Outlook OAuth", False, False),
			(EmailBulkEngine.RELAY, False, SMTP_PROVIDER, False, False),
			(EmailBulkEngine.RELAY, True, SMTP_PROVIDER, False, False),
			# engine SES, checkbox unchecked -> AWS allowed for all providers
			(EmailBulkEngine.SES, False, "Gmail OAuth", True, False),
			(EmailBulkEngine.SES, False, "Outlook OAuth", True, False),
			(EmailBulkEngine.SES, False, SMTP_PROVIDER, True, False),
			# engine SES, checkbox checked -> OAuth falls back to Relay with warning; SMTP uses AWS
			(EmailBulkEngine.SES, True, "Gmail OAuth", False, True),
			(EmailBulkEngine.SES, True, "Outlook OAuth", False, True),
			(EmailBulkEngine.SES, True, SMTP_PROVIDER, True, False),
		]
		for engine, verified, provider, expected_aws, expect_warning in matrix:
			with self.subTest(engine=engine, verified=verified, provider=provider):
				doc = _make_bulk_email_doc(name=f"BEM-{engine}-{verified}-{provider}")
				plan_data = {
					"email_bulk_engine": engine,
					"email_ses_domain_verified": verified,
					"aws_min_recipient_threshold": 0,
				}
				with (
					patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
					patch.object(dispatch, "_get_email_account_provider", return_value=provider),
					patch("frappe.logger") as mock_logger,
				):
					self.assertIs(dispatch.should_use_aws(doc), expected_aws)
					if expect_warning:
						mock_logger.return_value.warning.assert_called()
					else:
						mock_logger.return_value.warning.assert_not_called()

	def test_missing_checkbox_key_keeps_oauth_on_relay(self):
		"""A missing email_ses_domain_verified key (older provider) keeps OAuth senders on Relay.

		Changed from asserting AWS: an older provider and Lambda do not know the mailbox sender,
		so they would try SES with an address SES cannot send for. SMTP/IMAP is unaffected.

		Returns:
			None.

		Raises:
			AssertionError: If an OAuth sender is routed to AWS without the checkbox key.

		Side effects:
			None.
		"""
		for provider, expected in (("Gmail OAuth", False), ("Outlook OAuth", False), (SMTP_PROVIDER, True)):
			with self.subTest(provider=provider):
				doc = _make_bulk_email_doc(name=f"BEM-MISSING-{provider}")
				with (
					patch.object(
						plan_enforcer,
						"get_plan_data",
						return_value={"email_bulk_engine": EmailBulkEngine.SES, "aws_min_recipient_threshold": 0},
					),
					patch.object(dispatch, "_get_email_account_provider", return_value=provider),
				):
					self.assertIs(dispatch.should_use_aws(doc), expected)

	def test_threshold_and_is_ready_still_gate_unchecked_oauth_senders(self):
		"""Unchecked OAuth sender still routes Standard if count <= threshold or is_ready is False.

		Returns:
			None.

		Raises:
			AssertionError: If threshold or readiness gate is bypassed.

		Side effects:
			None.
		"""
		plan_data = {
			"email_bulk_engine": EmailBulkEngine.SES,
			"email_ses_domain_verified": False,
			"aws_min_recipient_threshold": THRESHOLD_LIMIT,
		}
		small_doc = _make_bulk_email_doc(name="BEM-SMALL", recipient_count=BELOW_OR_EQUAL_THRESHOLD)
		large_doc = _make_bulk_email_doc(name="BEM-LARGE", recipient_count=ABOVE_THRESHOLD)

		with (
			patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
			patch.object(dispatch, "_get_email_account_provider", return_value="Gmail OAuth"),
		):
			self.assertFalse(dispatch.should_use_aws(small_doc))
			self.assertTrue(dispatch.should_use_aws(large_doc))

		with (
			patch.object(plan_enforcer, "get_plan_data", return_value=plan_data),
			patch.object(dispatch, "_get_email_account_provider", return_value="Gmail OAuth"),
			patch.object(dispatch, "is_ready", return_value=False),
		):
			self.assertFalse(dispatch.should_use_aws(large_doc))

	def test_broadcast_path_routes_oauth_sender_to_aws(self):
		"""Broadcast aws.should_use_aws routes an Email OAuth sender to AWS when the box is unchecked.

		Returns:
			None.

		Raises:
			AssertionError: If Broadcast AWS routing rejects an OAuth Email sender.

		Side effects:
			None.
		"""
		broadcast_doc = frappe._dict(name="BC-OAUTH-TEST")
		channel_row = frappe._dict(
			channel="Email",
			delivery_engine="AWS",
			email_account="ACC-GMAIL-OAUTH",
			recipient_count=ABOVE_THRESHOLD,
		)
		# Plan data is pinned to "unchecked box": without it the test read the site's real
		# plan data. Checked/absent-box cases live in test_email_routing_guard.py.
		with (
			patch.object(
				plan_enforcer,
				"get_plan_data",
				return_value={"email_bulk_engine": EmailBulkEngine.SES, "email_ses_domain_verified": False},
			),
			patch.object(dispatch, "_get_email_account_provider", return_value="Gmail OAuth"),
			patch.object(broadcast_aws, "get_min_recipient_threshold", return_value=THRESHOLD_LIMIT),
			patch.object(broadcast_aws, "is_ready", return_value=True),
		):
			self.assertTrue(broadcast_aws.should_use_aws(broadcast_doc, channel_row))
