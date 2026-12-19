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
