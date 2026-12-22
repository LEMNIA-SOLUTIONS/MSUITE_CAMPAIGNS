# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""End to end: the QA scenarios BRD-027 to BRD-040, through the API the CRM pages call.

Each scenario builds what a person would (leads, a list from records, a template,
a broadcast), previews and launches it, and reads the report. Only the SMTP send
is replaced: every email that would go out is kept in `self.sent` instead.
"""

from __future__ import annotations

import json
from typing import Any
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import template_check
from msuite_campaigns.broadcast.api.v1 import broadcast as api
from msuite_campaigns.broadcast.api.v1 import unsubscribes
from msuite_campaigns.audience.api.v1 import recipient_list as list_api

RUN = frappe.generate_hash(length=6)
PREFIX = f"ZZQA{RUN}"
ACCOUNT_EMAIL = f"qa-sender-{RUN}@example.com"

LEADS = (
	("a", "Walue Technologies", "QA Lead"),
	("b", "Acme Corp", "CTO"),
	("c", "Globex", "Product Manager"),
)
BODY = (
	"<p>Hi {{ first_name or 'there' }}, here is the onboarding walkthrough for "
	"{{ organization }}. Your role on file is {{ job_title }}.</p>"
)


def _inline(fn: Any, *args: Any, **kwargs: Any) -> Any:
	"""Run a background job at once, as a worker would (the counter refresh too)."""
	if isinstance(fn, str):
		fn = frappe.get_attr(fn)
	skip = ("queue", "timeout", "job_name", "job_id", "deduplicate", "now", "enqueue_after_commit", "at_front")
	return fn(*args, **{k: v for k, v in kwargs.items() if k not in skip})


class TestBroadcastQAE2E(IntegrationTestCase):
	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		frappe.set_user("Administrator")
		if not frappe.db.exists("Email Account", ACCOUNT_EMAIL):
			frappe.get_doc(
				{
					"doctype": "Email Account",
					"email_account_name": ACCOUNT_EMAIL,
					"email_id": ACCOUNT_EMAIL,
					"awaiting_password": 1,
				}
			).insert(ignore_permissions=True)
		frappe.db.set_value(
			"Email Account", ACCOUNT_EMAIL, {"provider": "SMTP/IMAP", "status": "Active", "needs_reauth": 0}
		)
		frappe.db.commit()

	@classmethod
	def tearDownClass(cls):
		frappe.db.rollback()
		for doctype, field in (
			("Broadcast Recipient", "broadcast"),
		):
			frappe.db.sql(
				f"DELETE FROM `tab{doctype}` WHERE `{field}` IN (SELECT name FROM `tabBroadcast` WHERE title LIKE %s)",
				(f"{PREFIX}%",),
			)
		for name in frappe.get_all("Broadcast", {"title": ["like", f"{PREFIX}%"]}, pluck="name"):
			frappe.delete_doc("Broadcast", name, force=True, ignore_permissions=True)
		for doctype, filters in (
			("Recipient List", {"list_name": ["like", f"{PREFIX}%"]}),
			("Email Template", {"name": ["like", f"{PREFIX}%"]}),
			("CRM Lead", {"email": ["like", f"%{RUN}@example.com"]}),
			("Email Unsubscribe", {"email": ["like", f"%{RUN}@example.com"]}),
			("Communication", {"subject": ["like", f"%{RUN}%"]}),
		):
			for name in frappe.get_all(doctype, filters, pluck="name"):
				frappe.delete_doc(doctype, name, force=True, ignore_permissions=True)
		frappe.db.set_value("Inbox", {"email_account": ACCOUNT_EMAIL}, "email_account", None)
		frappe.delete_doc("Email Account", ACCOUNT_EMAIL, force=True, ignore_permissions=True)
		frappe.db.commit()
		super().tearDownClass()

	def setUp(self):
		self.sent: list[dict] = []

	# --- what a person would make ---

	def _leads(self, tag: str) -> list[str]:
		emails = []
		for key, org, role in LEADS:
			email = f"soumya-{tag}-{key}-{RUN}@example.com"
			frappe.get_doc(
				{
					"doctype": "CRM Lead",
					"first_name": f"Soumya{tag}{key}",
					"email": email,
					"organization": org,
					"job_title": role,
				}
			).insert(ignore_permissions=True, ignore_mandatory=True)
			emails.append(email)
		return emails

	def _list_from_leads(self, tag: str) -> str:
		"""Recipients > New list from records: CRM Lead filtered by first name, no data fields."""
		form = {
			"list_name": f"{PREFIX} {tag}",
			"source": "DocType Import",
			"doctype_to_import": "CRM Lead",
			"email_field": "email",
			"name_field": "first_name",
			"import_filters": json.dumps({"first_name": ["like", f"Soumya{tag}%"]}),
			"data_fields": "[]",
			"contacts": [],
		}
		contacts = list_api.preview_doctype_import(json.dumps(form))["contacts"]
		self.assertEqual(len(contacts), 3, "the list finds the 3 leads")
		for c in contacts:
			c["email_status"] = "ok"  # as Validate contacts would set it
		doc = frappe.get_doc({"doctype": "Recipient List", **form, "contacts": contacts})
		doc.insert()
		return doc.name

	def _template(self, tag: str, body: str = BODY, subject: str = "Welcome {{ first_name or 'there' }} " + RUN, rich: bool = False) -> str:
		fields = {"response": body, "use_html": 0} if rich else {"response_html": body, "use_html": 1}
		return frappe.get_doc(
			{"doctype": "Email Template", "name": f"{PREFIX} {tag}", "subject": subject, "enabled": 1, **fields}
		).insert(ignore_permissions=True).name

	def _broadcast(self, tag: str, template: str, **values) -> "frappe.model.document.Document":
		doc = {
			"doctype": "Broadcast",
			"title": f"{PREFIX} {tag}",
			"status": "Draft",
			"recipient_source": "Recipient List",
			"channels": [
				{"channel": "Email", "status": "Draft", "email_account": ACCOUNT_EMAIL, "email_template": template}
			],
			**values,
		}
		return frappe.get_doc(doc).insert()

	def _launch(self, name: str, **kwargs) -> dict:
		def capture(acc_doc, to_email, subject, text_body, html_body, **rest):
			self.sent.append({"to": to_email, "subject": subject, "html": html_body})
			return f"msg-{len(self.sent)}-{RUN}@example.com"

		with patch("frappe.enqueue", side_effect=_inline), patch(
			"msuite_campaigns.broadcast.aws.should_use_aws", return_value=False
		), patch("msuite_email.msuite_email.providers.inbox_channel._send_smtp", side_effect=capture):
			return api.launch_broadcast(name, **kwargs)

	def _preview(self, doc, sample: int = 0, individual_rows: list | None = None) -> dict:
		return api.preview_email(json.dumps(doc.as_dict(), default=str), json.dumps(individual_rows or []), sample)

	# --- the scenarios ---

	def test_brd_027_each_email_has_the_leads_own_values(self):
		emails = self._leads("e7")
		b = self._broadcast(
			"BRD-027",
			self._template("027"),
			recipient_list=self._list_from_leads("e7"),
			reference_doctype="CRM Lead",
			template_variable_map=[
				{"variable": "organization", "fill_type": "Field", "field": "organization"},
				{"variable": "job_title", "fill_type": "Field", "field": "job_title"},
			],
		)
		# every sample in Preview shows that lead's own values
		shown = set()
		for sample in range(3):
			preview = self._preview(b, sample)
			self.assertEqual(preview["unfilled"], [])
			shown |= {org for _, org, role in LEADS if f"walkthrough for {org}. Your role on file is {role}." in preview["html"]}
		self.assertEqual(shown, {org for _, org, _ in LEADS})

		self._launch(b.name)

		by_address = {m["to"]: m["html"] for m in self.sent}
		self.assertEqual(set(by_address), set(emails))
		for email, (_, org, role) in zip(emails, LEADS):
			self.assertIn(f"walkthrough for {org}. Your role on file is {role}.", by_address[email])

	def test_brd_028_rich_text_default_with_curly_quotes_saves_and_renders(self):
		name = self._template("028", body="<p>Hello {{ first_name or ‘there’ }}</p>", rich=True)
		self.assertIn("{{ first_name or 'there' }}", frappe.db.get_value("Email Template", name, "response"))
		b = self._broadcast("BRD-028", name, recipient_source="Individual")
		preview = self._preview(b, individual_rows=[{"address": f"nameless-{RUN}@example.com"}])
		self.assertIn("Hello there", preview["html"])

	def test_brd_029_defaults_launch_and_empty_values_warn_first(self):
		emails = self._leads("e9")
		list_name = self._list_from_leads("e9")
		# a template whose variables all have defaults launches without a warning
		ok = self._broadcast(
			"BRD-029 defaults", self._template("029a", body="<p>{{ organization or 'your team' }}</p>"),
			recipient_list=list_name,
		)
		self._launch(ok.name)
		self.assertEqual(len(self.sent), 3)

		# no fill for {{ organization }}: warned first, naming 3 of 3
		self.sent.clear()
		warned = self._broadcast("BRD-029 blanks", self._template("029b"), recipient_list=list_name)
		with self.assertRaises(template_check.BlankTemplateVariables) as ctx:
			self._launch(warned.name)
		self.assertIn("{{ organization }}: empty for 3 of 3 recipients", str(ctx.exception))
		self.assertEqual(self.sent, [])
		# Launch anyway
		self._launch(warned.name, allow_blank_variables=1)
		self.assertEqual({m["to"] for m in self.sent}, set(emails))

	def test_brd_030_duplicate_keeps_setup_but_not_the_note(self):
		b = self._broadcast(
			"BRD-030", self._template("030"),
			recipient_source="Individual",
			individual_recipients=json.dumps([{"recipient_name": "Typed", "address": f"typed-{RUN}@example.com"}]),
			reference_doctype="CRM Lead",
			description="internal QA note",
			template_variable_map=[{"variable": "organization", "fill_type": "Field", "field": "organization"}],
		)
		copy = api.clone_broadcast(b.name)
		self.assertEqual(copy["reference_doctype"], "CRM Lead")
		self.assertEqual(copy["template_variable_map"][0]["field"], "organization")
		self.assertEqual(json.loads(copy["individual_recipients"])[0]["recipient_name"], "Typed")
		self.assertFalse(copy.get("description"))
		self.assertEqual(copy["channels"][0]["email_template"], b.channels[0].email_template)

	def test_brd_031_view_email_is_the_sent_copy_with_the_real_unsubscribe_link(self):
		self._leads("e31")
		b = self._broadcast(
			"BRD-031", self._template("031", body="<p>Hi {{ first_name or 'there' }}, version one</p>"),
			recipient_list=self._list_from_leads("e31"),
		)
		self._launch(b.name)
		# the template changes after the send
		frappe.db.set_value("Email Template", b.channels[0].email_template, "response_html", "<p>version two</p>")
		row = frappe.get_all("Broadcast Recipient", {"broadcast": b.name}, ["name"], limit=1)[0]
		shown = api.get_sent_email(b.name, row.name)
		self.assertFalse(shown["rebuilt"])
		self.assertIn("version one", shown["html"])
		self.assertIn("email_tracking.unsubscribe?token=", shown["html"])
		self.assertNotIn('href="#"', shown["html"])

	def test_brd_032_people_added_by_hand_stay_on_the_draft(self):
		people = [{"recipient_name": "One", "address": f"one-{RUN}@example.com"}]
		b = self._broadcast(
			"BRD-032", self._template("032", body="<p>{{ organization }}</p>"),
			recipient_source="Individual", individual_recipients=json.dumps(people),
		)
		# the launch is stopped by the warning; the draft keeps the people
		with self.assertRaises(template_check.BlankTemplateVariables):
			self._launch(b.name)
		self.assertEqual(json.loads(frappe.db.get_value("Broadcast", b.name, "individual_recipients")), people)
		# launching without sending rows again uses the saved ones
		self._launch(b.name, allow_blank_variables=1)
		self.assertEqual([m["to"] for m in self.sent], [people[0]["address"]])

	def test_brd_034_a_nameless_address_gets_its_leads_name(self):
		email = f"known-{RUN}@example.com"
		frappe.get_doc(
			{"doctype": "CRM Lead", "first_name": "Priya", "last_name": "Nair", "email": email}
		).insert(ignore_permissions=True, ignore_mandatory=True)
		b = self._broadcast(
			"BRD-034", self._template("034", body="<p>Dear {{ first_name or 'there' }}</p>"),
			recipient_source="Individual",
		)
		self._launch(b.name, individual_rows=json.dumps([{"address": email}]))
		self.assertIn("Dear Priya", self.sent[0]["html"])
		self.assertEqual(frappe.db.count("CRM Lead", {"email": email}), 1, "no second lead is made")

	def test_brd_035_036_skipped_people_are_counted_and_named(self):
		gone = f"gone-{RUN}@example.com"
		unsubscribes.add_unsubscribe(gone)
		good = f"good-{RUN}@example.com"
		rec = frappe.get_doc(
			{
				"doctype": "Recipient List",
				"list_name": f"{PREFIX} skipped",
				"source": "Manual",
				"contacts": [
					{"full_name": "Good", "raw_email": good, "email_normalized": good, "email_status": "ok"},
					{"full_name": "Gone", "raw_email": gone, "email_normalized": gone, "email_status": "ok"},
					{"full_name": "Bad Row", "raw_email": "abc@"},
				],
			}
		).insert()
		b = self._broadcast("BRD-035", self._template("035", body="<p>Hi</p>"), recipient_list=rec.name)

		audience = api.preview_broadcast(
			json.dumps({"recipient_source": "Recipient List", "recipient_list": rec.name, "channels": ["Email"]})
		)
		email = audience["channels"]["Email"]
		self.assertEqual((email["reachable"], email["dropped"]), (1, 2))

		self._launch(b.name)
		self.assertEqual([m["to"] for m in self.sent], [good])

		skipped = api.get_broadcast_skipped(b.name)
		self.assertEqual(skipped["total"], 2)
		self.assertEqual({r["name"]: r["reason"] for r in skipped["rows"]}, {"Gone": "Unsubscribed from email", "Bad Row": "Email verdict: invalid"})
		channel = frappe.get_all("Broadcast Channel", {"parent": b.name}, ["unsubscribed_count", "sent_count"])[0]
		self.assertEqual((channel.sent_count, channel.unsubscribed_count), (1, 0))

	def test_brd_037_unsubscribe_by_hand_shows_the_lead_and_resubscribes(self):
		email = f"hand-{RUN}@example.com"
		lead = frappe.get_doc(
			{"doctype": "CRM Lead", "first_name": "Hand", "email": email}
		).insert(ignore_permissions=True, ignore_mandatory=True)
		name = unsubscribes.add_unsubscribe(email)["name"]
		record = unsubscribes.get_unsubscribe(name)
		self.assertIn({"doctype": "CRM Lead", "name": lead.name, "title": lead.lead_name or lead.name}, record["linked_records"])
		self.assertEqual(frappe.db.get_value("CRM Lead", lead.name, "email_unsubscribed"), 1)
		row = next(r for r in unsubscribes.get_unsubscribes(search=email)["rows"] if r.email == email)
		self.assertEqual(row["lead"], lead.name)

		unsubscribes.resubscribe(name)
		self.assertFalse(frappe.db.exists("Email Unsubscribe", name))
		self.assertEqual(frappe.db.get_value("CRM Lead", lead.name, "email_unsubscribed"), 0)

	def test_brd_038_preview_says_who_it_leaves_out(self):
		b = self._broadcast(
			"BRD-038", self._template("038", body="<p>{{ company or 'your team' }}</p>"),
			recipient_source="Individual",
		)
		rows = [{"address": f"p1-{RUN}@example.com"}, {"address": f"p2-{RUN}@example.com"}, {"address": "abc@"}]
		preview = self._preview(b, individual_rows=rows)
		self.assertEqual(preview["total"], 2)
		self.assertEqual(preview["skipped"], {"Invalid email address": 1})
		self.assertEqual(preview["unfilled"], [])

	def test_brd_039_040_a_bad_upload_row_is_invalid_at_once_and_counts_are_sendable(self):
		gone = f"gone40-{RUN}@example.com"
		unsubscribes.add_unsubscribe(gone)
		rec = frappe.new_doc("Recipient List")
		rec.list_name = f"{PREFIX} upload"
		rec.source = "Manual"
		rec.add_contacts(
			[
				{"full_name": "Bad Row", "raw_email": "abc@"},
				{"full_name": "Gone", "raw_email": gone},
				{"full_name": "Fine", "raw_email": f"fine-{RUN}@example.com"},
			]
		)
		self.assertEqual(rec.contacts[0].email_status, "invalid")
		rec.contacts[2].email_status = "ok"
		rec.contacts[1].email_status = "ok"
		rec.insert()
		self.assertEqual(rec.contacts[1].unsubscribed_email, 1)
		self.assertEqual(rec.valid_email_count, 1)

	def test_retry_one_failed_recipient(self):
		self._leads("er")
		b = self._broadcast(
			"Retry", self._template("retry", body="<p>Hi</p>"), recipient_list=self._list_from_leads("er")
		)
		calls = {"n": 0}

		def flaky(acc_doc, to_email, subject, text_body, html_body, **rest):
			calls["n"] += 1
			if calls["n"] == 1:
				raise Exception("Mailbox not connected on provider")
			self.sent.append({"to": to_email})
			return f"ok-{calls['n']}@example.com"

		with patch("frappe.enqueue", side_effect=_inline), patch(
			"msuite_campaigns.broadcast.aws.should_use_aws", return_value=False
		), patch("msuite_email.msuite_email.providers.inbox_channel._send_smtp", side_effect=flaky):
			api.launch_broadcast(b.name)
			failed = frappe.get_all("Broadcast Recipient", {"broadcast": b.name, "status": "Failed"}, ["name", "is_retryable"])
			self.assertEqual(len(failed), 1)
			self.assertEqual(failed[0].is_retryable, 1)
			api.retry_broadcast_recipient(b.name, failed[0].name)

		self.assertEqual(frappe.db.get_value("Broadcast Recipient", failed[0].name, "status"), "Sent")
		self.assertEqual(len(self.sent), 3)

	def test_brd_029_the_confirm_box_warns_before_launch(self):
		# A: defaults cover every variable; 2 people typed in; no warning
		a = self._broadcast(
			"BRD-029 A",
			self._template("029c", body="<p>{{ last_name or '' }} {{ organization or 'your business' }}</p>"),
			recipient_source="Individual",
		)
		people = [{"address": f"a1-{RUN}@example.com"}, {"address": f"a2-{RUN}@example.com"}]
		res = api.launch_warnings(json.dumps(a.as_dict(), default=str), json.dumps(people))
		self.assertEqual(res["blank_variables"], "")

		# B: a list from CRM records, {{ organization }} {{ job_title }}, no mapping: warned, unsaved form
		self._leads("e29b")
		form = {
			"doctype": "Broadcast",
			"title": f"{PREFIX} BRD-029 B",
			"recipient_source": "Recipient List",
			"recipient_list": self._list_from_leads("e29b"),
			"channels": [
				{"channel": "Email", "status": "Draft", "email_account": ACCOUNT_EMAIL, "email_template": self._template("029d")}
			],
		}
		warning = api.launch_warnings(json.dumps(form))["blank_variables"]
		self.assertIn("{{ organization }}: empty for 3 of 3 recipients", warning)
		self.assertIn("{{ job_title }}: empty for 3 of 3 recipients", warning)
		self.assertFalse(frappe.db.exists("Broadcast", {"title": form["title"]}), "nothing is saved")

	def test_brd_034_a_brand_new_address_gets_the_default_and_a_sensible_lead(self):
		from msuite_email.msuite_email.broadcast_channel import _name_from_address

		email = f"kdb9gb6dh{RUN.lower()}@example.com"
		template = self._template("034n", body="<p>Hi {{ first_name or 'there' }}</p>")
		for attempt in ("first", "second"):
			self.sent.clear()
			b = self._broadcast(f"BRD-034 {attempt}", template, recipient_source="Individual")
			self._launch(b.name, individual_rows=json.dumps([{"address": email}]))
			# the template's default, never the text before the @
			self.assertIn("Hi there", self.sent[0]["html"], attempt)

		leads = frappe.get_all("CRM Lead", {"email": email}, ["first_name", "last_name"])
		self.assertEqual(len(leads), 1, "one lead, made by the first send")
		self.assertEqual(leads[0].first_name, email)
		# an address that reads as a name gives one
		self.assertEqual(_name_from_address("john.smith@x.com"), ["John", "Smith"])
		self.assertEqual(_name_from_address("kdb9gb6dh@mozmail.com"), ["kdb9gb6dh@mozmail.com"])

	def test_brd_034_a_lead_named_after_its_mailbox_is_not_used_as_a_greeting(self):
		email = f"zq7x{RUN.lower()}@example.com"
		frappe.get_doc({"doctype": "CRM Lead", "first_name": email.split("@")[0], "email": email}).insert(
			ignore_permissions=True, ignore_mandatory=True
		)
		b = self._broadcast("BRD-034 old lead", self._template("034o", body="<p>Hi {{ first_name or 'there' }}</p>"), recipient_source="Individual")
		self._launch(b.name, individual_rows=json.dumps([{"address": email}]))
		self.assertIn("Hi there", self.sent[0]["html"])
