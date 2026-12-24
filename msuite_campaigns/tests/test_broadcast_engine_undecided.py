# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for rows whose delivery engine is not decided yet, and the patch that blanks old defaults.

Behaviour under test: `broadcast.rollup.channel_metrics` (blank engine must not read as AWS) and
`patches.blank_unsent_broadcast_engine` (blank the old `Standard` default on unsent rows only).
Related files: `test_broadcast_engine_resolution.py`, `test_broadcast_rollup.py`.
"""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast import rollup
from msuite_campaigns.patches import blank_unsent_broadcast_engine

PREFIX = "ZZTestUndecided"


class TestBroadcastEngineUndecided(IntegrationTestCase):
	"""A blank engine means "not decided yet"; the patch blanks only unsent rows."""

	def setUp(self):
		super().setUp()
		self.created: list[str] = []

	def tearDown(self):
		frappe.db.rollback()
		for name in self.created:
			if frappe.db.exists("Broadcast", name):
				frappe.delete_doc("Broadcast", name, force=True, ignore_permissions=True)

	def _make(self, status: str, engine: str | None):
		row = {
			"channel": "Email",
			"status": status,
			"email_account": "owner@example.com",
			"email_template": "tpl_em_001",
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

	def _engine(self, doc) -> str | None:
		return frappe.db.get_value("Broadcast Channel", doc.channels[0].name, "delivery_engine")

	# -- rollup -------------------------------------------------------------

	def test_rollup_does_not_read_aws_analytics_for_a_blank_engine(self):
		doc = self._make("Draft", None)
		with patch.object(rollup.aws_rollup, "fetch") as fetch:
			result = rollup.channel_metrics(doc.name, "Email", broadcast_doc=doc)
		fetch.assert_not_called()
		self.assertEqual(result["engine"], "standard")

	def test_rollup_still_reads_aws_analytics_for_an_aws_row(self):
		doc = self._make("In Progress", "AWS")
		with patch.object(rollup.aws_rollup, "fetch", return_value=None) as fetch:
			rollup.channel_metrics(doc.name, "Email", broadcast_doc=doc)
		fetch.assert_called_once()

	# -- patch --------------------------------------------------------------

	def test_patch_blanks_standard_on_draft_and_scheduled_rows(self):
		for status in ("Draft", "Scheduled"):
			with self.subTest(status=status):
				doc = self._make(status, "Standard")
				blank_unsent_broadcast_engine.execute()
				self.assertFalse(self._engine(doc))

	def test_patch_leaves_sent_rows_alone(self):
		for status in ("Queued", "In Progress", "Completed", "Failed"):
			with self.subTest(status=status):
				doc = self._make(status, "Standard")
				blank_unsent_broadcast_engine.execute()
				self.assertEqual(self._engine(doc), "Standard")

	def test_patch_never_touches_aws_rows(self):
		doc = self._make("Draft", "AWS")
		blank_unsent_broadcast_engine.execute()
		self.assertEqual(self._engine(doc), "AWS")

	def test_patch_is_safe_to_run_twice(self):
		doc = self._make("Draft", "Standard")
		blank_unsent_broadcast_engine.execute()
		blank_unsent_broadcast_engine.execute()
		self.assertFalse(self._engine(doc))
