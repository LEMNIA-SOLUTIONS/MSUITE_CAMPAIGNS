# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Unfilled email template variables block a launch and show in the preview."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import template_check

TEMPLATE_BODY = "<p>Dear {{ Name }}, your demo for {{ company }} is ready. Write to {{ email_address }}.</p>"


def _template(body: str = TEMPLATE_BODY, subject: str = "Demo for {{ company }}") -> str:
	doc = frappe.get_doc(
		{
			"doctype": "Email Template",
			"name": f"ZZTestTC {frappe.generate_hash(length=6)}",
			"subject": subject,
			"use_html": 1,
			"response_html": body,
			"enabled": 1,
		}
	)
	doc.insert(ignore_permissions=True)
	return doc.name


def _recipient_list(rows: list[dict]) -> str:
	doc = frappe.get_doc(
		{
			"doctype": "Recipient List",
			"list_name": f"ZZTestTC list {frappe.generate_hash(length=6)}",
			"source": "Manual",
			"contacts": [
				{
					"full_name": r.get("name", ""),
					"raw_email": r["email"],
					"email_normalized": r["email"],
					"email_status": "ok",
					"recipient_data": json.dumps(r.get("data", {})),
				}
				for r in rows
			],
		}
	)
	doc.flags.ignore_permissions = True
	doc.insert()
	return doc.name


def _broadcast(template: str, recipient_list: str, variables: list[dict] | None = None):
	doc = frappe.get_doc(
		{
			"doctype": "Broadcast",
			"title": f"ZZTestTC {frappe.generate_hash(length=6)}",
			"recipient_source": "Recipient List",
			"recipient_list": recipient_list,
			"status": "Draft",
			"template_variable_map": variables or [],
			"channels": [{"channel": "Email", "status": "Draft", "email_account": "X", "email_template": template}],
		}
	)
	doc._compile_template_variables()
	return doc


class TestTemplateVariables(IntegrationTestCase):
	"""Finding the variables a template uses and which recipients lack them."""

	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def test_variables_come_from_subject_and_body_without_jinja_globals(self):
		name = _template(body="<p>{{ Name }} {{ frappe.utils.nowdate() }} {{ _('Hi') }}</p>")
		self.assertEqual(template_check.template_variables(name), {"Name", "company"})

	def test_subject_override_replaces_the_template_subject(self):
		name = _template()
		self.assertEqual(template_check.template_variables(name, "Hello {{ city }}"), {"Name", "company", "email_address", "city"})

	def test_unfilled_counts_recipients_without_the_column(self):
		missing = template_check.unfilled_variables(
			{"Name", "company", "email_address"},
			{"company"},
			[{"Name": "Aditya"}, json.dumps({"Other": "x"})],
		)
		self.assertEqual(missing, {"Name": 1})


class TestLaunchRefusesUnfilledVariables(IntegrationTestCase):
	"""A launch is refused while a template variable would go out as written."""

	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def test_variable_without_column_or_mapping_blocks_launch(self):
		doc = _broadcast(_template(), _recipient_list([{"email": "a@example.com", "name": "Aditya"}]))
		with self.assertRaises(frappe.ValidationError) as ctx:
			doc.check_variables_filled()
		message = str(ctx.exception)
		self.assertIn("{{ Name }}", message)
		self.assertIn("{{ company }}", message)
		self.assertNotIn("email_address", message)

	def test_upload_columns_and_fixed_text_fill_every_variable(self):
		rec_list = _recipient_list([{"email": "a@example.com", "data": {"Name": "Aditya", "Email": "a@example.com"}}])
		doc = _broadcast(
			_template(),
			rec_list,
			[{"variable": "company", "fill_type": "Fixed text", "value": "Walue"}],
		)
		doc.check_variables_filled()

	def test_column_missing_for_some_recipients_is_counted(self):
		rec_list = _recipient_list(
			[
				{"email": "a@example.com", "data": {"Name": "Aditya"}},
				{"email": "b@example.com", "data": {}},
			]
		)
		doc = _broadcast(_template(), rec_list, [{"variable": "company", "fill_type": "Fixed text", "value": "Walue"}])
		with self.assertRaises(frappe.ValidationError) as ctx:
			doc.check_variables_filled()
		self.assertIn("empty for 1 of 2 recipients", str(ctx.exception))


	def test_an_empty_cell_counts_as_empty(self):
		rec_list = _recipient_list(
			[
				{"email": "a@example.com", "name": "Aditya", "data": {"Name": "Aditya", "company": "Walue"}},
				{"email": "b@example.com", "name": "Ben", "data": {"Name": "Ben", "company": ""}},
			]
		)
		doc = _broadcast(_template(), rec_list)
		with self.assertRaises(template_check.BlankTemplateVariables) as ctx:
			doc.check_variables_filled()
		self.assertIn("{{ company }}: empty for 1 of 2 recipients", str(ctx.exception))
		self.assertNotIn("{{ Name }}", str(ctx.exception))

	def test_variables_with_a_default_do_not_warn(self):
		body = (
			"<p>Hi {{ first_name or 'there' }}, {{ company | default('your team') }}"
			"{% if title %} ({{ title }}){% endif %}</p>"
		)
		rec_list = _recipient_list([{"email": "a@example.com"}, {"email": "b@example.com"}])
		_broadcast(_template(body, subject="Hello"), rec_list).check_variables_filled()

	def test_people_typed_in_are_all_counted(self):
		doc = _broadcast(_template(), _recipient_list([{"email": "x@example.com"}]))
		doc.recipient_source = "Individual"
		doc.recipient_list = None
		rows = [{"address": "a@example.com", "recipient_name": "A"}, {"address": "b@example.com"}]
		with self.assertRaises(template_check.BlankTemplateVariables) as ctx:
			doc.check_variables_filled(rows)
		self.assertIn("{{ company }}: empty for 2 of 2 recipients (a@example.com, b@example.com)", str(ctx.exception))

	def test_people_who_do_not_get_the_email_are_not_counted(self):
		"""Unsubscribed (with a Contact or without), a bad address and a repeated one."""
		gone, left = (f"zz-{frappe.generate_hash(length=8)}@example.com" for _ in range(2))
		frappe.get_doc({"doctype": "Email Unsubscribe", "email": gone, "global_unsubscribe": 1}).insert(ignore_permissions=True)
		frappe.db.delete("Contact", {"email_id": gone})
		contact = frappe.get_doc({"doctype": "Contact", "first_name": "ZZ", "email_ids": [{"email_id": left, "is_primary": 1}]})
		contact.insert(ignore_permissions=True)
		frappe.db.set_value("Contact", contact.name, "unsubscribed", 1)
		doc = _broadcast(_template(), _recipient_list([{"email": "x@example.com"}]))
		doc.recipient_source = "Individual"
		doc.recipient_list = None
		rows = [{"address": a} for a in (gone.upper(), left, "a@example.com", "A@example.com", "b@", "+919845011111")]
		with self.assertRaises(template_check.BlankTemplateVariables) as ctx:
			doc.check_variables_filled(rows)
		self.assertIn("{{ company }}: empty for 1 of 1 recipients (a@example.com)", str(ctx.exception))

	def test_launch_anyway_skips_the_warning(self):
		doc = _broadcast(_template(), _recipient_list([{"email": "a@example.com"}]))
		doc.check_variables_filled(allow_blank=True)


class TestCurlyQuotes(IntegrationTestCase):
	"""A rich text editor's curly quotes inside {{ }} no longer break the template."""

	def test_quotes_inside_jinja_are_straightened_and_text_is_kept(self):
		source = "<p>\u2018Hello\u2019 {{ first_name or \u2018there\u2019 }} {% if x == \u201cy\u201d %}{% endif %}</p>"
		self.assertEqual(
			template_check.straighten_jinja_quotes(source),
			"<p>\u2018Hello\u2019 {{ first_name or 'there' }} {% if x == \"y\" %}{% endif %}</p>",
		)

	def test_rich_text_template_with_curly_quotes_saves(self):
		doc = frappe.get_doc(
			{
				"doctype": "Email Template",
				"name": f"ZZTestTC curly {frappe.generate_hash(length=6)}",
				"subject": "Hi",
				"use_html": 0,
				"response": "<p>Hello {{ first_name or \u2018there\u2019 }}</p>",
				"enabled": 1,
			}
		)
		doc.insert(ignore_permissions=True)
		self.assertIn("{{ first_name or 'there' }}", doc.response)

	def test_required_variables_skip_defaults(self):
		self.assertEqual(
			template_check.required_variables(
				_template("<p>{{ a or 'x' }} {{ b | default('y') }} {% if c %}{{ c }}{% endif %} {{ d }}</p>", "S")
			),
			{"d"},
		)


class TestUploadKeepsEveryColumn(IntegrationTestCase):
	"""A file upload keeps the mapped columns too, so {{ Name }} has a value."""

	def test_name_email_and_phone_columns_are_kept(self):
		from msuite_campaigns.audience import validation_import_adapter as adapter

		rows = [{"Name": "Aditya", "Email": "a@example.com", "Company": "Walue"}]
		with patch.object(adapter, "_read", return_value=(rows, ["Name", "Email", "Company"])):
			out = adapter.rows_from_file("/files/x.csv", email_column="Email", name_column="Name")
		self.assertEqual(out[0]["full_name"], "Aditya")
		self.assertEqual(out[0]["recipient_data"], {"Name": "Aditya", "Email": "a@example.com", "Company": "Walue"})


class TestUploadDefaultsKeepEveryColumn(IntegrationTestCase):
	"""Without explicit columns, the upload preview and import keep every column."""

	def test_preview_suggests_every_column(self):
		from msuite_campaigns.audience import validation_import_adapter as adapter

		rows = [{"Name": "Aditya", "Email": "a@example.com", "Company": "Walue"}]
		with patch.object(adapter, "_read", return_value=(rows, ["Name", "Email", "Company"])):
			out = adapter.preview("/files/x.csv")
		self.assertEqual(out["data_columns"], ["Name", "Email", "Company"])

	def test_import_without_data_columns_keeps_every_column(self):
		from msuite_campaigns.audience import validation_import_adapter as adapter
		from msuite_campaigns.audience.api.v1 import recipient_list as rl_api

		frappe.set_user("Administrator")
		rows = [{"Name": "Aditya", "Email": "a@example.com", "Company": "Walue"}]
		with (
			patch.object(adapter, "_read", return_value=(rows, ["Name", "Email", "Company"])),
			patch("msuite_core.utils.files.require_file_read"),
		):
			out = rl_api.parse_file_rows(file_url="/files/x.csv", email_column="Email", name_column="Name")
		self.assertEqual(out[0]["recipient_data"], {"Name": "Aditya", "Email": "a@example.com", "Company": "Walue"})


class TestPreviewReportsUnfilled(IntegrationTestCase):
	"""The preview lists the variables left as written for the recipient shown."""

	def tearDown(self):
		frappe.db.rollback()
		super().tearDown()

	def test_preview_lists_unfilled_variables(self):
		from msuite_campaigns.broadcast.api.v1 import broadcast as bc_api

		frappe.set_user("Administrator")
		rec_list = _recipient_list([{"email": "a@example.com", "name": "Aditya", "data": {"Name": "Aditya"}}])
		doc = _broadcast(_template(), rec_list)
		res = bc_api.preview_email(json.dumps(doc.as_dict(), default=str))
		self.assertEqual(res["unfilled"], ["company"])
		self.assertEqual(res["as_written"], ["company"])
		self.assertIn("Dear Aditya", res["html"])

	def test_preview_tells_a_blank_from_one_left_as_written(self):
		from msuite_campaigns.broadcast.api.v1 import broadcast as bc_api

		frappe.set_user("Administrator")
		body = "<p>{{ empty_cell }}|{{ empty_field }}|{{ nothing }}</p>"
		rec_list = _recipient_list([{"email": "a@example.com", "data": {"empty_cell": ""}}])
		mapped = [{"variable": "empty_field", "fill_type": "Field", "field": "job_title"}]
		doc = _broadcast(_template(body, subject="Hello"), rec_list)
		doc.update({"reference_doctype": "CRM Lead", "template_variable_map": mapped})
		doc._compile_template_variables()
		res = bc_api.preview_email(json.dumps(doc.as_dict(), default=str))
		self.assertEqual(sorted(res["unfilled"]), ["empty_cell", "empty_field", "nothing"])
		self.assertEqual(res["as_written"], ["nothing"])
		self.assertIn("<p>||{{ nothing }}</p>", res["html"])


class TestWarningNamesRecipients(IntegrationTestCase):
	def test_the_first_five_are_named_then_a_count(self):
		from msuite_campaigns.broadcast.doctype.broadcast.broadcast import _named

		self.assertEqual(_named(["a", "b"]), "a, b")
		self.assertEqual(_named([str(i) for i in range(8)]), "0, 1, 2, 3, 4 and 3 more")
