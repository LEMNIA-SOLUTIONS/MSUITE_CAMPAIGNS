# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""`record_fields.fill_from_records`: a variable filled from a field shows each
recipient's own value, read from their record, though the list did not keep it."""

from __future__ import annotations

import json
import random
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1 import broadcast as bc_api
from msuite_campaigns.broadcast.record_fields import (
	check_record_doctype,
	fill_from_records,
	fill_names,
)
from msuite_campaigns.tests.test_broadcast_permissions import _get_or_create_user
from msuite_campaigns.tests.test_broadcast_template_check import _template

_RUN = random.randrange(10**6)


def _deny_record_reads(real_has_permission):
	"""Return a has_permission wrapper that denies read on CRM Lead and Contact."""

	def _wrapper(doctype=None, ptype="read", doc=None, user=None, throw=False, *args, **kwargs):
		if doctype in ("CRM Lead", "Contact") and ptype == "read":
			if throw:
				frappe.throw(f"No {ptype} permission for {doctype}", frappe.PermissionError)
			return False
		return real_has_permission(doctype, ptype=ptype, doc=doc, user=user, throw=throw, *args, **kwargs)

	return _wrapper


class TestBroadcastRecordFields(IntegrationTestCase):
	def setUp(self):
		frappe.set_user("Administrator")
		self.leads = {}
		for key, org, role in (("a", "Walue Technologies", "QA Lead"), ("b", "Acme", "CTO")):
			email = f"soumya-{key}-{_RUN}@example.com"
			lead = frappe.get_doc(
				{
					"doctype": "CRM Lead",
					"first_name": "Soumya",
					"email": email,
					"organization": org,
					"job_title": role,
				}
			).insert(ignore_permissions=True, ignore_mandatory=True)
			self.leads[key] = (email, lead)

	def tearDown(self):
		frappe.set_user("Administrator")
		frappe.db.rollback()

	def _broadcast(self, *rows):
		return frappe._dict(
			reference_doctype="CRM Lead",
			template_variable_map=[frappe._dict(r) for r in rows],
		)

	def test_each_recipient_gets_their_own_lead_values(self):
		b = self._broadcast(
			{"variable": "organization", "fill_type": "Field", "field": "organization"},
			{"variable": "job_title", "fill_type": "Field", "field": "job_title"},
		)
		rows = [
			{"address": self.leads["a"][0], "recipient_data": "{}"},
			{"address": self.leads["b"][0].upper(), "recipient_data": None},
		]
		fill_from_records(b, "Email", rows)
		self.assertEqual(
			json.loads(rows[0]["recipient_data"]), {"organization": "Walue Technologies", "job_title": "QA Lead"}
		)
		self.assertEqual(json.loads(rows[1]["recipient_data"]), {"organization": "Acme", "job_title": "CTO"})

	def test_a_value_the_list_holds_is_kept(self):
		b = self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"})
		rows = [{"address": self.leads["a"][0], "recipient_data": json.dumps({"organization": "From the list"})}]
		fill_from_records(b, "Email", rows)
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {"organization": "From the list"})

	def test_no_record_or_only_fixed_text_changes_nothing(self):
		rows = [{"address": f"nobody-{_RUN}@example.com", "recipient_data": "{}"}]
		fill_from_records(
			self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"}), "Email", rows
		)
		self.assertEqual(rows[0]["recipient_data"], "{}")
		fill_from_records(
			self._broadcast({"variable": "x", "fill_type": "Fixed text", "value": "Hi"}), "Email", rows
		)
		self.assertEqual(rows[0]["recipient_data"], "{}")

	def test_disallowed_reference_doctype_refused_in_fill_preview_and_save(self):
		with self.assertRaises(frappe.ValidationError):
			check_record_doctype("User")

		b = frappe._dict(
			reference_doctype="User",
			template_variable_map=[
				frappe._dict({"variable": "email", "fill_type": "Field", "field": "email"})
			],
		)
		rows = [
			{"address": self.leads["a"][0], "recipient_data": json.dumps({"email": "already@example.com"})}
		]
		with self.assertRaises(frappe.ValidationError):
			fill_from_records(b, "Email", rows)

		tpl = _template(body="<p>{{ email }}</p>", subject="Hello")
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZTestRF user {_RUN}",
				"recipient_source": "Individual",
				"status": "Draft",
				"reference_doctype": "User",
				"template_variable_map": [{"variable": "email", "fill_type": "Field", "field": "email"}],
				"channels": [
					{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": tpl}
				],
			}
		)
		with self.assertRaises(frappe.ValidationError):
			bc_api.preview_email(
				json.dumps(doc.as_dict(), default=str),
				json.dumps([{"address": self.leads["a"][0]}]),
			)
		with self.assertRaises(frappe.ValidationError):
			doc.insert(ignore_links=True)

	def test_campaign_user_preview_without_lead_read_gets_neither_value_nor_name(self):
		tpl = _template(
			body="<p>Hi {{ first_name or 'there' }}, {{ organization or 'no-org' }}</p>",
			subject="Hello",
		)
		lead_email, lead = self.leads["a"]
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZTestRF perm {_RUN}",
				"recipient_source": "Individual",
				"status": "Draft",
				"reference_doctype": "CRM Lead",
				"template_variable_map": [
					{"variable": "organization", "fill_type": "Field", "field": "organization"},
				],
				"channels": [
					{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": tpl}
				],
			}
		)
		limited_user = _get_or_create_user(f"rf-cu-{_RUN}@example.com", "Campaign User")

		real_hp = frappe.has_permission
		frappe.set_user(limited_user)
		with patch("frappe.has_permission", side_effect=_deny_record_reads(real_hp)):
			self.assertFalse(frappe.has_permission("CRM Lead", "read", doc=lead.name))
			limited_res = bc_api.preview_email(
				json.dumps(doc.as_dict(), default=str),
				json.dumps([{"address": lead_email}]),
			)
		self.assertNotIn("Walue Technologies", limited_res["html"])
		self.assertNotIn("Soumya", limited_res["html"])
		self.assertIn("Hi there, no-org", limited_res["html"])

		frappe.set_user("Administrator")
		admin_res = bc_api.preview_email(
			json.dumps(doc.as_dict(), default=str),
			json.dumps([{"address": lead_email}]),
		)
		self.assertIn("Walue Technologies", admin_res["html"])
		self.assertIn("Soumya", admin_res["html"])

	def test_a_lead_hidden_by_user_permission_is_not_read(self):
		"""Read access to CRM Lead is not enough: each record must be readable too."""
		(hidden_email, hidden), (own_email, own) = self.leads["a"], self.leads["b"]
		user = _get_or_create_user(f"rf-up-{_RUN}@example.com", "Campaign User")
		frappe.get_doc("User", user).add_roles("Sales Manager")
		frappe.get_doc(
			{"doctype": "User Permission", "user": user, "allow": "CRM Lead", "for_value": own.name}
		).insert(ignore_permissions=True)

		frappe.set_user(user)
		self.assertTrue(frappe.has_permission("CRM Lead", "read", doc=own.name))
		self.assertFalse(frappe.has_permission("CRM Lead", "read", doc=hidden.name))
		rows = [
			{"address": hidden_email, "recipient_name": "", "recipient_data": "{}"},
			{"address": own_email, "recipient_name": "", "recipient_data": "{}"},
		]
		b = self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"})
		fill_from_records(b, "Email", rows, check_permissions=True)
		fill_names("Email", rows, check_permissions=True)

		self.assertEqual((rows[0]["recipient_data"], rows[0]["recipient_name"]), ("{}", ""))
		self.assertEqual(json.loads(rows[1]["recipient_data"]), {"organization": "Acme"})
		self.assertEqual(rows[1]["recipient_name"], "Soumya")

	def test_saving_unpermitted_mapped_field_raises_permission_error(self):
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZTestRF fieldperm {_RUN}",
				"recipient_source": "Individual",
				"status": "Draft",
				"reference_doctype": "CRM Lead",
				"template_variable_map": [
					{"variable": "organization", "fill_type": "Field", "field": "organization"},
				],
				"channels": [
					{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": "Y"}
				],
			}
		)
		with patch(
			"msuite_campaigns.broadcast.record_fields.get_permitted_fields",
			return_value=["name", "email", "first_name"],
		):
			with self.assertRaises(frappe.PermissionError):
				doc.insert(ignore_links=True)

	def test_non_permission_send_path_as_limited_user_still_fills(self):
		lead_email, lead = self.leads["a"]
		b = self._broadcast(
			{"variable": "organization", "fill_type": "Field", "field": "organization"},
			{"variable": "job_title", "fill_type": "Field", "field": "job_title"},
		)
		limited_user = _get_or_create_user(f"rf-send-{_RUN}@example.com", "Campaign User")

		real_hp = frappe.has_permission
		frappe.set_user(limited_user)
		rows = [{"address": lead_email, "recipient_name": "", "recipient_data": "{}"}]
		with patch("frappe.has_permission", side_effect=_deny_record_reads(real_hp)):
			self.assertFalse(frappe.has_permission("CRM Lead", "read", doc=lead.name))
			fill_from_records(b, "Email", rows)
			fill_names("Email", rows)

		self.assertEqual(
			json.loads(rows[0]["recipient_data"]),
			{"organization": "Walue Technologies", "job_title": "QA Lead"},
		)
		self.assertEqual(rows[0]["recipient_name"], "Soumya")

	def test_launched_broadcast_with_old_disallowed_doctype_passes_when_unchanged(self):
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZTestRF legacy {_RUN}",
				"recipient_source": "Individual",
				"status": "In Progress",
				"reference_doctype": "CRM Lead",
				"template_variable_map": [{"variable": "email", "fill_type": "Field", "field": "email"}],
				"channels": [
					{
						"channel": "WhatsApp",
						"status": "In Progress",
						"whatsapp_account": "WA-ACC-001",
						"whatsapp_template": "tpl_wa_001",
					}
				],
			}
		).insert(ignore_links=True, ignore_permissions=True)
		frappe.db.set_value("Broadcast", doc.name, "reference_doctype", "User")

		reloaded = frappe.get_doc("Broadcast", doc.name)
		reloaded.description = "status update"
		reloaded.flags.ignore_links = True
		reloaded.save(ignore_permissions=True)

		reloaded.load_doc_before_save()
		reloaded._validate_record_source()

		reloaded.reference_doctype = "ToDo"
		with self.assertRaises(frappe.ValidationError):
			reloaded._validate_record_source()

	def test_more_than_20_recipients_all_filled_with_check_permissions(self):
		total = 25
		rows = []
		for i in range(total):
			email = f"many-{i}-{_RUN}@example.com"
			frappe.get_doc(
				{
					"doctype": "CRM Lead",
					"first_name": f"Person{i}",
					"email": email,
					"organization": f"Org{i}",
				}
			).insert(ignore_permissions=True, ignore_mandatory=True)
			rows.append({"address": email, "recipient_name": "", "recipient_data": "{}"})

		b = self._broadcast({"variable": "organization", "fill_type": "Field", "field": "organization"})
		fill_from_records(b, "Email", rows, check_permissions=True)
		fill_names("Email", rows, check_permissions=True)

		for i, row in enumerate(rows):
			self.assertEqual(json.loads(row["recipient_data"]), {"organization": f"Org{i}"})
			self.assertEqual(row["recipient_name"], f"Person{i}")
