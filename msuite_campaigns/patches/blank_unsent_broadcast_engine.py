# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Patch: blank the old `Standard` default on Broadcast Channel rows that were never sent."""

from __future__ import annotations

import frappe

from msuite_campaigns.broadcast.constants import STATUS_DRAFT, STATUS_SCHEDULED


def execute() -> None:
	"""Blank `delivery_engine` on Draft and Scheduled channel rows that hold `Standard`.

	`Standard` was only the field default, not a choice. A blank row is decided by the
	server at send time. Rows that were already sent (Queued, In Progress, Completed,
	Failed, ...) and `AWS` rows are left alone. Idempotent: a second run matches nothing.

	Params: None.
	Returns: None.
	Raises: None.
	Side effects: Updates `delivery_engine` on matching `tabBroadcast Channel` rows
	without touching `modified`.
	"""
	if not frappe.db.table_exists("Broadcast Channel"):
		return
	frappe.db.sql(
		"""
		UPDATE `tabBroadcast Channel`
		SET `delivery_engine` = ''
		WHERE `delivery_engine` = 'Standard' AND `status` IN %(statuses)s
		""",
		{"statuses": (STATUS_DRAFT, STATUS_SCHEDULED)},
	)
