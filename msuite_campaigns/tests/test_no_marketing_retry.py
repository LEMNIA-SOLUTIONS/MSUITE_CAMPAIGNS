# Copyright (c) 2027, MSuite and contributors
# For license information, please see license.txt

"""A failed WhatsApp message of a marketing template is not sent again. Other failed messages can be."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import hub
from msuite_campaigns.broadcast.api.v1.broadcast import get_broadcast_recipients
from msuite_campaigns.broadcast.recipients import bulk_insert_recipients, get_recipient
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE

PHONE, EMAIL = "+919876543210", "zz-retry@example.com"


class TestNoMarketingRetry(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.db.rollback)
		for doctype in (TEMPLATE_DOCTYPE, "Channel Message"):
			if not frappe.db.exists("DocType", doctype):
				self.skipTest(f"{doctype} is not installed")
		for target in ("hub.start_channel", "quick_retry.send_alone", "aws.close_launch", "aws.forget_launch"):
			patcher = patch(f"msuite_campaigns.broadcast.{target}")
			patcher.start()
			self.addCleanup(patcher.stop)

	def _failed(self, category: str, *more: str) -> str:
		template = frappe.new_doc(TEMPLATE_DOCTYPE)
		template.update({"template_name": "zz_retry", "status": "APPROVED", "template": "Hi", "category": category})
		template.name = f"zz-{frappe.generate_hash(length=10)}"
		template.db_insert()
		channels = [{"channel": "WhatsApp", "whatsapp_template": template.name}, *({"channel": c} for c in more)]
		doc = {"doctype": "Broadcast", "title": "x", "recipient_source": "Individual", "channels": channels}
		name = frappe.get_doc(doc).insert(ignore_links=True, ignore_mandatory=True).name
		for channel in ("WhatsApp", *more):
			bulk_insert_recipients(name, channel, [{"address": PHONE if channel == "WhatsApp" else EMAIL}])
		frappe.db.set_value("Channel Message", {"broadcast": name}, {"status": "failed", "is_retryable": 1})
		frappe.db.set_value("Broadcast Channel", {"parent": name}, "status", "Failed")
		frappe.db.set_value("Broadcast", name, "status", "Failed")
		return name

	def _status(self, broadcast: str, address: str) -> str:
		return get_recipient({"broadcast": broadcast, "address": address}, ["status"]).status

	def test_a_marketing_message_is_refused(self) -> None:
		name = self._failed("MARKETING")
		self.assertEqual(get_broadcast_recipients(name, by_person=1)["no_retry"], ["WhatsApp"])
		message = get_recipient({"broadcast": name, "address": PHONE}).name
		with self.assertRaisesRegex(frappe.ValidationError, "marketing message"):
			hub.retry_recipient(name, message)
		with self.assertRaisesRegex(frappe.ValidationError, "marketing message"):
			hub.retry(name)
		self.assertEqual(self._status(name, PHONE), "Failed")

	def test_the_email_of_the_same_broadcast_is_sent_again(self) -> None:
		name = self._failed("MARKETING", "Email")
		self.assertEqual(list(hub.retry(name)), ["Email"])
		self.assertEqual((self._status(name, PHONE), self._status(name, EMAIL)), ("Failed", "Retrying"))

	def test_a_utility_message_is_sent_again(self) -> None:
		name = self._failed("UTILITY")
		self.assertEqual(get_broadcast_recipients(name, by_person=1)["no_retry"], [])
		hub.retry_recipient(name, get_recipient({"broadcast": name, "address": PHONE}).name)
		self.assertEqual(self._status(name, PHONE), "Retrying")
