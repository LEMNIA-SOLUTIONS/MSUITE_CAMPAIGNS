# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for plain-language broadcast failure labels."""

from __future__ import annotations

import unittest

from msuite_campaigns.broadcast.failure_reasons import failure_label


class TestFailureLabel(unittest.TestCase):
	"""Raw channel errors map to labels a person can act on."""

	def test_smtp_replies_map_to_plain_labels(self):
		"""Raw SMTP exception text, as str(exc) gives it, maps to the matching label."""
		cases = {
			"(535, b'5.7.8 Username and Password not accepted. For more information, go to\\n5.7.8  https://support.google.com/mail/?p=BadCredentials')":
				"Email account could not log in to the mail server",
			"(530, b'5.7.57 Client not authenticated to send mail. [PN3PR01CA0123.INDPRD01.PROD.OUTLOOK.COM]')":
				"Email account could not log in to the mail server",
			"(530, b'5.7.0 Authentication Required. Learn more at https://support.google.com/mail/?p=WantAuthError')":
				"Email account could not log in to the mail server",
			"{'not-an-email': (553, b'5.1.3 The recipient address <not-an-email> is not a valid RFC 5321 address.')}":
				"Invalid email address",
			"{'not-an-email': (501, b'5.1.3 Invalid address')}":
				"Invalid email address",
			"{'nobody@example.com': (550, b'5.1.1 The email account that you tried to reach does not exist.')}":
				"Mailbox does not exist",
			"(552, b'5.2.2 The recipient\\'s inbox is out of storage space. mailbox full')":
				"Recipient's mailbox is full",
			"(550, b'5.7.1 Message rejected due to spam content')":
				"Blocked as spam by the recipient's mail server",
			"(421, b'4.7.0 Try again later, closing connection.')":
				"Mail server is limiting sends, try again later",
			"[Errno 60] Operation timed out":
				"Could not reach the mail server",
			"Connection unexpectedly closed":
				"Could not reach the mail server",
			"Mailbox hegdeadi01@gmail.com not connected on provider for client aditya-51dd7d":
				"Email account is not connected",
		}
		for raw, expected in cases.items():
			with self.subTest(raw=raw):
				self.assertEqual(failure_label(raw), expected)

	def test_error_code_wins_over_text(self):
		"""Adapter error codes set before sending give their own label."""
		self.assertEqual(
			failure_label("Recipient address is missing or empty", "INVALID_ADDRESS"), "Invalid email address"
		)

	def test_plain_text_is_kept_and_unknown_technical_text_is_generic(self):
		"""Short plain wording is shown as is; unknown technical text gets a generic label."""
		self.assertEqual(failure_label("Template was deleted"), "Template was deleted")
		self.assertEqual(failure_label("KeyError: 'subject' (line 42)"), "Could not be sent")
		self.assertEqual(failure_label(""), "")
