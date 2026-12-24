# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The email a recipient got, as the report shows it, and the AWS manifest's variables."""

from __future__ import annotations

import json
import unittest

import frappe

from msuite_email.msuite_email import broadcast_channel as bc


class TestEmailCopy(unittest.TestCase):
	def test_shown_copy_keeps_the_unsubscribe_link_and_unwraps_tracking(self):
		unsub = "https://x.test/api/method/msuite_email.msuite_email.api.email_tracking.unsubscribe?token=abc"
		html = (
			'<a href="https://x.test/api/method/msuite_email.msuite_email.api.email_tracking.track_click?token=bad">Go</a>'
			f'<a href="{unsub}">Unsubscribe</a>'
			'<img src="https://x.test/api/method/msuite_email.msuite_email.api.email_tracking.track_open?token=t">'
		)
		shown = bc._untracked(html)
		self.assertIn(f'href="{unsub}"', shown)
		self.assertNotIn("track_open", shown)
		self.assertNotIn("track_click", shown)

	def test_aws_manifest_row_applies_the_template_variables(self):
		channel_row = frappe._dict(
			channel="Email",
			template_variables=json.dumps(
				{
					"company": {"type": "field", "value": "organization"},
					"event": {"type": "static", "value": "Launch day"},
				}
			),
		)
		broadcast = frappe._dict(name="BC-TEST", title="T", channels=[channel_row])
		row = bc.manifest_row(
			broadcast,
			channel_row,
			{"name": "R1", "address": "a@example.com", "recipient_name": "Soumya K", "recipient_data": json.dumps({"organization": "Walue Technologies"})},
		)
		self.assertEqual(row["variables"]["company"], "Walue Technologies")
		self.assertEqual(row["variables"]["event"], "Launch day")
		self.assertEqual(row["variables"]["first_name"], "Soumya")
