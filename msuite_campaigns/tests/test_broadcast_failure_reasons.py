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

	def test_whatsapp_marketing_limit_says_when_to_try_again(self):
		"""Meta's 131049 text repeats itself and does not say what to do."""
		words = "This message was not delivered to maintain healthy ecosystem engagement."
		expected = "Meta limit: too many marketing messages, try again in 24 to 48 hours"
		self.assertEqual(failure_label(f"[131049] {words}: {words}", "131049"), expected)
		self.assertEqual(failure_label(f"[131049] {words}: {words}"), expected)
		self.assertEqual(failure_label("Not delivered", "131049"), expected)

	def test_whatsapp_errors_do_not_get_email_labels(self):
		"""Words such as "too many" or "blocked" belong to the email rules too."""
		cases = {
			"[131056] (Business Account, Consumer Account) pair rate limit hit: Too many messages":
				"Too many messages to this person in a short time. Wait a while, then try again.",
			"(#131026) Message undeliverable":
				"WhatsApp could not deliver this. The number may not be on WhatsApp, or the app may need an update.",
			"[199999] Sender blocked: Too many reports": "Sender blocked: Too many reports",
			"[199999] New problem: New problem.": "New problem",
			"[199999]": "WhatsApp gave no reason.",
		}
		for raw, expected in cases.items():
			with self.subTest(raw=raw):
				self.assertEqual(failure_label(raw), expected)

	def test_an_invalid_value_is_not_called_a_wrong_number_of_variables(self):
		"""131009 is a bad value, 132000 a wrong count. Meta's details name the value."""
		value = "WhatsApp did not accept a value in this message. Check the template's variables, buttons and links."
		old = "Parameter Mismatch — Number of variables supplied does not match template"
		cases = {
			f"{old} ((#131009) Parameter value is not valid)": value,  # stored before this was corrected
			"[131009] Parameter value is not valid: Parameter value is not valid.": value,
			"Invalid Value — WhatsApp did not accept a value ((#131009) Parameter value is not valid: Button 1 needs a flow token (text))":
				f"{value} WhatsApp says: Button 1 needs a flow token (text)",
			"[131009] Parameter value is not valid: Unsupported link": f"{value} WhatsApp says: Unsupported link",
			"[131009] (#131009) Parameter value is not valid": value,
		}
		for raw, expected in cases.items():
			with self.subTest(raw=raw):
				self.assertEqual(failure_label(raw, "131009"), expected)
		self.assertIn("number of template variables", failure_label("(#132000) Number of parameters does not match the expected number of params", "132000"))

	def test_smtp_reply_code_is_not_a_whatsapp_code(self):
		"""An SMTP code as the adapter code still uses the email rules."""
		self.assertEqual(failure_label("(550, b'5.1.1 user unknown')", "550"), "Mailbox does not exist")
