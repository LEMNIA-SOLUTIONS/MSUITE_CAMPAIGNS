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

	def test_real_series_conflict_raises_query_deadlock_on_insert(self):
		"""Changing the CCE series row from another connection causes insert to raise QueryDeadlockError."""
		snapshot_iso = frappe.db.sql("SELECT @@innodb_snapshot_isolation")[0][0]
		if not snapshot_iso:
			self.skipTest("innodb_snapshot_isolation is off")

		series_key = f"CCE-{frappe.utils.getdate().year}-"
		conn2 = None
		try:
			# Ensure the series row exists before opening our snapshot.
			if not frappe.db.exists("Series", series_key):
				frappe.db.sql(
					"INSERT INTO `tabSeries` (`name`, `current`) VALUES (%s, 0)",
					(series_key,),
				)
				frappe.db.commit()

			# Open a repeatable-read snapshot in the current transaction.
			frappe.db.rollback()
			frappe.db.sql("SELECT `current` FROM `tabSeries` WHERE `name` = %s", (series_key,))

			# Mutate and commit the series row on a second connection.
			conn2 = frappe.db.get_connection()
			with conn2.cursor() as cur:
				cur.execute(
					"UPDATE `tabSeries` SET `current` = `current` + 1 WHERE `name` = %s",
					(series_key,),
				)
			conn2.commit()

			with self.assertRaises(frappe.QueryDeadlockError):
				frappe.get_doc(
					{
						"doctype": "Marketing Campaign",
						"campaign_name": f"Conflict Test {frappe.generate_hash(length=8)}",
						"status": "Draft",
						"start_date": "2026-07-01",
						"end_date": "2026-07-31",
					}
				).insert(ignore_permissions=True)
		finally:
			frappe.db.rollback()
			if conn2 is not None:
				conn2.close()
