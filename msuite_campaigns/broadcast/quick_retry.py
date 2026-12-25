# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Retry of one WhatsApp message, with its result within a few seconds.

The message is sent by a job of its own on this site, also when AWS sent the broadcast. If no job
took it in time, it goes back to Failed. A sender locks a message and reads its status again just
before it calls Meta, so a message that was given up here is never sent later.
"""

from __future__ import annotations

import time

import frappe

from msuite_campaigns.broadcast.constants import (
	CHANNEL_WHATSAPP,
	RETRY_WAIT_SECONDS,
	SENDABLE_RECIPIENT_STATUSES,
	STATUS_IN_PROGRESS,
	STATUS_QUEUED,
)
from msuite_campaigns.broadcast.recipients import (
	MESSAGE_DOCTYPE,
	commit_progress,
	count_recipients,
	get_recipient,
	update_recipient,
)

RETRY_TIMEOUT = "RETRY_TIMEOUT"
_RETRY_QUEUE = "short"
_MARKER_SECONDS = 600


def _marker(recipient: str) -> str:
	return f"broadcast_quick_retry:{recipient}"


def can_send_alone(broadcast: str, recipient: str) -> bool:
	"""Return whether a message that waits for its retry is on WhatsApp and is the only one waiting there."""
	row = get_recipient({"name": recipient, "broadcast": broadcast}, ["channel"])
	return bool(
		row
		and row.channel == CHANNEL_WHATSAPP
		and count_recipients(
			{
				"broadcast": broadcast,
				"channel": CHANNEL_WHATSAPP,
				"status": ["in", list(SENDABLE_RECIPIENT_STATUSES)],
			}
		)
		== 1
	)


def send_alone(broadcast: str, recipient: str) -> None:
	"""Queue the send of one WhatsApp message, and start its time limit.

	Side effects:
		Moves the channel to In Progress and enqueues `run_chunk` for this message.
	"""
	from msuite_campaigns.broadcast.enqueue import run_chunk
	from msuite_campaigns.broadcast.lifecycle import transition_channel

	transition_channel(broadcast, CHANNEL_WHATSAPP, STATUS_IN_PROGRESS)
	retry_count = get_recipient({"name": recipient}, ["retry_count"]).retry_count
	# The count ties the limit to this retry: a later one may be sent by AWS, which cannot be stopped
	frappe.cache.set_value(
		_marker(recipient), {"at": time.time(), "retry_count": retry_count}, expires_in_sec=_MARKER_SECONDS
	)
	frappe.enqueue(
		run_chunk,
		queue=_RETRY_QUEUE,
		enqueue_after_commit=True,
		broadcast=broadcast,
		channel=CHANNEL_WHATSAPP,
		first_name=recipient,
		last_name=recipient,
	)


def get_result(broadcast: str, recipient: str) -> frappe._dict:
	"""Return a retried message as it is now, and give it up when its time is over.

	A message that a job is sending at this moment stays Retrying, because Meta may have it already.

	Returns:
		frappe._dict: channel, status, failure_reason, error_code and is_retryable.

	Raises:
		frappe.DoesNotExistError: The recipient is not on this broadcast.

	Side effects:
		May move the message to Failed, and then refreshes the counts and status of its channel.
		Commits the work so far (not in tests).
	"""
	fields = ["channel", "status", "failure_reason", "error_code", "is_retryable", "retry_count"]
	commit_progress()  # else this reads the status from before the job's commit
	row = get_recipient({"name": recipient, "broadcast": broadcast}, fields)
	if not row:
		raise frappe.DoesNotExistError
	marker = frappe.cache.get_value(_marker(recipient), expires=True)
	if (
		row.status != "Retrying"
		or not marker
		or marker["retry_count"] != row.retry_count
		or time.time() - marker["at"] < RETRY_WAIT_SECONDS
	):
		return row

	commit_progress()  # a new transaction before the lock, see `lock_recipient`
	free = frappe.db.get_value(
		MESSAGE_DOCTYPE, {"name": recipient, "status": "retrying"}, "name", for_update=True, skip_locked=True
	)
	if free:
		update_recipient(
			recipient,
			"Failed",
			error_code=RETRY_TIMEOUT,
			failure_reason=frappe._("Not sent within {0} seconds").format(RETRY_WAIT_SECONDS),
			is_retryable=1,
		)
		commit_progress()  # frees the message before the broadcast is locked, as a sender does
		_finish_channel(broadcast)
	return get_recipient({"name": recipient}, fields)


def _finish_channel(broadcast: str) -> None:
	"""Refresh the counts and the status of the channel, which allows the next retry."""
	from msuite_campaigns.broadcast.counters import refresh_counters

	status = frappe.db.get_value(
		"Broadcast Channel", {"parent": broadcast, "channel": CHANNEL_WHATSAPP}, "status"
	)
	if status in (STATUS_QUEUED, STATUS_IN_PROGRESS):
		refresh_counters(broadcast, CHANNEL_WHATSAPP)
