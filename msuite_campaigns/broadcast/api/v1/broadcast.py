# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Broadcast whitelisted API (Task 12).

Provides whitelisted methods called by the frontend SPA for listing, metrics,
full document access, save/update, lifecycle operations (launch, pause, resume,
cancel, retry), batch deletion, progress monitoring, recipient inspection,
export, and cloning.

All methods strictly enforce channel-aware P1 permissions via frappe.has_permission
and permission_query_conditions before any read or write operation.
"""

from __future__ import annotations

import json
from typing import Any

import frappe
from frappe import _
from frappe.utils import add_days, cint, get_datetime, getdate, now_datetime, today, validate_email_address

from msuite_campaigns.broadcast.accounts import connected_channels, sending_accounts
from msuite_campaigns.broadcast.constants import (
	CHANNEL_EMAIL,
	CHANNEL_SMS,
	CHANNEL_WHATSAPP,
	CHANNELS,
	DATE_RANGE_30DAYS,
	DATE_RANGE_7DAYS,
	DATE_RANGE_CUSTOM,
	DATE_RANGE_MONTH,
	DATE_RANGE_QUARTER,
	DATE_RANGE_TODAY,
	DEFAULT_DRAFT_PAGE_LENGTH,
	MAX_DRAFT_PAGE_LENGTH,
	SCHEDULE_PER_CHANNEL,
	SCHEDULE_SAME,
	STATUS_CANCELLED,
	STATUS_COMPLETED,
	STATUS_DRAFT,
	STATUS_FAILED,
	STATUS_IN_PROGRESS,
	STATUS_PARTIALLY_FAILED,
	STATUS_PAUSED,
	STATUS_QUEUED,
	STATUS_SCHEDULED,
	WRITABLE_BROADCAST_FIELDS,
	WRITABLE_CHANNEL_FIELDS,
)
from msuite_campaigns.broadcast.permissions import has_permission as broadcast_has_permission
from msuite_campaigns.broadcast.permissions import permitted_channels
from msuite_campaigns.broadcast.record_fields import (
	can_read_all_values,
	filled_name_rows,
	hide_unreadable_values,
)
from msuite_campaigns.broadcast.recipients import (
	count_recipients,
	count_retrying,
	delete_unsent_recipients,
	get_recipient,
	get_recipients,
)
from msuite_campaigns.broadcast.materializer import rows_for_channel
from msuite_campaigns.broadcast.schedule_time import to_site_datetime
from msuite_core.utils.db import count_rows

MAX_PAGE_LENGTH: int = 100
EXPORT_LIMIT: int = 10000
RECIPIENT_READ_BATCH: int = 1000
MAX_BULK_DELETE_LIMIT: int = 50


from msuite_campaigns.broadcast.planned_counts import (
	fetch_planned_counts,
	planned_recipient_count as _planned_recipient_count,
)


def _build_date_filters(
	date_range: str = "",
	date_from: str = "",
	date_to: str = "",
) -> list[list[str]]:
	"""Build Frappe filter expressions on modified timestamp for date range presets.

	Params:
		date_range: Date range preset ('today', '7days', '30days', 'month', 'quarter', 'custom').
		date_from: Start date string when date_range is 'custom'.
		date_to: End date string when date_range is 'custom'.

	Returns:
		list[list[str]]: List of Frappe filter expressions.

	Exceptions:
		None. Gracefully ignores unparseable dates.

	Side effects:
		None.
	"""
	date_filters: list[list[str]] = []
	if not date_range:
		return date_filters

	dr = str(date_range).strip().lower()
	today_date = today()
	t = getdate(today_date)
	if dr in ("today", DATE_RANGE_TODAY):
		date_filters.append(["modified", ">=", today_date])
	elif dr in ("7days", DATE_RANGE_7DAYS):
		date_filters.append(["modified", ">=", str(add_days(today_date, -7))])
	elif dr in ("30days", DATE_RANGE_30DAYS):
		date_filters.append(["modified", ">=", str(add_days(today_date, -30))])
	elif dr in ("month", DATE_RANGE_MONTH):
		month_start = str(t.replace(day=1))
		date_filters.append(["modified", ">=", month_start])
	elif dr in ("quarter", DATE_RANGE_QUARTER):
		quarter_start_month = 1 + 3 * ((t.month - 1) // 3)
		quarter_start = str(t.replace(month=quarter_start_month, day=1))
		date_filters.append(["modified", ">=", quarter_start])
	elif dr in ("custom", DATE_RANGE_CUSTOM):
		if date_from and str(date_from).strip():
			try:
				valid_from = str(getdate(str(date_from).strip()))
				date_filters.append(["modified", ">=", valid_from])
			except Exception:
				frappe.logger("msuite_campaigns").debug("Invalid date_from filter ignored: %s", date_from, exc_info=True)
		if date_to and str(date_to).strip():
			try:
				valid_to = str(getdate(str(date_to).strip()))
				date_filters.append(["modified", "<=", f"{valid_to} 23:59:59"])
			except Exception:
				frappe.logger("msuite_campaigns").debug("Invalid date_to filter ignored: %s", date_to, exc_info=True)

	return date_filters


def _loads(raw: Any, default: Any) -> Any:
	"""Safely decode JSON string or return existing data structure or default.

	Params:
		raw: Raw JSON string, dict, list, or None.
		default: Fallback value if decoding fails or raw is None/empty.

	Returns:
		Any: Parsed object or default.

	Exceptions:
		None.

	Side effects:
		None.
	"""
	if raw is None or raw == "":
		return default
	if isinstance(raw, (dict, list)):
		return raw
	try:
		return json.loads(raw)
	except (json.JSONDecodeError, TypeError):
		return default


def _channel_filters(channel: str) -> list[list]:
	"""Return the filter for the broadcasts on one channel, or none for a blank channel.

	Args:
		channel: Channel name in any letter case. An unknown one gives a filter that matches nothing.
	"""
	channel = str(channel or "").strip()
	if not channel:
		return []
	names = {name.lower(): name for name in CHANNELS}
	return [["Broadcast Channel", "channel", "=", names.get(channel.lower(), channel)]]


@frappe.whitelist()
def list_broadcasts(
	filters: str = "[]",
	search: str = "",
	status: str = "",
	template: str = "",
	date_range: str = "",
	date_from: str = "",
	date_to: str = "",
	start: int = 0,
	limit: int = 20,
	channel: str = "",
) -> dict:
	"""List Broadcasts matching filter, search, date range, and pagination criteria.

	Filters rows strictly according to user permissions via frappe.get_list.
	Child channel rows are filtered to only permitted channels.

	Params:
		filters: JSON array of Frappe filter expressions.
		search: Optional search term matching Broadcast title.
		status: Optional status string ('inProgress' matches Queued and In Progress).
		template: Optional substring matching template names across channel rows.
		date_range: Optional date range preset ('today', '7days', '30days', 'custom').
		date_from: Start date string when date_range is 'custom'.
		date_to: End date string when date_range is 'custom'.
		start: 0-indexed pagination offset.
		limit: Number of records to return, capped at MAX_PAGE_LENGTH.
		channel: Optional channel, in any letter case. An unknown one matches nothing.

	Returns:
		dict: {"rows": list[dict], "total": int}.

	Exceptions:
		frappe.PermissionError: If current user lacks read permission on Broadcast.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", throw=True)

	start = max(0, cint(start))
	limit = cint(limit) if cint(limit) > 0 else 20
	limit = min(limit, MAX_PAGE_LENGTH)

	raw_filters = _loads(filters, [])
	parsed_filters: list[Any] = []
	if isinstance(raw_filters, list):
		parsed_filters.extend(raw_filters)

	if search and str(search).strip():
		parsed_filters.append(["title", "like", f"%{str(search).strip()}%"])

	if status and str(status).strip():
		st = str(status).strip()
		if st == "inProgress":
			parsed_filters.append(["status", "in", [STATUS_QUEUED, STATUS_IN_PROGRESS]])
		elif st == STATUS_FAILED:
			parsed_filters.append(["status", "in", [STATUS_FAILED, STATUS_PARTIALLY_FAILED]])
		else:
			parsed_filters.append(["status", "=", st])

	if template and str(template).strip():
		tpl_pattern = f"%{str(template).strip()}%"
		matching_parents = frappe.db.sql_list(
			"""
			SELECT DISTINCT parent FROM `tabBroadcast Channel`
			WHERE whatsapp_template LIKE %(pattern)s
			   OR email_template LIKE %(pattern)s
			   OR sms_template LIKE %(pattern)s
			""",
			{"pattern": tpl_pattern},
		)
		if not matching_parents:
			return {"rows": [], "total": 0}
		parsed_filters.append(["name", "in", matching_parents])

	parsed_filters.extend(_channel_filters(channel))
	if date_range:
		parsed_filters.extend(_build_date_filters(date_range, date_from, date_to))

	total = count_rows("Broadcast", filters=parsed_filters)

	if total == 0 or start >= total:
		return {"rows": [], "total": total}

	docs = frappe.get_list(
		"Broadcast",
		filters=parsed_filters,
		fields=[
			"name",
			"title",
			"status",
			"campaign",
			"recipient_source",
			"recipient_list",
			"total_recipients",
			"scheduled_time",
			"creation",
			"modified",
			"owner",
		],
		order_by="modified desc",
		start=start,
		limit_page_length=limit,
	)

	user_channels = permitted_channels(frappe.session.user)
	broadcast_names = [d["name"] for d in docs]
	channels_by_parent: dict[str, list[dict]] = {name: [] for name in broadcast_names}
	parent_docs_map = {d["name"]: d for d in docs}

	planned_counts = fetch_planned_counts(docs)

	if broadcast_names:
		all_channels = frappe.get_all(
			"Broadcast Channel",
			filters={"parent": ["in", broadcast_names]},
			fields=[
				"parent",
				"channel",
				"status",
				"whatsapp_template",
				"whatsapp_account",
				"email_template",
				"email_account",
				"sms_template",
				"sms_account",
				"recipient_count",
				"sent_count",
				"delivered_count",
				"failed_count",
				"idx",
			],
			order_by="idx asc",
		)
		for ch in all_channels:
			if ch["channel"] not in user_channels:
				continue
			template_name = None
			account_name = None
			if ch["channel"] == CHANNEL_WHATSAPP:
				template_name = ch.get("whatsapp_template")
				account_name = ch.get("whatsapp_account")
			elif ch["channel"] == CHANNEL_EMAIL:
				template_name = ch.get("email_template")
				account_name = ch.get("email_account")
			elif ch["channel"] == CHANNEL_SMS:
				template_name = ch.get("sms_template")
				account_name = ch.get("sms_account")

			parent_doc = parent_docs_map.get(ch["parent"], {})
			planned_cnt = _planned_recipient_count(parent_doc, ch, planned_counts)

			channels_by_parent[ch["parent"]].append({
				"channel": ch["channel"],
				"status": ch["status"],
				"template": template_name,
				"account": account_name,
				"recipient_count": cint(ch.get("recipient_count")),
				"planned_recipient_count": planned_cnt,
				"sent_count": cint(ch.get("sent_count")),
				"delivered_count": cint(ch.get("delivered_count")),
				"failed_count": cint(ch.get("failed_count")),
			})

	for row in docs:
		row_channels = channels_by_parent.get(row["name"], [])
		row["channels"] = row_channels
		top_planned = _planned_recipient_count(row, counts=planned_counts)
		row["planned_recipient_count"] = top_planned
		stored_total = cint(row.get("total_recipients"))
		if row.get("status") in (STATUS_DRAFT, STATUS_SCHEDULED) and stored_total == 0:
			row["recipient_count"] = top_planned
		else:
			row["recipient_count"] = stored_total

	return {"rows": docs, "total": total}


AI_CALL_CHANNEL_KEY: str = "ai_call"


def _can_use_ai_calling() -> bool:
	"""True when the caller holds an ai_calling role (the app's own access rule).

	Raises:
		None. A missing ai_calling app or a denied caller returns False.
	"""
	try:
		from ai_calling.ai_calling.permissions import require_calling_access

		require_calling_access()
	except (ImportError, frappe.PermissionError):
		return False
	return True


@frappe.whitelist()
def get_available_channels() -> dict:
	"""Return the channels the current user can start a broadcast on.

	A messaging channel is offered when its app registered a
	`broadcast_channel_adapters` entry, the subscription includes that channel's
	product with bulk sending (e.g. WhatsApp only with the WhatsApp product), the
	user may create a Broadcast on it (read-only roles are not offered any), and
	an account that can send is connected.
	AI Call is offered when the ai_calling app registered a campaign adapter and
	the user holds an ai_calling role.

	Returns:
		dict: {"channels": [lowercase channel keys, e.g. "whatsapp", "ai_call"]}.

	Exceptions:
		None.

	Side effects:
		None (read-only; adapters are cached on `frappe.local`).
	"""
	from msuite_campaigns.campaign.services import relationships

	can_create = frappe.has_permission("Broadcast", "create")
	channels = [
		c.lower()
		for c in connected_channels()
		if can_create and broadcast_has_permission({"channels": [{"channel": c}]}, "create")
	]
	if relationships.get_adapters().get(AI_CALL_CHANNEL_KEY) and _can_use_ai_calling():
		channels.append(AI_CALL_CHANNEL_KEY)
	return {"channels": channels}


@frappe.whitelist()
def get_broadcast_metrics(
	date_range: str = "",
	date_from: str = "",
	date_to: str = "",
	channel: str = "",
) -> dict:
	"""Return aggregate KPI counts of permitted Broadcast documents, optionally by date range and channel.

	Params:
		date_range: Optional date range preset ('today', '7days', '30days', 'month', 'quarter', 'custom').
		date_from: Start date string when date_range is 'custom'.
		date_to: End date string when date_range is 'custom'.
		channel: Optional channel, as in `list_broadcasts`.

	Returns:
		dict: {
			"total": int,
			"draft": int,
			"scheduled": int,
			"inProgress": int,
			"paused": int,
			"completed": int,
			"failed": int,
			"cancelled": int,
		}.

	Exceptions:
		frappe.PermissionError: If current user lacks read permission on Broadcast.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", throw=True)

	filters = _channel_filters(channel)
	if date_range:
		filters.extend(_build_date_filters(date_range, date_from, date_to))

	rows = frappe.get_list(
		"Broadcast",
		filters=filters,
		fields=["status", {"COUNT": "name", "as": "count"}],
		group_by="status",
	)
	metrics = {
		"total": 0,
		"draft": 0,
		"scheduled": 0,
		"inProgress": 0,
		"paused": 0,
		"completed": 0,
		"failed": 0,
		"cancelled": 0,
	}

	for r in rows:
		st = r.get("status")
		cnt = cint(r.get("count"))
		metrics["total"] += cnt
		if st == STATUS_DRAFT:
			metrics["draft"] += cnt
		elif st == STATUS_SCHEDULED:
			metrics["scheduled"] += cnt
		elif st in (STATUS_QUEUED, STATUS_IN_PROGRESS):
			metrics["inProgress"] += cnt
		elif st == STATUS_PAUSED:
			metrics["paused"] += cnt
		elif st == STATUS_COMPLETED:
			metrics["completed"] += cnt
		elif st in (STATUS_FAILED, STATUS_PARTIALLY_FAILED):
			metrics["failed"] += cnt
		elif st == STATUS_CANCELLED:
			metrics["cancelled"] += cnt

	return metrics


@frappe.whitelist()
def get_broadcast(name: str) -> dict:
	"""Retrieve complete Broadcast document, filtered for permitted channels.

	Includes child channel rows, products, per-channel channel_metrics, and launch_error.

	Params:
		name: Broadcast document name.

	Returns:
		dict: Serialized Broadcast document dictionary.

	Exceptions:
		frappe.PermissionError: If current user lacks read permission on the Broadcast.
		frappe.DoesNotExistError: If document does not exist.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	doc = frappe.get_doc("Broadcast", name)
	doc_dict = doc.as_dict()

	user_channels = permitted_channels(frappe.session.user)
	doc_dict["channels"] = [ch for ch in doc_dict.get("channels", []) if ch.get("channel") in user_channels]

	if CHANNEL_WHATSAPP not in user_channels:
		doc_dict["products"] = []

	retrying_by_channel = count_retrying(name)
	planned_counts = fetch_planned_counts([doc_dict])

	for ch in doc_dict.get("channels", []):
		ch_name = ch.get("channel")
		ch["retrying_count"] = retrying_by_channel.get(ch_name, 0)
		try:
			from msuite_campaigns.broadcast import rollup
			ch["channel_metrics"] = rollup.channel_metrics(doc, ch_name)
		except Exception:
			ch["channel_metrics"] = {}

		ch["planned_recipient_count"] = _planned_recipient_count(doc_dict, ch, planned_counts)

	doc_dict["planned_recipient_count"] = _planned_recipient_count(doc_dict, counts=planned_counts)

	return doc_dict


def _sanitize_channel_row(ch: dict) -> dict:
	"""Sanitize child channel dict by enforcing writable field whitelist and zeroing counters.

	Params:
		ch: Dictionary of channel fields.

	Returns:
		dict: Sanitized channel row dictionary.

	Exceptions:
		None.

	Side effects:
		None.
	"""
	row = {k: ch[k] for k in WRITABLE_CHANNEL_FIELDS if k in ch}
	if row.get("channel") != CHANNEL_WHATSAPP:
		row["variable_type"] = ""
	row["status"] = STATUS_DRAFT
	row["recipient_count"] = 0
	row["sent_count"] = 0
	row["delivered_count"] = 0
	row["read_count"] = 0
	row["failed_count"] = 0
	row["bounced_count"] = 0
	row["opened_count"] = 0
	row["clicked_count"] = 0
	row["unsubscribed_count"] = 0
	row["retry_count"] = 0
	row["estimated_credits"] = 0
	row["actual_credits"] = 0
	row["launch_error"] = None
	return row


@frappe.whitelist(methods=["POST"])
def save_broadcast(
	doc: str,
	launch: int = 0,
	individual_rows: str = "[]",
	name: str = "",
) -> dict:
	"""Create or update a Broadcast document, optionally launching it.

	When name is passed, updates existing document (only permissible while status
	is Draft or Scheduled; throws ValidationError otherwise).

	Params:
		doc: JSON string of Broadcast fields and child tables.
		launch: 1 to launch immediately via hub.launch, 0 to save only.
		individual_rows: JSON string of recipient rows for Individual source.
		name: Optional Broadcast name to update in place.

	Returns:
		dict: {"name": str, "status": str, "results": dict}.

	Exceptions:
		frappe.PermissionError: If user lacks create or write permissions.
		frappe.ValidationError: If document validation fails or status is not Draft/Scheduled.

	Side effects:
		Inserts or updates rows in tabBroadcast and child tables; may enqueue dispatch.
	"""
	if not frappe.session.user or frappe.session.user == "Guest":
		frappe.throw(_("Authentication required."), frappe.PermissionError)

	data = _loads(doc, {})

	if name:
		frappe.has_permission("Broadcast", "write", doc=name, throw=True)
		b_doc = frappe.get_doc("Broadcast", name)
		if b_doc.status not in (STATUS_DRAFT, STATUS_SCHEDULED):
			frappe.throw(
				_("Cannot update broadcast with status '{0}'.").format(b_doc.status),
				frappe.ValidationError,
			)

		for field in WRITABLE_BROADCAST_FIELDS:
			if field in data:
				b_doc.set(field, data[field])

		if "channels" in data:
			stored_by_channel = {r.channel: r for r in (b_doc.channels or [])}
			new_channels = []
			for ch in data.get("channels", []):
				if not isinstance(ch, dict):
					continue
				ch_name = ch.get("channel")
				if ch_name in stored_by_channel:
					stored_row = stored_by_channel[ch_name]
					if stored_row.status in (STATUS_DRAFT, STATUS_SCHEDULED):
						for field in WRITABLE_CHANNEL_FIELDS:
							if field in ch:
								stored_row.set(field, ch[field])
						if stored_row.channel != CHANNEL_WHATSAPP:
							stored_row.variable_type = ""
						new_channels.append(stored_row)
					else:
						# Locked row: ignore payload values; keep stored row as is
						new_channels.append(stored_row)
				else:
					# New channel row: status Draft, counters 0
					new_channels.append(_sanitize_channel_row(ch))

			b_doc.set("channels", [])
			for item in new_channels:
				if isinstance(item, dict):
					b_doc.append("channels", item)
				else:
					item.parent = b_doc.name
					item.parenttype = b_doc.doctype
					item.parentfield = "channels"
					item.idx = len(b_doc.channels) + 1
					b_doc.channels.append(item)

		if "products" in data:
			b_doc.set("products", [])
			for prod in data["products"]:
				item_code = prod.get("item_code") if isinstance(prod, dict) else prod
				b_doc.append("products", {"item_code": item_code})

		frappe.has_permission("Broadcast", "write", doc=b_doc, throw=True)
		b_doc.save()
	else:
		b_doc = frappe.new_doc("Broadcast")
		b_doc.status = STATUS_DRAFT
		b_doc.total_recipients = 0
		b_doc.recipient_count = 0
		b_doc.sent_count = 0
		b_doc.delivered_count = 0
		b_doc.read_count = 0
		b_doc.failed_count = 0
		b_doc.launched_at = None
		b_doc.launch_error = None
		b_doc.legacy_doctype = None
		b_doc.legacy_name = None

		for field in WRITABLE_BROADCAST_FIELDS:
			if field in data:
				b_doc.set(field, data[field])

		b_doc.set("channels", [])
		for ch in data.get("channels", []):
			if isinstance(ch, dict):
				b_doc.append("channels", _sanitize_channel_row(ch))

		b_doc.set("products", [])
		for prod in data.get("products", []):
			item_code = prod.get("item_code") if isinstance(prod, dict) else prod
			b_doc.append("products", {"item_code": item_code})

		frappe.has_permission("Broadcast", "create", doc=b_doc, throw=True)
		b_doc.insert()

	results: dict[str, Any] = {}
	if cint(launch):
		parsed_rows = _loads(individual_rows, [])
		b_doc.check_ready_to_launch(parsed_rows)
		_check_send_times_not_past(b_doc)
		try:
			from msuite_campaigns.broadcast import hub
			results = hub.launch(b_doc.name, individual_rows=parsed_rows)
		except ImportError:
			from msuite_campaigns.broadcast import lifecycle
			results = lifecycle.launch(b_doc.name)

		b_doc.reload()

	return {"name": b_doc.name, "status": b_doc.status, "results": results}


@frappe.whitelist(methods=["POST"])
def launch_broadcast(name: str, individual_rows: str = "[]", allow_blank_variables: int = 0) -> dict:
	"""Launch a Broadcast via hub.launch or lifecycle.launch.

	Params:
		name: Broadcast document name.
		individual_rows: JSON string of individual recipient rows.
		allow_blank_variables: 1 to launch though some messages have an empty variable,
			after the person saw that warning.

	Returns:
		dict: Mapping of channel name to its resulting status string.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If Broadcast invariants or plan gates fail.

	Side effects:
		Updates Broadcast and channel statuses in the database; enqueues tasks.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	broadcast_doc = frappe.get_doc("Broadcast", name)
	parsed_rows = _loads(individual_rows, []) or _loads(broadcast_doc.get("individual_recipients"), [])
	broadcast_doc.check_ready_to_launch(parsed_rows, allow_blank_variables=bool(cint(allow_blank_variables)))
	_check_send_times_not_past(broadcast_doc)

	try:
		from msuite_campaigns.broadcast import hub
		raw_results = hub.launch(name, individual_rows=parsed_rows)
	except ImportError:
		from msuite_campaigns.broadcast import lifecycle
		raw_results = lifecycle.launch(name)

	results: dict[str, str] = {}
	for ch, val in (raw_results or {}).items():
		if isinstance(val, dict):
			results[ch] = val.get("status", STATUS_QUEUED)
		else:
			results[ch] = str(val)

	return results


@frappe.whitelist(methods=["POST"])
def pause_broadcast(name: str, channel: str = "") -> dict:
	"""Pause running channel rows on a Broadcast.

	Params:
		name: Broadcast document name.
		channel: Channel name or empty string to apply to all channels.

	Returns:
		dict: Mapping of channel name to new status.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If transition is illegal.

	Side effects:
		Updates Broadcast and channel row statuses in DB.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import hub

	target_channel = str(channel).strip() if channel and str(channel).strip() else None
	return hub.pause(name, channel=target_channel)


@frappe.whitelist(methods=["POST"])
def resume_broadcast(name: str, channel: str = "") -> dict:
	"""Resume paused channel rows on a Broadcast.

	Params:
		name: Broadcast document name.
		channel: Channel name or empty string to apply to all channels.

	Returns:
		dict: Mapping of channel name to new status.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If transition is illegal.

	Side effects:
		Updates Broadcast and channel row statuses in DB.
		Enqueues delivery jobs for resumed channels.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import hub

	target_channel = str(channel).strip() if channel and str(channel).strip() else None
	return hub.resume(name, channel=target_channel)


@frappe.whitelist(methods=["POST"])
def cancel_broadcast(name: str, channel: str = "") -> dict:
	"""Cancel non-terminal channel rows on a Broadcast.

	Params:
		name: Broadcast document name.
		channel: Channel name or empty string to apply to all channels.

	Returns:
		dict: Mapping of channel name to new status.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If transition is illegal.

	Side effects:
		Updates Broadcast and channel row statuses in DB.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import hub

	target_channel = str(channel).strip() if channel and str(channel).strip() else None
	return hub.cancel(name, channel=target_channel)


@frappe.whitelist(methods=["POST"])
def reschedule_broadcast(name: str, scheduled_time: str) -> dict:
	"""Move a scheduled broadcast to another send time.

	Only channels still waiting (Scheduled) move; their recipients are already
	set, so nothing else changes. With a time per channel, every waiting channel
	moves to the new time.

	Params:
		name: Broadcast document name.
		scheduled_time: New send time, in the site's time zone.

	Returns:
		dict: {"scheduled_time": new time} as saved.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If no channel is waiting, or the time is not in the future.

	Side effects:
		Updates the Broadcast's and its waiting channel rows' scheduled times.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	doc = frappe.get_doc("Broadcast", name, for_update=True)
	waiting = [row for row in doc.channels or [] if row.status == STATUS_SCHEDULED]
	if not waiting:
		frappe.throw(_("Only a scheduled broadcast can be rescheduled."))

	new_time = to_site_datetime(scheduled_time)
	if not new_time or new_time <= now_datetime():
		frappe.throw(_("Pick a time in the future."))

	if doc.schedule_mode == SCHEDULE_PER_CHANNEL:
		for row in waiting:
			row.scheduled_time = new_time
	doc.scheduled_time = new_time
	doc.save()
	return {"scheduled_time": doc.scheduled_time}


@frappe.whitelist(methods=["POST"])
def retry_failed_broadcast(name: str, channel: str = "") -> dict:
	"""Retry Failed or Partially Failed channel rows on a Broadcast.

	Params:
		name: Broadcast document name.
		channel: Channel name or empty string to apply to all channels.

	Returns:
		dict: Mapping of channel name to new status.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If transition is illegal.

	Side effects:
		Updates Broadcast, channel rows, and recipient rows in DB.
		Enqueues delivery jobs for retried channels.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import hub

	target_channel = str(channel).strip() if channel and str(channel).strip() else None
	return hub.retry(name, channel=target_channel)


@frappe.whitelist(methods=["POST"])
def retry_broadcast_recipient(name: str, recipient: str) -> dict:
	"""Send one failed recipient of a Broadcast again.

	Params:
		name: Broadcast document name.
		recipient: Name of the recipient's Channel Message.

	Returns:
		dict: Mapping of the recipient's channel to its new status.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.ValidationError: If the recipient cannot be sent again now.

	Side effects:
		Updates the recipient, channel and Broadcast status; enqueues delivery.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import hub

	return hub.retry_recipient(name, recipient)


@frappe.whitelist(methods=["POST"])
def get_retry_result(name: str, recipient: str) -> dict:
	"""Return how the retry of one recipient went. The report asks this after Retry.

	A WhatsApp message that was not sent within RETRY_WAIT_SECONDS goes back to Failed.

	Params:
		name: Broadcast document name.
		recipient: Name of the recipient's Channel Message.

	Returns:
		dict: status, failure_label, failure_reason, error_code and is_retryable.

	Exceptions:
		frappe.PermissionError: If user lacks write permission on Broadcast.
		frappe.DoesNotExistError: If the recipient is not on this Broadcast.

	Side effects:
		See `quick_retry.get_result`.
	"""
	frappe.has_permission("Broadcast", "write", doc=name, throw=True)
	from msuite_campaigns.broadcast import quick_retry

	return _with_failure_labels([quick_retry.get_result(name, recipient)])[0]


@frappe.whitelist(methods=["POST"])
def delete_broadcasts(names: str, unlink: int | str = 0) -> dict:
	"""Delete multiple Broadcast documents in batch, returning per-item outcomes.

	Requires delete permission per document, refuses deletion of Queued or In Progress
	broadcasts, and caps the input size to MAX_BULK_DELETE_LIMIT.

	Params:
		names: JSON string of Broadcast document names.
		unlink: When truthy, first clear the reference to each broadcast on
			records that point at it (such as Channel Message), so they are
			kept but no longer block the delete.

	Returns:
		dict: {"deleted": list[str], "failed": list[dict]}. A failure caused
		by linked records carries "linked": True, so the caller can offer to
		unlink them.

	Exceptions:
		frappe.PermissionError: If user is Guest.
		frappe.ValidationError: If input list exceeds MAX_BULK_DELETE_LIMIT.

	Side effects:
		Deletes tabBroadcast records and cascading recipients from database.
	"""
	if not frappe.session.user or frappe.session.user == "Guest":
		frappe.throw(_("Authentication required."), frappe.PermissionError)

	name_list = _loads(names, [])
	if not isinstance(name_list, list):
		name_list = [names]

	if len(name_list) > MAX_BULK_DELETE_LIMIT:
		frappe.throw(
			_("Cannot delete more than {0} broadcasts at once.").format(MAX_BULK_DELETE_LIMIT),
			frappe.ValidationError,
		)

	deleted: list[str] = []
	failed: list[dict[str, str]] = []

	for item in name_list:
		if not item or not isinstance(item, str):
			continue
		b_name = item.strip()
		if not frappe.db.exists("Broadcast", b_name):
			failed.append({"name": b_name, "reason": "Not found"})
			continue

		if not frappe.has_permission("Broadcast", "delete", doc=b_name):
			failed.append({"name": b_name, "reason": "Permission denied"})
			continue

		status = frappe.db.get_value("Broadcast", b_name, "status")
		if status in (STATUS_QUEUED, STATUS_IN_PROGRESS):
			failed.append({
				"name": b_name,
				"reason": f"Cannot delete broadcast in status '{status}'.",
			})
			continue

		# on_trash removes the recipients first: a failed delete must not leave them gone
		savepoint = f"delete_broadcast_{len(deleted) + len(failed)}"
		frappe.db.savepoint(savepoint)
		try:
			if cint(unlink):
				unlink_broadcast_references(b_name)
			frappe.delete_doc("Broadcast", b_name, ignore_permissions=True)
			deleted.append(b_name)
		except Exception as e:
			frappe.db.rollback(save_point=savepoint)
			frappe.clear_messages()
			failure = {"name": b_name, "reason": frappe.utils.strip_html(str(e))[:200]}
			if isinstance(e, frappe.LinkExistsError):
				failure["linked"] = True
			failed.append(failure)

	return {"deleted": deleted, "failed": failed}


def unlink_broadcast_references(name: str) -> None:
	"""Clear every reference to a broadcast held by a record of another doctype.

	Records that point at the broadcast, through a Link field (such as a
	Channel Message's broadcast) or a reference pair (its reference_doctype
	and reference_name), are kept; only the reference is cleared, so the
	broadcast can be deleted. Its messages that are in no conversation are deleted
	first, because without the reference nothing would find them again.

	Params:
		name: Broadcast document name.

	Side effects:
		Deletes the broadcast's unsent messages. Sets the reference fields to NULL on
		the linked records.
	"""
	delete_unsent_recipients(name)

	from frappe.model.dynamic_links import get_dynamic_link_map
	from frappe.model.rename_doc import get_link_fields

	for field in get_link_fields("Broadcast"):
		if field.get("issingle"):
			continue
		table = frappe.qb.DocType(field["parent"])
		(
			frappe.qb.update(table)
			.set(table[field["fieldname"]], None)
			.where(table[field["fieldname"]] == name)
		).run()

	for df in get_dynamic_link_map().get("Broadcast", []):
		meta = frappe.get_meta(df.parent)
		if meta.issingle or meta.istable:
			continue
		table = frappe.qb.DocType(df.parent)
		(
			frappe.qb.update(table)
			.set(table[df.options], None)
			.set(table[df.fieldname], None)
			.where(table[df.options] == "Broadcast")
			.where(table[df.fieldname] == name)
		).run()


@frappe.whitelist()
def get_broadcast_progress(name: str) -> dict:
	"""Return per-channel progress counters without recipient table scans.

	Params:
		name: Broadcast document name.

	Returns:
		dict: {
			channel: {
				"status": str,
				"recipient_count": int,
				"sent_count": int,
				"delivered_count": int,
				"read_count": int,
				"failed_count": int,
				"percent_sent": float,
			}
		}.

	Exceptions:
		frappe.PermissionError: If user lacks read permission on Broadcast.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	user_channels = permitted_channels(frappe.session.user)

	channel_rows = frappe.get_all(
		"Broadcast Channel",
		filters={"parent": name},
		fields=[
			"channel",
			"status",
			"recipient_count",
			"sent_count",
			"delivered_count",
			"read_count",
			"failed_count",
		],
	)

	retrying_by_channel = count_retrying(name)

	progress: dict[str, dict[str, Any]] = {}
	for row in channel_rows:
		if row.channel not in user_channels:
			continue
		rec_count = cint(row.recipient_count)
		sent_count = cint(row.sent_count)
		pct = round((sent_count / rec_count) * 100, 2) if rec_count > 0 else 0.0

		progress[row.channel] = {
			"status": row.status,
			"recipient_count": rec_count,
			"sent_count": sent_count,
			"delivered_count": cint(row.delivered_count),
			"read_count": cint(row.read_count),
			"failed_count": cint(row.failed_count),
			"retrying_count": retrying_by_channel.get(row.channel, 0),
			"percent_sent": pct,
		}

	return progress


# The report's Sent, Delivered and Opened numbers, as recipient filters. They
# count what the tiles count (see counters.py); any other value is a status.
_SENT_STATUSES = ["Sent", "Delivered", "Read", "Bounced", "Unsubscribed"]


def _recipient_status_filters(status: str, channel: str = "") -> list[list[Any]]:
	# Email has no Read status: its "Read" means opened
	if status == "Opened" or (status == "Read" and channel == "Email"):
		return [["opened_at", "is", "set"]]
	if status == "Clicked":
		return [["clicked_at", "is", "set"]]
	if status == "Sent":
		return [["status", "in", _SENT_STATUSES], ["sent_at", "is", "set"]]
	if status == "Delivered":
		return [["status", "in", ["Delivered", "Read"]]]
	# The Unsubscribed tile counts those who unsubscribed after it was sent
	if status == "Unsubscribed":
		return [["status", "=", status], ["sent_at", "is", "set"]]
	return [["status", "=", status]]


@frappe.whitelist()
def get_broadcast_recipients(
	name: str,
	channel: str = "",
	status: str = "",
	search: str = "",
	start: int = 0,
	length: int = 50,
	export: int = 0,
	by_person: int = 0,
) -> dict:
	"""Fetch recipient rows for a Broadcast with search, filtering, and export.

	The rows are Channel Messages, which the Campaign, Email, WhatsApp and SMS roles
	cannot read. So this checks the Broadcast instead, and returns only the rows of the
	channels that the user may see.

	Params:
		name: Broadcast document name.
		channel: Optional channel filter.
		status: Optional recipient status filter.
		search: Optional search matching address or recipient name.
		start: 0-indexed pagination offset.
		length: Page size, capped at MAX_PAGE_LENGTH.
		export: 1 to export up to EXPORT_LIMIT rows with truncation flag.
		by_person: 1 for one row per person instead of one per message. A page and the total then
			count people. Not used by an export.

	Returns:
		dict: {"rows": list[dict], "total": int, ["truncated": bool]}. By person, each row is
			{"name", "recipient_name", "messages"}: their messages, at most one per channel and address,
			and "no_retry" holds the channels whose failed messages cannot be sent again.

	Exceptions:
		frappe.PermissionError: If user lacks read permissions.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)

	user_channels = permitted_channels(frappe.session.user)
	target_channel = str(channel).strip() if channel and str(channel).strip() else ""

	if not user_channels or (target_channel and target_channel not in user_channels):
		return {"rows": [], "total": 0}

	filters: list[Any] = [
		["broadcast", "=", name],
		["channel", "in", [target_channel] if target_channel else sorted(user_channels)],
	]
	if status and str(status).strip():
		filters.extend(_recipient_status_filters(str(status).strip(), target_channel))

	b_doc = frappe.get_doc("Broadcast", name)
	or_filters: list[Any] = []
	search_term = str(search).strip() if search else ""
	if search_term:
		term = f"%{search_term}%"
		if can_read_all_values():
			or_filters = [["address", "like", term], ["recipient_name", "like", term]]
		else:
			matched_names = _visible_name_matches(b_doc, [*filters, ["recipient_name", "like", term]])
			or_filters = (
				[["address", "like", term], ["name", "in", matched_names]]
				if matched_names
				else [["address", "like", term]]
			)

	fields = [
		"name",
		"broadcast",
		"channel",
		"address",
		"recipient_name",
		"status",
		"error_code",
		"failure_reason",
		"is_retryable",
		"retry_count",
		"provider_message_id",
		"sent_at",
		"delivered_at",
		"read_at",
		"opened_at",
		"clicked_at",
		"segments",
		"credits",
		"source_contact",
		"recipient_data",
		"filled_from",
	]

	if cint(export):
		rows = get_recipients(filters, fields, or_filters, limit=EXPORT_LIMIT + 1)
		truncated = len(rows) > EXPORT_LIMIT
		if truncated:
			rows = rows[:EXPORT_LIMIT]
		hide_unreadable_values(b_doc, rows)
		return {"rows": _with_failure_labels(rows), "total": len(rows), "truncated": truncated}

	start = max(0, cint(start))
	length = cint(length) if cint(length) > 0 else 50
	length = min(length, MAX_PAGE_LENGTH)

	if cint(by_person):
		return _recipients_by_person(b_doc, filters, or_filters, fields, start, length)

	if target_channel and not status and not search:
		ch_count = frappe.db.get_value(
			"Broadcast Channel",
			{"parent": name, "channel": target_channel},
			"recipient_count",
		)
		total = cint(ch_count)
	else:
		total = count_recipients(filters, or_filters)

	if total == 0 or start >= total:
		return {"rows": [], "total": total}

	# In name order, not by creation: a send changes creation, and rows would move between pages
	rows = get_recipients(filters, fields, or_filters, start=start, limit=length)
	hide_unreadable_values(b_doc, rows)
	return {"rows": _with_failure_labels(rows), "total": total}


def _recipients_by_person(
	b_doc: Any, filters: list, or_filters: list, fields: list[str], start: int, length: int
) -> dict:
	"""Return one page of `get_broadcast_recipients` with one row per person.

	The Recipient List tells which messages went to the same person, so a user who cannot read it
	gets one row per message.
	"""
	from msuite_campaigns.broadcast.marketing_limit import can_retry
	from msuite_campaigns.broadcast.people import get_people

	recipient_list = b_doc.recipient_list if b_doc.recipient_source == "Recipient List" else None
	if recipient_list and not (
		frappe.db.exists("Recipient List", recipient_list)
		and frappe.has_permission("Recipient List", "read", doc=recipient_list)
	):
		recipient_list = None

	people, total = get_people(recipient_list, filters, or_filters, start, length)
	names = [name for messages in people for name in messages]
	rows = get_recipients([["name", "in", names]], fields) if names else []
	hide_unreadable_values(b_doc, rows)
	by_name = {row["name"]: row for row in _with_failure_labels(rows)}
	result = []
	for messages in people:
		found = [by_name[name] for name in messages if name in by_name]
		if found:
			recipient_name = next((row["recipient_name"] for row in found if row.get("recipient_name")), "")
			result.append({"name": found[0]["name"], "recipient_name": recipient_name, "messages": found})
	no_retry = [row.channel for row in b_doc.channels if not can_retry(row)]
	return {"rows": result, "total": total, "no_retry": no_retry}


def _visible_name_matches(b_doc: Any, filters: list) -> list[str]:
	"""Return the recipients matching `filters` whose recipient_name the session user may read.

	Reads every match, RECIPIENT_READ_BATCH at a time, so none is missed in a large broadcast.
	"""
	matched: list[str] = []
	last_name = ""
	while True:
		batch = get_recipients(
			[*filters, ["name", ">", last_name]],
			["name", "channel", "address", "recipient_name", "filled_from"],
			limit=RECIPIENT_READ_BATCH,
		)
		if not batch:
			return matched
		last_name = batch[-1]["name"]
		hide_unreadable_values(b_doc, batch)
		matched.extend(row["name"] for row in batch if row.get("recipient_name"))


def _with_failure_labels(rows: list[dict]) -> list[dict]:
	"""Add `failure_label`, a plain-language reason, beside each raw `failure_reason`."""
	from msuite_campaigns.broadcast.failure_reasons import failure_label

	for row in rows:
		has_failure = row.get("failure_reason") or row.get("error_code")
		row["failure_label"] = failure_label(row.get("failure_reason"), row.get("error_code")) if has_failure else ""
	return rows


def _email_adapter_call(key: str, *args) -> Any:
	from msuite_campaigns.broadcast.adapters import get_channel_adapter

	fn = (get_channel_adapter("Email") or {}).get(key)
	if not callable(fn):
		frappe.throw(_("Email preview is not available."))
	return fn(*args)


def _whatsapp_message_problem(b_doc: Any) -> str:
	"""What is wrong with the WhatsApp message's own options, such as an empty coupon code, or ""."""
	from msuite_campaigns.broadcast.adapters import get_channel_adapter

	check = (get_channel_adapter(CHANNEL_WHATSAPP) or {}).get("check_message")
	row = b_doc._draft_row(CHANNEL_WHATSAPP, "whatsapp_template")
	if not (row and callable(check)):
		return ""
	try:
		check(b_doc, row)
	except frappe.ValidationError as exc:
		frappe.clear_messages()
		return str(exc)
	return ""


@frappe.whitelist()
def launch_warnings(doc: str, individual_rows: str = "[]") -> dict:
	"""What the launch check would warn about, for the confirm box, before anything is saved.

	Params:
		doc: Broadcast as JSON: the form's current content, saved or not.
		individual_rows: JSON list of {address, recipient_name} when the source is Individual.

	Returns:
		dict: {"template_problem": why the launch would be refused because of its WhatsApp
			template, its settings or a variable without a value, or "", "blank_variables": the warning text, or "", "recent_marketing": who
			got a WhatsApp marketing template in the last day, as text, or ""}
	"""
	from msuite_campaigns.broadcast import template_check
	from msuite_campaigns.broadcast.whatsapp_template_switch import template_problem

	frappe.has_permission("Broadcast", "read", throw=True)
	data = _loads(doc, {})
	data["doctype"] = "Broadcast"
	b_doc = frappe.get_doc(data)
	if b_doc.recipient_source == "Recipient List" and b_doc.recipient_list:
		frappe.has_permission("Recipient List", "read", doc=b_doc.recipient_list, throw=True)
	b_doc._compile_template_variables()
	people = _loads(individual_rows, [])
	blank_variables = ""
	try:
		b_doc.check_variables_filled(people)
	except template_check.BlankTemplateVariables as exc:
		frappe.clear_messages()
		blank_variables = str(exc)
	recent_marketing = ""
	if CHANNEL_WHATSAPP in permitted_channels(frappe.session.user):
		recent_marketing = b_doc.recent_marketing_warning(people)
	problem = (
		next(filter(None, map(template_problem, b_doc.channels)), "")
		or _whatsapp_message_problem(b_doc)
		or b_doc.unfilled_whatsapp_problem(people)
	)
	return {
		"template_problem": problem,
		"blank_variables": blank_variables,
		"recent_marketing": recent_marketing,
	}


@frappe.whitelist()
def preview_email(doc: str, individual_rows: str = "[]", sample: int = 0) -> dict:
	"""Render a broadcast's email for one sample recipient, before launch.

	The broadcast may be unsaved: `doc` is the form's current content. Samples are
	the recipients the Email channel would reach; `sample` picks one of them
	(wrapping around), so the form can step through them.

	Params:
		doc: Broadcast as JSON (title, recipient_source, recipient_list,
			reference_doctype, template_variable_map, channels...).
		individual_rows: JSON list of {address, recipient_name} when the source is Individual.
		sample: Index of the sample recipient.

	Returns:
		dict: subject, html, to, recipient_name, from_email, from_name,
			sample (index shown), total (number of samples), unfilled (the variables that are
			empty for this recipient) and as_written (those of them that show as `{{ name }}`).

	Raises:
		frappe.PermissionError: If the user cannot read Broadcasts or the Recipient List.
		frappe.ValidationError: If there is no Email channel or no template.
	"""
	frappe.has_permission("Broadcast", "read", throw=True)
	data = _loads(doc, {})
	data["doctype"] = "Broadcast"
	b_doc = frappe.get_doc(data)
	b_doc._compile_template_variables()
	row = next((r for r in b_doc.channels or [] if r.channel == "Email"), None)
	if not row:
		frappe.throw(_("Turn on the Email channel to preview it."))

	samples: list[dict] = []
	# people the email does not go to, by reason: the preview counts only the others
	skipped: dict[str, int] = {}
	if b_doc.recipient_source == "Recipient List" and b_doc.recipient_list:
		frappe.has_permission("Recipient List", "read", doc=b_doc.recipient_list, throw=True)
		rec_list = frappe.get_doc("Recipient List", b_doc.recipient_list)
		samples = [
			{"address": c["email"], "recipient_name": c["full_name"], "recipient_data": c["recipient_data"]}
			for c in rec_list.contacts_for("Email")
		]
		skipped = rec_list.rejection_breakdown("Email")
	elif b_doc.recipient_source == "Individual":
		for r in rows_for_channel("Email", [c.channel for c in b_doc.channels], _loads(individual_rows, [])):
			address = (r.get("address") or r.get("email") or "").strip()
			if address and validate_email_address(address, throw=False):
				samples.append({"address": address, "recipient_name": r.get("recipient_name") or ""})
			else:
				reason = "Not an email address" if address and "@" not in address else "Invalid email address"
				skipped[reason] = skipped.get(reason, 0) + 1

	total = len(samples)
	index = cint(sample) % total if total else 0
	recipient = samples[index] if total else {"address": "", "recipient_name": ""}

	from msuite_campaigns.broadcast import template_check
	from msuite_campaigns.broadcast.record_fields import fill_from_records, fill_names

	# the same values the email gets at launch, read from the recipient's record
	fill_from_records(b_doc, "Email", [recipient], check_permissions=True)
	fill_names("Email", [recipient], check_permissions=True)

	# the same rule as the launch warning: a variable used without a default and empty here
	required = template_check.required_variables(row.email_template, row.subject_override)
	required.discard("email_address")
	unfilled = list(template_check.empty_variables(required, template_check.variable_mapping(row), [recipient]))
	email = _email_adapter_call("preview", b_doc, row, recipient)
	return {
		**email,
		"sample": index,
		"total": total,
		"skipped": skipped,
		"unfilled": unfilled,
		"as_written": template_check.shown_as_written(unfilled, email.get("subject"), email.get("html")),
	}


@frappe.whitelist()
def preview_whatsapp(doc: str, individual_rows: str = "[]", sample: int = 0) -> dict:
	"""Show a broadcast's WhatsApp message for one sample recipient, before launch.

	The WhatsApp counterpart of `preview_email`: the broadcast may be unsaved, the samples are
	the people the WhatsApp channel would reach, and `sample` picks one of them (wrapping around).

	Params:
		doc: Broadcast as JSON (the form's current content).
		individual_rows: JSON list of {address, recipient_name} when the source is Individual.
		sample: Index of the sample recipient.

	Returns:
		dict: what the WhatsApp adapter's `preview` gives (template_name, header_type, header,
			body, footer, buttons, to, recipient_name, unfilled), with sample, total and skipped.

	Raises:
		frappe.PermissionError: If the user cannot read Broadcasts, the Recipient List or the template.
		frappe.ValidationError: If there is no WhatsApp channel, no template, or WhatsApp is not installed.
	"""
	from msuite_campaigns.broadcast.adapters import get_channel_adapter
	from msuite_campaigns.broadcast.record_fields import fill_from_records, fill_names
	from msuite_core.services.validation import phone as phone_validator

	frappe.has_permission("Broadcast", "read", throw=True)
	data = _loads(doc, {})
	data["doctype"] = "Broadcast"
	b_doc = frappe.get_doc(data)
	b_doc._compile_template_variables()
	row = next((r for r in b_doc.channels or [] if r.channel == "WhatsApp"), None)
	if not row:
		frappe.throw(_("Turn on the WhatsApp channel to preview it."))
	preview = (get_channel_adapter("WhatsApp") or {}).get("preview")
	if not callable(preview):
		frappe.throw(_("WhatsApp preview is not available."))

	samples: list[dict] = []
	# people the message does not go to, by reason: the preview counts only the others
	skipped: dict[str, int] = {}
	if b_doc.recipient_source == "Recipient List" and b_doc.recipient_list:
		frappe.has_permission("Recipient List", "read", doc=b_doc.recipient_list, throw=True)
		rec_list = frappe.get_doc("Recipient List", b_doc.recipient_list)
		samples = [
			{"address": c["phone_e164"], "recipient_name": c["full_name"], "recipient_data": c["recipient_data"]}
			for c in rec_list.contacts_for("WhatsApp")
		]
		skipped = rec_list.rejection_breakdown("WhatsApp")
	elif b_doc.recipient_source == "Individual":
		region = phone_validator.get_system_default_region()
		for r in rows_for_channel("WhatsApp", [c.channel for c in b_doc.channels], _loads(individual_rows, [])):
			parsed = phone_validator.normalize(str(r.get("address") or "").strip(), region)
			if parsed.get("e164") and parsed.get("status") == phone_validator.VALID:
				samples.append({"address": parsed["e164"], "recipient_name": r.get("recipient_name") or ""})
			else:
				skipped["Invalid phone number"] = skipped.get("Invalid phone number", 0) + 1

	total = len(samples)
	index = cint(sample) % total if total else 0
	recipient = samples[index] if total else {"address": "", "recipient_name": ""}

	# the same values the message gets at launch, read from the recipient's record
	fill_from_records(b_doc, "WhatsApp", [recipient], check_permissions=True)
	fill_names("WhatsApp", [recipient], check_permissions=True)
	return {**preview(b_doc, row, recipient), "sample": index, "total": total, "skipped": skipped}


@frappe.whitelist()
def get_broadcast_skipped(name: str) -> dict:
	"""The people a launched Broadcast left out, and why.

	Two kinds: those its channels dropped from the list at launch (no address,
	invalid, duplicate, unsubscribed on the list), kept on each channel row, and
	those skipped when it was sent because they had already unsubscribed.

	Params:
		name: Broadcast document name.

	Returns:
		dict: {"total": int, "by_reason": {reason: count}, "rows": [{"name", "address",
			"reason", "channel"}]}; rows hold at most the first 1000 per channel.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	user_channels = permitted_channels(frappe.session.user)
	b_doc = frappe.get_doc("Broadcast", name)

	rows: list[dict] = []
	already_rows: list[dict] = []
	by_reason: dict[str, int] = {}
	for ch in b_doc.channels or []:
		if ch.channel not in user_channels:
			continue
		for skipped in _loads(ch.get("skipped_contacts"), []):
			rows.append({**skipped, "channel": ch.channel})
		already = get_recipients(
			{"broadcast": name, "channel": ch.channel, "status": "Unsubscribed", "sent_at": ["is", "not set"]},
			["name", "channel", "address", "recipient_name", "recipient_data", "filled_from"],
			limit=1000,
		)
		already_rows.extend(already)

	if already_rows:
		hide_unreadable_values(b_doc, already_rows)
		rows += [
			{
				"name": r.get("recipient_name") or "",
				"address": r.get("address"),
				"reason": "Already unsubscribed",
				"channel": r.get("channel"),
			}
			for r in already_rows
		]
	for row in rows:
		by_reason[row["reason"]] = by_reason.get(row["reason"], 0) + 1
	return {"total": len(rows), "by_reason": by_reason, "rows": rows}


@frappe.whitelist()
def get_sent_email(name: str, recipient: str) -> dict:
	"""Show the email one recipient of a launched broadcast got, and how it went.

	Uses the copy kept when it was sent, made safe to view (no open pixel, real
	link addresses, inert unsubscribe link). When no copy was kept it is rebuilt
	from the template, which may have changed since: `rebuilt` says so. When
	the recipient contains values from CRM records or fields the user cannot
	read, returns `hidden: True` without calling the email adapter.

	Params:
		name: Broadcast name.
		recipient: Name of the recipient's Channel Message.

	Returns:
		dict: subject, html, to, from_email, from_name, rebuilt, hidden, and the
			delivery steps: status, sent_at, delivered_at, opened_at, clicked_at,
			failure_reason, failure_label.

	Raises:
		frappe.PermissionError: If the user cannot read the Broadcast or lacks Email channel access.
		frappe.DoesNotExistError: If the recipient is not on this broadcast's Email channel.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	if CHANNEL_EMAIL not in permitted_channels(frappe.session.user):
		frappe.throw(_("You do not have permission to view sent emails."), frappe.PermissionError)
	row = get_recipient(
		{"name": recipient, "broadcast": name, "channel": "Email"},
		[
			"name", "channel", "address", "recipient_name", "recipient_data", "filled_from",
			"status", "provider_message_id", "sent_at", "delivered_at", "opened_at",
			"clicked_at", "failure_reason", "error_code",
		],
	)
	if not row:
		frappe.throw(_("Recipient not found on this broadcast."), frappe.DoesNotExistError)

	from msuite_campaigns.broadcast.failure_reasons import failure_label
	b_doc = frappe.get_doc("Broadcast", name)
	row_copy = dict(row)
	hidden = bool(hide_unreadable_values(b_doc, [row_copy]))
	status_fields = {
		"status": row.status,
		"sent_at": row.sent_at,
		"delivered_at": row.delivered_at,
		"opened_at": row.opened_at,
		"clicked_at": row.clicked_at,
		"failure_reason": row.failure_reason,
		"failure_label": failure_label(row.failure_reason, row.error_code) if row.failure_reason else "",
	}
	if hidden:
		return {
			"subject": "",
			"html": "",
			"to": row.address,
			"from_email": "",
			"from_name": "",
			"rebuilt": False,
			"hidden": True,
			**status_fields,
		}

	row.pop("filled_from", None)
	channel_row = next((r for r in b_doc.channels or [] if r.channel == "Email"), None)
	email = _email_adapter_call("sent_copy", b_doc, channel_row, row)
	rebuilt = email is None
	if rebuilt:
		email = _email_adapter_call("preview", b_doc, channel_row, row)

	return {
		**email,
		"rebuilt": rebuilt,
		"hidden": False,
		**status_fields,
	}


@frappe.whitelist()
def email_template_variables(template: str, subject_override: str = "") -> dict:
	"""The variables an Email Template's subject and body use, for the broadcast form.

	Variables the Email channel fills for every recipient (first_name,
	recipient_name, email_address) are left out: nothing has to fill them.

	Params:
		template: Email Template name.
		subject_override: The channel's subject, used instead of the template's.

	Returns:
		dict: {"variables": names in alphabetical order, "required": those of them used
			at least once without a default, such as {{ company or 'your team' }}}.

	Exceptions:
		frappe.PermissionError: If user cannot read the Email Template.
	"""
	from msuite_campaigns.broadcast import template_check

	if not template:
		return {"variables": [], "required": []}
	frappe.has_permission("Email Template", "read", doc=template, throw=True)
	used = template_check.template_variables(template, subject_override) - template_check.BUILTIN_VARIABLES
	required = template_check.required_variables(template, subject_override) & used
	return {"variables": sorted(used), "required": sorted(required)}


@frappe.whitelist()
def whatsapp_template_variables(template: str) -> dict:
	"""The variables a WhatsApp Template's message uses, for the broadcast form.

	Params:
		template: WhatsApp Templates name.

	Returns:
		dict: {"variables": [{"variable", "field"}] in the order of the message, "field" being
			the one the template maps the variable to or "", and "value" too when the template
			fills it with fixed text, "reference_doctype": the DocType
			those fields belong to, or ""}. No variables without the msuite_whatsapp app.

	Exceptions:
		frappe.PermissionError: If user cannot read the WhatsApp Template.
	"""
	if not template or "msuite_whatsapp" not in frappe.get_installed_apps():
		return {"variables": [], "reference_doctype": ""}
	from msuite_campaigns.broadcast.template_fixed_values import get_fixed_values
	from msuite_whatsapp.services.templates.template_variables import get_template_rows

	doc = frappe.get_doc("WhatsApp Templates", template)
	doc.check_permission("read")
	fixed = get_fixed_values(doc)
	return {
		"variables": [
			{
				"variable": row["variable_name"],
				"field": row["source_field"],
				**({"value": fixed[row["variable_name"]]} if row["variable_name"] in fixed else {}),
			}
			for row in get_template_rows(doc)
		],
		"reference_doctype": doc.for_doctype or "",
	}


@frappe.whitelist()
@frappe.validate_and_sanitize_search_inputs
def sending_email_accounts(
	doctype: str, txt: str, searchfield: str, start: int, page_len: int, filters: dict | None = None
) -> list[list[str]]:
	"""Search query for a broadcast's "Send from": only accounts that can send.

	Mailboxes connected through MSuite are included, although their outgoing
	email is off (see `sending_accounts`). Each result carries the account's
	address, which the picker shows under the name.

	Params:
		doctype: Always "Email Account" (set by search_link).
		txt: Text typed in the picker; matched against name and address.
		searchfield: Unused; required by the search query signature.
		start: Offset of the first result.
		page_len: Number of results.
		filters: Unused; required by the search query signature.

	Returns:
		list[list[str]]: Rows of [account name, email address].
	"""
	from msuite_campaigns.broadcast.adapters import get_channel_adapter

	if not get_channel_adapter(CHANNEL_EMAIL):
		return []

	term = f"%{txt or ''}%"
	return frappe.get_list(
		"Email Account",
		filters={"name": ["in", sending_accounts(CHANNEL_EMAIL)]},
		or_filters=[["name", "like", term], ["email_id", "like", term]],
		fields=["name", "email_id"],
		order_by="name asc",
		start=cint(start),
		page_length=cint(page_len),
		as_list=True,
	)


@frappe.whitelist()
def get_broadcast_draft_recipients(
	name: str,
	search: str = "",
	start: int = 0,
	page_length: int = DEFAULT_DRAFT_PAGE_LENGTH,
	channel: str = "",
) -> dict:
	"""Fetch preview recipient rows from the linked Recipient List for a Draft/Scheduled broadcast.

	Requires read permission on both the Broadcast and the linked Recipient List.
	Only returns records while the Broadcast is in Draft or Scheduled status.
	Address defaults to phone_e164 or email_normalized (or channel-appropriate contact address).

	Params:
		name: Broadcast document name.
		search: Optional search term matching recipient full name or address.
		start: 0-indexed pagination offset.
		page_length: Number of rows to return, clamped to MAX_DRAFT_PAGE_LENGTH.
		channel: Optional channel filter string (e.g. 'Email', 'WhatsApp') to prioritize channel-specific address.

	Returns:
		dict: {"rows": [{"recipient_name": str, "address": str}], "total": int}.

	Exceptions:
		frappe.PermissionError: If user lacks read permission on Broadcast or Recipient List.
		frappe.DoesNotExistError: If target Broadcast document does not exist.

	Side effects:
		Queries the database.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	b_doc = frappe.get_doc("Broadcast", name)

	if b_doc.status not in (STATUS_DRAFT, STATUS_SCHEDULED):
		return {"rows": [], "total": 0}

	if b_doc.recipient_source != "Recipient List" or not b_doc.recipient_list:
		return {"rows": [], "total": 0}

	frappe.has_permission("Recipient List", "read", doc=b_doc.recipient_list, throw=True)

	if not frappe.db.exists("Recipient List", b_doc.recipient_list):
		return {"rows": [], "total": 0}

	start = max(0, cint(start))
	limit = cint(page_length) if cint(page_length) > 0 else DEFAULT_DRAFT_PAGE_LENGTH
	limit = min(limit, MAX_DRAFT_PAGE_LENGTH)

	base_conditions = [
		"parent = %(parent)s",
		"parenttype = 'Recipient List'",
		"parentfield = 'contacts'",
	]
	params: dict[str, Any] = {
		"parent": b_doc.recipient_list,
		"limit": limit,
		"offset": start,
	}

	search_term = str(search).strip() if search else ""
	if search_term:
		base_conditions.append(
			"(full_name LIKE %(search)s OR phone_e164 LIKE %(search)s OR raw_phone LIKE %(search)s OR email_normalized LIKE %(search)s OR raw_email LIKE %(search)s)"
		)
		params["search"] = f"%{search_term}%"

	where_clause = " AND ".join(base_conditions)

	total_res = frappe.db.sql(
		f"SELECT COUNT(*) FROM `tabRecipient Contact` WHERE {where_clause}",
		params,
	)
	total = cint(total_res[0][0]) if total_res else 0

	if total == 0 or start >= total:
		return {"rows": [], "total": total}

	raw_contacts = frappe.db.sql(
		f"""
		SELECT full_name, phone_e164, raw_phone, email_normalized, raw_email
		FROM `tabRecipient Contact`
		WHERE {where_clause}
		ORDER BY idx ASC, name ASC
		LIMIT %(limit)s OFFSET %(offset)s
		""",
		params,
		as_dict=True,
	)

	if channel:
		prefer_email = (channel == CHANNEL_EMAIL)
	else:
		prefer_email = bool(b_doc.channels) and all(ch.channel == CHANNEL_EMAIL for ch in b_doc.channels)

	rows = []
	for c in raw_contacts:
		rec_name = c.get("full_name") or ""
		if prefer_email:
			addr = c.get("email_normalized") or c.get("raw_email") or c.get("phone_e164") or c.get("raw_phone") or ""
		else:
			addr = c.get("phone_e164") or c.get("raw_phone") or c.get("email_normalized") or c.get("raw_email") or ""
		rows.append({
			"recipient_name": rec_name,
			"address": addr,
		})

	return {"rows": rows, "total": total}


def _check_send_times_not_past(doc: Any) -> None:
	"""Refuse a launch whose set send time has already passed.

	A past time would otherwise count as "now" and send at once, which is not
	what someone who chose to schedule it asked for. Channels that already
	left Draft are skipped: their time was checked when they were launched.

	Params:
		doc: Broadcast document about to be launched.

	Raises:
		frappe.ValidationError: If a Draft channel's send time is in the past.
	"""
	now = now_datetime()
	for row in doc.channels or []:
		if row.status != "Draft":
			continue
		send_at = to_site_datetime(doc.effective_time(row))
		if send_at and send_at <= now:
			frappe.throw(
				_("The send time {0} has already passed. Pick a time in the future, or choose Send now.").format(
					frappe.utils.format_datetime(send_at, "dd MMM yyyy, HH:mm")
				)
			)


def _future_scheduled_time_or_none(scheduled_time: Any) -> Any:
	"""Return scheduled time if it is strictly in the future, otherwise None.

	Params:
		scheduled_time: Datetime object, string representation, or None.

	Returns:
		Any: Original datetime value if strictly greater than now_datetime(), otherwise None.

	Raises:
		None.

	Side effects:
		None.
	"""
	if not scheduled_time:
		return None
	try:
		dt = to_site_datetime(scheduled_time)
		if dt and dt > now_datetime():
			return scheduled_time
	except Exception:
		frappe.logger("msuite_campaigns").debug("Invalid scheduled_time ignored: %s", scheduled_time, exc_info=True)
	return None


@frappe.whitelist(methods=["POST"])
def clone_broadcast(name: str) -> dict:
	"""Clone an existing Broadcast into a new Draft Broadcast with schedule mode and future times preserved.

	Copies schedule_mode, future scheduled_time, child channel rows, products, recipient source,
	Reference Doctype and template variables, and title with suffix ' (copy)'. The note
	(description) is not copied. Resets channel statuses to 'Draft' and clears counter fields.
	Past scheduled_time values on parent and child channel rows are cleared to None.

	Params:
		name: Name of existing Broadcast to clone.

	Returns:
		dict: Cloned Broadcast document dictionary.

	Exceptions:
		frappe.PermissionError: If user lacks read or create permissions.
		frappe.DoesNotExistError: If document does not exist.

	Side effects:
		Inserts a new Broadcast document in the database.
	"""
	frappe.has_permission("Broadcast", "read", doc=name, throw=True)
	doc = frappe.get_doc("Broadcast", name)

	if not frappe.has_permission("Broadcast", "create", doc=doc):
		frappe.throw(
			_("Cloning requires access to every channel on the broadcast."),
			frappe.PermissionError,
		)

	new_doc = frappe.new_doc("Broadcast")
	new_doc.title = f"{doc.title} (copy)"
	# description is the report's own note about this send: the copy starts without one
	new_doc.campaign = doc.campaign
	new_doc.recipient_source = doc.recipient_source
	new_doc.recipient_list = doc.recipient_list
	new_doc.individual_recipients = _people_added_by_hand(doc)
	# Fill template variables from records, and each variable row
	new_doc.reference_doctype = doc.reference_doctype
	for var in doc.template_variable_map or []:
		new_doc.append(
			"template_variable_map",
			{"variable": var.variable, "fill_type": var.fill_type, "field": var.field, "value": var.value},
		)
	new_doc.status = STATUS_DRAFT
	new_doc.schedule_mode = doc.schedule_mode or SCHEDULE_SAME
	new_doc.scheduled_time = _future_scheduled_time_or_none(doc.scheduled_time)
	new_doc.launched_at = None
	new_doc.launch_error = None
	new_doc.total_recipients = 0

	for ch in doc.channels or []:
		ch_dict = ch.as_dict()
		for k in (
			"name",
			"owner",
			"creation",
			"modified",
			"modified_by",
			"parent",
			"parenttype",
			"parentfield",
			"idx",
		):
			ch_dict.pop(k, None)
		if ch_dict.get("channel") != CHANNEL_WHATSAPP:
			ch_dict["variable_type"] = ""
		ch_dict["status"] = STATUS_DRAFT
		ch_dict["scheduled_time"] = _future_scheduled_time_or_none(ch_dict.get("scheduled_time"))
		ch_dict["recipient_count"] = 0
		ch_dict["sent_count"] = 0
		ch_dict["delivered_count"] = 0
		ch_dict["read_count"] = 0
		ch_dict["failed_count"] = 0
		ch_dict["bounced_count"] = 0
		ch_dict["opened_count"] = 0
		ch_dict["clicked_count"] = 0
		ch_dict["unsubscribed_count"] = 0
		ch_dict["retry_count"] = 0
		ch_dict["launch_error"] = None
		# The server decides the engine again for the copy at send time.
		ch_dict["delivery_engine"] = None
		new_doc.append("channels", ch_dict)

	for prod in doc.products or []:
		new_doc.append("products", {"item_code": prod.item_code})

	new_doc.insert()
	return new_doc.as_dict()


def _people_added_by_hand(doc: Any) -> str | None:
	"""The people a broadcast sent to by hand, as the form's JSON, for its copy.

	A draft keeps them in `individual_recipients`; a launched one has them as its
	recipient rows only, one per channel, so those are gathered by address. Names
	filled from a record are omitted so cloning never turns them into typed names.
	"""
	if doc.recipient_source != "Individual":
		return None
	if doc.get("individual_recipients"):
		return doc.individual_recipients
	rows = get_recipients(
		{"broadcast": doc.name}, ["name", "channel", "address", "recipient_name", "filled_from"]
	)
	if not rows:
		return None
	filled = filled_name_rows(rows)
	people: dict[str, dict] = {}
	for row in rows:
		key = (row.address or "").lower()
		if key and key not in people:
			name = "" if row.name in filled else (row.recipient_name or "")
			people[key] = {"recipient_name": name, "address": row.address}
	return json.dumps(list(people.values())) if people else None


@frappe.whitelist()
def preview_broadcast(payload: str = "") -> dict:
	"""Compute reachable vs dropped counts per channel for a candidate broadcast.

	Enforces read permission on Broadcast, parses JSON payload with recipient source,
	target recipient list or individual rows, and requested channels. Validates channels
	against supported channel identifiers. Delegates directly to broadcast.hub.preview.

	Params:
		payload: JSON string or dict containing:
			- recipient_source: 'Recipient List' or 'Individual'
			- recipient_list: Name of Recipient List document (when recipient_source is 'Recipient List')
			- channels: List of channel names ('WhatsApp', 'Email', 'SMS')
			- individual_rows: Optional list of dicts with 'address' and optional 'recipient_name'

	Returns:
		dict: {
			"channels": {<channel>: {"reachable": int, "dropped": int, "reasons": dict}},
			"total": int
		}

	Exceptions:
		frappe.PermissionError: If current user lacks read permission on Broadcast.
		frappe.ValidationError: If payload JSON is invalid, channels is invalid, or channel not supported.
		frappe.DoesNotExistError: If target Recipient List does not exist.

	Side effects:
		None (preview executes read-only operations without writing to the database).
	"""
	# perm: enforce read permission on Broadcast matching list_broadcasts
	frappe.has_permission("Broadcast", "read", throw=True)

	if isinstance(payload, str):
		try:
			data = json.loads(payload or "{}")
		except (json.JSONDecodeError, TypeError):
			frappe.throw(_("Invalid payload — expected JSON."), frappe.ValidationError)
	elif isinstance(payload, dict):
		data = payload
	else:
		frappe.throw(_("Invalid payload — expected JSON."), frappe.ValidationError)

	if not isinstance(data, dict):
		frappe.throw(_("Invalid payload — expected JSON object."), frappe.ValidationError)

	channels = data.get("channels") or []
	if not isinstance(channels, list):
		frappe.throw(_("channels must be a list."), frappe.ValidationError)

	for ch in channels:
		if ch not in CHANNELS:
			frappe.throw(
				_("Invalid channel: {0}. Must be one of {1}.").format(ch, ", ".join(CHANNELS)),
				frappe.ValidationError,
			)

	recipient_source = data.get("recipient_source", "Recipient List")
	if recipient_source == "Recipient List":
		rec_list = data.get("recipient_list")
		if not rec_list or not frappe.db.exists("Recipient List", rec_list):
			frappe.throw(_("Recipient List {0} not found.").format(rec_list), frappe.DoesNotExistError)

	from msuite_campaigns.broadcast import hub

	return hub.preview(data)


AI_CALL_CONFIG_WHITELIST: tuple[str, ...] = (
	"assistant",
	"phone_number",
	"end_date",
	"calling_start_time",
	"calling_end_time",
	"timezone",
	"max_calls_per_hour",
	"retry_count",
	"instructions",
)


@frappe.whitelist(methods=["POST"])
def launch_ai_call_broadcast(payload: str = "") -> dict:
	"""Launch an AI calling broadcast for a recipient list via registered campaign adapter.

	Validates write permission on Broadcast, AI Calling role access, read
	permission on the target Recipient List, and write permission on the linked
	Marketing Campaign (if provided), then routes to the registered 'ai_call'
	channel adapter to build and start the broadcast.

	Params:
		payload: JSON string or dict containing:
			- recipient_list (str, required): Name of target Recipient List document.
			- campaign (str, optional): Linked Marketing Campaign identifier.
			- config (dict, required): Configuration mapping with whitelisted keys:
				assistant, phone_number, end_date, calling_start_time, calling_end_time,
				timezone, max_calls_per_hour, retry_count, instructions.
			- scheduled_time (str, optional): Target start timestamp or date.

	Returns:
		dict: {"name": str} with the identifier of the created AI Calling Broadcast.

	Exceptions:
		frappe.PermissionError: If current user lacks Broadcast write, AI Calling
			role access, Recipient List read, or Marketing Campaign write permission.
		frappe.ValidationError: If payload JSON is invalid, adapter is not registered,
			or no reachable phone contacts exist in the recipient list.
		frappe.DoesNotExistError: If target Recipient List does not exist.

	Side effects:
		Creates and starts an AI Calling Broadcast document via the channel adapter.
	"""
	# perm: enforce write permission on Broadcast and AI Calling role access
	frappe.has_permission("Broadcast", "write", throw=True)
	if not _can_use_ai_calling():
		frappe.throw(_("AI Calling permission is required."), frappe.PermissionError)

	if isinstance(payload, str):
		try:
			data = json.loads(payload or "{}")
		except (json.JSONDecodeError, TypeError):
			frappe.throw(_("Invalid payload — expected JSON."), frappe.ValidationError)
	elif isinstance(payload, dict):
		data = payload
	else:
		frappe.throw(_("Invalid payload — expected JSON."), frappe.ValidationError)

	if not isinstance(data, dict):
		frappe.throw(_("Invalid payload — expected JSON object."), frappe.ValidationError)

	rec_list_name = data.get("recipient_list")
	if not rec_list_name or not frappe.db.exists("Recipient List", rec_list_name):
		frappe.throw(
			_("Recipient List {0} not found.").format(rec_list_name),
			frappe.DoesNotExistError,
		)
	frappe.has_permission("Recipient List", "read", doc=rec_list_name, throw=True)

	campaign = data.get("campaign") or None
	if campaign:
		frappe.has_permission("Marketing Campaign", "write", doc=campaign, throw=True)

	from msuite_campaigns.campaign.services import relationships

	adapters = relationships.get_adapters()
	adapter = adapters.get("ai_call")
	if not adapter or not adapter.get("build") or not adapter.get("launch"):
		frappe.throw(
			_("AI Calling is not installed or enabled on this site."),
			frappe.ValidationError,
		)

	rec_list = frappe.get_doc("Recipient List", rec_list_name)
	phone_contacts = rec_list.contacts_for("SMS")
	members = [
		{"phone_e164": c["phone_e164"], "full_name": c.get("full_name")}
		for c in phone_contacts
		if c.get("phone_e164")
	]
	if not members:
		frappe.throw(
			_("No reachable phone contacts found in Recipient List {0}.").format(rec_list_name),
			frappe.ValidationError,
		)

	raw_config = data.get("config") or {}
	if not isinstance(raw_config, dict):
		raw_config = {}

	clean_config = {k: raw_config[k] for k in AI_CALL_CONFIG_WHITELIST if k in raw_config}

	scheduled_time = data.get("scheduled_time")
	if scheduled_time:
		try:
			clean_config["start_date"] = str(getdate(scheduled_time))
		except Exception:
			clean_config["start_date"] = str(scheduled_time)

	build_res = adapter["build"](campaign, rec_list, members, clean_config)
	broadcast_name = build_res.get("name") if isinstance(build_res, dict) else str(build_res)
	if not broadcast_name:
		frappe.throw(_("Failed to build AI calling broadcast."), frappe.ValidationError)

	adapter["launch"](broadcast_name, clean_config)

	return {"name": broadcast_name}


