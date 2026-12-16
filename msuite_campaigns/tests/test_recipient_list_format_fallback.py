# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Validate contacts falls back to a format check when MillionVerifier is not set up."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.doctype.recipient_list.recipient_list import (
	format_only_verdict,
	verifier_not_configured,
)

NOT_CONFIGURED = "NOT_CONFIGURED: No active MSuite App row for platform 'MillionVerifier'"


def _not_configured_verify_many(emails, force=False):
	"""Stand-in for verify_many when the provider has no MillionVerifier record."""
	return {e: {"status": "error", "raw": {"error": NOT_CONFIGURED}, "cached": False} for e in emails}


def _down_verify_many(emails, force=False):
	"""Stand-in for verify_many when the relay is unreachable."""
	return {e: {"status": "error", "raw": {"error": "Connection timed out"}, "cached": False} for e in emails}


class TestFormatOnlyVerdict(IntegrationTestCase):
	"""Unit checks for the fallback decision."""

	def test_not_configured_markers(self):
		self.assertTrue(verifier_not_configured(NOT_CONFIGURED))
		self.assertTrue(verifier_not_configured("MSuite App 'MV' has no app_secret set"))
		self.assertFalse(verifier_not_configured("Connection timed out"))
		self.assertFalse(verifier_not_configured(None))

	def test_well_formed_becomes_ok_and_malformed_invalid(self):
		self.assertEqual(format_only_verdict("a@example.com", "error", NOT_CONFIGURED), ("ok", ""))
		self.assertEqual(
			format_only_verdict("bad@@example", "error", NOT_CONFIGURED),
			("invalid", "Not a valid email address"),
		)

	def test_other_results_are_unchanged(self):
		self.assertEqual(format_only_verdict("a@example.com", "error", "Connection timed out"), ("error", "Connection timed out"))
		self.assertEqual(format_only_verdict("a@example.com", "invalid", ""), ("invalid", ""))


class TestValidateContactsWithoutVerifier(IntegrationTestCase):
	"""validate_contacts stores format verdicts and reports them in the summary."""

	def setUp(self):
		super().setUp()
		frappe.set_user("Administrator")
		self.doc = frappe.get_doc({
			"doctype": "Recipient List",
			"list_name": f"_Test RL fallback {frappe.generate_hash(length=6)}",
			"source": "Manual",
			"contacts": [
				{"raw_email": "one@example.com"},
				{"raw_email": "two@example.com"},
				{"raw_email": "bad@@example"},
			],
		})
		self.doc.flags.ignore_permissions = True
		self.doc.insert()

	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def _statuses(self):
		return {c.raw_email: c.email_status for c in self.doc.contacts}

	def test_not_configured_uses_format_check(self):
		with patch("msuite_core.services.validation.email.verify_many", _not_configured_verify_many):
			summary = self.doc.validate_contacts(force=1)

		self.assertEqual(
			self._statuses(),
			{"one@example.com": "ok", "two@example.com": "ok", "bad@@example": "invalid"},
		)
		self.assertTrue(summary.get("email_format_only"))
		self.assertEqual(summary["email"], {"ok": 2, "invalid": 1})
		self.assertEqual(summary["email_accepted"], 2)
		self.assertEqual(self.doc.valid_email_count, 2)

	def test_relay_down_keeps_error(self):
		with patch("msuite_core.services.validation.email.verify_many", _down_verify_many):
			summary = self.doc.validate_contacts(force=1)

		self.assertEqual(self._statuses()["one@example.com"], "error")
		self.assertFalse(summary.get("email_format_only"))
