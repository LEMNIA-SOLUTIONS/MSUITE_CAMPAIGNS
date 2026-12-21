# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for server-side delivery engine resolution of Broadcast channels.

The client no longer picks the engine. A channel row starts with a blank
`delivery_engine`, and `hub.resolve_delivery_engine` decides it at send time from the
provider configuration (`aws.should_use_aws`) and stores the result once.
"""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import hub
from msuite_campaigns.broadcast.constants import WRITABLE_CHANNEL_FIELDS

PREFIX = "ZZTestEngine"
SHOULD_USE_AWS = "msuite_campaigns.broadcast.aws.should_use_aws"


class TestBroadcastEngineResolution(IntegrationTestCase):
	"""Engine is decided by the server, never by the client."""

	def setUp(self):
		super().setUp()
		self.created: list[str] = []

	def tearDown(self):
		frappe.db.rollback()
		for name in self.created:
			if frappe.db.exists("Broadcast", name):
				frappe.delete_doc("Broadcast", name, force=True, ignore_permissions=True)

	def _make(self, channel: str = "Email", engine: str | None = None):
		"""Insert a Broadcast with one channel row; `engine` None leaves the field unset."""
		row = {
			"channel": channel,
			"status": "Queued",
			"email_account": "owner@example.com" if channel == "Email" else None,
			"email_template": "tpl_em_001" if channel == "Email" else None,
			"whatsapp_account": "WA-ACC-001" if channel == "WhatsApp" else None,
			"whatsapp_template": "tpl_wa_001" if channel == "WhatsApp" else None,
			"sms_account": "SMS-ACC-001" if channel == "SMS" else None,
			"sms_template": "tpl_sms_001" if channel == "SMS" else None,
		}
		if engine is not None:
			row["delivery_engine"] = engine
		doc = frappe.get_doc(
			{
				"doctype": "Broadcast",
				"title": f"{PREFIX}_{frappe.generate_hash(length=6)}",
				"recipient_source": "Individual",
				"status": "Draft",
				"channels": [row],
			}
		)
		doc.insert(ignore_links=True)
		self.created.append(doc.name)
		return doc

	def _stored(self, doc) -> str | None:
		return frappe.db.get_value("Broadcast Channel", doc.channels[0].name, "delivery_engine")

	# -- schema -------------------------------------------------------------

	def test_field_has_no_standard_default_and_is_read_only(self):
		field = frappe.get_meta("Broadcast Channel").get_field("delivery_engine")
		self.assertFalse(field.default)
		self.assertTrue(field.read_only)

	def test_new_channel_row_starts_with_blank_engine(self):
		doc = self._make("Email")
		self.assertFalse(doc.channels[0].delivery_engine)
		self.assertFalse(self._stored(doc))

	def test_client_cannot_write_the_engine_through_the_api(self):
		self.assertNotIn("delivery_engine", WRITABLE_CHANNEL_FIELDS)

	# -- resolution ---------------------------------------------------------

	def test_blank_row_goes_aws_when_provider_allows_and_stores_it(self):
		for channel in ("Email", "WhatsApp", "SMS"):
			with self.subTest(channel=channel):
				doc = self._make(channel)
				with patch(SHOULD_USE_AWS, return_value=True):
					self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "AWS")
				self.assertEqual(self._stored(doc), "AWS")

	def test_blank_row_goes_standard_when_provider_does_not_allow_and_stores_it(self):
		doc = self._make("Email")
		with patch(SHOULD_USE_AWS, return_value=False):
			self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "Standard")
		self.assertEqual(self._stored(doc), "Standard")

	def test_decided_standard_row_is_kept_without_asking_the_provider(self):
		doc = self._make("Email", engine="Standard")
		with patch(SHOULD_USE_AWS, return_value=True) as should:
			self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "Standard")
		should.assert_not_called()
		self.assertEqual(self._stored(doc), "Standard")

	def test_decided_aws_row_is_kept_without_asking_the_provider(self):
		doc = self._make("Email", engine="AWS")
		with patch(SHOULD_USE_AWS, return_value=False) as should:
			self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "AWS")
		should.assert_not_called()
		self.assertEqual(self._stored(doc), "AWS")

	def test_second_call_does_not_decide_again(self):
		doc = self._make("Email")
		with patch(SHOULD_USE_AWS, return_value=True):
			hub.resolve_delivery_engine(doc, doc.channels[0])
		with patch(SHOULD_USE_AWS, return_value=False) as should:
			self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "AWS")
		should.assert_not_called()

	def test_provider_check_error_falls_back_to_standard_and_does_not_raise(self):
		doc = self._make("Email")
		with patch(SHOULD_USE_AWS, side_effect=RuntimeError("provider unreachable")):
			self.assertEqual(hub.resolve_delivery_engine(doc, doc.channels[0]), "Standard")

	def test_is_aws_engine_uses_the_resolved_engine(self):
		doc = self._make("Email")
		with patch(SHOULD_USE_AWS, return_value=True):
			self.assertTrue(hub._is_aws_engine(doc, doc.channels[0]))
		doc2 = self._make("Email", engine="Standard")
		with patch(SHOULD_USE_AWS, return_value=True):
			self.assertFalse(hub._is_aws_engine(doc2, doc2.channels[0]))

	# -- lifecycle actions must not decide the engine ----------------------

	def test_pause_reads_the_stored_engine_and_never_decides_it(self):
		doc = self._make("Email")
		frappe.db.set_value("Broadcast Channel", doc.channels[0].name, "status", "In Progress")
		with patch(SHOULD_USE_AWS, return_value=True) as should, patch(
			"msuite_campaigns.broadcast.lifecycle.pause", return_value={"Email": "Paused"}
		):
			self.assertEqual(hub.pause(doc.name), {"Email": "Paused"})
		should.assert_not_called()
		self.assertFalse(self._stored(doc))

	def test_pause_still_refuses_a_stored_aws_row_in_progress(self):
		doc = self._make("Email", engine="AWS")
		frappe.db.set_value("Broadcast Channel", doc.channels[0].name, "status", "In Progress")
		with self.assertRaises(frappe.ValidationError):
			hub.pause(doc.name)

	def test_resume_reads_the_stored_engine_and_never_decides_it(self):
		doc = self._make("Email")
		with patch(SHOULD_USE_AWS, return_value=True) as should, patch(
			"msuite_campaigns.broadcast.lifecycle.resume", return_value={"Email": "Queued"}
		), patch.object(hub, "start_channel") as start:
			hub.resume(doc.name)
		should.assert_not_called()
		start.assert_called_once_with(doc.name, "Email")
		self.assertFalse(self._stored(doc))

	# -- clone -------------------------------------------------------------

	def test_clone_does_not_copy_the_engine(self):
		from msuite_campaigns.broadcast.api.v1.broadcast import clone_broadcast

		for engine in ("Standard", "AWS"):
			with self.subTest(engine=engine):
				doc = self._make("Email", engine=engine)
				frappe.db.set_value(
					"Broadcast Channel",
					doc.channels[0].name,
					{"status": "Completed", "email_account": None, "email_template": None},
				)
				cloned = clone_broadcast(doc.name)
				self.created.append(cloned["name"])
				stored = frappe.db.get_value(
					"Broadcast Channel", {"parent": cloned["name"]}, "delivery_engine"
				)
				self.assertFalse(stored)
