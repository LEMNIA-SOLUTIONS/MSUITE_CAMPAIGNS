# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recount broadcasts where someone unsubscribed after the email was sent.

The counters left those people out of Sent and Delivered, so a broadcast
could show "Sent 0, Unsubscribed 1".
"""

import frappe

from msuite_campaigns.broadcast.counters import refresh_counters


def execute():
	pairs = frappe.db.sql(
		"""
		SELECT DISTINCT broadcast, channel
		FROM `tabBroadcast Recipient`
		WHERE status = 'Unsubscribed' AND sent_at IS NOT NULL
		""",
		as_dict=True,
	)
	for pair in pairs:
		refresh_counters(pair.broadcast, pair.channel)
