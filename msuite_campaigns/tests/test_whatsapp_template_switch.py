# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""A WhatsApp template can be disabled for broadcasts. A template can be deleted, also from its broadcasts."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1 import broadcast as broadcast_api
from msuite_campaigns.broadcast.api.v1 import template as template_api
from msuite_campaigns.broadcast.whatsapp_template_switch import (
	FIELDNAME,
	TEMPLATE_DOCTYPE,
	check_enabled,
	sync_custom_field,
)

DELETE = "msuite_whatsapp.api.v1.app.crud.delete_whatsapp_template"


class TestWhatsAppTemplateSwitch(IntegrationTestCase):
	def setUp(self) -> None:
		super().setUp()
		self.addCleanup(frappe.set_user, "Administrator")
		self.addCleanup(frappe.db.rollback)
		if not frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
			self.skipTest("msuite_whatsapp is not installed")
		if not frappe.get_meta(TEMPLATE_DOCTYPE).has_field(FIELDNAME):
			sync_custom_field()
		self.template = frappe.new_doc(TEMPLATE_DOCTYPE)
		self.template.update({"template_name": "switch_test", "status": "APPROVED", "template": "Hello"})
		self.template.name = f"switch_test-{frappe.generate_hash(length=8)}"
		self.template.db_insert()
		self.row = frappe._dict(channel="WhatsApp", whatsapp_template=self.template.name)

	def _use_in_broadcast(self) -> str:
		return (
			frappe.get_doc(
				{
					"doctype": "Broadcast",
					"title": "Switch test",
					"recipient_source": "Individual",
					"channels": [{"channel": "WhatsApp", "whatsapp_template": self.template.name}],
				}
			)
			.insert(ignore_links=True, ignore_mandatory=True)
			.name
		)

	def test_a_disabled_template_is_not_launched(self) -> None:
		check_enabled(self.row)
		self.assertEqual(template_api.set_whatsapp_enabled(self.template.name, 0), {"enabled": False})
		with self.assertRaisesRegex(frappe.ValidationError, "is disabled"):
			check_enabled(self.row)
		template_api.set_whatsapp_enabled(self.template.name, 1)
		check_enabled(self.row)

	def test_a_broadcast_with_a_disabled_template_is_not_ready(self) -> None:
		broadcast = frappe.get_doc("Broadcast", self._use_in_broadcast())
		template_api.set_whatsapp_enabled(self.template.name, 0)
		required = "msuite_campaigns.broadcast.doctype.broadcast.broadcast.REQUIRED_CHANNEL_FIELDS"
		with patch.dict(required, clear=True), self.assertRaisesRegex(frappe.ValidationError, "is disabled"):
			broadcast.check_ready_to_launch()

	def test_only_an_approved_template_that_is_not_for_login_codes(self) -> None:
		def problem(**values) -> str:
			frappe.db.set_value(TEMPLATE_DOCTYPE, self.template.name, values)
			doc = {"title": "x", "recipient_source": "Individual", "channels": [dict(self.row)]}
			return broadcast_api.launch_warnings(json.dumps(doc))["template_problem"]

		self.assertEqual(problem(status="APPROVED", category="MARKETING"), "")
		self.assertIn("not approved by WhatsApp (status: Draft)", problem(status="Draft"))
		with self.assertRaisesRegex(frappe.ValidationError, "not approved"):
			check_enabled(self.row)
		for category in ("AUTHENTICATION", "OTP"):
			self.assertIn("is for login codes", problem(status="APPROVED", category=category))

	def test_the_switch_leaves_status_and_modified(self) -> None:
		before = frappe.db.get_value(TEMPLATE_DOCTYPE, self.template.name, ["status", "modified"])
		template_api.set_whatsapp_enabled(self.template.name, 0)
		self.assertEqual(
			frappe.db.get_value(TEMPLATE_DOCTYPE, self.template.name, ["status", "modified"]), before
		)

	def test_needs_permission(self) -> None:
		frappe.set_user("Guest")
		with self.assertRaises(frappe.PermissionError):
			template_api.set_whatsapp_enabled(self.template.name, 0)
		with patch(DELETE) as delete, self.assertRaises(frappe.PermissionError):
			template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name)
		delete.assert_not_called()

	def test_a_template_in_use_is_deleted_only_when_unlinked(self) -> None:
		name = self._use_in_broadcast()
		with patch(DELETE) as delete:
			res = template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name)
			self.assertEqual((res["deleted"], res["linked"]), (False, True))
			delete.assert_not_called()
			res = template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name, unlink=1)
			self.assertTrue(res["deleted"])
			delete.assert_called_once()
		self.assertFalse(frappe.db.get_value("Broadcast Channel", {"parent": name}, "whatsapp_template"))

	def test_a_scheduled_or_sending_broadcast_keeps_its_template(self) -> None:
		name = self._use_in_broadcast()
		for status in template_api.NEEDS_TEMPLATE:
			frappe.db.set_value("Broadcast", name, "status", status)
			with patch(DELETE) as delete:
				res = template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name, unlink=1)
			self.assertEqual((res["deleted"], res["linked"]), (False, False), status)
			self.assertIn(name, res["reason"])
			delete.assert_not_called()
		self.assertEqual(
			frappe.db.get_value("Broadcast Channel", {"parent": name}, "whatsapp_template"), self.template.name
		)

	def test_an_email_template_in_use_elsewhere_keeps_its_broadcasts(self) -> None:
		email = frappe.get_doc(
			{"doctype": "Email Template", "name": f"Switch {frappe.generate_hash(length=8)}", "subject": "Hi", "response": "Hi"}
		).insert()
		broadcast = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": "Switch test",
				"recipient_source": "Individual",
				"channels": [{"channel": "Email", "email_template": email.name}],
			}
		).insert(ignore_links=True, ignore_mandatory=True)
		with patch("frappe.delete_doc", side_effect=frappe.LinkExistsError("a Notification uses it")):
			res = template_api.delete_template("Email Template", email.name, unlink=1)
		self.assertEqual((res["deleted"], res["linked"]), (False, False))
		link = {"parent": broadcast.name}
		self.assertEqual(frappe.db.get_value("Broadcast Channel", link, "email_template"), email.name)
		self.assertTrue(template_api.delete_template("Email Template", email.name, unlink=1)["deleted"])
		self.assertFalse(frappe.db.exists("Email Template", email.name))

	def test_only_a_template_on_meta_is_deleted_there(self) -> None:
		with patch(DELETE) as delete:
			template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name)
			delete.assert_called_once_with(self.template.name, delete_from_whatsapp=0)
			delete.reset_mock()
			self.template.db_set("id", "123")
			template_api.delete_template(TEMPLATE_DOCTYPE, self.template.name)
			delete.assert_called_once_with(self.template.name, delete_from_whatsapp=1)
