# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Who stays in an import when it is filtered by what people did with a broadcast's message."""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.permissions import add_user_permission
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.services import message_activity
from msuite_campaigns.audience.services.message_activity import activity_channels, read_message_activity
from msuite_campaigns.broadcast.constants import CHANNELS
from msuite_campaigns.broadcast.recipients import MESSAGE_DOCTYPE, has_message_log
from msuite_campaigns.tests import recipient_rows
from msuite_core.services.permissions.roles import CAMPAIGN_USER, EMAIL_USER, WA_USER

ACCOUNTS = "msuite_campaigns.broadcast.accounts.sending_accounts"
BULK_ENABLED = "msuite_core.services.plans.plan_enforcer.is_bulk_enabled"
MESSAGE_LOG = "msuite_campaigns.audience.services.message_activity.has_message_log"

TEMPLATE_DOCTYPES = {"Email": "Email Template", "WhatsApp": "WhatsApp Templates", "SMS": "SMS Template"}
REGION = "IN"
SENT_ON = "2026-03-10 09:30:00"

# What each person's message went through
REACTIONS = {
	"sent": {"status": "Sent", "sent_at": SENT_ON},
	"delivered": {"status": "Delivered", "sent_at": SENT_ON, "delivered_at": SENT_ON},
	"opened": {"status": "Read", "sent_at": SENT_ON, "delivered_at": SENT_ON, "read_at": SENT_ON},
	"clicked": {
		"status": "Read",
		"sent_at": SENT_ON,
		"delivered_at": SENT_ON,
		"read_at": SENT_ON,
		"clicked_at": SENT_ON,
	},
	# opened first, and unsubscribed with the link in the same email
	"left": {"status": "Unsubscribed", "sent_at": SENT_ON, "delivered_at": SENT_ON, "read_at": SENT_ON},
	"queued": {"status": "Queued"},
	"retrying": {"status": "Retrying"},
	"failed": {"status": "Failed"},
	"bounced": {"status": "Bounced"},
	"skipped": {"status": "Skipped"},
	"unsubscribed": {"status": "Unsubscribed"},
}
EVERYONE = {*REACTIONS, "never"}

# Channel -> Show choice -> who stays
WHO_STAYS = {
	"Email": {
		"remove_opened": EVERYONE - {"opened", "clicked", "left"},
		"sent_not_opened": {"sent", "delivered"},
		"only_opened": {"opened", "clicked", "left"},
		"remove_clicked": EVERYONE - {"clicked"},
		"sent_not_clicked": {"sent", "delivered", "opened"},
		"only_clicked": {"clicked"},
	},
	"WhatsApp": {
		"remove_opened": EVERYONE - {"opened", "clicked", "left"},
		"sent_not_opened": {"sent", "delivered"},
		"only_opened": {"opened", "clicked", "left"},
	},
	"SMS": {
		"remove_opened": EVERYONE - {"delivered", "opened", "clicked", "left"},
		"sent_not_opened": {"sent"},
		"only_opened": {"delivered", "opened", "clicked", "left"},
	},
}


class MessageActivityCase(IntegrationTestCase):
	"""Every channel is in the plan and has an account, unless a test says otherwise."""

	def setUp(self):
		super().setUp()
		if not has_message_log():
			self.skipTest("The Inbox app is not installed on this site")
		for target, value in ((BULK_ENABLED, True), (ACCOUNTS, ["Some Account"])):
			patcher = patch(target, return_value=value)
			patcher.start()
			self.addCleanup(patcher.stop)
		self.key = f"zz{frappe.generate_hash(length=8)}"
		self.people: list[str] = []

	def tearDown(self):
		frappe.set_user("Administrator")
		frappe.db.rollback()
		super().tearDown()

	def address(self, channel: str, person: str) -> str:
		"""Return the address that a broadcast stores for this person."""
		if channel == "Email":
			return f"{person}@{self.key}.test"
		if person not in self.people:
			self.people.append(person)
		return f"+91987654{self.people.index(person):04}"

	def row(self, person: str) -> dict:
		"""Return the person as an import reads them from a DocType."""
		return {
			"full_name": person,
			"raw_email": self.address("Email", person),
			"raw_phone": self.address("SMS", person),
		}

	def template(self, channel: str) -> str:
		"""Insert a template as it is, without its checks."""
		doc = frappe.new_doc(TEMPLATE_DOCTYPES[channel])
		doc.name = f"ZZ {frappe.generate_hash(length=8)}"
		doc.db_insert()
		return doc.name

	def broadcast(self, channel: str, template: str | None = None) -> str:
		"""Insert a broadcast with one channel as it is, without its checks."""
		doc = frappe.new_doc("Broadcast")
		doc.update({"name": f"ZZ-{frappe.generate_hash(length=8)}", "title": self.key})
		doc.db_insert()
		row = frappe.new_doc("Broadcast Channel")
		row.update({"channel": channel, f"{channel.lower()}_template": template})
		row.update({"parent": doc.name, "parenttype": "Broadcast", "parentfield": "channels"})
		row.db_insert()
		return doc.name

	def message(self, broadcast: str, channel: str, person: str, reaction: str = "opened", **values):
		"""Record what this person did with a broadcast's message."""
		values = {"address": self.address(channel, person), **REACTIONS[reaction], **values}
		return recipient_rows.insert(broadcast=broadcast, channel=channel, **values)

	def user(self, *roles: str) -> str:
		"""Insert a user with these roles."""
		user = frappe.get_doc(
			{
				"doctype": "User",
				"email": f"{frappe.generate_hash(length=8)}@{self.key}.test",
				"first_name": "ZZ",
				"send_welcome_email": 0,
			}
		).insert(ignore_permissions=True)
		user.add_roles(*roles)
		return user.name

	def stays(self, *people: str, rows: list[dict] | None = None, **setting) -> list[str]:
		"""Return the names of the people that a Message Activity setting keeps."""
		rows = rows or [self.row(person) for person in people]
		activity = read_message_activity(setting, "mobile_no", "email", REGION)
		return [row["full_name"] for row in activity.filter(rows)]


class TestShow(MessageActivityCase):
	"""The Show choices."""

	def test_each_choice_on_each_channel(self):
		for channel, choices in WHO_STAYS.items():
			broadcast = self.broadcast(channel)
			for reaction in REACTIONS:
				self.message(broadcast, channel, reaction, reaction)
			for show, expected in choices.items():
				with self.subTest(channel=channel, show=show):
					self.assertEqual(set(self.stays(*sorted(EVERYONE), channel=channel, show=show)), expected)

	def test_every_choice_that_is_offered_is_tested(self):
		offered = {channel: set(labels) for channel, labels in message_activity.show_labels().items()}
		self.assertEqual(offered, {channel: set(choices) for channel, choices in WHO_STAYS.items()})

	def test_without_a_choice_people_who_opened_are_removed(self):
		self.message(self.broadcast("Email"), "Email", "opened")
		self.assertEqual(self.stays("opened", "never", channel="Email"), ["never"])
		self.assertEqual(self.stays("opened", "never", channel="Email", show=""), ["never"])

	def test_the_channels_do_not_mix(self):
		self.message(self.broadcast("WhatsApp"), "WhatsApp", "person")
		self.assertEqual(self.stays("person", channel="SMS"), ["person"])
		self.assertEqual(self.stays("person", channel="Email"), ["person"])
		self.assertEqual(self.stays("person", channel="WhatsApp"), [])

	def test_one_open_is_enough(self):
		self.message(self.broadcast("Email"), "Email", "person", "sent")
		self.message(self.broadcast("Email"), "Email", "person", "opened")
		self.assertEqual(self.stays("person", channel="Email", show="only_opened"), ["person"])
		self.assertEqual(self.stays("person", channel="Email", show="sent_not_opened"), [])

	def test_one_message_that_arrived_is_enough_for_sent(self):
		self.message(self.broadcast("Email"), "Email", "person", "bounced")
		self.message(self.broadcast("Email"), "Email", "person", "sent")
		self.assertEqual(self.stays("person", channel="Email", show="sent_not_opened"), ["person"])

	def test_an_old_message_with_a_status_but_no_time(self):
		# rows from the old bulk messages have only the status
		self.message(self.broadcast("WhatsApp"), "WhatsApp", "person", "queued", status="Read")
		self.message(self.broadcast("SMS"), "SMS", "person", "queued", status="Delivered")
		self.assertEqual(self.stays("person", channel="WhatsApp", show="only_opened"), ["person"])
		self.assertEqual(self.stays("person", channel="SMS", show="only_opened"), ["person"])

	def test_only_broadcasts_count(self):
		for cleared in (None, ""):
			message = self.message(self.broadcast("Email"), "Email", "person")
			frappe.db.set_value(MESSAGE_DOCTYPE, message.name, "broadcast", cleared)
			self.assertEqual(self.stays("person", channel="Email"), ["person"], repr(cleared))

	def test_no_people(self):
		activity = read_message_activity({"channel": "Email"}, "", "email", REGION)
		self.assertEqual(activity.filter([]), [])

	def test_the_order_and_the_rows_stay_as_they_are(self):
		self.message(self.broadcast("Email"), "Email", "b")
		rows = [{**self.row(person), "recipient_data": {"city": person}} for person in ("c", "b", "a")]
		activity = read_message_activity({"channel": "Email"}, "", "email", REGION)
		self.assertEqual(activity.filter(rows), [rows[0], rows[2]])

	def test_more_people_than_one_batch(self):
		broadcast = self.broadcast("Email")
		for person in ("p1", "p2", "p4"):
			self.message(broadcast, "Email", person)
		with patch.object(message_activity, "RECIPIENT_INSERT_BATCH", 2):
			for people in (("p1", "p2"), ("p1", "p2", "p3"), ("p1", "p2", "p3", "p4", "p5")):
				self.assertEqual(
					self.stays(*people, channel="Email"), [p for p in people if p in ("p3", "p5")]
				)

	def test_a_limit_stops_the_search_early(self):
		self.message(self.broadcast("Email"), "Email", "p1")
		rows = [self.row(f"p{number}") for number in range(1, 8)]
		activity = read_message_activity({"channel": "Email"}, "", "email", REGION)
		for limit, kept, batches in ((1, 1, 1), (2, 2, 2), (3, 3, 2), (6, 6, 4), (99, 6, 4), (0, 6, 4)):
			with (
				self.subTest(limit=limit),
				patch.object(message_activity, "RECIPIENT_INSERT_BATCH", 2),
				patch.object(activity, "_who_stays", side_effect=activity._who_stays) as search,
			):
				self.assertEqual(activity.filter(rows, limit), rows[1 : kept + 1])
				self.assertEqual(search.call_count, batches)


class TestTemplateAndBroadcast(MessageActivityCase):
	"""Which broadcasts count."""

	def setUp(self):
		super().setUp()
		self.sent_twice, self.other, self.never_sent = (self.template("Email") for _ in range(3))
		self.first = self.broadcast("Email", self.sent_twice)
		self.second = self.broadcast("Email", self.sent_twice)
		self.third = self.broadcast("Email", self.other)
		for person, broadcast in (("first", self.first), ("second", self.second), ("third", self.third)):
			self.message(broadcast, "Email", person)

	def opened(self, **setting) -> list[str]:
		"""Return who opened the broadcasts that the setting names."""
		return self.stays("first", "second", "third", "never", channel="Email", show="only_opened", **setting)

	def test_neither(self):
		self.assertEqual(self.opened(), ["first", "second", "third"])
		self.assertEqual(self.opened(template="", broadcast=None), ["first", "second", "third"])

	def test_template(self):
		self.assertEqual(self.opened(template=self.sent_twice), ["first", "second"])
		self.assertEqual(self.opened(template=self.other), ["third"])

	def test_broadcast(self):
		self.assertEqual(self.opened(broadcast=self.second), ["second"])

	def test_both(self):
		self.assertEqual(self.opened(template=self.sent_twice, broadcast=self.first), ["first"])

	def test_several_broadcasts(self):
		self.assertEqual(self.opened(broadcasts=[self.first, self.third]), ["first", "third"])
		self.assertEqual(self.opened(broadcasts=[self.second]), ["second"])

	def test_several_broadcasts_and_a_template(self):
		self.assertEqual(
			self.opened(template=self.sent_twice, broadcasts=[self.first, self.second]), ["first", "second"]
		)

	def test_a_name_picked_twice_counts_once(self):
		self.assertEqual(self.opened(broadcasts=[self.first, self.first]), ["first"])

	def test_a_list_saved_with_one_broadcast_still_works(self):
		"""Lists saved before several broadcasts could be picked have `broadcast`; it joins `broadcasts`."""
		self.assertEqual(self.opened(broadcast=self.first, broadcasts=[self.third]), ["first", "third"])
		self.assertEqual(self.opened(broadcast=self.first, broadcasts=[]), ["first"])

	def test_sent_but_not_opened_over_several_broadcasts(self):
		self.message(self.first, "Email", "second", "sent")
		self.assertEqual(
			self.stays(
				"first", "second", "third", channel="Email", show="sent_not_opened",
				broadcasts=[self.first, self.second],
			),
			[],
		)
		self.assertEqual(
			self.stays(
				"first", "second", "third", channel="Email", show="sent_not_opened", broadcasts=[self.first]
			),
			["second"],
		)

	def test_only_the_broadcasts_that_the_user_may_see_count(self):
		user = self.user(EMAIL_USER)
		add_user_permission("Broadcast", self.first, user, ignore_permissions=True)
		frappe.set_user(user)
		self.assertEqual(self.opened(), ["first"])
		self.assertEqual(self.opened(template=self.sent_twice), ["first"])
		self.assertEqual(self.opened(template=self.other), [])
		with self.assertRaises(frappe.PermissionError):
			self.opened(broadcast=self.second)
		with self.assertRaises(frappe.PermissionError):
			self.opened(broadcasts=[self.first, self.second])

	def test_a_template_that_was_never_sent(self):
		self.assertEqual(self.opened(template=self.never_sent), [])
		self.assertEqual(self.stays("first", channel="Email", template=self.never_sent), ["first"])
		self.assertEqual(
			self.stays("first", channel="Email", show="sent_not_opened", template=self.never_sent), []
		)

	def test_the_same_template_name_on_another_channel(self):
		"""WhatsApp and SMS templates can have the same name."""
		names = {}
		for channel in ("WhatsApp", "SMS"):
			names[channel] = self.template(channel)
			self.message(self.broadcast(channel, names[channel]), channel, f"on {channel}")
		frappe.db.set_value("SMS Template", names["SMS"], "name", names["WhatsApp"])
		frappe.db.set_value(
			"Broadcast Channel", {"sms_template": names["SMS"]}, "sms_template", names["WhatsApp"]
		)
		people = ("on WhatsApp", "on SMS")
		for channel in ("WhatsApp", "SMS"):
			self.assertEqual(
				self.stays(*people, channel=channel, show="only_opened", template=names["WhatsApp"]),
				[f"on {channel}"],
			)


class TestAddresses(MessageActivityCase):
	"""One address, written in different ways."""

	def test_an_email_with_capitals_and_spaces(self):
		self.message(self.broadcast("Email"), "Email", "person")
		written = (
			f"person@{self.key}.test",
			f"  Person@{self.key.upper()}.Test ",
			f"PERSON@{self.key}.TEST\n",
		)
		rows = [{"full_name": email, "raw_email": email} for email in written]
		self.assertEqual(self.stays(rows=rows, channel="Email", show="only_opened"), list(written))

	def test_an_old_message_with_capitals(self):
		self.message(self.broadcast("Email"), "Email", "person", address=f"Person@{self.key}.Test")
		self.assertEqual(self.stays("person", channel="Email", show="only_opened"), ["person"])

	def test_an_email_that_differs_only_in_an_accent_is_another_person(self):
		self.message(self.broadcast("Email"), "Email", "jose")
		self.assertEqual(self.stays("josé", channel="Email"), ["josé"])

	def test_one_phone_number_in_many_forms(self):
		self.message(self.broadcast("WhatsApp"), "WhatsApp", "person", address="+919876543210")
		written = (
			"+919876543210",
			"98765 43210",
			"+91 98765-43210",
			"919876543210",
			"0091 9876543210",
			"09876543210",
		)
		rows = [{"full_name": phone, "raw_phone": phone} for phone in written]
		self.assertEqual(self.stays(rows=rows, channel="WhatsApp", show="only_opened"), list(written))

	def test_an_old_message_without_the_plus_sign(self):
		self.message(self.broadcast("WhatsApp"), "WhatsApp", "person", address="919876543210")
		rows = [{"full_name": "person", "raw_phone": "+91 98765 43210"}]
		self.assertEqual(self.stays(rows=rows, channel="WhatsApp", show="only_opened"), ["person"])

	def test_the_region_decides_what_a_local_number_is(self):
		self.message(self.broadcast("SMS"), "SMS", "person", address="+447911123456")
		rows = [{"full_name": "person", "raw_phone": "07911 123456"}]
		for region, expected in (("GB", ["person"]), ("IN", [])):
			activity = read_message_activity({"channel": "SMS", "show": "only_opened"}, "phone", "", region)
			self.assertEqual([row["full_name"] for row in activity.filter(rows)], expected, region)

	def test_people_without_an_address_got_no_message(self):
		self.message(self.broadcast("Email"), "Email", "person")
		self.message(self.broadcast("SMS"), "SMS", "person")
		rows = [
			{"full_name": repr(value), "raw_email": value, "raw_phone": value}
			for value in (None, "", "  ", "12", "+", "not a number", "📞", "9" * 200)
		]
		names = [row["full_name"] for row in rows]
		for channel in ("Email", "SMS"):
			self.assertEqual(self.stays(rows=rows, channel=channel), names)
			self.assertEqual(self.stays(rows=rows, channel=channel, show="only_opened"), [])
			self.assertEqual(self.stays(rows=rows, channel=channel, show="sent_not_opened"), [])

	def test_two_records_of_one_person(self):
		self.message(self.broadcast("Email"), "Email", "person")
		self.assertEqual(self.stays("person", "person", channel="Email"), [])
		self.assertEqual(self.stays("person", "person", channel="Email", show="only_opened"), ["person"] * 2)


class TestDates(MessageActivityCase):
	"""The day the message was sent, both days included."""

	def opened(self, people: tuple[str, ...], **setting) -> list[str]:
		"""Return who opened a message sent in these days."""
		return self.stays(*people, channel="Email", show="only_opened", **setting)

	def sent(self, **sent_at: str) -> tuple[str, ...]:
		"""Send each named person a message at the given time."""
		broadcast = self.broadcast("Email")
		for person, time in sent_at.items():
			self.message(broadcast, "Email", person, sent_at=time)
		return tuple(sent_at)

	def test_both_days_are_included(self):
		people = self.sent(
			before="2026-03-09 23:59:59.999999",
			first="2026-03-10 00:00:00",
			last="2026-03-11 23:59:59.999999",
			after="2026-03-12 00:00:00",
		)
		self.assertEqual(self.opened(people, sent_from="2026-03-10", sent_to="2026-03-11"), ["first", "last"])
		self.assertEqual(self.opened(people, sent_from="2026-03-10"), ["first", "last", "after"])
		self.assertEqual(self.opened(people, sent_to="2026-03-11"), ["before", "first", "last"])
		self.assertEqual(self.opened(people, sent_from="2026-03-10", sent_to="2026-03-10"), ["first"])

	def test_month_end_year_end_and_leap_day(self):
		for day, next_day in (
			("2026-02-28", "2026-03-01"),
			("2028-02-29", "2028-03-01"),
			("2026-12-31", "2027-01-01"),
		):
			with self.subTest(day=day):
				people = self.sent(on_the_day=f"{day} 23:59:59", a_day_later=f"{next_day} 00:00:00")
				self.assertEqual(self.opened(people, sent_from=day, sent_to=day), ["on_the_day"])

	def test_the_day_of_the_open_does_not_count(self):
		self.message(self.broadcast("Email"), "Email", "person", read_at="2026-05-01 10:00:00")
		self.assertEqual(self.opened(("person",), sent_from="2026-05-01"), [])
		self.assertEqual(self.opened(("person",), sent_to="2026-03-10"), ["person"])

	def test_a_message_without_a_sent_time_uses_the_next_one_it_has(self):
		broadcast = self.broadcast("WhatsApp")
		day = {"sent_from": "2026-03-10", "sent_to": "2026-03-10"}
		times = {"sent_at": None, "delivered_at": None, "read_at": None, "creation": "2026-03-10 08:00:00"}
		self.message(broadcast, "WhatsApp", "created", **times)
		self.message(broadcast, "WhatsApp", "read", **{**times, "read_at": SENT_ON, "creation": "2026-03-01"})
		self.message(
			broadcast, "WhatsApp", "arrived", **{**times, "delivered_at": SENT_ON, "read_at": "2026-04-01"}
		)
		self.message(
			broadcast, "WhatsApp", "sent", **{**times, "sent_at": SENT_ON, "delivered_at": "2026-04-01"}
		)
		self.message(
			broadcast, "WhatsApp", "other day", **{**times, "sent_at": "2026-03-09", "read_at": SENT_ON}
		)
		people = ("created", "read", "arrived", "sent", "other day")
		self.assertEqual(
			self.stays(*people, channel="WhatsApp", show="only_opened", **day),
			["created", "read", "arrived", "sent"],
		)

	def test_dates_with_a_template_and_a_broadcast(self):
		template = self.template("Email")
		broadcast = self.broadcast("Email", template)
		self.message(broadcast, "Email", "person")
		chosen = {"template": template, "broadcast": broadcast}
		self.assertEqual(self.opened(("person",), sent_from="2026-03-10", **chosen), ["person"])
		self.assertEqual(self.opened(("person",), sent_from="2026-03-11", **chosen), [])

	def test_the_end_before_the_start(self):
		with self.assertRaisesRegex(frappe.ValidationError, "Sent To cannot be before Sent From"):
			self.opened(("person",), sent_from="2026-03-11", sent_to="2026-03-10")

	def test_a_text_that_is_no_date(self):
		for text in (
			"yesterday",
			"2026-02-30",
			"0000-00-00",
			"10-03-2026",
			"2026-03-10 09:30:00",
			"' or 1=1 -- ",
		):
			with self.subTest(text=text), self.assertRaisesRegex(frappe.ValidationError, "not a valid date"):
				self.opened(("person",), sent_from=text)


class TestSetting(MessageActivityCase):
	"""A setting that cannot be followed is an error, and never an unfiltered list."""

	def refused(self, setting, message: str, error=frappe.ValidationError, phone="mobile_no", email="email"):
		"""Check that the setting is refused with this message."""
		with self.assertRaisesRegex(error, message):
			read_message_activity(setting, phone, email, REGION)

	def test_nothing_set(self):
		for setting in (None, "", "{}", {}, "null", "[]", {"channel": ""}, {"channel": None, "template": ""}):
			with self.subTest(setting=setting):
				self.assertIsNone(read_message_activity(setting, "", "", REGION))

	def test_json_text_is_the_same_as_a_dict(self):
		self.message(self.broadcast("Email"), "Email", "person")
		activity = read_message_activity(json.dumps({"channel": "Email"}), "", "email", REGION)
		self.assertEqual(activity.filter([self.row("person")]), [])

	def test_broken_json(self):
		for setting in ("{", "Email", " ", '["Email"]', '"Email"', "1", ["Email"]):
			with self.subTest(setting=setting):
				self.refused(setting, "Message Activity must be a JSON object")

	def test_a_value_that_is_no_text(self):
		for value in (["!=", ""], {"like": "%"}, 1, True):
			for key in ("channel", "show", "template", "broadcast", "sent_from"):
				with self.subTest(key=key, value=value):
					self.refused({"channel": "Email", key: value}, "Message Activity")

	def test_broadcasts_that_are_not_a_list_of_names(self):
		for value in ("BC-1", ["BC-1", 2], ["BC-1", ""], [["BC-1"]], {"in": ["BC-1"]}, 1, True):
			with self.subTest(value=value):
				self.refused(
					{"channel": "Email", "broadcasts": value}, "needs a list of names for 'broadcasts'"
				)

	def test_an_unknown_name(self):
		self.refused({"channel": "Email", "brodcast": "BC-1"}, "Message Activity has no setting 'brodcast'")

	def test_a_setting_without_a_channel(self):
		self.refused({"broadcast": self.broadcast("Email")}, "Choose a channel")

	def test_an_unknown_channel(self):
		self.refused({"channel": "Fax"}, "Invalid channel: Fax")
		self.refused({"channel": "email' or 1=1 -- "}, "Invalid channel")

	def test_clicks_on_a_channel_that_does_not_record_them(self):
		for channel in ("WhatsApp", "SMS"):
			for show in ("remove_clicked", "sent_not_clicked", "only_clicked"):
				self.refused(
					{"channel": channel, "show": show}, f"{channel} does not have the choice '{show}'"
				)

	def test_an_unknown_choice(self):
		self.refused({"channel": "Email", "show": "opened"}, "Email does not have the choice 'opened'")

	def test_the_field_with_the_address_is_not_chosen(self):
		self.refused({"channel": "Email"}, "Choose the Email Field", email="")
		self.refused({"channel": "Email"}, "Choose the Email Field", email=None)
		self.refused({"channel": "WhatsApp"}, "Choose the Phone Field", phone="")
		self.refused({"channel": "SMS"}, "Choose the Phone Field", phone=None)

	def test_a_broadcast_that_does_not_exist(self):
		for name in ("ZZ-deleted", "' or 1=1 -- ", "%"):
			with self.subTest(name=name):
				self.refused({"channel": "Email", "broadcast": name}, "does not exist")
				self.refused(
					{"channel": "Email", "broadcasts": [self.broadcast("Email"), name]}, "does not exist"
				)

	def test_a_template_that_does_not_exist(self):
		self.refused(
			{"channel": "Email", "template": "ZZ deleted"}, "Email Template ZZ deleted does not exist"
		)
		self.refused({"channel": "SMS", "template": self.template("Email")}, "SMS Template .* does not exist")

	def test_a_broadcast_that_did_not_use_the_channel_or_the_template(self):
		used, other = self.template("Email"), self.template("Email")
		broadcast = self.broadcast("Email", used)
		self.refused({"channel": "SMS", "broadcast": broadcast}, f"{broadcast} did not use SMS")
		self.refused(
			{"channel": "Email", "broadcast": broadcast, "template": other},
			f"{broadcast} did not use .*{other}",
		)

	def test_one_of_several_broadcasts_did_not_use_the_template(self):
		"""It is named, not dropped: a list that quietly misses its people would look right."""
		used, other = self.template("Email"), self.template("Email")
		matching, not_matching = self.broadcast("Email", used), self.broadcast("Email", other)
		self.refused(
			{"channel": "Email", "template": used, "broadcasts": [matching, not_matching]},
			f"Broadcast {not_matching} did not use .*{used}",
		)
		self.refused(
			{"channel": "SMS", "broadcasts": [matching, not_matching]},
			f"Broadcast {matching}, {not_matching} did not use SMS",
		)

	def test_a_broadcast_the_user_may_not_read(self):
		broadcast = self.broadcast("Email")
		with patch("frappe.has_permission", side_effect=frappe.PermissionError("hidden")):
			self.refused({"channel": "Email", "broadcast": broadcast}, "hidden", frappe.PermissionError)
			self.refused({"channel": "Email", "broadcasts": [broadcast]}, "hidden", frappe.PermissionError)


class TestChannels(MessageActivityCase):
	"""Which channels are offered, and that the same rule holds when people are added."""

	def refused(self, channel: str, error=frappe.ValidationError) -> str:
		"""Check that the channel is refused, and return the message."""
		with self.assertRaises(error) as refusal:
			read_message_activity({"channel": channel}, "mobile_no", "email", REGION)
		return str(refusal.exception)

	def test_every_channel_that_can_send(self):
		self.assertEqual(activity_channels(), list(CHANNELS))

	def test_a_channel_outside_the_plan(self):
		with patch(BULK_ENABLED, side_effect=lambda channel: channel != "sms"):
			self.assertEqual(activity_channels(), ["WhatsApp", "Email"])
			self.assertIn("Check that your plan includes it", self.refused("SMS"))

	def test_a_channel_without_an_account_also_with_old_broadcasts(self):
		self.message(self.broadcast("Email"), "Email", "person")
		with patch(ACCOUNTS, side_effect=lambda channel: [] if channel == "Email" else ["Some Account"]):
			self.assertEqual(activity_channels(), ["WhatsApp", "SMS"])
			self.assertIn("connect its account", self.refused("Email"))

	def test_a_channel_whose_app_is_not_installed(self):
		with patch("msuite_campaigns.broadcast.adapters.get_channel_adapters", return_value={"Email": {}}):
			self.assertEqual(activity_channels(), ["Email"])
			self.refused("SMS")

	def test_without_the_inbox_app(self):
		with patch(MESSAGE_LOG, return_value=False):
			self.assertEqual(activity_channels(), [])
			self.assertIn("Install the MSuite Inbox app", self.refused("Email"))

	def test_only_the_channels_whose_broadcasts_the_user_may_see(self):
		for roles, expected in (
			((EMAIL_USER,), ["Email"]),
			((WA_USER,), ["WhatsApp"]),
			((CAMPAIGN_USER,), list(CHANNELS)),
		):
			with self.subTest(roles=roles):
				frappe.set_user(self.user(*roles))
				self.assertEqual(activity_channels(), expected)
				frappe.set_user("Administrator")

	def test_no_permission(self):
		frappe.set_user(self.user(EMAIL_USER))
		self.assertIn("You may not see WhatsApp broadcasts", self.refused("WhatsApp", frappe.PermissionError))
		frappe.set_user("Guest")
		self.assertEqual(activity_channels(), [])
		self.refused("Email", frappe.PermissionError)
