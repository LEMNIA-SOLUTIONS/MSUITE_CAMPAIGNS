# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""What AWS reports about a whole broadcast file. Results per person come from the channel apps."""

from __future__ import annotations

from typing import Any

import frappe
from frappe import _

from msuite_campaigns.broadcast.aws import launched_file
from msuite_campaigns.broadcast.constants import CHANNELS, STATUS_IN_PROGRESS, STATUS_QUEUED
from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.hub import MAX_LAUNCH_ERROR_LENGTH
from msuite_campaigns.broadcast.recipients import commit_progress, fail_waiting_recipients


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
