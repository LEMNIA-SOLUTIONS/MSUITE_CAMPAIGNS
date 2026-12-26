# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A launch warns about people who got a WhatsApp marketing template in the last day."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase
from frappe.utils import add_to_date, now_datetime

from msuite_campaigns.broadcast.api.v1 import broadcast as broadcast_api
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE

ASHA, RAVI = "+919812345670", "+919812345671"


class TestRecentMarketing(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		for doctype in (TEMPLATE_DOCTYPE, "Channel Message"):
			if not frappe.db.exists("DocType", doctype):
				self.skipTest(f"{doctype} is not installed")
		self.marketing = self._template("MARKETING")

	def _insert(self, doctype: str, **values) -> str:
		doc = frappe.new_doc(doctype)
		doc.update(values)
		doc.name = f"zz-{frappe.generate_hash(length=10)}"
		doc.db_insert()
		return doc.name

	def _template(self, category: str) -> str:
		return self._insert(TEMPLATE_DOCTYPE, template_name="recent", status="APPROVED", template="Hi", category=category)

	def _message(self, hours_ago: float, status: str = "delivered", **values) -> str:
		at = add_to_date(now_datetime(), hours=-hours_ago)
		values = {"recipient_address": ASHA, "template_name": self.marketing, **values}
		name = self._insert(
			"Channel Message", channel_type="WhatsApp", direction="Outbound", status=status, sent_at=at, **values
		)
		frappe.db.set_value("Channel Message", name, "creation", at, update_modified=False)
		return name

	def _warning(self, template: str | None = None, **values) -> str:
		doc = {
			"title": "Recent test",
			"status": "Draft",
			"recipient_source": "Individual",
			"schedule_mode": "Same for all channels",
			"channels": [{"channel": "WhatsApp", "status": "Draft", "whatsapp_template": template or self.marketing}],
			**values,
		}
		people = [{"address": ASHA}, {"address": RAVI}]
		return broadcast_api.launch_warnings(json.dumps(doc, default=str), json.dumps(people))["recent_marketing"]

	def test_names_who_got_one_in_the_last_day(self) -> None:
		self.assertEqual(self._warning(), "")
		self._message(2)
		self._message(3)
		self.assertIn(f"1 of 2 people got a WhatsApp marketing template less than 24 hours before this one ({ASHA})", self._warning())

	def test_older_failed_and_other_messages_do_not_count(self) -> None:
		self._message(25)
		self._message(1, status="failed")
		self._message(1, status="queued")
		self._message(1, template_name=self._template("UTILITY"))
		self._message(1, template_name=None)
		self.assertEqual(self._warning(), "")

	def test_a_template_that_is_not_marketing_does_not_warn(self) -> None:
		self._message(1)
		self.assertEqual(self._warning(self._template("UTILITY")), "")

	def test_template_known_from_the_broadcast_or_from_the_price(self) -> None:
		"""A message that AWS sent has no template of its own."""
		broadcast = self._insert("Broadcast", title="Sent before")
		self._insert(
			"Broadcast Channel", parent=broadcast, parenttype="Broadcast", parentfield="channels",
			channel="WhatsApp", whatsapp_template=self.marketing,
		)
		self._message(1, template_name=None, broadcast=broadcast)
		self._message(1, template_name=None, pricing_category="marketing_lite", recipient_address=RAVI)
		self.assertIn("2 of 2", self._warning())

	def test_sent_from_a_chat_or_an_automation(self) -> None:
		handle = self._insert("Channel Handle", channel_type="WhatsApp", platform_handle=RAVI.lstrip("+"))
		self._message(1, recipient_address=None, channel_handle=handle)
		self.assertIn(f"1 of 2 people got a WhatsApp marketing template less than 24 hours before this one ({RAVI})", self._warning())

	def test_a_later_launch_counts_from_its_own_time(self) -> None:
		self._message(2)
		self.assertEqual(self._warning(scheduled_time=add_to_date(now_datetime(), hours=30)), "")
		self.assertIn("1 of 2", self._warning(scheduled_time=add_to_date(now_datetime(), hours=5)))

	def test_hidden_from_a_user_without_the_whatsapp_channel(self) -> None:
		self._message(1)
		with patch.object(broadcast_api, "permitted_channels", return_value={"Email"}):
			self.assertEqual(self._warning(), "")
