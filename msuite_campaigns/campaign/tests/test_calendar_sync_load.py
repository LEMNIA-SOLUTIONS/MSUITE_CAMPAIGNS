# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.model.document import Document
from frappe.tests import IntegrationTestCase

from msuite_campaigns.campaign.doctype.campaign_calendar_event import (
	campaign_calendar_event as cce,
)

ON_SOURCE_SAVE_HOOK = (
	"msuite_campaigns.campaign.doctype.campaign_calendar_event"
	".campaign_calendar_event.on_source_save"
)

TRACKED_HOOK_DOCTYPES = (
	"Marketing Campaign",
	"Broadcast",
	"Ad Campaign",
	"Social Post",
	"Bulk WhatsApp Message",
	"Bulk SMS Message",
)


def _make_campaign(**overrides) -> Document:
	"""Create and insert a Marketing Campaign for calendar sync tests."""
	payload = {
		"doctype": "Marketing Campaign",
		"campaign_name": f"Load Test {frappe.generate_hash(length=8)}",
		"status": "Draft",
		"start_date": "2026-07-01",
		"end_date": "2026-07-31",
	}
	payload.update(overrides)
	return frappe.get_doc(payload).insert(ignore_permissions=True)


def _make_social_post(**overrides) -> Document:
	"""Create and insert a Social Post for calendar sync tests."""
	payload = {
		"doctype": "Social Post",
		"title": f"Social Load Test {frappe.generate_hash(length=8)}",
		"status": "Draft",
		"post_type": "Text Post",
	}
	payload.update(overrides)
	return frappe.get_doc(payload).insert(ignore_permissions=True)


class TestCalendarSyncLoad(IntegrationTestCase):
	"""Tests for reduced database work in Campaign Calendar Event sync."""

	def test_insert_calls_sync_from_source_once_and_creates_one_event(self):
		"""Inserting a tracked record must call sync_from_source once and create one event."""
		with patch.object(cce, "sync_from_source", wraps=cce.sync_from_source) as spy_sync:
			campaign = _make_campaign()

		self.assertEqual(spy_sync.call_count, 1)
		events = frappe.db.get_all(
			"Campaign Calendar Event",
			filters={"event_type": "Campaign", "source_name": campaign.name},
			pluck="name",
		)
		self.assertEqual(len(events), 1)

	def test_resave_without_calendar_change_writes_nothing_to_calendar_event(self):
		"""Saving a tracked record with no calendar change makes no insert, update, or delete on CCE."""
		campaign = _make_campaign()
		event_name = frappe.db.get_value(
			"Campaign Calendar Event",
			{"event_type": "Campaign", "source_name": campaign.name},
			"name",
		)
		self.assertIsNotNone(event_name)

		cce_writes = []
		orig_insert = Document.insert
		orig_save = Document.save
		orig_delete = frappe.delete_doc

		def _track_insert(doc_self, *args, **kwargs):
			if doc_self.doctype == "Campaign Calendar Event":
				cce_writes.append(("insert", doc_self.name))
			return orig_insert(doc_self, *args, **kwargs)

		def _track_save(doc_self, *args, **kwargs):
			if doc_self.doctype == "Campaign Calendar Event":
				cce_writes.append(("save", doc_self.name))
			return orig_save(doc_self, *args, **kwargs)

		def _track_delete(doctype, name=None, *args, **kwargs):
			if doctype == "Campaign Calendar Event":
				cce_writes.append(("delete", name))
			return orig_delete(doctype, name=name, *args, **kwargs)

		with (
			patch.object(Document, "insert", _track_insert),
			patch.object(Document, "save", _track_save),
			patch.object(frappe, "delete_doc", _track_delete),
		):
			campaign.save(ignore_permissions=True)
			returned = cce.sync_from_source("Marketing Campaign", campaign.name, doc=campaign)

		self.assertEqual(cce_writes, [])
		self.assertEqual(returned, event_name)

	def test_string_date_matching_stored_date_counts_as_unchanged(self):
		"""A date given as a string matching the stored datetime must not trigger a write."""
		campaign = _make_campaign(start_date="2026-07-01", end_date="2026-07-31")

		# Reload campaign and assign string dates matching the stored values.
		campaign.reload()
		campaign.start_date = "2026-07-01"
		campaign.end_date = "2026-07-31 23:59:59"

		cce_saves = []
		orig_save = Document.save

		def _track_save(doc_self, *args, **kwargs):
			if doc_self.doctype == "Campaign Calendar Event":
				cce_saves.append(doc_self.name)
			return orig_save(doc_self, *args, **kwargs)

		with patch.object(Document, "save", _track_save):
			cce.sync_from_source("Marketing Campaign", campaign.name, doc=campaign)

		self.assertEqual(cce_saves, [])

	def test_field_changes_and_clears_update_calendar_event(self):
		"""Changing title, status, start_date, end_date, or campaign, or clearing end_date/campaign, writes."""
		campaign = _make_campaign(
			campaign_name=f"Title A {frappe.generate_hash(length=6)}",
			status="Draft",
			start_date="2026-07-01",
			end_date="2026-07-31",
		)

		def _get_event(event_type, source_name):
			return frappe.db.get_value(
				"Campaign Calendar Event",
				{"event_type": event_type, "source_name": source_name},
				["title", "status", "start_date", "end_date", "campaign"],
				as_dict=True,
			)

		# Title change
		new_title = f"Title B {frappe.generate_hash(length=6)}"
		campaign.campaign_name = new_title
		campaign.save(ignore_permissions=True)
		self.assertEqual(_get_event("Campaign", campaign.name).title, new_title)

		# Status change
		campaign.status = "Active"
		campaign.save(ignore_permissions=True)
		self.assertEqual(_get_event("Campaign", campaign.name).status, "Active")

		# Start date change
		campaign.start_date = "2026-07-05"
		campaign.save(ignore_permissions=True)
		self.assertEqual(
			str(frappe.utils.getdate(_get_event("Campaign", campaign.name).start_date)),
			"2026-07-05",
		)

		# End date change on Marketing Campaign
		campaign.end_date = "2026-08-10"
		campaign.save(ignore_permissions=True)
		self.assertEqual(
			str(frappe.utils.getdate(_get_event("Campaign", campaign.name).end_date)),
			"2026-08-10",
		)

		# Campaign link and date set and cleared on Social Post
		post = _make_social_post(
			campaign=campaign.name,
			scheduled_at="2026-07-10 10:00:00",
		)
		post_event = _get_event("Social Post", post.name)
		self.assertEqual(post_event.campaign, campaign.name)
		self.assertIsNotNone(post_event.end_date)

		post.campaign = None
		post.scheduled_at = None
		post.save(ignore_permissions=True)
		post_event_cleared = _get_event("Social Post", post.name)
		self.assertFalse(post_event_cleared.campaign)
		self.assertIsNone(post_event_cleared.end_date)

	def test_hooks_register_on_source_save_only_on_update(self):
		"""No installed app lists on_source_save under after_insert; every tracked doctype lists it under on_update."""
		doc_events = frappe.get_hooks("doc_events")

		for doctype, events in doc_events.items():
			after_insert = events.get("after_insert") or []
			if isinstance(after_insert, str):
				after_insert = [after_insert]
			self.assertNotIn(
				ON_SOURCE_SAVE_HOOK,
				after_insert,
				f"{doctype} must not register on_source_save under after_insert",
			)

		for doctype in TRACKED_HOOK_DOCTYPES:
			on_update = (doc_events.get(doctype) or {}).get("on_update") or []
			if isinstance(on_update, str):
				on_update = [on_update]
			self.assertIn(
				ON_SOURCE_SAVE_HOOK,
				on_update,
				f"{doctype} must register on_source_save under on_update",
			)

	def test_table_has_event_type_source_name_index(self):
		"""tabCampaign Calendar Event must have an index on (event_type, source_name)."""
		rows = frappe.db.sql(
			"SHOW INDEX FROM `tabCampaign Calendar Event`",
			as_dict=True,
		)
		by_key: dict[str, list[tuple[int, str]]] = {}
		for r in rows:
			by_key.setdefault(r["Key_name"], []).append((r["Seq_in_index"], r["Column_name"]))

		indexed_prefixes = [
			tuple(col for _, col in sorted(cols))[:2] for cols in by_key.values()
		]
		self.assertIn(("event_type", "source_name"), indexed_prefixes)
