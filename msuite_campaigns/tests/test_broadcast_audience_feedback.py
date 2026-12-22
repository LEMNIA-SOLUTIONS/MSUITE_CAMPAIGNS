# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Duplicate, skipped people, hand-made unsubscribes and bad addresses in lists."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.model.document import Document
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.api.v1 import broadcast as api
from msuite_campaigns.broadcast.api.v1 import unsubscribes

RUN = frappe.generate_hash(length=6)


def _list(rows: list[dict]) -> "frappe.model.document.Document":
	doc = frappe.get_doc(
		{
			"doctype": "Recipient List",
			"list_name": f"ZZ feedback {RUN} {frappe.generate_hash(length=4)}",
			"source": "Manual",
			"contacts": rows,
		}
	)
	doc.flags.ignore_permissions = True
	return doc.insert()


class TestAudienceFeedback(IntegrationTestCase):
	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def test_duplicate_keeps_variables_and_people_but_not_the_note(self):
		b = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"ZZ dup {RUN}",
				"recipient_source": "Individual",
				"individual_recipients": json.dumps([{"recipient_name": "A", "address": "a@example.com"}]),
				"reference_doctype": "CRM Lead",
				"description": "internal QA note",
				"status": "Draft",
				"template_variable_map": [
					{"variable": "company", "fill_type": "Field", "field": "organization"},
					{"variable": "event", "fill_type": "Fixed text", "value": "Launch"},
				],
				"channels": [
					{"channel": "WhatsApp", "whatsapp_account": "WA-ACC-001", "whatsapp_template": "tpl", "status": "Draft"}
				],
			}
		).insert(ignore_links=True, ignore_permissions=True)

		# the channel's account and template are made-up names
		with patch.object(Document, "_validate_links"):
			copy = api.clone_broadcast(b.name)

		self.assertEqual(copy["reference_doctype"], "CRM Lead")
		self.assertEqual(
			[(v["variable"], v["fill_type"], v.get("field") or v.get("value")) for v in copy["template_variable_map"]],
			[("company", "Field", "organization"), ("event", "Fixed text", "Launch")],
		)
		self.assertEqual(json.loads(copy["individual_recipients"]), [{"recipient_name": "A", "address": "a@example.com"}])
		self.assertFalse(copy.get("description"))

	def test_a_bad_email_in_an_upload_is_invalid_at_once(self):
		doc = frappe.new_doc("Recipient List")
		doc.list_name = "unsaved"
		doc.add_contacts([{"full_name": "Bad Row", "raw_email": "abc@"}, {"full_name": "Good", "raw_email": "g@example.com"}])
		self.assertEqual([c.email_status for c in doc.contacts], ["invalid", "Pending"])
		self.assertIn("Not a valid email address", doc.contacts[0].validation_error)

	def test_dropped_contacts_are_named_with_their_reason(self):
		rec = _list(
			[
				{"full_name": "Bad Row", "raw_email": "abc@", "email_normalized": "abc@", "email_status": "invalid"},
				{"full_name": "Good", "raw_email": "g@example.com", "email_normalized": "g@example.com", "email_status": "ok"},
			]
		)
		self.assertEqual(
			rec.rejected_contacts("Email"), [{"name": "Bad Row", "address": "abc@", "reason": "Email verdict: invalid"}]
		)
		self.assertEqual(rec.rejection_breakdown("Email"), {"Email verdict: invalid": 1})

	def test_add_by_hand_marks_the_list_contact_and_resubscribe_undoes_it(self):
		email = f"hand-{RUN}@example.com"
		rec = _list([{"full_name": "H", "raw_email": email, "email_normalized": email, "email_status": "ok"}])

		name = unsubscribes.add_unsubscribe(email)["name"]
		self.assertTrue(name)
		self.assertEqual(frappe.db.get_value("Recipient Contact", {"parent": rec.name}, "unsubscribed_email"), 1)
		with self.assertRaises(frappe.ValidationError):
			unsubscribes.add_unsubscribe(email)

		unsubscribes.resubscribe(name)
		self.assertFalse(frappe.db.exists("Email Unsubscribe", name))
		self.assertEqual(frappe.db.get_value("Recipient Contact", {"parent": rec.name}, "unsubscribed_email"), 0)

	def test_add_by_hand_refuses_a_bad_address(self):
		with self.assertRaises(frappe.ValidationError):
			unsubscribes.add_unsubscribe("abc@")

	def test_a_nameless_recipient_gets_their_leads_name(self):
		from msuite_campaigns.broadcast.record_fields import fill_names

		email = f"named-{RUN}@example.com"
		frappe.get_doc({"doctype": "CRM Lead", "first_name": "Soumya", "last_name": "Rao", "email": email}).insert(
			ignore_permissions=True, ignore_mandatory=True
		)
		rows = [{"address": email.upper(), "recipient_name": ""}, {"address": "x@example.com", "recipient_name": "Kept"}]
		fill_names("Email", rows)
		self.assertEqual([r["recipient_name"] for r in rows], ["Soumya Rao", "Kept"])

	def test_valid_emails_count_only_verified_subscribed_addresses(self):
		unsub = f"gone-{RUN}@example.com"
		frappe.get_doc({"doctype": "Email Unsubscribe", "email": unsub, "global_unsubscribe": 1}).insert(
			ignore_permissions=True
		)
		rec = _list(
			[
				{"raw_email": f"ok-{RUN}@example.com", "email_normalized": f"ok-{RUN}@example.com", "email_status": "ok"},
				{"raw_email": f"ca-{RUN}@example.com", "email_normalized": f"ca-{RUN}@example.com", "email_status": "catch_all"},
				{"raw_email": unsub, "email_normalized": unsub, "email_status": "ok"},
			]
		)
		self.assertEqual(rec.valid_email_count, 1)
		self.assertEqual([c.unsubscribed_email for c in rec.contacts], [0, 0, 1])
