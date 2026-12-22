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

from msuite_campaigns.broadcast import materializer, record_fields
from msuite_campaigns.broadcast.api.v1 import broadcast as bc_api
from msuite_campaigns.broadcast.record_fields import (
	check_record_doctype,
	fill_from_records,
	fill_names,
	filled_name_rows,
	hide_unreadable_values,
)
from msuite_campaigns.campaign.api.v1 import composer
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

	def _insert_email_broadcast(self, title_tag: str, **overrides):
		"""Create and insert an Email Broadcast for testing."""
		tpl = _template(body="<p>Hi {{ first_name or 'there' }} {{ organization or '' }}</p>", subject="Subj")
		payload = {
			"doctype": "Broadcast",
			"title": f"ZZTestRF {title_tag} {_RUN}",
			"recipient_source": "Individual",
			"status": "Draft",
			"reference_doctype": "CRM Lead",
			"template_variable_map": [
				{"variable": "organization", "fill_type": "Field", "field": "organization"},
			],
			"channels": [
				{
					"channel": "Email",
					"status": "Draft",
					"email_account": "EM-ACC-001",
					"email_template": tpl,
				}
			],
		}
		payload.update(overrides)
		doc = frappe.get_doc(payload).insert(ignore_links=True, ignore_permissions=True)
		return doc

	def _make_email_manager_limited_to(self, lead_name: str, tag: str) -> str:
		"""Create an Email Manager user whose CRM Lead read is limited to one lead via User Permission."""
		user = _get_or_create_user(f"rf-em-{tag}-{_RUN}@example.com", "Email Manager")
		frappe.get_doc("User", user).add_roles("Sales Manager")
		frappe.get_doc(
			{"doctype": "User Permission", "user": user, "allow": "CRM Lead", "for_value": lead_name}
		).insert(ignore_permissions=True)
		return user

	def _mock_email_adapter(self):
		"""Return a mock email adapter dict recording calls without network."""
		calls: list[tuple[str, dict]] = []

		def _sent_copy(b_doc, ch_row, row):
			"""Return mock sent email copy and record call."""
			calls.append(("sent_copy", dict(row)))
			return {
				"subject": "Hi there",
				"html": f"<p>For {row.get('recipient_name')}</p>",
				"to": row.get("address"),
				"from_email": "sender@example.com",
				"from_name": "Sender",
			}

		def _preview(b_doc, ch_row, row):
			"""Return mock preview email and record call."""
			calls.append(("preview", dict(row)))
			return {
				"subject": "Rebuilt",
				"html": "<p>Rebuilt</p>",
				"to": row.get("address"),
				"from_email": "sender@example.com",
				"from_name": "Sender",
			}

		return calls, {"sent_copy": _sent_copy, "preview": _preview}

	def test_fill_records_source_and_marks_list_and_typed_as_not_filled(self):
		"""fill_from_records and fill_names record sources under filled_from without touching typed/list values."""
		lead_email, lead = self.leads["a"]
		b = self._broadcast(
			{"variable": "organization", "fill_type": "Field", "field": "organization"},
			{"variable": "job_title", "fill_type": "Field", "field": "job_title"},
		)
		rows = [
			{"address": lead_email, "recipient_name": "", "recipient_data": json.dumps({"organization": "FromList"})},
			{"address": self.leads["b"][0], "recipient_name": "Typed Name", "recipient_data": "{}"},
		]
		fill_from_records(b, "Email", rows)
		fill_names("Email", rows)

		ff0 = json.loads(rows[0]["filled_from"])
		self.assertEqual(ff0["name"], ["CRM Lead", lead.name, ["first_name"]])
		self.assertEqual(ff0["data"], {"job_title": ["CRM Lead", lead.name, ["job_title"]]})
		self.assertNotIn("organization", ff0["data"])

		ff1 = json.loads(rows[1]["filled_from"])
		self.assertNotIn("name", ff1)
		self.assertEqual(
			ff1["data"],
			{
				"organization": ["CRM Lead", self.leads["b"][1].name, ["organization"]],
				"job_title": ["CRM Lead", self.leads["b"][1].name, ["job_title"]],
			},
		)

	def test_fill_records_non_collision_when_mapped_field_is_recipient_name(self):
		"""filled_from keeps recipient_name under 'name' separate from any 'data' field key."""
		lead_email, lead = self.leads["a"]
		b = frappe._dict(
			reference_doctype="CRM Lead",
			template_variable_map=[
				frappe._dict({"variable": "organization", "fill_type": "Field", "field": "organization"})
			],
		)
		rows = [
			{
				"name": "REC-1",
				"channel": "Email",
				"address": lead_email,
				"recipient_name": "Soumya",
				"recipient_data": json.dumps({"recipient_name": "DataVal", "organization": "Walue Technologies"}),
				"filled_from": json.dumps(
					{
						"name": ["CRM Lead", lead.name, ["first_name"]],
						"data": {
							"recipient_name": ["CRM Lead", self.leads["b"][1].name, ["organization"]],
							"organization": ["CRM Lead", lead.name, ["organization"]],
						},
					}
				),
			}
		]
		user = self._make_email_manager_limited_to(lead.name, "nc")
		frappe.set_user(user)
		hidden = hide_unreadable_values(b, rows)
		self.assertEqual(hidden, {"REC-1"})
		self.assertEqual(rows[0]["recipient_name"], "Soumya")
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {"organization": "Walue Technologies"})

	def test_materialize_stores_filled_from_and_full_values(self):
		"""materialize stores filled_from ('{}' when nothing filled) and keeps full values for sending."""
		(email_a, lead_a), (email_b, lead_b) = self.leads["a"], self.leads["b"]
		b = self._insert_email_broadcast("mat")
		limited_user = _get_or_create_user(f"rf-mat-{_RUN}@example.com", "Email Manager")

		real_hp = frappe.has_permission
		frappe.set_user(limited_user)
		with patch("frappe.has_permission", side_effect=_deny_record_reads(real_hp)):
			materializer.materialize(
				b.name,
				"Email",
				individual_rows=[
					{"address": email_a, "recipient_name": ""},
					{"address": f"unknown-{_RUN}@example.com", "recipient_name": "Typed Only"},
				],
			)

		frappe.set_user("Administrator")
		recs = {
			r["address"]: r
			for r in frappe.get_all(
				"Broadcast Recipient",
				filters={"broadcast": b.name},
				fields=["address", "recipient_name", "recipient_data", "filled_from"],
			)
		}
		self.assertEqual(recs[email_a]["recipient_name"], "Soumya")
		self.assertEqual(json.loads(recs[email_a]["recipient_data"]), {"organization": "Walue Technologies"})
		self.assertEqual(
			json.loads(recs[email_a]["filled_from"]),
			{
				"name": ["CRM Lead", lead_a.name, ["first_name"]],
				"data": {"organization": ["CRM Lead", lead_a.name, ["organization"]]},
			},
		)
		self.assertEqual(recs[f"unknown-{_RUN}@example.com"]["recipient_name"], "Typed Only")
		self.assertEqual(recs[f"unknown-{_RUN}@example.com"]["filled_from"], "{}")

	def test_visibility_for_email_manager_user_perm_campaign_user_and_admins(self):
		"""Verify page, export, skipped, sent email, get_list, and get_doc across roles."""
		(hidden_email, hidden_lead), (own_email, own_lead) = self.leads["a"], self.leads["b"]
		frappe.db.set_value("CRM Lead", hidden_lead.name, "first_name", "HiddenAlpha")
		frappe.db.set_value("CRM Lead", own_lead.name, "first_name", "VisibleBeta")
		typed_email = f"typed-{_RUN}@example.com"
		unsub_hidden = f"unsub-h-{_RUN}@example.com"
		unsub_lead = frappe.get_doc(
			{
				"doctype": "CRM Lead",
				"first_name": "UnsubHidden",
				"email": unsub_hidden,
				"organization": "SecretOrg",
			}
		).insert(ignore_permissions=True, ignore_mandatory=True)

		b = self._insert_email_broadcast("vis")
		materializer.materialize(
			b.name,
			"Email",
			individual_rows=[
				{"address": hidden_email, "recipient_name": ""},
				{"address": own_email, "recipient_name": ""},
				{"address": typed_email, "recipient_name": "TypedGamma", "recipient_data": json.dumps({"organization": "TypedOrg"})},
				{"address": unsub_hidden, "recipient_name": ""},
			],
		)
		rec_by_addr = {
			r["address"]: r["name"]
			for r in frappe.get_all(
				"Broadcast Recipient",
				filters={"broadcast": b.name},
				fields=["name", "address"],
			)
		}
		frappe.db.set_value("Broadcast Recipient", rec_by_addr[unsub_hidden], "status", "Unsubscribed")

		email_mgr = self._make_email_manager_limited_to(own_lead.name, "vis")
		campaign_usr = _get_or_create_user(f"rf-cu-vis-{_RUN}@example.com", "Campaign User")
		sys_mgr = _get_or_create_user(f"rf-sm-vis-{_RUN}@example.com", "System Manager")

		calls, adapter = self._mock_email_adapter()

		# 1. Email Manager with User Permission to own_lead only
		frappe.set_user(email_mgr)
		for export_flag in (0, 1):
			res = bc_api.get_broadcast_recipients(b.name, export=export_flag)
			by_addr = {r["address"]: r for r in res["rows"]}
			for row in res["rows"]:
				self.assertNotIn("filled_from", row)
			self.assertEqual(by_addr[hidden_email]["recipient_name"], "")
			self.assertEqual(json.loads(by_addr[hidden_email]["recipient_data"]), {})
			self.assertEqual(by_addr[own_email]["recipient_name"], "VisibleBeta")
			self.assertEqual(json.loads(by_addr[own_email]["recipient_data"]), {"organization": "Acme"})
			self.assertEqual(by_addr[typed_email]["recipient_name"], "TypedGamma")
			self.assertEqual(json.loads(by_addr[typed_email]["recipient_data"]), {"organization": "TypedOrg"})

		skipped = bc_api.get_broadcast_skipped(b.name)
		self.assertEqual(skipped["total"], 1)
		self.assertEqual(skipped["rows"][0]["name"], "")
		self.assertEqual(skipped["rows"][0]["address"], unsub_hidden)

		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value=adapter):
			calls.clear()
			hidden_res = bc_api.get_sent_email(b.name, rec_by_addr[hidden_email])
			self.assertEqual(calls, [])
			self.assertTrue(hidden_res["hidden"])
			self.assertFalse(hidden_res["rebuilt"])
			self.assertEqual(hidden_res["subject"], "")
			self.assertEqual(hidden_res["html"], "")
			self.assertEqual(hidden_res["from_email"], "")
			self.assertEqual(hidden_res["from_name"], "")
			self.assertEqual(hidden_res["to"], hidden_email)
			self.assertIn("status", hidden_res)
			self.assertIn("sent_at", hidden_res)
			self.assertIn("opened_at", hidden_res)

			calls.clear()
			own_res = bc_api.get_sent_email(b.name, rec_by_addr[own_email])
			self.assertFalse(own_res["hidden"])
			self.assertEqual(len(calls), 1)
			self.assertNotIn("filled_from", calls[0][1])
			self.assertEqual(calls[0][1]["recipient_name"], "VisibleBeta")

		gl = frappe.get_list(
			"Broadcast Recipient",
			filters={"broadcast": b.name},
			fields=["name", "address", "recipient_name", "recipient_data", "filled_from"],
		)
		for row in gl:
			self.assertIn("address", row)
			self.assertNotIn("recipient_name", row)
			self.assertNotIn("recipient_data", row)
			self.assertNotIn("filled_from", row)

		rec_doc = frappe.get_doc("Broadcast Recipient", rec_by_addr[own_email])
		rec_doc.apply_fieldlevel_read_permissions()
		self.assertIsNone(rec_doc.get("recipient_name"))
		self.assertIsNone(rec_doc.get("recipient_data"))
		self.assertIsNone(rec_doc.get("filled_from"))

		# 2. Campaign User with no CRM read
		real_hp = frappe.has_permission
		frappe.set_user(campaign_usr)
		with patch("frappe.has_permission", side_effect=_deny_record_reads(real_hp)):
			for export_flag in (0, 1):
				res = bc_api.get_broadcast_recipients(b.name, export=export_flag)
				by_addr = {r["address"]: r for r in res["rows"]}
				self.assertEqual(by_addr[hidden_email]["recipient_name"], "")
				self.assertEqual(json.loads(by_addr[hidden_email]["recipient_data"]), {})
				self.assertEqual(by_addr[own_email]["recipient_name"], "")
				self.assertEqual(json.loads(by_addr[own_email]["recipient_data"]), {})
				self.assertEqual(by_addr[typed_email]["recipient_name"], "TypedGamma")
				self.assertEqual(json.loads(by_addr[typed_email]["recipient_data"]), {"organization": "TypedOrg"})

			skipped_cu = bc_api.get_broadcast_skipped(b.name)
			self.assertEqual(skipped_cu["rows"][0]["name"], "")

			with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value=adapter):
				calls.clear()
				cu_own_email = bc_api.get_sent_email(b.name, rec_by_addr[own_email])
				self.assertTrue(cu_own_email["hidden"])
				self.assertEqual(calls, [])

		# 3. System Manager and Administrator see everything
		for privileged in (sys_mgr, "Administrator"):
			frappe.set_user(privileged)
			res = bc_api.get_broadcast_recipients(b.name)
			by_addr = {r["address"]: r for r in res["rows"]}
			self.assertEqual(by_addr[hidden_email]["recipient_name"], "HiddenAlpha")
			self.assertEqual(json.loads(by_addr[hidden_email]["recipient_data"]), {"organization": "Walue Technologies"})
			self.assertNotIn("filled_from", by_addr[hidden_email])
			skipped_priv = bc_api.get_broadcast_skipped(b.name)
			self.assertEqual(skipped_priv["rows"][0]["name"], "UnsubHidden")
			with patch("msuite_campaigns.broadcast.adapters.get_channel_adapter", return_value=adapter):
				sent_priv = bc_api.get_sent_email(b.name, rec_by_addr[hidden_email])
				self.assertFalse(sent_priv["hidden"])
			gl_priv = frappe.get_list(
				"Broadcast Recipient",
				filters={"broadcast": b.name, "address": hidden_email},
				fields=["name", "recipient_name", "recipient_data"],
			)
			self.assertEqual(gl_priv[0]["recipient_name"], "HiddenAlpha")
			priv_doc = frappe.get_doc("Broadcast Recipient", rec_by_addr[hidden_email])
			priv_doc.apply_fieldlevel_read_permissions()
			self.assertEqual(priv_doc.get("recipient_name"), "HiddenAlpha")
			self.assertEqual(json.loads(priv_doc.get("recipient_data")), {"organization": "Walue Technologies"})

	def test_search_hidden_name_address_and_visible_name(self):
		"""Search by hidden name returns 0 rows/total 0; address and visible/typed names work."""
		(hidden_email, hidden_lead), (own_email, own_lead) = self.leads["a"], self.leads["b"]
		frappe.db.set_value("CRM Lead", hidden_lead.name, "first_name", "HiddenSearchAlpha")
		frappe.db.set_value("CRM Lead", own_lead.name, "first_name", "VisibleSearchBeta")
		typed_email = f"typed-search-{_RUN}@example.com"

		b = self._insert_email_broadcast("search")
		materializer.materialize(
			b.name,
			"Email",
			individual_rows=[
				{"address": hidden_email, "recipient_name": ""},
				{"address": own_email, "recipient_name": ""},
				{"address": typed_email, "recipient_name": "TypedSearchGamma"},
			],
		)
		email_mgr = self._make_email_manager_limited_to(own_lead.name, "search")
		frappe.set_user(email_mgr)

		res_hidden = bc_api.get_broadcast_recipients(b.name, search="HiddenSearchAlpha")
		self.assertEqual(res_hidden["total"], 0)
		self.assertEqual(res_hidden["rows"], [])

		res_addr = bc_api.get_broadcast_recipients(b.name, search=hidden_email)
		self.assertEqual(res_addr["total"], 1)
		self.assertEqual(res_addr["rows"][0]["address"], hidden_email)
		self.assertEqual(res_addr["rows"][0]["recipient_name"], "")

		res_visible = bc_api.get_broadcast_recipients(b.name, search="VisibleSearchBeta")
		self.assertEqual(res_visible["total"], 1)
		self.assertEqual(res_visible["rows"][0]["recipient_name"], "VisibleSearchBeta")

		res_typed = bc_api.get_broadcast_recipients(b.name, search="TypedSearchGamma")
		self.assertEqual(res_typed["total"], 1)
		self.assertEqual(res_typed["rows"][0]["recipient_name"], "TypedSearchGamma")

		res_page2 = bc_api.get_broadcast_recipients(b.name, search="Search", start=1, length=1)
		self.assertEqual(res_page2["total"], 2)
		self.assertEqual(len(res_page2["rows"]), 1)

	def test_search_finds_a_visible_name_after_many_hidden_ones(self):
		"""Every match is checked, batch by batch, not only the first ones."""
		(hidden_email, hidden_lead), (own_email, own_lead) = self.leads["a"], self.leads["b"]
		b = self._insert_email_broadcast("deep")
		for i in range(7):
			hidden = i not in (3, 6)
			lead = hidden_lead if hidden else own_lead
			frappe.get_doc(
				{
					"doctype": "Broadcast Recipient",
					"broadcast": b.name,
					"channel": "Email",
					"address": f"deep{i}-{_RUN}@example.com",
					"recipient_name": f"DeepName {'Hidden' if hidden else 'Visible'} {i}",
					"filled_from": json.dumps({"name": ["CRM Lead", lead.name, ["first_name"]]}),
					"status": "Queued",
				}
			).insert(ignore_permissions=True)
		frappe.set_user(self._make_email_manager_limited_to(own_lead.name, "deep"))

		for batch_size in (1, 2, 7, 8):
			with (
				self.subTest(batch_size=batch_size),
				patch.object(bc_api, "RECIPIENT_READ_BATCH", batch_size),
				patch.object(bc_api, "EXPORT_LIMIT", 2),  # the search must not stop at the export limit
			):
				found = bc_api.get_broadcast_recipients(b.name, search="DeepName")
				self.assertEqual(found["total"], 2)
				self.assertEqual({r["recipient_name"] for r in found["rows"]}, {"DeepName Visible 3", "DeepName Visible 6"})
				page = bc_api.get_broadcast_recipients(b.name, search="DeepName", start=1, length=1)
				self.assertEqual((page["total"], len(page["rows"])), (2, 1))
				exported = bc_api.get_broadcast_recipients(b.name, search="DeepName", export=1)
				self.assertEqual(len(exported["rows"]), 2)
				self.assertEqual(bc_api.get_broadcast_recipients(b.name, search="DeepName Hidden")["total"], 0)

	def test_without_filled_values(self):
		"""Values with a record as their source are removed; the input is not changed."""
		source = ["CRM Lead", "L-1", ["first_name"]]
		doc = frappe._dict(
			reference_doctype="CRM Lead", template_variable_map=[{"fill_type": "Field", "field": "organization"}]
		)
		data = {"organization": "Zoë 🎉", "city": "Pune"}
		both = json.dumps({"name": source, "data": {"organization": source}})
		cases = (
			# filled_from, channel, name left, data left, removed
			("{}", "Email", "Asha", data, False),
			(both, "Email", "", {"city": "Pune"}, True),
			(both, "WhatsApp", "", {"city": "Pune"}, True),
			(json.dumps({"name": source}), "Email", "", data, True),
			(json.dumps({"data": {"gone": source}}), "Email", "Asha", data, False),
			(None, "Email", "", {"city": "Pune"}, True),
			("not json", "WhatsApp", "Asha", {"city": "Pune"}, True),
		)
		for filled_from, channel, name, left, removed in cases:
			for as_text in (True, False):
				with self.subTest(filled_from=filled_from, channel=channel, as_text=as_text):
					raw = json.dumps(data) if as_text else dict(data)
					row = {"channel": channel, "recipient_name": "Asha", "recipient_data": raw, "filled_from": filled_from}
					before = json.dumps(row)
					safe, was_removed = record_fields.without_filled_values(doc, row)
					self.assertEqual(json.dumps(row), before)
					self.assertEqual(was_removed, removed)
					self.assertEqual(safe["recipient_name"], name)
					self.assertIsInstance(safe["recipient_data"], str if as_text else dict)
					self.assertEqual(frappe.parse_json(safe["recipient_data"]), left)
		blank = {"channel": "Email", "recipient_name": None, "recipient_data": None, "filled_from": None}
		self.assertEqual(record_fields.without_filled_values(doc, blank), (blank, False))

	def test_list_and_typed_values_stay_visible_even_if_lead_unreadable(self):
		"""Values supplied by the list or typed by hand remain visible even if a Lead shares the address."""
		(hidden_email, _hidden_lead), (_own_email, own_lead) = self.leads["a"], self.leads["b"]
		b = self._insert_email_broadcast("listvis")
		rows = [
			{
				"name": "REC-LIST",
				"channel": "Email",
				"address": hidden_email,
				"recipient_name": "List Supplied Name",
				"recipient_data": json.dumps({"organization": "List Org", "custom": "Keep"}),
				"filled_from": "{}",
			}
		]
		email_mgr = self._make_email_manager_limited_to(own_lead.name, "lv")
		frappe.set_user(email_mgr)
		hidden = hide_unreadable_values(b, rows)
		self.assertEqual(hidden, set())
		self.assertEqual(rows[0]["recipient_name"], "List Supplied Name")
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {"organization": "List Org", "custom": "Keep"})

	def test_legacy_null_and_malformed_filled_from_fail_closed(self):
		"""NULL, blank, and malformed filled_from fail closed against matching CRM Lead/Contact/reference_doctype."""
		(hidden_email, _hidden_lead), (own_email, own_lead) = self.leads["a"], self.leads["b"]
		b = self._insert_email_broadcast("legacy")
		email_mgr = self._make_email_manager_limited_to(own_lead.name, "leg")
		frappe.set_user(email_mgr)

		rows = [
			{
				"name": "REC-NULL-HIDDEN",
				"channel": "Email",
				"address": hidden_email,
				"recipient_name": "Soumya",
				"recipient_data": json.dumps({"organization": "Walue Technologies", "custom_col": "Keep"}),
				"filled_from": None,
			},
			{
				"name": "REC-MALFORMED",
				"channel": "Email",
				"address": hidden_email,
				"recipient_name": "Soumya",
				"recipient_data": json.dumps({"organization": "Walue Technologies"}),
				"filled_from": "{not-valid-json",
			},
			{
				"name": "REC-NULL-OWN",
				"channel": "Email",
				"address": own_email,
				"recipient_name": "Soumya",
				"recipient_data": json.dumps({"organization": "Acme"}),
				"filled_from": "",
			},
			{
				"name": "REC-NULL-TYPED",
				"channel": "Email",
				"address": f"nolead-{_RUN}@example.com",
				"recipient_name": "Typed Legacy",
				"recipient_data": json.dumps({"organization": "TypedOrg"}),
				"filled_from": None,
			},
		]
		hidden = hide_unreadable_values(b, rows)
		self.assertEqual(hidden, {"REC-NULL-HIDDEN", "REC-MALFORMED"})
		self.assertEqual(rows[0]["recipient_name"], "")
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {"custom_col": "Keep"})
		self.assertEqual(rows[1]["recipient_name"], "")
		self.assertEqual(json.loads(rows[1]["recipient_data"]), {})
		self.assertEqual(rows[2]["recipient_name"], "Soumya")
		self.assertEqual(json.loads(rows[2]["recipient_data"]), {"organization": "Acme"})
		self.assertEqual(rows[3]["recipient_name"], "Typed Legacy")
		self.assertEqual(json.loads(rows[3]["recipient_data"]), {"organization": "TypedOrg"})

	def test_legacy_rows_of_a_disallowed_or_deleted_doctype_are_hidden(self):
		"""An old broadcast filled from User, or from a doctype since removed, hides its mapped values too."""
		subject = _get_or_create_user(f"rf-subject-{_RUN}@example.com", "Email User")
		reader = _get_or_create_user(f"rf-reader-{_RUN}@example.com", "Email User")
		frappe.set_user(reader)
		for doctype in ("User", "ZZ Removed DocType"):
			with self.subTest(doctype=doctype):
				b = frappe._dict(
					reference_doctype=doctype,
					template_variable_map=[frappe._dict(variable="m", fill_type="Field", field="mobile_no")],
				)
				rows = [
					{
						"name": "REC-OLD",
						"channel": "Email",
						"address": subject,
						"recipient_name": "",
						"recipient_data": json.dumps({"mobile_no": "+15550100", "city": "Pune"}),
						"filled_from": None,
					}
				]
				self.assertEqual(hide_unreadable_values(b, rows), {"REC-OLD"})
				self.assertEqual(json.loads(rows[0]["recipient_data"]), {"city": "Pune"})

	def test_select_only_role_reads_just_the_shared_record(self):
		"""Select permission (link pickers) is not read: preview and report show only the shared contact."""
		hidden_email, shared_email = (f"rf-contact-{k}-{_RUN}@example.com" for k in ("hidden", "shared"))
		contacts = [
			frappe.get_doc(
				{
					"doctype": "Contact",
					"first_name": "Soumya",
					"company_name": "Acme",
					"email_ids": [{"email_id": email, "is_primary": 1}],
				}
			).insert(ignore_permissions=True)
			for email in (hidden_email, shared_email)
		]
		role = frappe.get_doc({"doctype": "Role", "role_name": f"RF Select {_RUN}"}).insert(ignore_permissions=True)
		user = _get_or_create_user(f"rf-select-{_RUN}@example.com", "Email User")
		# Contact is readable by every user through "All"; leave this user only select
		frappe.get_doc("User", user).add_roles(role.name)
		frappe.db.delete("Custom DocPerm", {"parent": "Contact"})
		frappe.get_doc(
			{"doctype": "Custom DocPerm", "parent": "Contact", "role": role.name, "permlevel": 0, "select": 1, "read": 0}
		).insert(ignore_permissions=True)
		frappe.clear_cache(doctype="Contact")
		self.addCleanup(frappe.clear_cache, doctype="Contact")
		frappe.share.add_docshare("Contact", contacts[1].name, user, read=1, flags={"ignore_share_permission": True})

		b = frappe._dict(
			reference_doctype="Contact",
			template_variable_map=[frappe._dict(variable="c", fill_type="Field", field="company_name")],
		)
		rows = [{"name": e, "channel": "Email", "address": e} for e in (hidden_email, shared_email)]
		fill_from_records(b, "Email", rows)
		fill_names("Email", rows)
		self.assertEqual([r["recipient_name"] for r in rows], ["Soumya", "Soumya"])

		frappe.set_user(user)
		found = frappe.get_list("Contact", filters={"name": ["in", [c.name for c in contacts]]})
		self.assertEqual(len(found), 2, "select alone lists both, which is what this test guards against")
		self.assertEqual(hide_unreadable_values(b, rows), {hidden_email})
		self.assertEqual([r["recipient_name"] for r in rows], ["", "Soumya"])

		preview = [{"address": hidden_email}, {"address": shared_email}]
		fill_from_records(b, "Email", preview, check_permissions=True)
		fill_names("Email", preview, check_permissions=True)
		self.assertEqual(preview[0], {"address": hidden_email})
		self.assertEqual(preview[1]["recipient_name"], "Soumya")

	def test_mapped_field_at_unpermitted_permlevel_is_hidden(self):
		"""If the user can read the record and name fields, an unpermitted mapped field is still removed."""
		own_email, own_lead = self.leads["b"]
		b = self._insert_email_broadcast("permlevel")
		rows = [
			{
				"name": "REC-PL",
				"channel": "Email",
				"address": own_email,
				"recipient_name": "Soumya",
				"recipient_data": json.dumps({"organization": "Acme"}),
				"filled_from": json.dumps(
					{
						"name": ["CRM Lead", own_lead.name, ["first_name"]],
						"data": {"organization": ["CRM Lead", own_lead.name, ["organization"]]},
					}
				),
			}
		]
		email_mgr = self._make_email_manager_limited_to(own_lead.name, "pl")
		frappe.set_user(email_mgr)

		def _fake_permitted(doctype, *args, **kwargs):
			"""Return permitted fields with CRM Lead.organization omitted."""
			if doctype == "Broadcast Recipient":
				return ["name", "address"]
			if doctype == "CRM Lead":
				return ["name", "email", "first_name"]
			return []

		with patch("msuite_campaigns.broadcast.record_fields.get_permitted_fields", side_effect=_fake_permitted):
			hidden = hide_unreadable_values(b, rows)

		self.assertEqual(hidden, {"REC-PL"})
		self.assertEqual(rows[0]["recipient_name"], "Soumya")
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {})

	def test_deleted_record_counts_as_unreadable(self):
		"""A deleted source record is not returned by get_list and therefore is hidden."""
		temp_email = f"deleted-{_RUN}@example.com"
		temp_lead = frappe.get_doc(
			{"doctype": "CRM Lead", "first_name": "GoneSoon", "email": temp_email, "organization": "GoneOrg"}
		).insert(ignore_permissions=True, ignore_mandatory=True)
		temp_name = temp_lead.name
		frappe.delete_doc("CRM Lead", temp_name, force=True, ignore_permissions=True)

		b = self._insert_email_broadcast("deleted")
		rows = [
			{
				"name": "REC-DEL",
				"channel": "Email",
				"address": temp_email,
				"recipient_name": "GoneSoon",
				"recipient_data": json.dumps({"organization": "GoneOrg"}),
				"filled_from": json.dumps(
					{
						"name": ["CRM Lead", temp_name, ["first_name"]],
						"data": {"organization": ["CRM Lead", temp_name, ["organization"]]},
					}
				),
			}
		]
		email_mgr = _get_or_create_user(f"rf-del-{_RUN}@example.com", "Email Manager")
		frappe.get_doc("User", email_mgr).add_roles("Sales Manager")
		frappe.set_user(email_mgr)

		hidden = hide_unreadable_values(b, rows)
		self.assertEqual(hidden, {"REC-DEL"})
		self.assertEqual(rows[0]["recipient_name"], "")
		self.assertEqual(json.loads(rows[0]["recipient_data"]), {})

	def test_clone_does_not_copy_filled_name_but_keeps_typed_name(self):
		"""clone_broadcast omits record-filled names (even as Administrator) and keeps typed ones."""
		lead_email = self.leads["a"][0]
		typed_email = f"clone-typed-{_RUN}@example.com"
		legacy_lead_email = self.leads["b"][0]
		legacy_typed_email = f"clone-leg-typed-{_RUN}@example.com"

		b = self._insert_email_broadcast("clone")
		materializer.materialize(
			b.name,
			"Email",
			individual_rows=[
				{"address": lead_email, "recipient_name": ""},
				{"address": typed_email, "recipient_name": "Typed Hand"},
				{"address": legacy_lead_email, "recipient_name": "Legacy Lead Name"},
				{"address": legacy_typed_email, "recipient_name": "Legacy Typed Name"},
			],
		)
		# Simulate legacy rows (NULL filled_from) on the last two recipients
		frappe.db.set_value(
			"Broadcast Recipient",
			{"broadcast": b.name, "address": legacy_lead_email},
			"filled_from",
			None,
		)
		frappe.db.set_value(
			"Broadcast Recipient",
			{"broadcast": b.name, "address": legacy_typed_email},
			"filled_from",
			None,
		)

		frappe.set_user("Administrator")
		# the clone checks its links, and this account does not exist
		frappe.db.set_value("Broadcast Channel", {"parent": b.name}, "email_account", None)
		cloned = bc_api.clone_broadcast(b.name)
		by_addr = {p["address"]: p["recipient_name"] for p in json.loads(cloned["individual_recipients"])}
		self.assertEqual(by_addr[lead_email], "")
		self.assertEqual(by_addr[typed_email], "Typed Hand")
		self.assertEqual(by_addr[legacy_lead_email], "")
		self.assertEqual(by_addr[legacy_typed_email], "Legacy Typed Name")

	def test_composer_clone_copies_filled_from_preserving_null(self):
		"""composer.duplicate_campaign copies filled_from verbatim and leaves NULL as NULL."""
		mc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"ZZTestRF Camp {_RUN}",
				"status": "Draft",
				"start_date": "2026-11-20 00:00:00",
				"end_date": "2026-12-20 23:59:59",
			}
		).insert(ignore_permissions=True)

		b = self._insert_email_broadcast("comp", campaign=mc.name)
		lead_email = self.leads["a"][0]
		legacy_email = f"comp-leg-{_RUN}@example.com"
		materializer.materialize(
			b.name,
			"Email",
			individual_rows=[
				{"address": lead_email, "recipient_name": ""},
				{"address": legacy_email, "recipient_name": "Leg"},
			],
		)
		frappe.db.set_value(
			"Broadcast Recipient",
			{"broadcast": b.name, "address": legacy_email},
			"filled_from",
			None,
		)
		orig_ff = frappe.db.get_value(
			"Broadcast Recipient", {"broadcast": b.name, "address": lead_email}, "filled_from"
		)

		with patch.object(frappe.db, "commit"):
			new_mc = composer.duplicate_campaign(mc.name, duplicate_children=1)

		cloned_b = frappe.db.get_value("Broadcast", {"campaign": new_mc["name"]}, "name")
		self.assertTrue(cloned_b)
		cloned_recs = {
			r["address"]: r["filled_from"]
			for r in frappe.get_all(
				"Broadcast Recipient",
				filters={"broadcast": cloned_b},
				fields=["address", "filled_from"],
			)
		}
		self.assertEqual(cloned_recs[lead_email], orig_ff)
		self.assertIsNone(cloned_recs[legacy_email])

	def test_get_sent_email_refuses_user_without_email_channel(self):
		"""get_sent_email raises PermissionError when user's permitted_channels lacks Email."""
		tpl = _template(body="<p>Hi</p>", subject="Subj")
		b = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZTestRF mixed {_RUN}",
				"recipient_source": "Individual",
				"status": "Draft",
				"channels": [
					{"channel": "WhatsApp", "status": "Draft", "whatsapp_account": "WA-1", "whatsapp_template": "T-1"},
					{"channel": "Email", "status": "Draft", "email_account": "EM-1", "email_template": tpl},
				],
			}
		).insert(ignore_links=True, ignore_permissions=True)
		materializer.materialize(
			b.name, "Email", individual_rows=[{"address": self.leads["a"][0], "recipient_name": ""}]
		)
		rec_name = frappe.db.get_value("Broadcast Recipient", {"broadcast": b.name, "channel": "Email"}, "name")
		wa_user = _get_or_create_user(f"rf-wa-only-{_RUN}@example.com", "WhatsApp User")

		frappe.set_user(wa_user)
		with self.assertRaises(frappe.PermissionError):
			bc_api.get_sent_email(b.name, rec_name)

	def test_hide_unreadable_values_query_count_constant_and_empty_rows(self):
		"""hide_unreadable_values runs zero queries on empty rows and constant queries across row counts."""
		b = self._insert_email_broadcast("qcount")
		email_mgr = self._make_email_manager_limited_to(self.leads["b"][1].name, "qc")
		frappe.set_user(email_mgr)

		orig_sql = frappe.db.sql
		query_count = 0

		def _counting_sql(*args, **kwargs):
			"""Count SQL queries executed."""
			nonlocal query_count
			query_count += 1
			return orig_sql(*args, **kwargs)

		with patch.object(frappe.db, "sql", side_effect=_counting_sql):
			self.assertEqual(hide_unreadable_values(b, []), set())
		self.assertEqual(query_count, 0)

		def _make_rows(count: int, legacy: bool = False) -> list[dict]:
			"""Build sample recipient rows for query-count comparison."""
			out = []
			for i in range(count):
				out.append(
					{
						"name": f"R-{i}",
						"channel": "Email",
						"address": f"qc-{i}-{_RUN}@example.com" if i >= 2 else self.leads["a"][0],
						"recipient_name": "Soumya",
						"recipient_data": json.dumps({"organization": "Walue"}),
						"filled_from": None
						if legacy
						else json.dumps(
							{
								"name": ["CRM Lead", f"CRM-LEAD-QC-{i}", ["first_name"]],
								"data": {"organization": ["CRM Lead", f"CRM-LEAD-QC-{i}", ["organization"]]},
							}
						),
					}
				)
			return out

		# Warm meta/permitted-field caches before comparing 2 rows vs 20 rows
		hide_unreadable_values(b, _make_rows(1, legacy=False))
		hide_unreadable_values(b, _make_rows(1, legacy=True))

		for legacy_mode in (False, True):
			query_count = 0
			with patch.object(frappe.db, "sql", side_effect=_counting_sql):
				hide_unreadable_values(b, _make_rows(2, legacy=legacy_mode))
			count_2 = query_count

			query_count = 0
			with patch.object(frappe.db, "sql", side_effect=_counting_sql):
				hide_unreadable_values(b, _make_rows(20, legacy=legacy_mode))
			count_20 = query_count

			self.assertEqual(count_20, count_2)
