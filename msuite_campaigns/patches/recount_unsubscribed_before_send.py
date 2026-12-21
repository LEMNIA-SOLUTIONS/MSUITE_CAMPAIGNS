# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recount broadcasts that skipped an already unsubscribed address.

Unsubscribed counted those addresses too, though they were never sent, so a
broadcast could show "Sent 2, Unsubscribed 1 (50% of sent)" when nobody it
reached unsubscribed.
"""

import frappe

from msuite_campaigns.broadcast.counters import refresh_counters


def execute():
	pairs = frappe.db.sql(
		"""
		SELECT DISTINCT broadcast, channel
		FROM `tabBroadcast Recipient`
		WHERE status = 'Unsubscribed' AND sent_at IS NULL
		""",
		as_dict=True,
	)
	for pair in pairs:
		refresh_counters(pair.broadcast, pair.channel)
