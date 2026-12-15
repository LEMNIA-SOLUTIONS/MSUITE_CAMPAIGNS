# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Shared planned recipient count helpers for Draft and Scheduled Broadcasts."""

from __future__ import annotations

from typing import Any

import frappe
from frappe.utils import cint

from msuite_campaigns.broadcast.constants import (
	CHANNEL_EMAIL,
	CHANNEL_SMS,
	CHANNEL_WHATSAPP,
	STATUS_DRAFT,
	STATUS_SCHEDULED,
)


def _attr_or_key(obj: dict | Any, key: str, default: Any = None) -> Any:
	val = getattr(obj, key, None)
	if val is not None:
		return val
	return obj.get(key, default) if isinstance(obj, dict) else default


def fetch_recipient_list_counts(broadcast_rows: list[dict | Any]) -> dict[str, dict[str, int]]:
	"""Batch-fetch valid phone/email counts for Recipient Lists referenced by broadcasts."""
	distinct_lists = list({
		_attr_or_key(row, "recipient_list")
		for row in (broadcast_rows or [])
		if _attr_or_key(row, "recipient_source") == "Recipient List" and _attr_or_key(row, "recipient_list")
	})
	if not distinct_lists:
		return {}

	try:
		if not frappe.has_permission("Recipient List", "read"):
			return {}
		fetched_lists = frappe.get_list(
			"Recipient List",
			filters={"name": ["in", distinct_lists]},
			fields=["name", "valid_phone_count", "valid_email_count"],
		)
		return {
			row["name"]: row
			for row in fetched_lists
			if frappe.has_permission("Recipient List", "read", doc=row["name"])
		}
	except Exception:
		return {}


def _resolve_list_data(
	list_name: str,
	list_counts: dict[str, dict[str, int]] | None = None,
) -> dict[str, int] | None:
	if list_counts is not None:
		return list_counts.get(list_name)
	try:
		if frappe.has_permission("Recipient List", "read", doc=list_name):
			return frappe.db.get_value(
				"Recipient List",
				list_name,
				["valid_phone_count", "valid_email_count"],
				as_dict=True,
			)
	except Exception:
		return None
	return None


def planned_recipient_count(
	doc_or_row: dict | Any,
	channel_row: dict | Any | None = None,
	list_counts: dict[str, dict[str, int]] | None = None,
) -> int:
	"""Compute planned recipient count for a broadcast or channel row.

	For Draft or Scheduled rows with stored recipient_count == 0, reads
	valid_phone_count (for WhatsApp and SMS) or valid_email_count (for Email)
	from the linked Recipient List.
	"""
	if channel_row is not None:
		status = _attr_or_key(channel_row, "status")
		stored_count = cint(_attr_or_key(channel_row, "recipient_count", 0))
		if status not in (STATUS_DRAFT, STATUS_SCHEDULED) or stored_count > 0:
			return stored_count

		if _attr_or_key(doc_or_row, "recipient_source") != "Recipient List":
			return 0

		list_name = _attr_or_key(doc_or_row, "recipient_list")
		if not list_name:
			return 0

		list_data = _resolve_list_data(list_name, list_counts)
		if not list_data:
			return 0

		ch_name = _attr_or_key(channel_row, "channel")
		if ch_name in (CHANNEL_WHATSAPP, CHANNEL_SMS):
			return cint(list_data.get("valid_phone_count"))
		if ch_name == CHANNEL_EMAIL:
			return cint(list_data.get("valid_email_count"))
		return 0

	status = _attr_or_key(doc_or_row, "status")
	stored_total = cint(_attr_or_key(doc_or_row, "total_recipients", 0))
	if status not in (STATUS_DRAFT, STATUS_SCHEDULED) or stored_total > 0:
		return stored_total

	channels = _attr_or_key(doc_or_row, "channels", []) or []
	if channels:
		counts = [
			c.get("planned_recipient_count")
			if isinstance(c, dict) and "planned_recipient_count" in c
			else planned_recipient_count(doc_or_row, c, list_counts=list_counts)
			for c in channels
		]
		return max(counts, default=0)

	if _attr_or_key(doc_or_row, "recipient_source") != "Recipient List":
		return 0

	list_name = _attr_or_key(doc_or_row, "recipient_list")
	if not list_name:
		return 0

	list_data = _resolve_list_data(list_name, list_counts)
	if not list_data:
		return 0

	return cint(list_data.get("valid_phone_count")) or cint(list_data.get("valid_email_count")) or 0
