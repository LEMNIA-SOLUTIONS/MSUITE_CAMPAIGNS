# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The broadcast report shows one row per person, with their messages on every channel."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1.broadcast import get_broadcast_recipients
from msuite_campaigns.broadcast.recipients import bulk_insert_recipients

ASHA = {"full_name": "Asha", "phone": "+919876543210", "email": "asha@example.com"}
RAVI = {"full_name": "Ravi", "phone": "+919876543211", "email": "ravi@example.com"}
# has the phone number of Asha, and an email address of their own
KIRAN = {"full_name": "Kiran", "phone": "+919876543210", "email": "kiran@example.com"}


class TestBroadcastPeople(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		if not frappe.db.exists("DocType", "Channel Message"):
			self.skipTest("msuite_inbox is not installed")
		self.list = frappe.get_doc(
			{"doctype": "Recipient List", "list_name": f"People {frappe.generate_hash(length=8)}"}
		)
		for contact in (ASHA, RAVI, KIRAN):
			self.list.append(
				"contacts",
				{**contact, "phone_e164": contact["phone"], "email_normalized": contact["email"]},
			)
		self.list.insert(ignore_mandatory=True)
		self.broadcast = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": "People test",
				"recipient_source": "Recipient List",
				"recipient_list": self.list.name,
				"channels": [{"channel": "Email"}, {"channel": "WhatsApp"}],
			}
		).insert(ignore_links=True, ignore_mandatory=True)
		self._add("WhatsApp", ASHA["phone"], "Asha")
		self._add("WhatsApp", RAVI["phone"], "Ravi")
		self._add("Email", ASHA["email"], "Asha")
		self._add("Email", KIRAN["email"], "Kiran")

	def _add(self, channel: str, address: str, name: str) -> None:
		bulk_insert_recipients(self.broadcast.name, channel, [{"address": address, "recipient_name": name}])

	def _people(self, **options) -> tuple[list, int]:
		"""Return (name, [channels]) of each person, and the total."""
		res = get_broadcast_recipients(self.broadcast.name, by_person=1, **options)
		return [(p["recipient_name"], sorted(m["channel"] for m in p["messages"])) for p in res["rows"]], res["total"]

	def test_messages_to_one_person_are_one_row(self) -> None:
		self.assertEqual(
			self._people(), ([("Asha", ["Email", "WhatsApp"]), ("Ravi", ["WhatsApp"]), ("Kiran", ["Email"])], 3)
		)

	def test_pages_count_people(self) -> None:
		self.assertEqual(self._people(length=1), ([("Asha", ["Email", "WhatsApp"])], 3))
		self.assertEqual(self._people(start=1, length=2), ([("Ravi", ["WhatsApp"]), ("Kiran", ["Email"])], 3))
		self.assertEqual(self._people(start=3), ([], 3))

	def test_a_search_for_one_address_shows_the_whole_person(self) -> None:
		self.assertEqual(self._people(search="asha@example"), ([("Asha", ["Email", "WhatsApp"])], 1))
		self.assertEqual(self._people(search="100%s"), ([], 0))

	def test_a_channel_or_status_filter_shows_only_its_messages(self) -> None:
		self.assertEqual(self._people(channel="Email"), ([("Asha", ["Email"]), ("Kiran", ["Email"])], 2))
		message = frappe.db.get_value(
			"Channel Message", {"broadcast": self.broadcast.name, "recipient_address": ASHA["phone"]}
		)
		frappe.db.set_value("Channel Message", message, "status", "failed")
		self.assertEqual(self._people(status="Failed"), ([("Asha", ["WhatsApp"])], 1))

	def test_the_same_name_is_not_the_same_person(self) -> None:
		self._add("Email", "other.asha@example.com", "Asha")
		people, total = self._people()
		self.assertEqual((people[-1], total), (("Asha", ["Email"]), 4))

	def test_without_read_access_to_the_list_nobody_is_linked(self) -> None:
		check = frappe.has_permission

		def no_lists(doctype=None, *args, **kwargs):
			return False if doctype == "Recipient List" else check(doctype, *args, **kwargs)

		with patch("frappe.has_permission", side_effect=no_lists):
			people, total = self._people()
		self.assertEqual((total, {len(channels) for _name, channels in people}), (4, {1}))

	def test_one_row_per_message_stays_the_default(self) -> None:
		self.assertEqual(get_broadcast_recipients(self.broadcast.name)["total"], 4)
