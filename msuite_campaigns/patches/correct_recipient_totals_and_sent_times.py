# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Correct what broadcasts sent before this version have saved.

The number of recipients was that of the largest channel, so it was too low when each channel
reached people that the other one did not. And a message whose "delivered" came before its
"sent" got no sent time: the time it arrived is the closest one known.
"""

import frappe

from msuite_campaigns.broadcast.people import update_total_recipients
from msuite_campaigns.broadcast.recipients import has_message_log


def execute():
	if not has_message_log():
		return
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message`
		SET `sent_at` = COALESCE(`delivered_at`, `read_at`)
		WHERE `broadcast` IS NOT NULL AND `broadcast` != ''
		  AND `recipient_address` IS NOT NULL
		  AND `status` IN ('delivered', 'read')
		  AND `sent_at` IS NULL
		  AND COALESCE(`delivered_at`, `read_at`) IS NOT NULL
		"""
	)
	# with one channel the number was right already
	for broadcast in frappe.db.sql_list(
		"""
		SELECT parent FROM `tabBroadcast Channel`
		WHERE parenttype = 'Broadcast' AND recipient_count > 0
		GROUP BY parent HAVING COUNT(*) > 1
		"""
	):
		update_total_recipients(broadcast)
