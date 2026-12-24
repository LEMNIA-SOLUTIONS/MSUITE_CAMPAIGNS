# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The recipients of old broadcasts move from Broadcast Recipient to Channel Message."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.modules.patch_handler import get_patches_from_app
from frappe.tests import IntegrationTestCase
from frappe.utils import add_to_date, now_datetime

from msuite_campaigns.broadcast import migration
from msuite_campaigns.broadcast.recipients import RECIPIENT_FIELDS, apply_result, get_recipients
from msuite_campaigns.patches import copy_recipients_to_channel_message as copy
from msuite_campaigns.setup.install import after_app_install

MESSAGE = "Channel Message"
OLD = "Broadcast Recipient"


class TestCopyRecipients(IntegrationTestCase):
	"""One recipient before is the same recipient after. Every write is rolled back."""

	def setUp(self) -> None:
		"""Name a broadcast of our own; the site's old recipients are copied along with it."""
		super().setUp()
		if not frappe.db.exists("DocType", MESSAGE):
			self.skipTest("msuite_inbox is not installed")
		# Creating the field commits, and would keep the rows of these tests
		patcher = patch.object(copy, "sync_custom_fields")
		self.sync_custom_fields = patcher.start()
		self.addCleanup(patcher.stop)
		self.broadcast = f"ZZ-COPY-{frappe.generate_hash(length=8)}"

	def tearDown(self) -> None:
		"""Undo the test's writes."""
		frappe.db.rollback()
		super().tearDown()

	def _old(self, **values) -> frappe._dict:
		"""Add a recipient to the old table and return it."""
		doc = frappe.get_doc(
			{
				"doctype": OLD,
				"broadcast": self.broadcast,
				"channel": "Email",
				"address": f"{frappe.generate_hash(length=8)}@example.com",
				"status": "Sent",
				**values,
			}
		).insert(ignore_links=True)
		return frappe.db.get_value(OLD, doc.name, "*", as_dict=True)

	def _message(self, message_id: str, **values) -> str:
		"""Add a message as an earlier version recorded a send in the Inbox, and return its name."""
		row = {
			"name": f"ZZ-{frappe.generate_hash(length=10)}",
			"platform_message_id": message_id,
			"broadcast": self.broadcast,
			"channel_type": "Email",
			"direction": "Outbound",
			"status": "sent",
			"conversation": "ZZ-CONV",
			"text_content": "Hello",
			**values,
		}
		frappe.db.bulk_insert(MESSAGE, list(row), [tuple(row.values())])
		return row["name"]

	def _people(self) -> list[frappe._dict]:
		"""Return the broadcast's recipients as the report reads them."""
		return get_recipients({"broadcast": self.broadcast})

	def _stored(self, name: str) -> frappe._dict:
		"""Return a Channel Message as it is in the table."""
		return frappe.db.get_value(MESSAGE, name, "*", as_dict=True)

	def test_every_value_is_kept(self) -> None:
		"""A person without a message in the Inbox gets one in no conversation, under the old name."""
		at = now_datetime().replace(microsecond=0)
		for channel in ("Email", "WhatsApp", "SMS"):
			with self.subTest(channel=channel):
				frappe.db.savepoint("one_person")
				old = self._old(
					channel=channel, status="Bounced", recipient_name="Asha", recipient_data='{"city": "Pune"}',
					filled_from='{"name": []}', provider_message_id="ses-1", error_code="550",
					failure_reason="No such mailbox", is_retryable=1, retry_count=2, segments="3", credits=1.5,
					sent_at=at, delivered_at=at, read_at=at, clicked_at=at,
					opened_at=at if channel == "Email" else None,
				)
				copy.execute()
				(person,) = self._people()
				expected = {field: old[field] for field in RECIPIENT_FIELDS} | {"source_contact": None}
				self.assertEqual(person, expected)
				row = self._stored(old.name)
				self.assertEqual(
					(row.conversation, row.direction, row.sender_type, row.reference_doctype, row.reference_name),
					(None, "Outbound", "Bot", "Broadcast", self.broadcast),
				)
				self.assertEqual((row.owner, row.creation), (old.owner, old.creation))
				self.assertEqual(frappe.db.get_value(OLD, old.name, "*", as_dict=True), old)
				frappe.db.rollback(save_point="one_person")

	def test_every_status_is_kept(self) -> None:
		"""Each old status exists on a message too."""
		statuses = frappe.get_meta(OLD).get_field("status").options.split("\n")
		for status in statuses:
			self._old(status=status)
		copy.execute()
		self.assertCountEqual([person.status for person in self._people()], statuses)
		options = frappe.get_meta(MESSAGE).get_field("status").options.split("\n")
		self.assertLessEqual({status.lower() for status in statuses}, set(options))

	def test_the_message_in_the_inbox_becomes_the_recipient(self) -> None:
		"""It is found by the provider's id, or by the id a send through AWS was recorded under."""
		for channel, prefix in (("Email", "aws-em"), ("WhatsApp", "aws-wa"), ("SMS", "aws-sms")):
			for provider_id in ("provider-1", None):
				with self.subTest(channel=channel, provider_id=provider_id):
					frappe.db.savepoint("one_person")
					old = self._old(channel=channel, status="Delivered", provider_message_id=provider_id)
					copy_id = provider_id or f"{prefix}-{self.broadcast}-{old.name}"
					message = self._message(copy_id, channel_type=channel, broadcast_copy='{"text_content": "Hi Asha"}')
					copy.execute()
					(person,) = self._people()
					self.assertEqual((person.name, person.address, person.status), (message, old.address, "Delivered"))
					row = self._stored(message)
					self.assertEqual((row.conversation, row.text_content), ("ZZ-CONV", "Hello"))
					self.assertEqual(row.broadcast_copy, '{"text_content": "Hi Asha"}')
					self.assertEqual(row.platform_message_id, provider_id or message)
					frappe.db.rollback(save_point="one_person")

	def test_the_provider_id_replaces_the_one_of_the_aws_copy(self) -> None:
		"""Later results of the provider then find the message."""
		old = self._old(provider_message_id="ses-1")
		message = self._message(f"aws-em-{self.broadcast}-{old.name}")
		copy.execute()
		self.assertEqual(self._stored(message).platform_message_id, "ses-1")

	def test_a_waiting_person_loses_the_id_of_the_earlier_try(self) -> None:
		"""A late result of that try must not count for the next one."""
		for status in ("Queued", "Retrying"):
			with self.subTest(status=status):
				frappe.db.savepoint("one_person")
				old = self._old(status=status, provider_message_id="ses-1")
				message = self._message("ses-1")
				copy.execute()
				self.assertEqual([person.name for person in self._people()], [message])
				self.assertEqual(self._stored(message).platform_message_id, message)
				frappe.db.rollback(save_point="one_person")
				old = self._old(status=status, provider_message_id="ses-1")
				copy.execute()
				self.assertEqual(self._stored(old.name).platform_message_id, old.name)
				frappe.db.rollback(save_point="one_person")

	def test_the_first_open_is_the_read_time(self) -> None:
		"""The Inbox kept the last open of an email, the report the first."""
		first, last = (add_to_date(now_datetime().replace(microsecond=0), hours=hours) for hours in (-5, -1))
		# someone who opened the email and then unsubscribed has no read time in the old table
		for status, read_at in (("Read", first), ("Unsubscribed", None)):
			with self.subTest(status=status):
				frappe.db.savepoint("one_person")
				self._old(status=status, opened_at=first, read_at=read_at, provider_message_id="ses-1")
				self._message("ses-1", status="read", read_at=last)
				copy.execute()
				(person,) = self._people()
				self.assertEqual((person.opened_at, person.read_at), (first, first))
				frappe.db.rollback(save_point="one_person")

	def test_a_whatsapp_message_keeps_its_own_times(self) -> None:
		"""Webhooks saved the recipient's times in UTC, and the message's in the time of the site."""
		site_time, utc = (add_to_date(now_datetime().replace(microsecond=0), hours=hours) for hours in (-1, -6))
		for own, expected in ((site_time, site_time), (None, utc)):
			with self.subTest(own=own):
				frappe.db.savepoint("one_person")
				self._old(channel="WhatsApp", status="Read", delivered_at=utc, read_at=utc, provider_message_id="wamid.1")
				self._message("wamid.1", channel_type="WhatsApp", status="read", delivered_at=own, read_at=own)
				copy.execute()
				(person,) = self._people()
				self.assertEqual((person.delivered_at, person.read_at), (expected, expected))
				frappe.db.rollback(save_point="one_person")

	def test_a_failure_shows_its_reason_in_the_chat(self) -> None:
		"""A bounce that reached only the report is now on the message too."""
		self._old(status="Bounced", failure_reason="No such mailbox", provider_message_id="ses-1")
		message = self._message("ses-1")
		copy.execute()
		row = self._stored(message)
		self.assertEqual((row.status, row.status_error), ("bounced", "No such mailbox"))

	def test_someone_never_sent_does_not_get_a_sent_time(self) -> None:
		"""AWS sends were recorded for everyone, and the counts go by the time of the send."""
		old = self._old(status="Unsubscribed")
		self._message(f"aws-em-{self.broadcast}-{old.name}", sent_at=now_datetime())
		copy.execute()
		self.assertIsNone(self._people()[0].sent_at)

	def test_one_message_is_one_person(self) -> None:
		"""Two messages with the id give one recipient, and two people with the id stay two."""
		self._old(provider_message_id="twice")
		for _copy in range(2):
			self._message("twice")
		self._old(channel="SMS", provider_message_id="shared")
		self._old(channel="SMS", provider_message_id="shared")
		message = self._message("shared", channel_type="SMS")
		copy.execute()
		people = self._people()
		self.assertCountEqual([person.channel for person in people], ["Email", "SMS", "SMS"])
		self.assertIn(message, [person.name for person in people])

	def test_other_messages_are_left_alone(self) -> None:
		"""Only the broadcast's own outbound message on that channel can be the person's."""
		old = self._old(provider_message_id="ses-1")
		others = [
			self._message("ses-1", broadcast="ZZ-OTHER"),
			self._message("ses-1", channel_type="SMS"),
			self._message("ses-1", direction="Inbound"),
		]
		before = [self._stored(name) for name in others]
		copy.execute()
		self.assertEqual([person.name for person in self._people()], [old.name])
		self.assertEqual([self._stored(name) for name in others], before)

	def test_second_run_changes_nothing(self) -> None:
		"""A result that came after the copy stays, and only new old rows are added."""
		first = self._old(status="Sent", provider_message_id="ses-1")
		copy.execute()
		self.assertTrue(apply_result(first.name, "Read"))
		before = self._people()
		copy.execute()
		self.assertEqual(self._people(), before)

		self._old(status="Failed")
		copy.execute()
		self.assertCountEqual([person.status for person in self._people()], ["Read", "Failed"])

	def test_many_recipients_go_in_batches(self) -> None:
		"""Nobody is lost at the edge of a batch."""
		old = [self._old() for _person in range(5)]
		with patch.object(copy, "RECIPIENT_INSERT_BATCH", 2):
			copy.execute()
		self.assertCountEqual([person.name for person in self._people()], [row.name for row in old])

	def test_wrong_counts_stop_the_migrate(self) -> None:
		"""It names what differs, and Frappe rolls the patch back."""
		self._old(status="Failed")
		shown = patch.object(copy, "SHOWN_DIFFERENCES", frappe.db.count(OLD))
		with shown, patch.object(copy, "insert_bare_recipients"):
			with self.assertRaisesRegex(frappe.ValidationError, f"{self.broadcast} Email failed: 1 -> 0"):
				copy.execute()

	def test_without_the_inbox_app(self) -> None:
		"""Nothing to copy to: the app's installation does it later."""
		self._old()
		with patch.object(frappe.db, "table_exists", return_value=False):
			copy.execute()
		self.sync_custom_fields.assert_not_called()
		self.assertEqual(self._people(), [])

		after_app_install("some_other_app")
		self.assertEqual(self._people(), [])
		after_app_install("msuite_inbox")
		self.sync_custom_fields.assert_called_once_with()
		self.assertEqual(len(self._people()), 1)

	def test_an_older_inbox_app_stops_the_migrate(self) -> None:
		"""Skipping would mark the patch as done, and the old recipients would never be copied."""
		with patch.object(copy, "has_message_log", return_value=False):
			with self.assertRaisesRegex(frappe.ValidationError, "Inbox"):
				copy.execute()

	def test_recipients_of_the_old_bulk_messages_are_copied_too(self) -> None:
		"""The older migration writes the old table, with one row per address."""
		at = now_datetime().replace(microsecond=0)
		added = migration._insert_old_recipients(
			self.broadcast,
			"SMS",
			[
				{"address": " +919800000001 ", "provider_message_id": "gw-1", "sent_at": at, "segments": "2", "credits": 2.0},
				{"address": "+919800000001"},
				{"address": "+919800000002", "failure_reason": "DND", "is_retryable": 1, "retry_count": 1},
				{"address": "  "},
				{"address": None},
			],
		)
		self.assertEqual(added, 2)
		self.assertEqual(self._people(), [])
		copy.execute()
		sent, failed = sorted(self._people(), key=lambda person: person.address)
		self.assertEqual((sent.address, sent.sent_at, sent.segments, sent.credits), ("+919800000001", at, "2", 2.0))
		self.assertEqual((failed.failure_reason, failed.is_retryable, failed.retry_count), ("DND", 1, 1))

	def test_patch_order(self) -> None:
		"""It comes after the patches that change the old rows, and before those that count messages."""
		patches = [line.split(".")[-1] for line in get_patches_from_app("msuite_campaigns")]
		position = patches.index("copy_recipients_to_channel_message")
		for earlier in (
			"migrate_bulk_to_broadcast",
			"add_channel_message_broadcast_field",
			"make_failed_email_sends_retryable",
		):
			self.assertLess(patches.index(earlier), position)
		for later in ("recount_unsubscribed_after_send", "recount_unsubscribed_before_send"):
			self.assertGreater(patches.index(later), position)
