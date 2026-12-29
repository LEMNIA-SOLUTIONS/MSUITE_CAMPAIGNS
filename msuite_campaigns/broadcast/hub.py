# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Broadcast Dispatch Hub service.

Orchestrates multi-channel broadcast previews, per-channel transactional launches
with savepoint isolation, AWS vs Standard delivery engine routing, and lifecycle
action delegation (pause, resume, cancel, retry).
"""

from __future__ import annotations

from typing import Any

import frappe
from frappe import _

from msuite_core.services.validation import phone as phone_validator

MAX_LAUNCH_ERROR_LENGTH: int = 500


def _get_aws_module() -> Any:
	"""Dynamically import and return the broadcast.aws module if available."""
	try:
		import importlib

		return importlib.import_module("msuite_campaigns.broadcast.aws")
	except (ImportError, ModuleNotFoundError):
		return None


def resolve_delivery_engine(doc: Any, row: Any) -> str:
	"""Return the delivery engine of a channel row, deciding and storing it once.

	The client never picks the engine. A blank row is decided here from the provider
	setup (`aws.should_use_aws`: provider engine, mailbox guard, threshold, readiness)
	and the result is stored on the row. A row that already holds `AWS` or `Standard`
	keeps it, so a retry stays on the engine chosen at the first send.

	Args:
		doc: Broadcast Document instance.
		row: Broadcast Channel child row instance or dict.

	Returns:
		str: "AWS" or "Standard".

	Raises:
		None. A failed provider check falls back to "Standard" and is not stored.

	Side effects:
		Writes `delivery_engine` on the Broadcast Channel row when it was blank.
	"""
	engine = row.get("delivery_engine")
	if engine in ("AWS", "Standard"):
		return engine

	aws = _get_aws_module()
	try:
		decided = "AWS" if aws and aws.should_use_aws(doc, row) else "Standard"
	except Exception:
		frappe.log_error(title="Broadcast delivery engine check failed", message=frappe.get_traceback())
		return "Standard"

	if row.get("name"):
		frappe.db.set_value("Broadcast Channel", row.get("name"), "delivery_engine", decided, update_modified=False)
	if isinstance(row, dict):
		row["delivery_engine"] = decided
	else:
		row.delivery_engine = decided
	return decided


def _is_stored_aws(row: Any) -> bool:
	"""Say whether a channel row was already handed to the AWS engine.

	Reads the stored value only. Pause and resume must never decide the engine of a
	row that is already running, because a provider change mid-run would flip it.

	Args:
		row: Broadcast Channel child row instance or dict.

	Returns:
		bool: True only when the stored `delivery_engine` is "AWS".

	Raises:
		None.

	Side effects:
		None.
	"""
	if not row:
		return False
	engine = row.get("delivery_engine")
	return engine == "AWS"


def _is_aws_engine(doc: Any, row: Any) -> bool:
	"""Say whether a channel row sends through the AWS engine.

	Args:
		doc: Broadcast Document instance.
		row: Broadcast Channel child row instance or dict.

	Returns:
		bool: True when the resolved engine is AWS, False otherwise (or for an empty row).

	Raises:
		None.

	Side effects:
		May store the decided engine on the row (see `resolve_delivery_engine`).
	"""
	if not row:
		return False
	return resolve_delivery_engine(doc, row) == "AWS"


def preview(payload: dict[str, Any]) -> dict[str, Any]:
	"""Compute reachable vs dropped counts per channel without writing to DB.

	Reuses `RecipientList.contacts_for` and `RecipientList.rejection_breakdown`
	when `recipient_source` is 'Recipient List', or validates and deduplicates
	using materializer normalization helpers when 'Individual'.

	Args:
		payload: Dictionary containing:
			- recipient_source: 'Recipient List' or 'Individual'
			- recipient_list: Name of Recipient List document or None
			- channels: List of channel names ('WhatsApp', 'Email', 'SMS')
			- individual_rows: List of dicts with 'address' and optional 'recipient_name'

	Returns:
		dict[str, Any]: {
			"channels": {<channel>: {"reachable": int, "dropped": int, "reasons": dict}},
			"total": int
		}

	Raises:
		None.

	Side effects:
		None (writes nothing to the database).
	"""
	recipient_source = payload.get("recipient_source")
	channels = payload.get("channels") or []
	channels_out: dict[str, dict[str, Any]] = {}

	if recipient_source == "Recipient List":
		rec_list_name = payload.get("recipient_list")
		rec_list = frappe.get_doc("Recipient List", rec_list_name) if rec_list_name else None
		total = len(rec_list.contacts or []) if rec_list else 0

		for ch in channels:
			if rec_list:
				contacts = rec_list.contacts_for(ch)
				reasons = rec_list.rejection_breakdown(ch)
				reachable = len(contacts)
				# people who unsubscribed everywhere are skipped when it is sent, too
				from msuite_campaigns.broadcast.materializer import _get_opted_out_addresses

				key = "email" if ch == "Email" else "phone_e164"
				addresses = [c.get(key) for c in contacts if c.get(key)]
				opted_out = len(_get_opted_out_addresses(ch, addresses)) if addresses else 0
				if opted_out:
					reasons["Already unsubscribed"] = reasons.get("Already unsubscribed", 0) + opted_out
					reachable -= opted_out
				dropped = sum(reasons.values())
			else:
				reachable = 0
				dropped = 0
				reasons = {}

			channels_out[ch] = {
				"reachable": reachable,
				"dropped": dropped,
				"reasons": reasons,
			}
	else:
		ind_rows = payload.get("individual_rows") or []
		total = len(ind_rows)
		from msuite_campaigns.broadcast.materializer import clean_address, rows_for_channel

		region = phone_validator.get_system_default_region()

		for ch in channels:
			reasons: dict[str, int] = {}

			def bump(reason: str) -> None:
				reasons[reason] = reasons.get(reason, 0) + 1

			seen_addresses: set[str] = set()
			valid_rows: list[str] = []

			for item in rows_for_channel(ch, channels, ind_rows):
				norm_addr = clean_address(ch, item.get("address"), region)
				if not norm_addr:
					bump("invalid_email" if ch == "Email" else "invalid_phone")
					continue

				if norm_addr in seen_addresses:
					bump("duplicate")
					continue
				seen_addresses.add(norm_addr)
				valid_rows.append(norm_addr)

			if valid_rows:
				from msuite_campaigns.broadcast.materializer import _get_opted_out_addresses

				opted_out = _get_opted_out_addresses(ch, valid_rows)
				reachable = 0
				for addr in valid_rows:
					if addr in opted_out:
						bump("unsubscribed")
					else:
						reachable += 1
			else:
				reachable = 0

			channels_out[ch] = {
				"reachable": reachable,
				"dropped": sum(reasons.values()),
				"reasons": reasons,
			}

	return {
		"channels": channels_out,
		"total": total,
	}


def _ensure_inbox(row: Any) -> str:
	"""Return the Inbox that a channel row's messages belong to, created when the channel has none.

	Only call it when `recipients.has_message_log()` is true: it needs the Inbox app.
	"""
	from msuite_inbox.inbox.services.outbound import ensure_inbox

	return ensure_inbox(row.channel, row.get(f"{row.channel.lower()}_account"))


def launch(
	broadcast: str,
	individual_rows: list[dict[str, Any]] | None = None,
	channels: list[str] | None = None,
) -> dict[str, dict[str, Any]]:
	"""Launch targeted channels of a Broadcast with per-channel savepoint isolation.

	For each targeted channel row:
	1. Validates channel via adapter's optional `validate_channel`.
	2. Materializes recipient rows into `tabChannel Message`.
	3. If `recipient_count == 0`, leaves the row in Draft and reports dropped.
	4. Puts the rows in the sender account's Inbox, which is created when missing.
	5. Invokes `lifecycle.launch(broadcast, channel)`.
	6. If the channel transitioned to `Queued`, calls `hub.start_channel`.
	7. When any channel got recipients, calls the `broadcast_after_launch` hooks.

	Each channel executes inside its own database savepoint. A failure in one channel
	rolls back only that channel's operations, records `launch_error` on the channel row
	and parent Broadcast, and allows other channels to proceed.

	Args:
		broadcast: Name of the Broadcast document.
		individual_rows: Optional recipient rows when Broadcast.recipient_source is 'Individual'.
		channels: Optional list of channel names to launch. If None, targets all channel rows.

	Returns:
		dict[str, dict[str, Any]]: Mapping of channel name to:
			{"status": str, "queued": int, "dropped": int, "error": str | None}

	Raises:
		None.

	Side effects:
		Inserts recipient rows in DB.
		Transitions channel and broadcast lifecycle statuses.
		Enqueues delivery jobs.
		Updates `launch_error` on failures.
	"""
	doc = frappe.get_doc("Broadcast", broadcast)
	target_rows = [r for r in (doc.channels or []) if not channels or r.channel in channels]
	results: dict[str, dict[str, Any]] = {}

	for row in target_rows:
		sp = f"sp_launch_{row.channel}_{frappe.generate_hash(length=8)}"
		frappe.db.savepoint(sp)
		try:
			from msuite_campaigns.broadcast.adapters import require_channel_adapter
			from msuite_campaigns.broadcast.recipients import require_message_log, set_inbox
			from msuite_campaigns.broadcast.template_check import check_whatsapp_mapped
			from msuite_campaigns.broadcast.whatsapp_template_switch import check_enabled

			require_message_log()
			check_enabled(row)
			check_whatsapp_mapped(row)
			adapter = require_channel_adapter(row.channel)
			val_fn = adapter.get("validate_channel")
			if val_fn and callable(val_fn):
				val_fn(doc, row)

			from msuite_campaigns.broadcast.materializer import materialize

			mat = materialize(broadcast, row.channel, individual_rows=individual_rows)
			queued = mat.get("queued", 0)
			dropped = mat.get("dropped", 0)

			if queued == 0:
				frappe.db.release_savepoint(sp)
				results[row.channel] = {
					"status": "Draft",
					"queued": 0,
					"dropped": dropped,
					"error": None,
				}
				continue

			set_inbox(broadcast, row.channel, _ensure_inbox(row))

			from msuite_campaigns.broadcast.lifecycle import launch as lifecycle_launch

			launch_res = lifecycle_launch(broadcast, row.channel)

			if launch_res.get(row.channel) == "Queued":
				start_channel(broadcast, row.channel)
				new_status = frappe.db.get_value("Broadcast Channel", row.name, "status")
			else:
				new_status = launch_res.get(row.channel) or frappe.db.get_value("Broadcast Channel", row.name, "status")

			frappe.db.release_savepoint(sp)
			# An earlier failed launch left its error here; this one went out.
			if row.get("launch_error"):
				frappe.db.set_value("Broadcast Channel", row.name, "launch_error", "", update_modified=False)
			results[row.channel] = {
				"status": new_status,
				"queued": queued,
				"dropped": dropped,
				"error": None,
			}
		except Exception as exc:
			frappe.db.rollback(save_point=sp)
			err_msg = str(exc)
			frappe.db.set_value("Broadcast Channel", row.name, "launch_error", err_msg, update_modified=False)
			frappe.db.set_value("Broadcast", broadcast, "launch_error", err_msg, update_modified=False)
			current_status = frappe.db.get_value("Broadcast Channel", row.name, "status")
			results[row.channel] = {
				"status": current_status,
				"queued": 0,
				"dropped": 0,
				"error": err_msg,
			}

	launched = [r for r in results.values() if r["queued"]]
	if launched and not any(r["error"] for r in results.values()) and doc.launch_error:
		frappe.db.set_value("Broadcast", broadcast, "launch_error", "", update_modified=False)
	if launched:
		_run_after_launch_hooks(broadcast, results)

	return results


# Apps act on a launched broadcast through this hook, so Campaigns needs none of them:
# custom_crm makes a CRM Lead for each recipient who has none.
AFTER_LAUNCH_HOOK = "broadcast_after_launch"


def _run_after_launch_hooks(broadcast: str, results: dict[str, dict[str, Any]]) -> None:
	"""Call each `broadcast_after_launch` hook with the broadcast and the channels that launched.

	A hook gets `(broadcast, channels)`, where channels lists the channels given
	recipients. A hook that fails is logged and never fails the launch: the
	broadcast is already on its way.
	"""
	channels = [channel for channel, result in results.items() if result["queued"]]
	for path in frappe.get_hooks(AFTER_LAUNCH_HOOK) or []:
		savepoint = f"sp_after_launch_{frappe.generate_hash(length=8)}"
		frappe.db.savepoint(savepoint)
		try:
			frappe.get_attr(path)(broadcast, channels)
			frappe.db.release_savepoint(savepoint)
		except Exception:
			frappe.db.rollback(save_point=savepoint)
			frappe.log_error(title=f"Broadcast after-launch hook failed: {path}", message=frappe.get_traceback())


def start_channel(broadcast: str, channel: str) -> None:
	"""Transition a Queued channel row to In Progress and dispatch sending.

	Advances status from Queued to In Progress via `lifecycle.transition_channel`
	if not already In Progress (making start_channel idempotent).
	Checks if `broadcast/aws.py` exists and `aws.should_use_aws(doc, row)` is True.
	If so, dispatches to `aws.export_and_enqueue_channel` (skipping re-export if
	already In Progress); otherwise, routes to the Standard engine keyset worker via
	`enqueue.enqueue_broadcast_channel`.

	Wraps engine dispatch: on any exception moves the row from In Progress to Failed
	via `lifecycle.transition_channel`, sets `launch_error` (truncated to
	`MAX_LAUNCH_ERROR_LENGTH`) on the channel row and parent broadcast, and re-raises.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ('WhatsApp', 'Email', or 'SMS').

	Returns:
		None.

	Raises:
		frappe.ValidationError: If status transition is not permitted or channel not found.
		Exception: Re-raises any exception that occurs during engine dispatch.

	Side effects:
		Updates channel row and parent broadcast status to 'In Progress' or 'Failed'.
		Enqueues background delivery jobs.
		Updates `launch_error` on failures.
	"""
	doc = frappe.get_doc("Broadcast", broadcast)
	row = doc.channel_row(channel)
	if not row:
		frappe.throw(_("Channel {0} not found on Broadcast {1}").format(channel, broadcast), frappe.ValidationError)

	from msuite_campaigns.broadcast.lifecycle import transition_channel

	already_in_progress = (row.status == "In Progress")
	if not already_in_progress:
		transition_channel(broadcast, channel, "In Progress")
		doc = frappe.get_doc("Broadcast", broadcast)
		row = doc.channel_row(channel)

	use_aws = _is_aws_engine(doc, row)
	if use_aws and already_in_progress:
		return

	try:
		if use_aws:
			aws = _get_aws_module()
			if not aws:
				frappe.throw(_("msuite_campaigns.broadcast.aws module not found"), frappe.ValidationError)
			try:
				aws.export_and_enqueue_channel(broadcast, channel)
			except TypeError:
				aws.export_and_enqueue_channel(doc, row)
		else:
			from msuite_campaigns.broadcast.enqueue import enqueue_broadcast_channel

			enqueue_broadcast_channel(broadcast, channel)
	except Exception as exc:
		err_msg = str(exc)[:MAX_LAUNCH_ERROR_LENGTH]
		try:
			transition_channel(broadcast, channel, "Failed")
		except Exception:
			frappe.db.set_value("Broadcast Channel", row.name, "status", "Failed", update_modified=False)
			frappe.db.set_value("Broadcast", broadcast, "status", "Failed", update_modified=False)
		frappe.db.set_value("Broadcast Channel", row.name, "launch_error", err_msg, update_modified=False)
		frappe.db.set_value("Broadcast", broadcast, "launch_error", err_msg, update_modified=False)
		raise


def pause(broadcast: str, channel: str | None = None) -> dict[str, str]:
	"""Pause running channel rows on a Broadcast.

	Guards against pausing AWS-engine rows that are already In Progress, raising
	frappe.ValidationError ('cannot pause after hand-off to AWS').

	Args:
		broadcast: Name of the Broadcast document.
		channel: Optional channel name. If None, applies to all eligible rows.

	Returns:
		dict[str, str]: Mapping of touched channels to their new status.

	Raises:
		frappe.ValidationError: If channel is invalid, transition illegal, or attempting
			to pause an AWS row that is already In Progress.

	Side effects:
		Updates channel and broadcast status to Paused in DB. Commits before and after
		(not in tests).
	"""
	doc = frappe.get_doc("Broadcast", broadcast)
	target_rows = [r for r in (doc.channels or []) if not channel or r.channel == channel]
	for r in target_rows:
		if r.status == "In Progress" and _is_stored_aws(r):
			frappe.throw(_("cannot pause after hand-off to AWS"), frappe.ValidationError)

	from msuite_campaigns.broadcast import lifecycle
	from msuite_campaigns.broadcast.recipients import run_again_on_clash

	# SMS counts each send on the row that this locks
	return run_again_on_clash(lambda: lifecycle.pause(broadcast, channel=channel))


def resume(broadcast: str, channel: str | None = None) -> dict[str, str]:
	"""Resume paused channel rows on a Broadcast.

	Restarts sending for every row that ends Queued OR In Progress after lifecycle.resume.
	Guards against re-exporting AWS engine rows.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Optional channel name. If None, applies to all eligible rows.

	Returns:
		dict[str, str]: Mapping of touched channels to their new status.

	Raises:
		frappe.ValidationError: If channel is invalid or transition illegal.

	Side effects:
		Updates channel and broadcast status in DB.
		Enqueues delivery jobs for resumed channels.
	"""
	from msuite_campaigns.broadcast import lifecycle

	res = lifecycle.resume(broadcast, channel=channel)
	doc = frappe.get_doc("Broadcast", broadcast)
	for ch, st in res.items():
		if st in ("Queued", "In Progress"):
			row = doc.channel_row(ch)
			if _is_stored_aws(row):
				continue
			start_channel(broadcast, ch)
	return res


def retry(broadcast: str, channel: str | None = None) -> dict[str, str]:
	"""Retry Failed or Partially Failed channel rows on a Broadcast.

	Starts delivery via `hub.start_channel` for any rows that transitioned to Queued.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Optional channel name. If None, applies to all eligible rows.

	Returns:
		dict[str, str]: Mapping of touched channels to their new status.

	Raises:
		frappe.ValidationError: If channel is invalid or transition illegal.

	Side effects:
		Requeues failed recipient rows, updates status in DB, and enqueues delivery jobs.
	"""
	from msuite_campaigns.broadcast import lifecycle

	return _send_again(broadcast, lifecycle.retry_failed(broadcast, channel=channel))


def retry_recipient(broadcast: str, recipient: str) -> dict[str, str]:
	"""Send one failed recipient again: requeue it and start its channel.

	One WhatsApp message is sent by itself, see `quick_retry`. Anything else goes the way of its
	channel, which can be AWS (`_send_again`). So does a person whom AWS paused because of Meta's
	marketing limit: only AWS knows when the pause ends.

	Side effects:
		Updates the recipient, channel and Broadcast status, clears the error of the earlier
		launch, and enqueues delivery.
	"""
	from msuite_campaigns.broadcast import aws, lifecycle, quick_retry
	from msuite_campaigns.broadcast.constants import AWS_PAUSED_ERROR_CODE
	from msuite_campaigns.broadcast.recipients import get_recipient

	failed = get_recipient({"name": recipient, "broadcast": broadcast}, ["error_code"])
	is_paused = failed and failed.error_code == AWS_PAUSED_ERROR_CODE
	statuses = lifecycle.retry_recipient(broadcast, recipient)
	if not is_paused and quick_retry.can_send_alone(broadcast, recipient):
		_clear_launch_error(broadcast, list(statuses))
		for channel in statuses:
			aws.close_launch(broadcast, channel)
		quick_retry.send_alone(broadcast, recipient)
		return statuses
	return _send_again(broadcast, statuses)


def _clear_launch_error(broadcast: str, channels: list[str]) -> None:
	"""Clear the error of channels that are sent again. The Broadcast keeps the error of another channel.

	Side effects:
		Updates `launch_error` on the channel rows and on the Broadcast (no commit; caller commits).
	"""
	rows = {"parent": broadcast, "channel": ["in", channels]}
	frappe.db.set_value("Broadcast Channel", rows, "launch_error", "", update_modified=False)
	other_error = frappe.db.get_value(
		"Broadcast Channel",
		{"parent": broadcast, "launch_error": ["is", "set"], "status": ["!=", "Completed"]},
		"launch_error",
	)
	frappe.db.set_value("Broadcast", broadcast, "launch_error", other_error or "", update_modified=False)


def _send_again(broadcast: str, statuses: dict[str, str]) -> dict[str, str]:
	"""Start the channels that a Retry moved to Queued, and return `statuses`.

	Side effects:
		Clears the error of the earlier launch and the marker that stops a second launch on AWS.
		Enqueues delivery.
	"""
	from msuite_campaigns.broadcast.aws import forget_launch

	queued = [channel for channel, status in statuses.items() if status == "Queued"]
	if queued:
		_clear_launch_error(broadcast, queued)
	for channel in queued:
		forget_launch(broadcast, channel)
		start_channel(broadcast, channel)
	return statuses


def cancel(broadcast: str, channel: str | None = None) -> dict[str, str]:
	"""Cancel non-terminal channel rows on a Broadcast.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Optional channel name. If None, applies to all eligible rows.

	Returns:
		dict[str, str]: Mapping of touched channels to their new status.

	Raises:
		frappe.ValidationError: If channel is invalid or transition illegal.

	Side effects:
		Updates channel and broadcast status to Cancelled in DB. Then marks the recipients
		of cancelled channels not sent yet (Queued or Retrying) as Skipped, so the report
		does not show them as still waiting. Commits before and after each (not in tests).
	"""
	from msuite_campaigns.broadcast import lifecycle
	from msuite_campaigns.broadcast.counters import request_counter_refresh
	from msuite_campaigns.broadcast.recipients import run_again_on_clash, skip_cancelled_recipients

	# SMS counts each send on the row that this locks
	results = run_again_on_clash(lambda: lifecycle.cancel(broadcast, channel=channel))
	for ch in results:
		skip_cancelled_recipients(broadcast, ch)
		request_counter_refresh(broadcast, ch)
	return results
