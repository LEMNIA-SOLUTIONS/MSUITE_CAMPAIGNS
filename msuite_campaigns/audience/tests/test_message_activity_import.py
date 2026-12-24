# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The Message Activity filter in the import, the count and the API of a Recipient List."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.desk.search import search_link

from msuite_campaigns.audience.api.v1 import recipient_list as api
from msuite_campaigns.audience.tests.test_message_activity import (
	ACCOUNTS,
	TEMPLATE_DOCTYPES,
	WHO_STAYS,
	MessageActivityCase,
)
from msuite_campaigns.broadcast.constants import CHANNELS
from msuite_core.services.permissions.roles import CAMPAIGN_MANAGER, EMAIL_USER, VIEWER

REMOVE_OPENED = {"channel": "Email"}
ONLY_OPENED = {"channel": "Email", "show": "only_opened"}

# Newest first, as an import reads them
PEOPLE = ("ann", "bob", "cat", "dan", "eve")


class ImportCase(MessageActivityCase):
	"""Five contacts: bob and eve opened an email."""

	def setUp(self):
		super().setUp()
		for age, person in enumerate(PEOPLE):
			self.contact(person, f"2026-01-{20 - age:02} 10:00:00")
		self.email = self.broadcast("Email")
		for person in ("bob", "eve"):
			self.message(self.email, "Email", person)

	def contact(self, person: str, created: str) -> None:
		"""Insert a contact as it is, which this test's import filter finds."""
		doc = frappe.new_doc("Contact")
		doc.update({"name": f"{person} {self.key}", "first_name": person, "company_name": self.key})
		doc.update({"email_id": self.address("Email", person), "mobile_no": self.address("SMS", person)})
		doc.db_insert()
		frappe.db.set_value(
			"Contact", doc.name, {"creation": created, "modified": created}, update_modified=False
		)

	def form(self, activity: dict | str | None = None, **values) -> dict:
		"""Return the state of a new list's form."""
		return {
			"doctype": "Recipient List",
			"list_name": self.key,
			"source": "DocType Import",
			"doctype_to_import": "Contact",
			"name_field": "first_name",
			"email_field": "email_id",
			"phone_field": "mobile_no",
			"import_filters": json.dumps([["Contact", "company_name", "=", self.key]]),
			"message_activity": json.dumps(activity) if isinstance(activity, dict) else activity,
			**values,
		}


class TestImport(ImportCase):
	"""The form's preview, its count and a saved list's import."""

	def names(self, contacts: list) -> list[str]:
		"""Return the names of contact rows."""
		return [contact.get("full_name") for contact in contacts]

	def test_the_preview_the_count_and_a_saved_list_find_the_same_people(self):
		for activity, expected in (
			(None, list(PEOPLE)),
			({}, list(PEOPLE)),
			(REMOVE_OPENED, ["ann", "cat", "dan"]),
			(ONLY_OPENED, ["bob", "eve"]),
			({"channel": "Email", "show": "sent_not_opened"}, []),
			({"channel": "WhatsApp"}, list(PEOPLE)),
			({**ONLY_OPENED, "broadcast": self.email, "sent_from": "2026-03-10"}, ["bob", "eve"]),
		):
			with self.subTest(activity=activity):
				form = self.form(activity, list_name=f"{self.key} {frappe.generate_hash(length=6)}")
				self.assertEqual(
					self.names(api.preview_doctype_import(json.dumps(form))["contacts"]), expected
				)
				self.assertEqual(api.count_doctype_import(json.dumps(form)), len(expected))
				saved = frappe.get_doc(form).insert()
				self.assertEqual(saved.import_from_linked_doctype(), len(expected))
				self.assertEqual(self.names(frappe.get_doc("Recipient List", saved.name).contacts), expected)

	def test_several_broadcasts_in_the_preview_the_count_and_a_saved_list(self):
		other = self.broadcast("Email")
		self.message(other, "Email", "dan")
		for activity, expected in (
			({**ONLY_OPENED, "broadcasts": [self.email, other]}, ["bob", "dan", "eve"]),
			({**ONLY_OPENED, "broadcasts": [other]}, ["dan"]),
			({**REMOVE_OPENED, "broadcasts": [other]}, ["ann", "bob", "cat", "eve"]),
		):
			with self.subTest(activity=activity):
				form = self.form(activity, list_name=f"{self.key} {frappe.generate_hash(length=6)}")
				self.assertEqual(
					self.names(api.preview_doctype_import(json.dumps(form))["contacts"]), expected
				)
				self.assertEqual(api.count_doctype_import(json.dumps(form)), len(expected))
				saved = frappe.get_doc(form).insert()
				self.assertEqual(saved.import_from_linked_doctype(), len(expected))

	def test_the_import_limit_counts_the_people_who_stay(self):
		for limit, expected in (
			(1, ["ann"]),
			(2, ["ann", "cat"]),
			("2", ["ann", "cat"]),
			(3, ["ann", "cat", "dan"]),
			(4, ["ann", "cat", "dan"]),
			(0, ["ann", "cat", "dan"]),
			(-1, ["ann", "cat", "dan"]),
			(None, ["ann", "cat", "dan"]),
		):
			with self.subTest(limit=limit):
				form = self.form(REMOVE_OPENED, import_limit=limit)
				self.assertEqual(self.names(api.preview_doctype_import(form)["contacts"]), expected)
				self.assertEqual(api.count_doctype_import(form), len(expected))

	def test_the_import_limit_without_the_filter(self):
		self.assertEqual(
			self.names(api.preview_doctype_import(self.form(import_limit=2))["contacts"]), ["ann", "bob"]
		)
		self.assertEqual(api.count_doctype_import(self.form(import_limit=2)), 2)

	def test_the_extra_data_stays_with_its_person(self):
		form = self.form(ONLY_OPENED, data_fields=json.dumps(["company_name", "first_name"]))
		contacts = api.preview_doctype_import(form)["contacts"]
		self.assertEqual(
			[json.loads(contact["recipient_data"]) for contact in contacts],
			[{"company_name": self.key, "first_name": person} for person in ("bob", "eve")],
		)

	def test_a_phone_number_without_a_country_code_is_read_as_in_the_list(self):
		frappe.db.set_value("Contact", f"ann {self.key}", "mobile_no", "07911 123456")
		self.message(self.broadcast("SMS"), "SMS", "ann", address="+447911123456")
		for region, expected in (("GB", ["ann"]), ("gb", ["ann"]), ("IN", [])):
			with self.subTest(region=region):
				form = self.form({"channel": "SMS", "show": "only_opened"}, default_region=region)
				self.assertEqual(self.names(api.preview_doctype_import(form)["contacts"]), expected)

	def test_a_setting_that_cannot_be_followed_adds_nobody(self):
		saved = frappe.get_doc(self.form("{")).insert()
		for add in (
			saved.import_from_linked_doctype,
			lambda: api.preview_doctype_import(self.form("{")),
			lambda: api.count_doctype_import(self.form("{")),
			lambda: api.import_from_doctype(saved.name),
		):
			with self.assertRaisesRegex(frappe.ValidationError, "Message Activity must be a JSON object"):
				add()
		self.assertEqual(frappe.db.count("Recipient Contact", {"parent": saved.name}), 0)

	def test_the_address_field_is_needed(self):
		with self.assertRaisesRegex(frappe.ValidationError, "Choose the Email Field"):
			api.preview_doctype_import(self.form(REMOVE_OPENED, email_field=""))
		self.assertEqual(api.count_doctype_import(self.form(ONLY_OPENED, phone_field="")), 2)

	def test_a_saved_list_whose_channel_was_disconnected(self):
		saved = frappe.get_doc(self.form(REMOVE_OPENED)).insert()
		saved.import_from_linked_doctype()
		with patch(ACCOUNTS, return_value=[]):
			saved.description = "still editable"
			saved.save()
			with self.assertRaisesRegex(frappe.ValidationError, "connect its account"):
				saved.import_from_linked_doctype()
		self.assertEqual(self.names(saved.reload().contacts), ["ann", "cat", "dan"])

	def test_a_later_open_does_not_change_a_saved_list(self):
		saved = frappe.get_doc(self.form(REMOVE_OPENED)).insert()
		saved.import_from_linked_doctype()
		self.message(self.email, "Email", "ann")
		saved.reload().save()
		self.assertEqual(self.names(saved.contacts), ["ann", "cat", "dan"])

	def test_a_list_does_not_block_the_delete_of_what_it_mentions(self):
		template = self.template("Email")
		saved = frappe.get_doc(self.form({**REMOVE_OPENED, "template": template})).insert()
		frappe.delete_doc("Email Template", template)
		with self.assertRaisesRegex(frappe.ValidationError, f"Email Template {template} does not exist"):
			saved.import_from_linked_doctype()

	def test_the_count_needs_the_same_permission_as_the_import(self):
		for user in ("Guest", self.user(VIEWER)):
			frappe.set_user(user)
			for ask in (api.count_doctype_import, api.preview_doctype_import):
				self.assertRaises(frappe.PermissionError, ask, self.form(REMOVE_OPENED))
			frappe.set_user("Administrator")

	def test_the_count_of_something_that_is_no_form(self):
		for form in ("[]", '"text"', "{", "", "{}"):
			with self.subTest(form=form):
				self.assertRaises(frappe.ValidationError, api.count_doctype_import, form)


class TestFetchContacts(ImportCase):
	"""`fetch_doctype_contacts`, which other frontends call."""

	def fetch(self, activity, limit: int = 0) -> tuple[list[str], bool]:
		"""Return the names that the API gives, and whether there are more."""
		found = api.fetch_doctype_contacts(
			"Contact",
			phone_field="mobile_no",
			email_field="email_id",
			name_field="first_name",
			filters=json.dumps({"company_name": self.key}),
			limit=limit,
			message_activity=activity,
		)
		return [row["full_name"] for row in found["rows"]], found["truncated"]

	def test_the_filter(self):
		for activity, expected in (
			("", list(PEOPLE)),
			(None, list(PEOPLE)),
			(json.dumps(REMOVE_OPENED), ["ann", "cat", "dan"]),
			(ONLY_OPENED, ["bob", "eve"]),
		):
			with self.subTest(activity=activity):
				self.assertEqual(self.fetch(activity), (expected, False))

	def test_the_limit_counts_the_people_who_stay(self):
		self.assertEqual(self.fetch(REMOVE_OPENED, 2), (["ann", "cat"], True))
		self.assertEqual(self.fetch(REMOVE_OPENED, 3), (["ann", "cat", "dan"], False))
		self.assertEqual(self.fetch(REMOVE_OPENED, 4), (["ann", "cat", "dan"], False))

	def test_the_most_rows_it_returns(self):
		with patch.object(api, "MAX_LIST_LIMIT", 2):
			self.assertEqual(self.fetch(REMOVE_OPENED), (["ann", "cat"], True))

	def test_a_phone_number_without_a_country_code_is_read_as_on_this_site(self):
		frappe.db.set_value("Contact", f"ann {self.key}", "mobile_no", "07911 123456")
		self.message(self.broadcast("SMS"), "SMS", "ann", address="+447911123456")
		for region, expected in (("GB", ["ann"]), ("IN", [])):
			with (
				self.subTest(region=region),
				patch.object(api.phone_validator, "get_system_default_region", return_value=region),
			):
				self.assertEqual(self.fetch({"channel": "SMS", "show": "only_opened"}), (expected, False))

	def test_the_old_name_of_the_method(self):
		found = api.fetch_doctype_members(
			"Contact",
			email_field="email_id",
			filters={"company_name": self.key},
			message_activity=ONLY_OPENED,
		)
		self.assertEqual(
			[row["raw_email"] for row in found["rows"]], [self.address("Email", p) for p in ("bob", "eve")]
		)

	def test_an_address_field_that_does_not_exist(self):
		with self.assertRaisesRegex(frappe.ValidationError, "Choose the Email Field"):
			api.fetch_doctype_contacts("Contact", email_field="no_such_field", message_activity=REMOVE_OPENED)

	def test_a_setting_that_cannot_be_followed(self):
		with self.assertRaisesRegex(frappe.ValidationError, "Message Activity must be a JSON object"):
			self.fetch("{")
		with (
			patch(ACCOUNTS, return_value=[]),
			self.assertRaisesRegex(frappe.ValidationError, "connect its account"),
		):
			self.fetch(REMOVE_OPENED)


class TestChannelsForTheForm(ImportCase):
	"""What the forms need to show the filter."""

	def test_each_channel_with_its_words(self):
		channels = api.get_message_activity_channels()
		self.assertEqual([c["channel"] for c in channels], list(CHANNELS))
		for channel in channels:
			name = channel["channel"]
			self.assertEqual({choice["value"] for choice in channel["show"]}, set(WHO_STAYS[name]))
			self.assertEqual(channel["show"][0]["value"], "remove_opened")
			self.assertTrue(all(choice["label"] for choice in channel["show"]))
			self.assertEqual(channel["template_doctype"], TEMPLATE_DOCTYPES[name])

	def test_only_the_channels_the_user_may_see(self):
		frappe.set_user(self.user(EMAIL_USER))
		self.assertEqual([c["channel"] for c in api.get_message_activity_channels()], ["Email"])

	def test_no_channel(self):
		with patch(ACCOUNTS, return_value=[]):
			self.assertEqual(api.get_message_activity_channels(), [])

	def test_a_user_who_may_not_see_lists(self):
		frappe.set_user("Guest")
		self.assertRaises(frappe.PermissionError, api.get_message_activity_channels)


class TestTemplatePicker(ImportCase):
	"""The search that finds a template for the filter."""

	def test_finds_a_template_that_was_switched_off_after_its_broadcast(self):
		for channel in api.get_message_activity_channels():
			doctype = channel["template_doctype"]
			template = self.template(channel["channel"])
			if frappe.get_meta(doctype).has_field("enabled"):
				frappe.db.set_value(doctype, template, "enabled", 0)
			with self.subTest(doctype=doctype):
				found = search_link(doctype, template, filters=json.dumps(channel["template_filters"]))
				self.assertEqual([row["value"] for row in found], [template])


class TestBroadcastPicker(ImportCase):
	"""The search that finds a broadcast for the filter."""

	def found(self, channel: str, txt: str = "", template: str | None = None) -> list[str]:
		"""Return the broadcasts that the form's picker shows."""
		picker = next(c for c in api.get_message_activity_channels() if c["channel"] == channel)
		filters = list(picker["broadcast_filters"])
		if template:
			filters.append(["Broadcast Channel", picker["template_field"], "=", template])
		return [
			row["value"] for row in search_link("Broadcast", txt, filters=json.dumps(filters), page_length=50)
		]

	def sent(self, channel: str, title: str, status: str = "Completed", template: str | None = None) -> str:
		"""Insert a broadcast with this title and status."""
		name = self.broadcast(channel, template)
		frappe.db.set_value("Broadcast", name, {"title": f"{title} {self.key}", "status": status})
		return name

	def test_finds_a_broadcast_by_its_title_and_by_its_name(self):
		diwali, holi = self.sent("Email", "Diwali offer"), self.sent("Email", "Holi offer")
		self.assertEqual(self.found("Email", f"Diwali offer {self.key}"), [diwali])
		self.assertEqual(self.found("Email", holi), [holi])
		self.assertCountEqual(self.found("Email", self.key), [diwali, holi])

	def test_only_broadcasts_of_the_channel_and_the_template(self):
		template = self.template("Email")
		plain = self.sent("Email", "Plain")
		with_template = self.sent("Email", "Template", template=template)
		sms = self.sent("SMS", "Text")
		self.assertCountEqual(self.found("Email", self.key), [plain, with_template])
		self.assertEqual(self.found("Email", self.key, template), [with_template])
		self.assertEqual(self.found("SMS", self.key), [sms])

	def test_leaves_out_broadcasts_that_were_not_launched(self):
		started = [
			self.sent("Email", s, s) for s in ("In Progress", "Paused", "Completed", "Partially Failed")
		]
		for status in ("Draft", "Scheduled"):
			self.sent("Email", status, status)
		self.assertCountEqual(self.found("Email", self.key), started)

	def test_a_broadcast_with_two_channels_shows_once(self):
		name = self.sent("Email", "Both")
		row = frappe.new_doc("Broadcast Channel")
		row.update({"channel": "SMS", "parent": name, "parenttype": "Broadcast", "parentfield": "channels"})
		row.db_insert()
		self.assertEqual(self.found("Email", self.key), [name])
		self.assertEqual(self.found("SMS", self.key), [name])

	def test_a_manager_of_lists_finds_them_too(self):
		name = self.sent("Email", "Offer")
		frappe.set_user(self.user(CAMPAIGN_MANAGER))
		self.assertEqual(self.found("Email", self.key), [name])
