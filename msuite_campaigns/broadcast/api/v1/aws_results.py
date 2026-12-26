# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""What AWS reports about a broadcast: a file it did not send, and people it gave up on.

Other results per person come to the channel apps, by webhook or from the email sender.
"""

from __future__ import annotations

from typing import Any

import frappe
from frappe import _

from msuite_campaigns.broadcast.aws import launched_file
from msuite_campaigns.broadcast.constants import (
	CHANNELS,
	MAX_FAILURES_PER_REQUEST,
	RECIPIENT_STATUS_FAILED,
	SENDABLE_RECIPIENT_STATUSES,
	STATUS_IN_PROGRESS,
	STATUS_QUEUED,
)
from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.failure_reasons import failure_label
from msuite_campaigns.broadcast.hub import MAX_LAUNCH_ERROR_LENGTH
from msuite_campaigns.broadcast.recipients import (
	commit_progress,
	fail_waiting_recipients,
	get_recipient,
	lock_recipient,
	update_recipient,
)

GAVE_UP_SUFFIX = "#aws-gave-up"
MAX_ERROR_CODE_LENGTH = 140  # of a Data field
MAX_REASON_LENGTH = 300  # AWS cuts to the same length


@frappe.whitelist(allow_guest=True, methods=["POST"])
def receive_rejected_file(**kwargs) -> dict:
	"""Receive the report that AWS did not send the file of a broadcast channel.

	The body is JSON: `bulk_doctype`, `bulk_doc_name`, `channel`, `s3_key`, `reason` and
	`some_queued`. It is signed with the site's route key and secret, as the send results are.

	Returns:
		dict: See `apply_rejected_file`.

	Raises:
		frappe.AuthenticationError: Missing or wrong provider credentials.

	Side effects:
		See `apply_rejected_file`.
	"""
	from msuite_core.integrations.provider_auth import validate_provider_auth

	validate_provider_auth()  # no-op under frappe.flags.in_test
	return apply_rejected_file(frappe.request.get_json(silent=True) if frappe.request else None)


def apply_rejected_file(data: Any) -> dict:
	"""Show on the broadcast that AWS did not send its file, and why.

	Args:
		data: The body of the report.

	Returns:
		dict: `{"status": "ok"}`, or `{"status": "ignored"}` when the report does not fit a channel
			that is being sent. A late report of a file from before a Retry does not fit either.

	Side effects:
		Commits the work so far (not in tests) and locks the Broadcast. Saves the reason on it and
		on the channel, unless an earlier report already gave one. When nobody was queued, it also
		fails the people who wait, and the channel.
	"""
	data = data if isinstance(data, dict) else {}
	broadcast = data.get("bulk_doc_name")
	channel = {name.lower(): name for name in CHANNELS}.get(str(data.get("channel")).lower())
	if data.get("bulk_doctype") != "Broadcast" or not channel or not broadcast or not isinstance(broadcast, str):
		return {"status": "ignored"}

	# The report can come before the launch is committed: the lock waits for it, and only a new
	# transaction sees what it saved
	commit_progress()
	if not frappe.db.get_value("Broadcast", broadcast, "name", for_update=True):
		return {"status": "ignored"}
	row = frappe.get_doc("Broadcast", broadcast).channel_row(channel)
	is_sending = row and row.status in (STATUS_QUEUED, STATUS_IN_PROGRESS)
	if not is_sending or launched_file(broadcast, channel) not in (None, data.get("s3_key")):
		return {"status": "ignored"}

	reason = data.get("reason") if isinstance(data.get("reason"), str) else ""
	is_unsent = data.get("some_queued") is False
	text = (
		_("AWS did not send this broadcast: {0}")
		if is_unsent
		else _("AWS may not have sent this broadcast to everyone: {0}")
	)
	# A launch clears the reason, so one that is there came from an earlier report of this file.
	# That one is more exact: the last report only says that AWS stopped
	message = row.launch_error or text.format(reason or _("no reason given"))[:MAX_LAUNCH_ERROR_LENGTH]
	if is_unsent:
		# Else somebody may still get the message, and a Retry would send it twice
		fail_waiting_recipients(broadcast, channel, message)
		refresh_counters(broadcast, channel)
	frappe.db.set_value("Broadcast Channel", row.name, "launch_error", message, update_modified=False)
	frappe.db.set_value("Broadcast", broadcast, "launch_error", message, update_modified=False)
	return {"status": "ok"}


@frappe.whitelist(allow_guest=True, methods=["POST"])
def receive_send_failures(**kwargs) -> dict:
	"""Receive the people AWS gave up on, for whom no provider webhook will come.

	The body is JSON: `{"results": [...]}`, signed as `receive_rejected_file` is. Each entry has
	`bulk_doctype`, `bulk_doc_name`, `channel`, `recipient_id`, `status` (Failed), `send_try`,
	`error_code`, `is_retryable` and an optional `failure_reason`.

	Returns:
		dict: See `apply_send_failures`.

	Raises:
		frappe.AuthenticationError: Missing or wrong provider credentials.
		frappe.ValidationError: More than MAX_FAILURES_PER_REQUEST entries.

	Side effects:
		See `apply_send_failures`.
	"""
	from msuite_core.integrations.provider_auth import validate_provider_auth

	validate_provider_auth()  # no-op under frappe.flags.in_test
	return apply_send_failures(frappe.request.get_json(silent=True) if frappe.request else None)


def apply_send_failures(data: Any) -> dict:
	"""Fail the people AWS gave up on, and refresh the counts, which can finish the channel.

	Args:
		data: The body of the report.

	Returns:
		dict: `{"status": "ok", "applied": n, "skipped": m}`, or `{"status": "ignored"}` without entries.

	Raises:
		frappe.ValidationError: More than MAX_FAILURES_PER_REQUEST entries.

	Side effects:
		See `_apply_send_failure`. Queues one counter refresh per channel.
	"""
	from msuite_campaigns.broadcast.counters import request_counter_refresh

	results = data.get("results") if isinstance(data, dict) else None
	if not isinstance(results, list) or not results:
		return {"status": "ignored"}
	if len(results) > MAX_FAILURES_PER_REQUEST:
		frappe.throw(_("Too many results in one request (max {0}).").format(MAX_FAILURES_PER_REQUEST))

	applied = [channel for channel in map(_apply_send_failure, results) if channel]
	for broadcast, channel in set(applied):
		request_counter_refresh(broadcast, channel)
	return {"status": "ok", "applied": len(applied), "skipped": len(results) - len(applied)}


def _apply_send_failure(result: Any) -> tuple[str, str] | None:
	"""Fail one person AWS gave up on.

	Only a person who still waits is changed: anyone else has a result already, or was cancelled.

	Returns:
		tuple[str, str] | None: The broadcast and channel, or None when the entry does not fit.

	Side effects:
		Commits the entries before this one (not in tests), locks the person and updates them.
	"""
	if not isinstance(result, dict) or result.get("status") != RECIPIENT_STATUS_FAILED:
		return None
	recipient = result.get("recipient_id")
	if result.get("bulk_doctype") != "Broadcast" or not recipient or not isinstance(recipient, str):
		return None

	row = lock_recipient(recipient)
	if (
		not row
		or row.status not in SENDABLE_RECIPIENT_STATUSES
		or row.broadcast != result.get("bulk_doc_name")
		or row.channel.lower() != str(result.get("channel")).lower()
	):
		return None
	# A late report of the send before a Retry must not fail the new one
	send_try = result.get("send_try")
	if type(send_try) is not int or send_try != get_recipient({"name": recipient}, ["retry_count"]).retry_count:
		return None

	code = _one_line(result.get("error_code"), MAX_ERROR_CODE_LENGTH)
	reason = _one_line(result.get("failure_reason"), MAX_REASON_LENGTH)
	update_recipient(
		recipient,
		RECIPIENT_STATUS_FAILED,
		# No longer the recipient's own name: the webhook then takes a message that arrived after all
		# (AWS got no answer in time) for another try, which replaces the failure
		f"{recipient}{GAVE_UP_SUFFIX}",
		error_code=code,
		failure_reason=reason or failure_label("", code) or _("AWS did not send this message"),
		is_retryable=result.get("is_retryable") is True,
	)
	return row.broadcast, row.channel


def _one_line(value: Any, max_length: int) -> str:
	"""Return a text or number as one line that the database takes. Anything else gives an empty text."""
	if not isinstance(value, str | int):
		return ""
	text = "".join(char if char.isprintable() else " " for char in str(value))
	return " ".join(text.split())[:max_length].strip()
