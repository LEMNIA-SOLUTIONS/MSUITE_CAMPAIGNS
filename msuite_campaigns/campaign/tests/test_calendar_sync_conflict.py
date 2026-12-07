# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.campaign.doctype.campaign_calendar_event import (
	campaign_calendar_event as cce,
)


def _dummy_doc(doctype: str = "Marketing Campaign", name: str = "MC-TEST-CONFLICT"):
	"""Return a minimal document-like stub for hook unit tests."""
	return frappe._dict({"doctype": doctype, "name": name})


class TestCalendarSyncConflict(IntegrationTestCase):
	"""Tests for database conflict propagation in Campaign Calendar Event sync."""

	def test_on_source_save_reraises_query_deadlock_without_error_log(self):
		"""on_source_save must re-raise QueryDeadlockError and not write an Error Log."""
		before_count = frappe.db.count("Error Log")
		doc = _dummy_doc()

		with (
			patch.object(cce, "_cce_table_exists", return_value=True),
			patch.object(cce, "sync_from_source", side_effect=frappe.QueryDeadlockError("deadlock")),
		):
			with self.assertRaises(frappe.QueryDeadlockError):
				cce.on_source_save(doc)

		after_count = frappe.db.count("Error Log")
		self.assertEqual(after_count, before_count)

	def test_on_source_delete_reraises_query_deadlock_without_error_log(self):
		"""on_source_delete must re-raise QueryDeadlockError and not write an Error Log."""
		before_count = frappe.db.count("Error Log")
		doc = _dummy_doc()

		with (
			patch.object(cce, "_cce_table_exists", return_value=True),
			patch.object(cce, "purge_source", side_effect=frappe.QueryDeadlockError("deadlock")),
		):
			with self.assertRaises(frappe.QueryDeadlockError):
				cce.on_source_delete(doc)

		after_count = frappe.db.count("Error Log")
		self.assertEqual(after_count, before_count)

	def test_on_source_save_logs_non_conflict_error_and_continues(self):
		"""on_source_save must log non-conflict exceptions and not raise."""
		before_count = frappe.db.count("Error Log")
		doc = _dummy_doc()

		with (
			patch.object(cce, "_cce_table_exists", return_value=True),
			patch.object(cce, "sync_from_source", side_effect=ValueError("bad data")),
		):
			cce.on_source_save(doc)

		after_count = frappe.db.count("Error Log")
		self.assertEqual(after_count, before_count + 1)

	def test_on_source_delete_logs_non_conflict_error_and_continues(self):
		"""on_source_delete must log non-conflict exceptions and not raise."""
		before_count = frappe.db.count("Error Log")
		doc = _dummy_doc()

		with (
			patch.object(cce, "_cce_table_exists", return_value=True),
			patch.object(cce, "purge_source", side_effect=ValueError("bad data")),
		):
			cce.on_source_delete(doc)

		after_count = frappe.db.count("Error Log")
		self.assertEqual(after_count, before_count + 1)

	def test_backfill_all_stops_and_reraises_on_query_deadlock(self):
		"""backfill_all must raise QueryDeadlockError on first conflict without syncing further sources."""
		calls = []

		def _fake_get_all(doctype, pluck=None):
			if doctype == "Marketing Campaign":
				return ["MC-1", "MC-2"]
			return ["OTHER-1"]

		def _fake_sync(doctype, name):
			calls.append((doctype, name))
			raise frappe.QueryDeadlockError("deadlock")

		with (
			patch.object(cce.frappe.db, "get_all", side_effect=_fake_get_all),
			patch.object(cce, "sync_from_source", side_effect=_fake_sync),
		):
			with self.assertRaises(frappe.QueryDeadlockError):
				cce.backfill_all()

		self.assertEqual(calls, [("Marketing Campaign", "MC-1")])

	def test_new_campaign_creates_hash_named_calendar_event(self):
		"""Inserting a Marketing Campaign creates one event whose name does not start with CCE-."""
		campaign = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"Hash Name Test {frappe.generate_hash(length=8)}",
				"status": "Draft",
				"start_date": "2026-07-01",
				"end_date": "2026-07-31",
			}
		).insert(ignore_permissions=True)

		events = frappe.db.get_all(
			"Campaign Calendar Event",
			filters={"event_type": "Campaign", "source_name": campaign.name},
			pluck="name",
		)
		self.assertEqual(len(events), 1)
		self.assertFalse(events[0].startswith("CCE-"))

	def test_existing_cce_prefixed_event_is_updated_not_duplicated(self):
		"""An existing CCE-prefixed event is updated in place when its source is saved."""
		campaign = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"Legacy CCE Update {frappe.generate_hash(length=8)}",
				"status": "Draft",
				"start_date": "2026-07-01",
				"end_date": "2026-07-31",
			}
		).insert(ignore_permissions=True)

		# Replace the auto-created event with a legacy CCE-prefixed event row.
		frappe.db.delete(
			"Campaign Calendar Event",
			{"event_type": "Campaign", "source_name": campaign.name},
		)
		legacy_name = f"CCE-2026-{frappe.generate_hash(length=5)}"
		frappe.db.sql(
			"""
			INSERT INTO `tabCampaign Calendar Event`
				(`name`, `creation`, `modified`, `modified_by`, `owner`, `docstatus`,
				 `event_type`, `source_name`, `title`, `status`, `campaign`)
			VALUES
				(%s, NOW(), NOW(), 'Administrator', 'Administrator', 0,
				 'Campaign', %s, 'Old Title', 'Draft', %s)
			""",
			(legacy_name, campaign.name, campaign.name),
		)

		campaign.campaign_name = f"Updated Title {frappe.generate_hash(length=6)}"
		campaign.save(ignore_permissions=True)

		events = frappe.db.get_all(
			"Campaign Calendar Event",
			filters={"event_type": "Campaign", "source_name": campaign.name},
			fields=["name", "title"],
		)
		self.assertEqual(len(events), 1)
		self.assertEqual(events[0]["name"], legacy_name)
		self.assertEqual(events[0]["title"], campaign.campaign_name)

	def test_series_change_on_other_connection_does_not_conflict_with_insert(self):
		"""With hash autoname, changing the CCE series row on another connection does not block insert."""
		snapshot_iso = frappe.db.sql("SELECT @@innodb_snapshot_isolation")[0][0]
		if not snapshot_iso:
			self.skipTest("innodb_snapshot_isolation is off")

		series_key = f"CCE-{frappe.utils.getdate().year}-"
		conn2 = None
		try:
			if not frappe.db.exists("Series", series_key):
				frappe.db.sql(
					"INSERT INTO `tabSeries` (`name`, `current`) VALUES (%s, 0)",
					(series_key,),
				)
				frappe.db.commit()

			frappe.db.rollback()
			frappe.db.sql("SELECT `current` FROM `tabSeries` WHERE `name` = %s", (series_key,))

			conn2 = frappe.db.get_connection()
			with conn2.cursor() as cur:
				cur.execute(
					"UPDATE `tabSeries` SET `current` = `current` + 1 WHERE `name` = %s",
					(series_key,),
				)
			conn2.commit()

			campaign = frappe.get_doc(
				{
					"doctype": "Marketing Campaign",
					"campaign_name": f"No Conflict Test {frappe.generate_hash(length=8)}",
					"status": "Draft",
					"start_date": "2026-07-01",
					"end_date": "2026-07-31",
				}
			).insert(ignore_permissions=True)

			self.assertTrue(frappe.db.exists("Marketing Campaign", campaign.name))
			event_name = frappe.db.get_value(
				"Campaign Calendar Event",
				{"event_type": "Campaign", "source_name": campaign.name},
				"name",
			)
			self.assertIsNotNone(event_name)
		finally:
			frappe.db.rollback()
			if conn2 is not None:
				conn2.close()
