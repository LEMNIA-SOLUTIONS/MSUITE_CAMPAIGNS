# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for adding the Recipients and Broadcasts rows to the Frappe CRM sidebar."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.setup import crm_sidebar
from msuite_campaigns.setup.crm_sidebar import DONE_KEY, add_crm_sidebar_rows, with_rows


def page(name):
	return {"key": name, "type": "CRM Page", "link_to": name, "label": name, "child": 0}


SITE_ROWS = [page("Leads"), page("Tasks"), page("Call Logs"), {"key": "pv", "type": "View Section", "label": "Public Views"}]


class FakeCRMSidebar:
	"""Stands in for crm.fcrm.sidebar: one site layer in memory."""

	SIDEBAR = "Frappe CRM"

	def __init__(self, rows):
		self.rows = [dict(r) for r in rows]
		self.saves = 0

	def get_layer(self, layer):
		assert layer == "site"
		return {"items": [dict(r) for r in self.rows], "modified": "stamp"}

	def save(self, layer, items, modified, site_modified):
		assert (layer, modified) == ("site", "stamp")
		self.rows = items
		self.saves += 1


class TestCRMSidebarRows(IntegrationTestCase):
	def setUp(self):
		frappe.db.set_default(DONE_KEY, "")

	def run_with(self, fake, sidebar_exists=True):
		with (
			patch.object(crm_sidebar, "_crm_sidebar_module", return_value=fake),
			patch.object(frappe.db, "exists", return_value=sidebar_exists),
		):
			add_crm_sidebar_rows()

	def test_rows_go_after_call_logs(self):
		fake = FakeCRMSidebar(SITE_ROWS)
		self.run_with(fake)
		labels = [r["label"] for r in fake.rows]
		self.assertEqual(labels, ["Leads", "Tasks", "Call Logs", "Recipients", "Broadcasts", "Public Views"])
		added = fake.rows[3]
		self.assertEqual(
			(added["type"], added["link_type"], added["link_to"], added["child"], added["added"]),
			("Link", "DocType", "Recipient List", 0, 1),
		)

	def test_runs_once_so_a_removed_row_stays_removed(self):
		fake = FakeCRMSidebar(SITE_ROWS)
		self.run_with(fake)
		fake.rows = [r for r in fake.rows if r.get("link_to") != "Broadcast"]
		self.run_with(fake)
		self.assertEqual(fake.saves, 1)
		self.assertNotIn("Broadcast", [r.get("link_to") for r in fake.rows])

	def test_a_row_already_there_is_kept_and_not_doubled(self):
		hidden = {"key": "b", "type": "Link", "link_type": "DocType", "link_to": "Broadcast", "label": "Sends", "hidden": 1}
		rows = with_rows([*SITE_ROWS, hidden])
		self.assertEqual([r.get("link_to") for r in rows].count("Broadcast"), 1)
		self.assertIn("Recipient List", [r.get("link_to") for r in rows])
		self.assertIsNone(with_rows(rows))

	def test_nothing_happens_on_a_crm_without_the_sidebar(self):
		self.run_with(None)
		self.assertFalse(frappe.db.get_default(DONE_KEY))
		fake = FakeCRMSidebar(SITE_ROWS)
		self.run_with(fake, sidebar_exists=False)
		self.assertEqual(fake.saves, 0)

	def test_no_call_logs_row_puts_them_before_the_sections(self):
		rows = with_rows([page("Leads"), {"key": "pv", "type": "View Section", "label": "Public Views"}])
		self.assertEqual([r["label"] for r in rows], ["Leads", "Recipients", "Broadcasts", "Public Views"])
