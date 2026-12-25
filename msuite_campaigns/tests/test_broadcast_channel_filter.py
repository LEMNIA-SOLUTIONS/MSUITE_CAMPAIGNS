# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The channel filter of the broadcast list and of the numbers above it."""

from __future__ import annotations

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.broadcast import get_broadcast_metrics, list_broadcasts


class TestChannelFilter(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		frappe.set_user("Administrator")
		self.addCleanup(frappe.db.rollback)
		self.mark = frappe.generate_hash(length=8)
		self.make("Email", status="Failed", email_template=f"offer {self.mark}")
		self.make("WhatsApp")
		self.make("Email", "WhatsApp")
		self.make()

	def make(self, *channels: str, status: str = "Draft", **values) -> None:
		"""Make a broadcast on these channels. Its title names them."""
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"{self.mark} {'+'.join(channels) or 'none'}",
				"recipient_source": "Individual",
				"channels": [{"channel": channel, **values} for channel in channels],
			}
		).insert(ignore_links=True, ignore_mandatory=True)
		doc.db_set("status", status)

	def titles(self, **filters) -> list[str]:
		"""Return the channels in the titles of the broadcasts found, and check the total."""
		found = list_broadcasts(search=self.mark, **filters)
		self.assertEqual(found["total"], len(found["rows"]))
		return sorted(row["title"].split()[1] for row in found["rows"])

	def test_each_channel_shows_its_broadcasts_once(self):
		for channel in ("email", "Email", " EMAIL "):
			self.assertEqual(self.titles(channel=channel), ["Email", "Email+WhatsApp"])
		self.assertEqual(self.titles(channel="whatsapp"), ["Email+WhatsApp", "WhatsApp"])
		self.assertEqual(self.titles(channel="sms"), [])

	def test_no_channel_shows_all(self):
		for blank in ("", "  "):
			self.assertEqual(self.titles(channel=blank), ["Email", "Email+WhatsApp", "WhatsApp", "none"])

	def test_an_unknown_channel_shows_nothing(self):
		for channel in ("fax", "ai_call", "' or 1=1 --", "%"):
			with self.subTest(channel):
				self.assertEqual(self.titles(channel=channel), [])
				self.assertEqual(get_broadcast_metrics(channel=channel)["total"], 0)

	def test_it_works_together_with_the_other_filters(self):
		self.assertEqual(self.titles(channel="email", template=f"offer {self.mark}"), ["Email"])
		self.assertEqual(self.titles(channel="whatsapp", template=f"offer {self.mark}"), [])
		self.assertEqual(self.titles(channel="email", status="Failed"), ["Email"])

	def test_the_numbers_count_what_the_list_shows(self):
		for channel in ("", "email", "whatsapp", "sms"):
			with self.subTest(channel):
				numbers = get_broadcast_metrics(channel=channel)
				self.assertEqual(numbers["total"], list_broadcasts(channel=channel)["total"])
				self.assertEqual(numbers["failed"], list_broadcasts(channel=channel, status="Failed")["total"])

	def test_an_older_call_by_position_keeps_its_meaning(self):
		found = list_broadcasts("[]", self.mark, "", "", "custom", "2001-01-01", "2001-01-02")
		self.assertEqual(found["total"], 0)

	def test_the_numbers_need_read_access(self):
		self.addCleanup(frappe.set_user, "Administrator")
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			get_broadcast_metrics(channel="email")
