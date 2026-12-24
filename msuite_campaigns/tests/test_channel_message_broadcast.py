from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.channel_message_broadcast import broadcast_for, sync_custom_fields


class TestChannelMessageBroadcast(IntegrationTestCase):
	def setUp(self):
		if not frappe.db.exists("DocType", "Channel Message"):
			self.skipTest("Inbox is not installed")
		sync_custom_fields()
		self.broadcast = frappe.db.get_value("Broadcast", {}, "name")
		if not self.broadcast:
			self.skipTest("No Broadcast to reference")

	def test_broadcast_send_shows_its_broadcast(self):
		doc = frappe._dict(reference_doctype="Broadcast", reference_name=self.broadcast)
		self.assertEqual(broadcast_for(doc), self.broadcast)

	def test_reply_to_a_broadcast_email_shows_the_broadcast(self):
		sent = frappe.db.get_value("Channel Message", {"broadcast": ["is", "set"]}, ["name", "broadcast"], as_dict=True)
		if not sent:
			self.skipTest("No broadcast Channel Message")
		parent = f"bc-parent-{frappe.generate_hash(length=8)}@example.com"
		frappe.db.set_value("Channel Message", sent.name, "secondary_platform_message_id", parent)
		reply = frappe._dict(reply_to_platform_id=f"<{parent}>")
		self.assertEqual(broadcast_for(reply), sent.broadcast)

	def test_other_messages_have_no_broadcast(self):
		self.assertIsNone(broadcast_for(frappe._dict(reference_doctype="CRM Lead", reference_name="x")))
		self.assertIsNone(broadcast_for(frappe._dict(reply_to_platform_id="unknown@example.com")))


class TestOneMessagePerPerson(IntegrationTestCase):
	"""A person gets one Channel Message per broadcast and channel."""

	def setUp(self):
		if not frappe.db.exists("DocType", "Channel Message"):
			self.skipTest("Inbox is not installed")
		sync_custom_fields()
		self.broadcast = f"ZZ-BC-{frappe.generate_hash(length=8)}"

	def _insert(self, **values) -> str:
		"""Insert a broadcast Channel Message directly and return its name."""
		msg = frappe.get_doc({
			"doctype": "Channel Message",
			"inbox": "ZZ-INBOX",
			"channel_type": "Email",
			"direction": "Outbound",
			"status": "queued",
			"broadcast": self.broadcast,
			"recipient_address": "person@example.com",
			**values,
		})
		msg.set_new_name()
		msg.db_insert()
		return msg.name

	def test_same_person_twice_in_one_broadcast_is_refused(self):
		self._insert()
		with self.assertRaises(frappe.UniqueValidationError):
			self._insert()

	def test_same_person_on_another_channel_or_broadcast_is_allowed(self):
		self._insert()
		self._insert(channel_type="SMS")
		self._insert(broadcast=f"{self.broadcast}-2")
		self.assertEqual(frappe.db.count("Channel Message", {"recipient_address": "person@example.com", "broadcast": ["like", f"{self.broadcast}%"]}), 3)

	def test_replies_without_an_address_are_not_duplicates(self):
		self._insert(direction="Inbound", recipient_address=None)
		self._insert(direction="Inbound", recipient_address=None)
		self.assertEqual(frappe.db.count("Channel Message", {"broadcast": self.broadcast}), 2)

	def test_indexes_exist_once_after_a_second_sync(self):
		sync_custom_fields()
		indexes: dict[str, list[str]] = {}
		for row in frappe.db.sql("SHOW INDEX FROM `tabChannel Message`", as_dict=True):
			indexes.setdefault(row.Key_name, []).append(row.Column_name)
		columns = list(indexes.values())
		self.assertEqual(columns.count(["broadcast", "channel_type", "recipient_address"]), 1)
		self.assertEqual(columns.count(["broadcast", "channel_type", "status"]), 1)

	def test_sync_does_nothing_without_the_inbox_app(self):
		with (
			patch.object(frappe.db, "exists", return_value=None),
			patch.object(frappe.db, "add_unique") as add_unique,
			patch.object(frappe.db, "add_index") as add_index,
		):
			sync_custom_fields()
		add_unique.assert_not_called()
		add_index.assert_not_called()
