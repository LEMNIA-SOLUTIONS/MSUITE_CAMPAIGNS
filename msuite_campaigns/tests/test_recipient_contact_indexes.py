# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for Recipient Contact phone column indexes."""

from __future__ import annotations

import frappe
from frappe.tests import IntegrationTestCase


class TestRecipientContactIndexes(IntegrationTestCase):
	"""Verify Recipient Contact.raw_phone has search_index in meta and DB."""

	def test_raw_phone_has_search_index_in_meta_and_db(self):
		"""Recipient Contact.raw_phone has search_index=1 and an index in tabRecipient Contact."""
		meta = frappe.get_meta("Recipient Contact")
		field = meta.get_field("raw_phone")
		self.assertIsNotNone(field)
		self.assertEqual(field.search_index, 1)

		rows = frappe.db.sql(
			"""
			SELECT DISTINCT column_name
			FROM information_schema.statistics
			WHERE table_schema = DATABASE()
			  AND table_name = 'tabRecipient Contact'
			  AND column_name = 'raw_phone'
			"""
		)
		self.assertTrue(rows, "Expected an index on tabRecipient Contact.raw_phone")
