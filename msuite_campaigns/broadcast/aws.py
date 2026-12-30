# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""AWS delivery engine integration and manifest export for unified Broadcast channels.

Handles DynamoDB campaign key derivation, eligibility checks, NDJSON manifest generation
with keyset pagination, and provider-brokered S3 export and SQS campaign dispatch.
"""

from __future__ import annotations

import json
from collections.abc import Iterator
from typing import Any

import frappe
from frappe import _
from frappe.utils import cint

from msuite_campaigns.aws_pipeline import client
from msuite_campaigns.aws_pipeline.dispatch import (
	_check_size,
	_require_feature,
	email_routes_to_standard,
	get_min_recipient_threshold,
	is_ready,
)
from msuite_campaigns.aws_pipeline.manifest import header_line
from msuite_campaigns.aws_pipeline.rollup import dynamo_key
from msuite_campaigns.broadcast.constants import (
	RECIPIENT_INSERT_BATCH,
	SEND_QUEUE,
	SEND_TIMEOUT,
	SENDABLE_RECIPIENT_STATUSES,
)
from msuite_campaigns.broadcast.recipients import (
	get_recipients,
	lock_recipient,
	run_bookkeeping,
	skip_cancelled_recipients,
)

# How long a channel remembers the file that AWS got
LAUNCH_MARKER_SECONDS = 24 * 60 * 60


def dynamo_campaign_id(broadcast_doc: Any, channel: str) -> str:
	"""Return the DynamoDB analytics key for a broadcast doc and channel.

	A migrated blast keeps the key its in-flight AWS analytics already use.
	Uses broadcast_doc.campaign or broadcast_doc.legacy_name or broadcast_doc.name,
	or accepts a broadcast name string directly.

	Args:
		broadcast_doc: Broadcast document instance, dict-like object, or name string.
		channel: Channel name ("WhatsApp", "Email", or "SMS").

	Returns:
		str: DynamoDB campaign identifier (e.g. '{identifier}__{channel}').

	Exceptions:
		None.

	Side effects:
		None.
	"""
	if isinstance(broadcast_doc, str):
		return dynamo_key(broadcast_doc, channel)

	campaign = (
		getattr(broadcast_doc, "campaign", None)
		or (broadcast_doc.get("campaign") if isinstance(broadcast_doc, dict) else None)
	)
	legacy_name = (
		getattr(broadcast_doc, "legacy_name", None)
		or (broadcast_doc.get("legacy_name") if isinstance(broadcast_doc, dict) else None)
	)
	name = (
		getattr(broadcast_doc, "name", None)
		or (broadcast_doc.get("name") if isinstance(broadcast_doc, dict) else None)
	)
	identifier = campaign or legacy_name or name or ""
	return dynamo_key(identifier, channel)


def should_use_aws(broadcast_doc: Any, channel_row: Any) -> bool:
	"""Determine whether the channel should be routed through the AWS delivery engine.

	Evaluates:
	  1. channel_row delivery_engine == 'AWS'
	  1b. for Email, the provider's pushed engine and OAuth guard (``email_routes_to_standard``)
	  2. recipient_count > min_recipient_threshold (when threshold > 0, count <= threshold routes Standard)
	  3. is_ready(channel) (requires provider master switch, credentials, and plan feature)

	Args:
		broadcast_doc: Broadcast document instance or dict-like object.
		channel_row: Broadcast Channel child row or dict-like object.

	Returns:
		bool: True if the channel should take the AWS delivery path, False otherwise.

	Exceptions:
		None.

	Side effects:
		None.
	"""
	engine = (
		channel_row.get("delivery_engine")
		if isinstance(channel_row, dict)
		else getattr(channel_row, "delivery_engine", None)
	)
	if (engine or "AWS") != "AWS":
		return False

	channel_name = (
		channel_row.get("channel")
		if isinstance(channel_row, dict)
		else getattr(channel_row, "channel", "")
	)
	if (channel_name or "").lower() == "email":
		email_account = (
			channel_row.get("email_account")
			if isinstance(channel_row, dict)
			else getattr(channel_row, "email_account", None)
		)
		if email_routes_to_standard(email_account, broadcast_doc=broadcast_doc):
			return False

	count = int(
		(
			channel_row.get("recipient_count")
			if isinstance(channel_row, dict)
			else getattr(channel_row, "recipient_count", 0)
		)
		or 0
	)
	threshold = get_min_recipient_threshold()
	if threshold > 0 and count <= threshold:
		return False

	channel = (
		channel_row.get("channel")
		if isinstance(channel_row, dict)
		else getattr(channel_row, "channel", "")
	)
	return bool(is_ready((channel or "").lower()))


def _recipients_generator(broadcast: str, channel: str) -> Iterator[dict]:
	"""Generate sendable (Queued/Retrying) recipient rows using keyset pagination.

	Paginates using 'name > last' in chunks of RECIPIENT_INSERT_BATCH without OFFSET,
	ensuring memory-bounded streaming even for large blasts.
	Re-checks live opt-out against tabContact with the materializer's lookup helper;
	opted-out recipients are updated to 'Unsubscribed' in one grouped UPDATE per chunk
	and are omitted from yielding.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ("WhatsApp", "Email", or "SMS").

	Yields:
		dict: Plain dictionary representation of one sendable recipient.

	Exceptions:
		None.

	Side effects:
		Queries MariaDB tabChannel Message in batches.
		May execute grouped UPDATE on tabChannel Message for opted-out contacts.
	"""
	from frappe.utils import now_datetime
	from msuite_campaigns.broadcast.materializer import _get_opted_out_addresses

	last_name: str | None = None
	while True:
		filters = [
			["broadcast", "=", broadcast],
			["channel", "=", channel],
			["status", "in", list(SENDABLE_RECIPIENT_STATUSES)],
		]
		if last_name:
			filters.append(["name", ">", last_name])

		rows = get_recipients(
			filters,
			[
				"name",
				"broadcast",
				"channel",
				"address",
				"recipient_name",
				"recipient_data",
				"status",
				"retry_count",
				"provider_message_id",
			],
			limit=RECIPIENT_INSERT_BATCH,
		)
		if not rows:
			break

		addresses = [r["address"] for r in rows if r.get("address")]
		opted_out = _get_opted_out_addresses(channel, addresses)
		if opted_out:
			opted_out_names = [r["name"] for r in rows if r.get("address") in opted_out]
			if opted_out_names:
				frappe.db.sql(
					"""
					UPDATE `tabChannel Message`
					SET `status` = 'unsubscribed', `modified` = %(now)s
					WHERE `name` IN %(names)s
					""",
					{"now": now_datetime(), "names": tuple(opted_out_names)},
				)

		for row in rows:
			if row.get("address") not in opted_out:
				yield row

		if len(rows) < RECIPIENT_INSERT_BATCH:
			break
		last_name = rows[-1]["name"]


def _get_channel_adapter(channel: str) -> dict:
	"""Retrieve the registered broadcast adapter for the given channel.

	Args:
		channel: Channel name ("WhatsApp", "Email", or "SMS").

	Returns:
		dict: Adapter dictionary satisfying the broadcast adapter contract.

	Raises:
		frappe.ValidationError: If adapter resolution fails or channel not supported.

	Side effects:
		None.
	"""
	try:
		from msuite_campaigns.broadcast.adapters import require_channel_adapter

		return require_channel_adapter(channel)
	except (ImportError, ModuleNotFoundError):
		import sys

		if "msuite_campaigns.broadcast.adapters" in sys.modules:
			mod = sys.modules["msuite_campaigns.broadcast.adapters"]
			if hasattr(mod, "require_channel_adapter"):
				return mod.require_channel_adapter(channel)
		frappe.throw(_("{0} is not installed on this site").format(channel))


def _queue_recording(broadcast: str, channel: str, after: str = "") -> None:
	"""Queue `record_outbound` for the people after a name, when the current work is committed."""
	frappe.enqueue(
		record_outbound,
		queue=SEND_QUEUE,
		timeout=SEND_TIMEOUT,
		enqueue_after_commit=True,
		broadcast=broadcast,
		channel=channel,
		after=after,
	)


def record_outbound(broadcast: str, channel: str, after: str = "") -> None:
	"""Background job: put the messages AWS sends into their Inbox conversations.

	Does one page of people and queues the next page as a new job. So a large list does not
	run out of time, and other sends get their turn. Safe to run again: a message that already
	has a conversation is skipped. Their status comes from the delivery results, not from here.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ("WhatsApp", "Email", or "SMS").
		after: Name of the last person of the page before. Empty for the first page.

	Side effects:
		Fills in the broadcast's Channel Messages, and commits after each one. An error on
		one person is logged and the rest go on.
	"""
	broadcast_doc = frappe.get_doc("Broadcast", broadcast)
	channel_row = broadcast_doc.channel_row(channel)
	record = _get_channel_adapter(channel)["record_outbound"]
	filters = [
		["broadcast", "=", broadcast],
		["channel", "=", channel],
		["name", ">", after],
		["conversation", "is", "not set"],
		["status", "not in", ["Skipped", "Unsubscribed"]],  # not in the list AWS got
	]

	def record_one(recipient: dict) -> None:
		"""Record one message, unless another run did so since the list was read."""
		row = lock_recipient(recipient["name"])
		if row and not row.conversation:
			record(broadcast_doc, channel_row, recipient)

	recipients = get_recipients(filters, limit=RECIPIENT_INSERT_BATCH)
	for recipient in recipients:
		run_bookkeeping(
			lambda recipient=recipient: record_one(recipient), "Broadcast message not recorded in the Inbox"
		)
	skip_cancelled_recipients(broadcast, channel)
	if len(recipients) == RECIPIENT_INSERT_BATCH:
		_queue_recording(broadcast, channel, after=recipients[-1]["name"])


def _launch_key(broadcast: str, channel: str) -> str:
	"""Return the cache key that remembers the file AWS got for a channel."""
	return f"broadcast_aws_triggered:{broadcast}:{channel}"


def launched_file(broadcast: str, channel: str) -> str | None:
	"""Return the S3 key of the last file AWS got for a channel, or None when it is not known (any more)."""
	launch = frappe.cache.get_value(_launch_key(broadcast, channel))
	return launch.get("s3_key") if isinstance(launch, dict) else None


def forget_launch(broadcast: str, channel: str) -> None:
	"""Let the channel launch on AWS again. Only a Retry may do this: the marker stops double sends."""
	frappe.cache.delete_value(_launch_key(broadcast, channel))


def close_launch(broadcast: str, channel: str) -> None:
	"""Stop taking reports about the last file of a channel, because the site now sends by itself.

	AWS can report a failed file again after 16 minutes. That must not fail a message which someone
	retried since. The marker stays, so the channel does not launch on AWS again before `forget_launch`.
	"""
	if launched_file(broadcast, channel):
		frappe.cache.set_value(_launch_key(broadcast, channel), {"s3_key": ""}, expires_in_sec=LAUNCH_MARKER_SECONDS)


def export_and_enqueue_channel(broadcast: str, channel: str) -> dict:
	"""Export recipient manifest to S3 and trigger AWS campaign execution for a channel.

	Enforces strict ordering:
	  1. Presign upload URL
	  2. Upload NDJSON manifest to S3
	  3. Sync credentials via adapter sync_secret (aborts before trigger on error)
	  4. Trigger campaign via provider relay
	  5. Queue the job that records the outbound messages in the Inbox

	Guard:
	  A crash after trigger must not re-trigger on retry. Uses frappe.cache marker
	  ('broadcast_aws_triggered:{broadcast}:{channel}') for idempotency.
	  Subsequent invocations detect the cached result and return without triggering again.
	  A Retry clears it first (`forget_launch`). Its rows carry `send_try`, because AWS sends
	  each try of a person only once.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ("WhatsApp", "Email", or "SMS").

	Returns:
		dict: {"s3_key": str, "message_id": str, "queued": int}

	Raises:
		frappe.ValidationError: On missing channel row, feature disabled, size limit exceeded,
			or sync_secret failure.

	Side effects:
		Uploads NDJSON to S3, dispatches SQS trigger via provider, writes to tabBroadcast Channel
		and frappe.cache. Enqueues `record_outbound`.
	"""
	cache_key = _launch_key(broadcast, channel)
	cached = frappe.cache.get_value(cache_key)
	if cached and isinstance(cached, dict):
		return cached

	broadcast_doc = frappe.get_doc("Broadcast", broadcast)
	channel_row = None
	for row in broadcast_doc.channels or []:
		if row.channel == channel:
			channel_row = row
			break

	if not channel_row:
		frappe.throw(_("Channel '{0}' not found on Broadcast '{1}'.").format(channel, broadcast))

	_require_feature((channel or "").lower())

	adapter = _get_channel_adapter(channel)
	campaign_id = dynamo_campaign_id(broadcast_doc, channel)

	header_fn = adapter.get("manifest_header")
	if not header_fn or not callable(header_fn):
		frappe.throw(_("Adapter for '{0}' does not provide manifest_header.").format(channel))

	header = dict(header_fn(broadcast_doc, channel_row) or {})
	header["bulk_doctype"] = "Broadcast"
	header["bulk_doc_name"] = broadcast
	header["campaign_id"] = campaign_id

	row_fn = adapter.get("manifest_row")
	if not row_fn or not callable(row_fn):
		frappe.throw(_("Adapter for '{0}' does not provide manifest_row.").format(channel))

	lines = [header_line(header)]
	count = 0
	for recipient in _recipients_generator(broadcast, channel):
		row_data = row_fn(broadcast_doc, channel_row, recipient)
		if send_try := cint(recipient.get("retry_count")):
			row_data["send_try"] = send_try
		lines.append(json.dumps(row_data, separators=(",", ":")))
		count += 1

	body = "\n".join(lines)

	# 1. Presign
	slot = client.request_upload_url(channel, "Broadcast", broadcast)
	_check_size(body, slot.get("max_bytes"))

	# 2. Upload
	client.upload_manifest(slot["url"], body)

	# 3. Sync secret (failure aborts before trigger)
	sync_fn = adapter.get("sync_secret")
	if sync_fn and callable(sync_fn):
		try:
			sync_fn(broadcast_doc, channel_row)
		except Exception as e:
			frappe.throw(
				_("Failed to sync {0} credentials for the AWS execution plane: {1}").format(channel, e)
			)

	# 4. Trigger
	trigger_kwargs: dict[str, Any] = {
		"key": slot["key"],
		"channel": channel,
		"bulk_doctype": "Broadcast",
		"bulk_doc_name": broadcast,
		"campaign_id": campaign_id,
		"recipient_count": count,
	}
	if (channel or "").lower() == "email":
		trigger_kwargs["mailbox"] = header.get("mailbox") or ""
		trigger_kwargs["mailbox_provider"] = header.get("mailbox_provider") or ""
		trigger_kwargs["mailbox_auth"] = header.get("mailbox_auth") or ""

	result = client.trigger_campaign(**trigger_kwargs)

	# Record trigger on channel row & cache to guard against re-trigger on retry
	frappe.db.set_value(
		"Broadcast Channel",
		channel_row.name,
		{"status": "In Progress", "launch_error": ""},
		update_modified=False,
	)
	channel_row.status = "In Progress"
	channel_row.launch_error = ""

	response_payload = {
		"s3_key": slot["key"],
		"message_id": result.get("message_id"),
		"queued": count,
	}
	frappe.cache.set_value(cache_key, response_payload, expires_in_sec=LAUNCH_MARKER_SECONDS)

	# 5. Record outbound messages, in a job of its own: it takes long for a large list, and
	# until this launch commits no delivery result can find its recipient
	if callable(adapter.get("record_outbound")):
		_queue_recording(broadcast, channel)

	frappe.logger().info(
		f"broadcast aws: Broadcast {broadcast} ({channel}) -> {slot['key']} "
		f"({count} recipients, sqs {result.get('message_id')})"
	)

	return response_payload
