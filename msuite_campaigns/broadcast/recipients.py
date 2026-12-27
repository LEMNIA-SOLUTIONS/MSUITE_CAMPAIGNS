# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recipient ingestion and atomic status update utilities for Broadcasts."""

from __future__ import annotations

from collections.abc import Callable
from typing import Any

import frappe
from frappe import _
from frappe.utils import add_to_date, cint, create_batch, now_datetime

from msuite_campaigns.broadcast.constants import (
	AWS_META_LIMIT_RETRY_HOURS,
	CHANNELS,
	CHANNEL_EMAIL,
	FILE_REJECTED_ERROR_CODE,
	META_LIMIT_ERROR_CODE,
	NEVER_RETRY_ERROR_CODES,
	RECIPIENT_INSERT_BATCH,
	RECIPIENT_NAME_LENGTH,
	RECIPIENT_STATUS_RANK,
	SENDABLE_RECIPIENT_STATUSES,
	STATUS_CANCELLED,
)

# Allowed field names for update_recipient
ALLOWED_DELIVERY_STATUS_FIELDS: frozenset[str] = frozenset(
	{
		"sent_at",
		"delivered_at",
		"read_at",
		"opened_at",
		"clicked_at",
		"error_code",
		"failure_reason",
		"is_retryable",
		"retry_count",
		"credits",
		"segments",
	}
)

MESSAGE_DOCTYPE = "Channel Message"

# How often `run_again_on_clash` runs a step
CLASH_TRIES = 5

# A recipient of a broadcast is its Channel Message. Callers and the report API use
# these recipient field names; the ones not listed here are the same on Channel Message.
MESSAGE_FIELDS: dict[str, str] = {
	"channel": "channel_type",
	"address": "recipient_address",
	"provider_message_id": "platform_message_id",
	"opened_at": "read_at",
}

RECIPIENT_FIELDS: tuple[str, ...] = (
	"name",
	"broadcast",
	"channel",
	"address",
	"recipient_name",
	"recipient_data",
	"filled_from",
	"source_contact",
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
)

_BULK_INSERT_COLUMNS: tuple[str, ...] = (
	"name",
	"owner",
	"creation",
	"modified",
	"modified_by",
	"broadcast",
	"reference_doctype",
	"reference_name",
	"channel_type",
	"direction",
	"content_type",
	"sender_type",
	"status",
	"recipient_address",
	"recipient_name",
	"recipient_data",
	"filled_from",
	"platform_message_id",
)


# What makes a Channel Message a recipient of a broadcast, and not a reply to one
_IS_RECIPIENT = (["broadcast", "is", "set"], ["recipient_address", "is", "set"])


def has_message_log() -> bool:
	"""Return whether the Inbox app, which owns Channel Message, is installed and migrated."""
	return bool(
		frappe.db.table_exists(MESSAGE_DOCTYPE)
		and frappe.db.has_column(MESSAGE_DOCTYPE, "recipient_address")
		and frappe.db.has_column(MESSAGE_DOCTYPE, "broadcast")
	)


def require_message_log() -> None:
	"""Stop with a clear error when the site has no Inbox app to keep the messages in.

	Raises:
		frappe.ValidationError: The Inbox app is not installed.
	"""
	if not has_message_log():
		frappe.throw(_("Install the MSuite Inbox app to send a broadcast."))


def message_value(field: str, value: Any) -> Any:
	"""Return a filter or column value as Channel Message stores it: statuses are lower case there."""
	if field != "status":
		return value
	if isinstance(value, (list, tuple, set)):
		return [str(v).lower() for v in value]
	return value.lower() if isinstance(value, str) else value


def _message_filters(filters: dict | list | None) -> list[list[Any]]:
	"""Translate filters on recipient field names to Channel Message filters.

	Args:
		filters: {field: value} or {field: [operator, value]}, or a list of [field, operator, value].

	Returns:
		list[list]: Channel Message filters.
	"""
	rows = filters or []
	if isinstance(rows, dict):
		rows = [[f, *v] if isinstance(v, (list, tuple)) else [f, "=", v] for f, v in rows.items()]
	translated = []
	for field, operator, value in rows:
		if field == "opened_at":
			# read_at means opened for email only
			translated.append(["channel_type", "=", CHANNEL_EMAIL])
		value = value if str(operator).lower() == "is" else message_value(field, value)
		translated.append([MESSAGE_FIELDS.get(field, field), operator, value])
	return translated


def get_recipients(
	filters: dict | list,
	fields: tuple[str, ...] | list[str] = RECIPIENT_FIELDS,
	or_filters: list | None = None,
	order_by: str = "name asc",
	start: int = 0,
	limit: int | None = None,
) -> list[frappe._dict]:
	"""Read the recipients of broadcasts from Channel Message, with recipient field names.

	Does not check permissions: the caller checks the Broadcast and its channel.

	Args:
		filters: See `_message_filters`.
		fields: Names from RECIPIENT_FIELDS.
		or_filters: Same form as filters.
		order_by: On Channel Message columns.
		start: Rows to skip.
		limit: Most rows to return; None returns all.

	Returns:
		list[frappe._dict]: Rows with the requested fields. Empty without the Inbox app.
	"""
	if not has_message_log():
		return []
	# source_contact stays in the report's rows, always empty: a message does not store it
	columns = {MESSAGE_FIELDS.get(f, f) for f in fields if f != "source_contact"} | {"channel_type"}
	rows = frappe.get_all(
		MESSAGE_DOCTYPE,
		filters=[*_message_filters(filters), *_IS_RECIPIENT],
		or_filters=_message_filters(or_filters) or None,
		fields=sorted(columns),
		order_by=order_by,
		limit_start=start,
		limit_page_length=limit or 0,
	)
	return [_as_recipient(row, fields) for row in rows]


def _as_recipient(row: dict, fields: tuple[str, ...] | list[str]) -> frappe._dict:
	"""Return a Channel Message row with recipient field names and status words."""
	recipient = frappe._dict({f: row.get(MESSAGE_FIELDS.get(f, f)) for f in fields})
	if "status" in recipient:
		recipient.status = (recipient.status or "").capitalize()
	if "opened_at" in recipient and row.get("channel_type") != CHANNEL_EMAIL:
		recipient.opened_at = None
	return recipient


def get_recipient(
	filters: dict | list, fields: tuple[str, ...] | list[str] = RECIPIENT_FIELDS, order_by: str = "name asc"
) -> frappe._dict | None:
	"""Return the first recipient that matches, or None. See `get_recipients`."""
	rows = get_recipients(filters, fields, order_by=order_by, limit=1)
	return rows[0] if rows else None


def count_recipients(filters: dict | list, or_filters: list | None = None) -> int:
	"""Count the recipients that match. See `get_recipients`."""
	if not has_message_log():
		return 0
	rows = frappe.get_all(
		MESSAGE_DOCTYPE,
		filters=[*_message_filters(filters), *_IS_RECIPIENT],
		or_filters=_message_filters(or_filters) or None,
		fields=[{"COUNT": "name", "as": "total"}],
		order_by="",  # the default sort would read the whole table
	)
	return cint(rows[0].total) if rows else 0


def count_retrying(broadcast: str) -> dict[str, int]:
	"""Return how many recipients wait for a retry, per channel."""
	if not has_message_log():
		return {}
	rows = frappe.get_all(
		MESSAGE_DOCTYPE,
		filters=[["broadcast", "=", broadcast], ["status", "=", "retrying"], *_IS_RECIPIENT],
		fields=["channel_type", {"COUNT": "name", "as": "total"}],
		group_by="channel_type",
		order_by="",
	)
	return {row.channel_type: cint(row.total) for row in rows}


def set_inbox(broadcast: str, channel: str, inbox: str) -> None:
	"""Put a channel's queued recipients in the Inbox they will be sent from.

	Side effects:
		One UPDATE on tabChannel Message (no commit; caller commits).
	"""
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message` SET `inbox` = %(inbox)s
		WHERE `broadcast` = %(broadcast)s AND `channel_type` = %(channel)s
		  AND `recipient_address` IS NOT NULL AND `inbox` IS NULL
		""",
		{"broadcast": broadcast, "channel": channel, "inbox": inbox},
	)


def commit_progress() -> None:
	"""Commit the work on one recipient of a background job, except in tests.

	Side effects:
		Commits the transaction, which frees the rows the job locked.
	"""
	if not frappe.flags.in_test:  # the test runner rolls back per test
		frappe.db.commit()


def lock_recipient(recipient: str) -> frappe._dict | None:
	"""Lock one recipient in a new transaction, and return it as it is now.

	Use it in a job or webhook before it changes a recipient that a job may be sending.
	It waits for that job, and the reads after it see the job's result. The commit is
	needed: MariaDB refuses to lock a row that changed after the transaction's first
	read (error 1020), and then rolls back the whole transaction.

	Returns:
		frappe._dict | None: name, broadcast, channel, status, provider_message_id and
			conversation. None when it is not a recipient.

	Side effects:
		Commits the work so far (not in tests), then locks the row until the next commit.
	"""
	if not has_message_log():
		return None
	commit_progress()
	row = frappe.db.get_value(
		MESSAGE_DOCTYPE,
		{"name": recipient, "recipient_address": ["is", "set"]},
		["name", "broadcast", "channel_type", "status", "platform_message_id", "conversation"],
		as_dict=True,
		for_update=True,
	)
	if not row or not row.broadcast:
		return None
	return frappe._dict(
		_as_recipient(row, ("name", "broadcast", "channel", "status", "provider_message_id")),
		conversation=row.conversation,
	)


def claim_for_send(recipient: str) -> bool:
	"""Lock one recipient and return whether it still has to be sent.

	A second job for the same recipient waits here until the first commits its
	result, and then finds the message already sent.

	Side effects:
		See `lock_recipient`.
	"""
	row = lock_recipient(recipient)
	return bool(row and row.status in SENDABLE_RECIPIENT_STATUSES)


def save_sent(recipient: str, provider_message_id: str | None, **fields: Any) -> None:
	"""Save that the provider took a message, before anything else that could fail.

	A channel adapter calls it in `send_one` right after the provider's answer. An error
	or a stopped job after it can then never send the message a second time.

	Args:
		recipient: The recipient's name.
		provider_message_id: The provider's id, or a blank when it gave none.
		**fields: See `update_recipient`.

	Side effects:
		Updates the recipient and commits (not in tests).
	"""
	run_again_on_clash(
		lambda: update_recipient(recipient, "Sent", provider_message_id, **fields), keep_lock=True
	)


def apply_result(
	recipient: str, new_status: str | None, provider_message_id: str | None = None, **fields: Any
) -> bool:
	"""Apply a delivery result from a webhook to one recipient, and refresh the broadcast's counts.

	Args:
		recipient, new_status, provider_message_id, **fields: See `update_recipient`.

	Returns:
		bool: True when the recipient changed.

	Side effects:
		Commits the work so far and locks the recipient (see `lock_recipient`), updates it
		(no commit; caller commits) and queues a counter refresh.
	"""
	from msuite_campaigns.broadcast.counters import request_counter_refresh

	row = lock_recipient(recipient)
	if not row or not update_recipient(recipient, new_status, provider_message_id, **fields):
		return False
	request_counter_refresh(row.broadcast, row.channel)
	return True


def run_again_on_clash(step: Callable[[], Any], keep_lock: bool = False) -> Any:
	"""Run a step in its own transaction, and again when it clashes with another job.

	Parallel jobs change the same few rows, such as the number series and a template's
	counter. MariaDB then stops one of them and rolls back its transaction.

	Args:
		step: The work. It must be safe to run again after a rollback.
		keep_lock: Start in the caller's transaction, so the row it locked stays locked.

	Returns:
		Any: What the step returned.

	Raises:
		Exception: Any error of the step that is not a clash, and the clash of the last try.

	Side effects:
		Commits before and after the step, and rolls a failed one back (not in tests).
	"""
	for tries_left in reversed(range(CLASH_TRIES)):
		if not keep_lock:
			commit_progress()
		try:
			result = step()
			commit_progress()
			return result
		except Exception as e:
			if not frappe.flags.in_test:  # a test keeps its own rows
				frappe.db.rollback()
			if not (tries_left and isinstance(e, frappe.QueryDeadlockError)):
				raise


def run_bookkeeping(step: Callable[[], Any], error_title: str) -> Any:
	"""Run work that follows a send, such as the Inbox record or a counter.

	An error is logged and not raised, because the message has left already.

	Args:
		step: See `run_again_on_clash`.
		error_title: Title of the Error Log.

	Returns:
		Any: What the step returned, or None when it failed.

	Side effects:
		See `run_again_on_clash`.
	"""
	try:
		return run_again_on_clash(step)
	except Exception:
		frappe.log_error(title=error_title, message=frappe.get_traceback())
		return None


def delete_unsent_recipients(broadcast: str) -> None:
	"""Delete a broadcast's rows that are in no conversation, when the broadcast is deleted.

	Messages in a conversation stay in the Inbox.

	Side effects:
		Deletes rows from tabChannel Message in batches (no commit; caller commits).
	"""
	if not has_message_log():
		return
	while names := frappe.get_all(
		MESSAGE_DOCTYPE,
		filters={
			"broadcast": broadcast,
			"recipient_address": ["is", "set"],
			"conversation": ["is", "not set"],
		},
		pluck="name",
		limit=RECIPIENT_INSERT_BATCH,
	):
		frappe.db.delete(MESSAGE_DOCTYPE, {"name": ["in", names]})


def insert_bare_recipients(messages: list[Any]) -> None:
	"""Add recipients that are in no conversation, with the results they already have.

	For the report of a broadcast whose message was deleted from the Inbox, or was never in
	it. Only what makes a message a recipient is stored, so a deleted text or file does not
	come back. A name stays the same, because links in the email and later results use it.

	Args:
		messages: Channel Message documents, or dicts with its field names.

	Side effects:
		Inserts rows in tabChannel Message (no commit; caller commits).
	"""
	# inbox: a webhook saves the message as a document, which needs one
	columns = sorted(
		{"inbox", *_BULK_INSERT_COLUMNS, *(MESSAGE_FIELDS.get(f, f) for f in RECIPIENT_FIELDS)} - {"source_contact"}
	)
	frappe.db.bulk_insert(
		MESSAGE_DOCTYPE, columns, [tuple(message.get(column) for column in columns) for message in messages]
	)


def skip_cancelled_recipients(broadcast: str, channel: str) -> None:
	"""Mark the messages that still wait on a cancelled channel as Skipped.

	It steps over a message that a job has locked. Waiting for it ends in a deadlock with that
	job, which then cannot save its send. So a job calls this when it ends, for the message it
	had locked. Nothing changes while the channel is not cancelled.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').

	Side effects:
		Commits the work so far, then updates tabChannel Message and commits in batches
		(no commit in tests).
	"""
	if not has_message_log():
		return
	commit_progress()  # else a job reads the status again that it saw before the cancel
	status = frappe.db.get_value("Broadcast Channel", {"parent": broadcast, "channel": channel}, "status")
	if status != STATUS_CANCELLED:
		return
	while True:
		commit_progress()  # a new transaction, see `lock_recipient`
		names = frappe.qb.get_query(
			MESSAGE_DOCTYPE,
			fields=["name"],
			filters={
				"broadcast": broadcast,
				"channel_type": channel,
				"recipient_address": ["is", "set"],
				"status": ["in", message_value("status", SENDABLE_RECIPIENT_STATUSES)],
			},
			limit=RECIPIENT_INSERT_BATCH,
			for_update=True,
			skip_locked=True,
		).run(pluck=True)
		if not names:
			return
		frappe.db.sql(
			"""
			UPDATE `tabChannel Message` SET `status` = 'skipped', `failure_reason` = %(reason)s
			WHERE `name` IN %(names)s
			""",
			{"names": names, "reason": _("Cancelled before it was sent")},
		)


def unsubscribe_queued_recipients(channel: str, addresses: list[str]) -> None:
	"""Mark the queued messages of someone who opted out of a channel as Unsubscribed.

	Args:
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').
		addresses: The person's address, in every form a broadcast may have stored it.

	Side effects:
		One UPDATE on tabChannel Message (no commit; caller commits).
	"""
	if not addresses or not has_message_log():
		return
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message` SET `status` = 'unsubscribed', `modified` = %(now)s
		WHERE `recipient_address` IN %(addresses)s AND `channel_type` = %(channel)s
		  AND `broadcast` IS NOT NULL AND `status` = 'queued'
		""",
		{"addresses": addresses, "channel": channel, "now": now_datetime()},
	)


def bulk_insert_recipients(broadcast: str, channel: str, rows: list[dict[str, Any]]) -> int:
	"""Bulk insert recipient rows for a given broadcast and channel.

	Validates channel and broadcast existence, skips rows with empty or whitespace
	addresses, drops in-list duplicates by address, and inserts in chunks of
	RECIPIENT_INSERT_BATCH with ignore_duplicates=True.

	Args:
		broadcast: Name of the parent Broadcast document.
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').
		rows: List of dicts with recipient data (must contain 'address').

	Returns:
		int: Number of rows actually newly inserted (existing keys skipped).

	Raises:
		frappe.ValidationError: If channel is invalid or broadcast does not exist.

	Side effects:
		Inserts records into tabChannel Message (no commit; caller commits).
	"""
	if channel not in CHANNELS:
		frappe.throw(_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)))

	if not frappe.db.exists("Broadcast", broadcast):
		frappe.throw(_("Broadcast {0} does not exist.").format(broadcast))

	require_message_log()

	# Filter empty/whitespace address and deduplicate in-list
	seen_addresses: set[str] = set()
	filtered_rows: list[dict[str, Any]] = []
	for r in rows:
		raw_addr = r.get("address")
		if raw_addr is None:
			continue
		cleaned_addr = str(raw_addr).strip()
		if not cleaned_addr:
			continue
		if cleaned_addr in seen_addresses:
			continue
		seen_addresses.add(cleaned_addr)
		row_copy = dict(r)
		row_copy["address"] = cleaned_addr
		filtered_rows.append(row_copy)

	if not filtered_rows:
		return 0

	filters = {"broadcast": broadcast, "channel": channel}
	count_before = count_recipients(filters)

	now_val = now_datetime()
	current_user = frappe.session.user if getattr(frappe.session, "user", None) else "Administrator"

	for batch in create_batch(filtered_rows, RECIPIENT_INSERT_BATCH):
		frappe.db.bulk_insert(
			MESSAGE_DOCTYPE,
			list(_BULK_INSERT_COLUMNS),
			[
				(
					name,
					current_user,
					now_val,
					now_val,
					current_user,
					broadcast,
					"Broadcast",
					broadcast,
					channel,
					"Outbound",
					"Text",
					"Bot",
					"queued",
					row["address"],
					row.get("recipient_name"),
					_json_text(row.get("recipient_data")),
					_json_text(row.get("filled_from")),
					# until the provider gives an id, a delivery result finds the message by its name
					row.get("provider_message_id") or name,
				)
				for row in batch
				for name in [frappe.generate_hash(length=RECIPIENT_NAME_LENGTH)]
			],
			ignore_duplicates=True,
		)

	return count_recipients(filters) - count_before


def _json_text(value: Any) -> Any:
	"""Return a JSON column's value as text, and None for an empty one: the column takes only valid JSON."""
	return frappe.as_json(value) if isinstance(value, (dict, list)) else value or None


def update_recipient(
	recipient: str,
	new_status: str | None,
	provider_message_id: str | None = None,
	replace_failure: bool = False,
	**fields: Any,
) -> bool:
	"""Apply a delivery status, or the time of an open or click, to one recipient.

	Guarded by RECIPIENT_STATUS_RANK in the UPDATE itself, so a late or repeated webhook
	never moves a status backwards. The first time of each event is kept.

	Args:
		recipient: The recipient's name.
		new_status: New recipient status string, or None for engagement updates (opened_at, clicked_at).
		provider_message_id: External identifier from the delivery provider. It is kept also when
			the status is not applied. A blank keeps the one the recipient has.
		replace_failure: Let the status replace a failure too, and clear its reason. For a
			later try of the same message that arrived.
		**fields: Allowed additional fields (e.g. sent_at, delivered_at, read_at,
			opened_at, clicked_at, error_code, failure_reason, is_retryable).

	Returns:
		bool: True when the recipient changed, False if ignored (unknown name,
			lower/equal rank, or already set engagement timestamp).

	Raises:
		frappe.ValidationError: If an unknown field name is provided or the status is invalid.

	Side effects:
		Updates tabChannel Message by its primary key (no commit; caller commits),
		and publishes the new status to open Inbox chats after the commit.
	"""
	disallowed = set(fields.keys()) - ALLOWED_DELIVERY_STATUS_FIELDS
	if disallowed:
		frappe.throw(
			_("Disallowed field(s) in delivery status update: {0}").format(", ".join(sorted(disallowed)))
		)
	if new_status is not None and new_status not in RECIPIENT_STATUS_RANK:
		frappe.throw(_("Invalid recipient status: {0}").format(new_status))
	if not recipient:
		return False

	if provider_message_id:
		frappe.db.set_value(
			MESSAGE_DOCTYPE, recipient, "platform_message_id", provider_message_id, update_modified=False
		)

	now_val = now_datetime()

	# Engagement updates when new_status is None
	if new_status is None:
		# read_at is when an email was opened
		times = {"read_at": fields.get("opened_at"), "clicked_at": fields.get("clicked_at")}
		times = {column: value for column, value in times.items() if value}
		if not times:
			return False

		frappe.db.sql(
			f"""
			UPDATE `tabChannel Message`
			SET {", ".join(f"`{c}` = COALESCE(`{c}`, %({c})s)" for c in times)}, `modified` = %(now)s
			WHERE `name` = %(recipient)s
			  AND ({" OR ".join(f"`{c}` IS NULL" for c in times)})
			""",
			{**times, "recipient": recipient, "now": now_val},
		)
		return bool(frappe.db._cursor.rowcount > 0)

	# Status transitions when new_status is provided
	new_rank = RECIPIENT_STATUS_RANK[new_status]

	params = {
		"recipient": recipient,
		"new_status": new_status.lower(),
		"new_rank": new_rank,
		"now": now_val,
	}

	set_clauses = ["`status` = %(new_status)s", "`modified` = %(now)s"]

	if new_status == "Sent":
		params["sent_at"] = fields.get("sent_at") or now_val
		set_clauses.append("`sent_at` = COALESCE(`sent_at`, %(sent_at)s)")
	elif new_status == "Delivered":
		params["delivered_at"] = fields.get("delivered_at") or now_val
		set_clauses.append("`delivered_at` = COALESCE(`delivered_at`, %(delivered_at)s)")
		# what arrived was sent, also when the provider's "sent" comes later or never
		params["sent_at"] = fields.get("sent_at") or params["delivered_at"]
		set_clauses.append("`sent_at` = COALESCE(`sent_at`, %(sent_at)s)")
	elif new_status == "Read":
		params["read_at"] = fields.get("read_at") or fields.get("opened_at") or now_val
		set_clauses.append("`read_at` = COALESCE(`read_at`, %(read_at)s)")
		if "delivered_at" in fields:
			params["delivered_at"] = fields["delivered_at"]
			set_clauses.append("`delivered_at` = COALESCE(`delivered_at`, %(delivered_at)s)")
		params["sent_at"] = fields.get("sent_at") or fields.get("delivered_at") or params["read_at"]
		set_clauses.append("`sent_at` = COALESCE(`sent_at`, %(sent_at)s)")
	elif new_status in ("Failed", "Bounced"):
		params["failed_at"] = now_val
		set_clauses.append("`failed_at` = COALESCE(`failed_at`, %(failed_at)s)")
		if "error_code" in fields:
			params["error_code"] = fields["error_code"]
			set_clauses.append("`error_code` = %(error_code)s")
		if "failure_reason" in fields:
			params["failure_reason"] = fields["failure_reason"]
			# the Inbox shows status_error under a failed message
			set_clauses.append("`failure_reason` = %(failure_reason)s, `status_error` = %(failure_reason)s")
		if "is_retryable" in fields:
			params["is_retryable"] = 1 if fields["is_retryable"] else 0
			set_clauses.append("`is_retryable` = %(is_retryable)s")

	# Pass through any other allowed fields if present
	if "opened_at" in fields and new_status != "Read":
		params["opened_at"] = fields["opened_at"]
		set_clauses.append("`read_at` = COALESCE(`read_at`, %(opened_at)s)")
	if "clicked_at" in fields:
		params["clicked_at"] = fields["clicked_at"]
		set_clauses.append("`clicked_at` = COALESCE(`clicked_at`, %(clicked_at)s)")

	for f_name in ("retry_count", "credits", "segments"):
		if f_name in fields:
			params[f_name] = fields[f_name]
			set_clauses.append(f"`{f_name}` = %({f_name})s")

	case_branches = " ".join(f"WHEN '{st.lower()}' THEN {rank}" for st, rank in RECIPIENT_STATUS_RANK.items())
	rank_guard_expr = f"(CASE `status` {case_branches} ELSE 0 END) < %(new_rank)s"
	if replace_failure:
		rank_guard_expr = f"({rank_guard_expr} OR `status` = 'failed')"
		set_clauses.append(
			"`failure_reason` = NULL, `status_error` = NULL, `error_code` = NULL, `failed_at` = NULL, `is_retryable` = 0"
		)

	set_clause_str = ",\n\t\t\t".join(set_clauses)
	sql = f"""
		UPDATE `tabChannel Message`
		SET {set_clause_str}
		WHERE `name` = %(recipient)s
		  AND {rank_guard_expr}
	"""

	frappe.db.sql(sql, params)
	if not frappe.db._cursor.rowcount:
		if new_status == "Sent" and fields.get("sent_at"):
			_correct_sent_time(recipient, fields["sent_at"])
		return False
	# Tell the open Inbox chats: a document save would do it, but this wrote straight to the table
	if frappe.db.get_value(MESSAGE_DOCTYPE, recipient, "conversation"):
		frappe.get_doc(MESSAGE_DOCTYPE, recipient).publish_status()
	return True


def _correct_sent_time(recipient: str, sent_at: Any) -> None:
	"""Save the real sent time of a message whose "delivered" or "read" came before its "sent"."""
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message` SET `sent_at` = %(sent_at)s
		WHERE `name` = %(recipient)s AND `status` IN ('delivered', 'read')
		  AND (`sent_at` IS NULL OR `sent_at` > %(sent_at)s)
		""",
		{"recipient": recipient, "sent_at": sent_at},
	)


# A failed message that AWS still sends again by itself. A Retry would send it twice
_LEFT_TO_AWS = "(IFNULL(`error_code`, '') = %(limit_code)s AND `failed_at` > %(limit_since)s)"


def _meta_limit_values() -> dict[str, Any]:
	"""Return the values for `_LEFT_TO_AWS`."""
	return {
		"limit_code": META_LIMIT_ERROR_CODE,
		"limit_since": add_to_date(now_datetime(), hours=-AWS_META_LIMIT_RETRY_HOURS),
	}


def is_left_to_aws(recipient: str) -> bool:
	"""Say whether AWS still sends this failed message again by itself."""
	return bool(
		frappe.db.sql(
			f"SELECT 1 FROM `tabChannel Message` WHERE `name` = %(name)s AND `status` = 'failed' AND {_LEFT_TO_AWS}",
			{"name": recipient, **_meta_limit_values()},
		)
	)


def has_people_to_retry(broadcast: str, channel: str) -> bool:
	"""Say whether a Retry of an AWS channel has anybody to send to.

	These are the failed people who can be sent again and are not left to AWS, and those who
	still wait because an earlier launch failed.
	"""
	return bool(
		frappe.db.sql(
			f"""
			SELECT 1 FROM `tabChannel Message`
			WHERE `broadcast` = %(broadcast)s
			  AND `channel_type` = %(channel)s
			  AND `recipient_address` IS NOT NULL
			  AND (`status` IN %(waiting)s OR (`status` = 'failed' AND `is_retryable` = 1 AND NOT {_LEFT_TO_AWS}))
			LIMIT 1
			""",
			{
				"broadcast": broadcast,
				"channel": channel,
				"waiting": message_value("status", SENDABLE_RECIPIENT_STATUSES),
				**_meta_limit_values(),
			},
		)
	)


def fail_waiting_recipients(
	broadcast: str, channel: str, reason: str, code: str = FILE_REJECTED_ERROR_CODE, is_retryable: bool = True
) -> None:
	"""Fail the people who still wait on a channel, so that a Retry sends to them.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').
		reason: Why nothing was sent, as shown to the user.
		code: What to store as their error code.
		is_retryable: Whether "Retry failed" includes them. Someone can always be picked by hand.

	Side effects:
		One UPDATE on tabChannel Message (no commit; caller commits).
	"""
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message`
		SET `status` = 'failed', `is_retryable` = %(is_retryable)s, `error_code` = %(code)s,
			`failure_reason` = %(reason)s, `status_error` = %(reason)s,
			`failed_at` = %(now)s, `modified` = %(now)s
		WHERE `broadcast` = %(broadcast)s
		  AND `channel_type` = %(channel)s
		  AND `recipient_address` IS NOT NULL
		  AND `status` IN %(waiting)s
		""",
		{
			"broadcast": broadcast,
			"channel": channel,
			"code": code,
			"is_retryable": int(is_retryable),
			"reason": reason,
			"now": now_datetime(),
			"waiting": message_value("status", SENDABLE_RECIPIENT_STATUSES),
		},
	)


def requeue_failed_recipients(broadcast: str, channel: str, leave_to_aws: bool = False) -> int:
	"""Re-queue retryable failed recipients for a broadcast and channel.

	Updates tabChannel Message rows where status is 'Failed' and is_retryable is 1,
	setting status='Retrying', incrementing retry_count by 1, and clearing
	failure_reason and error_code. Bypasses monotonic rank guard deliberately to allow retries.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').
		leave_to_aws: Skip the people that AWS still sends to by itself (see `_LEFT_TO_AWS`).

	Returns:
		int: Number of affected recipient rows updated to 'Retrying'.

	Raises:
		frappe.ValidationError: If channel is invalid.

	Side effects:
		Executes single atomic UPDATE on tabChannel Message (no commit; caller commits).
	"""
	if channel not in CHANNELS:
		frappe.throw(_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)))

	if not broadcast or not has_message_log():
		return 0

	now_val = now_datetime()
	sql = f"""
		UPDATE `tabChannel Message`
		SET `status` = 'retrying',
			`retry_count` = `retry_count` + 1,
			`failure_reason` = NULL,
			`status_error` = NULL,
			`error_code` = NULL,
			`failed_at` = NULL,
			`platform_message_id` = `name`,  -- a late result of the failed try must not count for the new one
			`modified` = %(now)s
		WHERE `broadcast` = %(broadcast)s
		  AND `channel_type` = %(channel)s
		  AND `recipient_address` IS NOT NULL
		  AND `status` = 'failed'
		  AND `is_retryable` = 1
		  {f"AND NOT {_LEFT_TO_AWS}" if leave_to_aws else ""}
	"""
	frappe.db.sql(sql, {"broadcast": broadcast, "channel": channel, "now": now_val, **_meta_limit_values()})
	return int(frappe.db._cursor.rowcount or 0)


def requeue_failed_recipient(broadcast: str, recipient: str) -> str | None:
	"""Re-queue one failed recipient someone chose to send again.

	Unlike Retry failed, it does not ask is_retryable: a person picked this
	row. One with a NEVER_RETRY_ERROR_CODES code is still never sent again.

	Returns:
		str | None: The recipient's channel when it moved to 'Retrying', else None.

	Side effects:
		One UPDATE on tabChannel Message (no commit; caller commits).
	"""
	row = get_recipient({"name": recipient, "broadcast": broadcast, "status": "Failed"}, ["channel"])
	channel = row.channel if row else None
	if not channel:
		return None
	frappe.db.sql(
		"""
		UPDATE `tabChannel Message`
		SET `status` = 'retrying',
			`retry_count` = `retry_count` + 1,
			`failure_reason` = NULL,
			`status_error` = NULL,
			`error_code` = NULL,
			`failed_at` = NULL,
			`platform_message_id` = `name`,
			`modified` = %(now)s
		WHERE `name` = %(recipient)s
		  AND `status` = 'failed'
		  AND IFNULL(`error_code`, '') NOT IN %(never)s
		""",
		{"recipient": recipient, "now": now_datetime(), "never": NEVER_RETRY_ERROR_CODES},
	)
	return channel if frappe.db._cursor.rowcount else None

