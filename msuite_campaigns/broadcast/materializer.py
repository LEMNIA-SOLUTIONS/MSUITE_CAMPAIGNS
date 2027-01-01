# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Broadcast Materializer service.

Extracts recipients from a Recipient List or Individual contact list, validates
channel reachability, filters out opt-outs and invalid addresses, and bulk-inserts
rows into `tabChannel Message`. Refreshes recipient counts on Broadcast Channel
and Broadcast documents.
"""

from __future__ import annotations

import json
from typing import Any

import frappe
from frappe import _
from frappe.utils import validate_email_address

from msuite_campaigns.broadcast.recipients import bulk_insert_recipients, count_recipients
from msuite_core.services.validation import phone as phone_validator


# The skipped people a channel keeps a list of; the count is always complete
MAX_SKIPPED_KEPT = 1000


def materialize(
	broadcast: str,
	channel: str,
	individual_rows: list[dict] | None = None,
) -> dict:
	"""Materialize recipient rows for a given broadcast and channel.

	Args:
		broadcast: Name of the Broadcast document.
		channel: Channel name ("WhatsApp", "Email", or "SMS").
		individual_rows: Optional list of dicts with 'address' and optional 'recipient_name'
			when Broadcast.recipient_source is 'Individual'.

	Returns:
		dict: {"queued": int, "dropped": int, "reasons": dict[str, int]}

	Raises:
		frappe.ValidationError: If channel is not configured on the Broadcast or source is invalid.

	Side effects:
		Inserts recipient rows into tabChannel Message (no commit; caller commits).
		Updates recipient_count on tabBroadcast Channel and total_recipients on tabBroadcast.
	"""
	broadcast_doc = frappe.get_doc("Broadcast", broadcast)
	channel_row = None
	for ch in broadcast_doc.channels or []:
		if ch.channel == channel:
			channel_row = ch
			break

	if not channel_row:
		frappe.throw(_("Channel {0} is not configured on Broadcast {1}.").format(channel, broadcast))

	reasons: dict[str, int] = {}

	def bump(reason: str) -> None:
		reasons[reason] = reasons.get(reason, 0) + 1

	rows_to_insert: list[dict] = []
	# who this channel leaves out, and why: shown on the broadcast report
	skipped: list[dict] = []

	# ponytail: whole list is held in memory (~50k ceiling, same as today); upgrade path = stream contacts by SQL when lists exceed that.

	if broadcast_doc.recipient_source == "Recipient List":
		if not broadcast_doc.recipient_list:
			frappe.throw(_("Recipient List is required when recipient source is 'Recipient List'."))

		rec_list = frappe.get_doc("Recipient List", broadcast_doc.recipient_list)
		contacts = rec_list.contacts_for(channel)
		skipped = rec_list.rejected_contacts(channel)
		reasons = {}
		for contact in skipped:
			reasons[contact["reason"]] = reasons.get(contact["reason"], 0) + 1

		child_row_map: dict[str, str] = {}
		for c in rec_list.contacts or []:
			addr = (
				c.email_normalized.lower() if channel == "Email" and c.email_normalized else (c.phone_e164 or "")
			)
			if addr and addr not in child_row_map:
				child_row_map[addr] = c.name

		for m in contacts:
			if channel == "Email":
				addr = (m.get("email_normalized") or m.get("email") or "").strip().lower()
			else:
				addr = (m.get("phone_e164") or "").strip()

			source_contact = m.get("source_contact") or child_row_map.get(addr)
			rows_to_insert.append(
				{
					"address": addr,
					"recipient_name": m.get("full_name") or m.get("recipient_name") or "",
					"recipient_data": m.get("recipient_data") or "{}",
					"source_contact": source_contact,
				}
			)

	elif broadcast_doc.recipient_source == "Individual":
		if individual_rows:
			region = phone_validator.get_system_default_region()
			seen_addresses: set[str] = set()
			valid_rows: list[dict] = []

			for item in rows_for_channel(channel, [c.channel for c in broadcast_doc.channels], individual_rows):
				raw_addr = str(item.get("address") or "").strip()
				norm_addr = clean_address(channel, raw_addr, region)
				if not norm_addr:
					bump("invalid_email" if channel == "Email" else "invalid_phone")
					reason = "Invalid email address" if channel == "Email" else "Invalid phone number"
					skipped.append({"name": item.get("recipient_name") or "", "address": raw_addr, "reason": reason})
					continue

				if norm_addr in seen_addresses:
					bump("duplicate")
					continue
				seen_addresses.add(norm_addr)

				valid_rows.append(
					{
						"address": norm_addr,
						"recipient_name": item.get("recipient_name") or "",
						"recipient_data": item.get("recipient_data") or "{}",
					}
				)

			if valid_rows:
				opted_out_addrs = _get_opted_out_addresses(channel, [r["address"] for r in valid_rows])
				for r in valid_rows:
					if r["address"] in opted_out_addrs:
						bump("unsubscribed")
						skipped.append({"name": r["recipient_name"], "address": r["address"], "reason": "Already unsubscribed"})
					else:
						rows_to_insert.append(r)

	frappe.db.set_value(
		"Broadcast Channel",
		channel_row.name,
		"skipped_contacts",
		json.dumps(skipped[:MAX_SKIPPED_KEPT]) if skipped else None,
		update_modified=False,
	)

	if rows_to_insert:
		from msuite_campaigns.broadcast.record_fields import fill_from_records, fill_names

		# variables filled from a field read it from each recipient's own record
		fill_from_records(broadcast_doc, channel, rows_to_insert)
		# someone added by address alone gets their lead's or contact's name
		fill_names(channel, rows_to_insert)
		for row in rows_to_insert:
			if not row.get("filled_from"):
				row["filled_from"] = "{}"
		bulk_insert_recipients(broadcast, channel, rows_to_insert)

	db_recipient_count = count_recipients({"broadcast": broadcast, "channel": channel})

	channel_row_name = frappe.db.get_value("Broadcast Channel", {"parent": broadcast, "channel": channel}, "name")
	if channel_row_name:
		frappe.db.set_value(
			"Broadcast Channel",
			channel_row_name,
			"recipient_count",
			db_recipient_count,
			update_modified=False,
		)

	from msuite_campaigns.broadcast.people import update_total_recipients

	update_total_recipients(broadcast)

	dropped_count = sum(reasons.values())
	return {
		"queued": len(rows_to_insert),
		"dropped": dropped_count,
		"reasons": reasons,
	}


def rows_for_channel(channel: str, channels: list[str], rows: list[dict]) -> list[dict]:
	"""Leave out the people typed in for another channel of an Individual broadcast.

	An email address is not a bad phone number when the broadcast also sends email, and the
	other way round. Without such a channel the row stays, so that it is reported as skipped.

	Args:
		channel: The channel to send on.
		channels: All channels of the broadcast.
		rows: Dicts with "address".

	Returns:
		list[dict]: The rows that this channel sends to, or reports as skipped.
	"""
	wants_email = channel == "Email"
	if not any((other == "Email") != wants_email for other in channels):
		return rows
	return [row for row in rows if ("@" in str(row.get("address") or row.get("email") or "")) == wants_email]


def clean_address(channel: str, raw: Any, region: str) -> str | None:
	"""Return the address of a person added by hand as a channel sends to it, or None for a bad one.

	Args:
		channel: Channel name ("WhatsApp", "Email", or "SMS").
		raw: What someone typed.
		region: Country of a phone number without a country code.
	"""
	address = str(raw or "").strip()
	if channel == "Email":
		address = address.lower()
		return address if address and validate_email_address(address, throw=False) else None
	parsed = phone_validator.normalize(address, region)
	return parsed["e164"] if parsed.get("e164") and parsed.get("status") == phone_validator.VALID else None


def _get_opted_out_addresses(channel: str, addresses: list[str]) -> set[str]:
	"""Look up unsubscribed addresses: Contacts, and for Email also Email Unsubscribe (SMS also asks the SMS app).

	Args:
		channel: Channel name ("WhatsApp", "Email", or "SMS").
		addresses: List of normalized addresses to check.

	Returns:
		set[str]: Set of matching addresses that have opted out on that channel.

	Side effects:
		Executes SELECT queries (no writes).
	"""
	opted_out: set[str] = set()
	if not addresses:
		return opted_out

	# The channel's app owns the canonical consent check (for SMS, every store a STOP is written to), so an
	# AWS-routed blast honours the same opt-outs as a send. It registers it in the msuite_opt_out_lookups hook.
	for path in frappe.get_hooks("msuite_opt_out_lookups", default={}).get(channel) or []:
		opted_out.update(frappe.get_attr(path)(addresses))

	chunk_size = 1000
	if channel in ("WhatsApp", "SMS"):
		field_name = "unsubscribed_whatsapp" if channel == "WhatsApp" else "unsubscribed_sms"
		for i in range(0, len(addresses), chunk_size):
			chunk = addresses[i : i + chunk_size]
			contacts = frappe.db.sql(
				f"""
				SELECT phone_e164, mobile_no, phone
				FROM `tabContact`
				WHERE `{field_name}` = 1
				  AND (phone_e164 IN %(chunk)s OR mobile_no IN %(chunk)s OR phone IN %(chunk)s)
				""",
				{"chunk": chunk},
				as_dict=True,
			)
			for c in contacts:
				for k in ("phone_e164", "mobile_no", "phone"):
					val = c.get(k)
					if val:
						opted_out.add(val)
	else:
		for i in range(0, len(addresses), chunk_size):
			chunk = addresses[i : i + chunk_size]
			contacts = frappe.db.sql(
				"""
				SELECT email_normalized, email_id
				FROM `tabContact`
				WHERE (unsubscribed_email = 1 OR unsubscribed = 1)
				  AND (email_normalized IN %(chunk)s OR email_id IN %(chunk)s)
				""",
				{"chunk": chunk},
				as_dict=True,
			)
			for c in contacts:
				if c.get("email_normalized"):
					opted_out.add(c["email_normalized"].lower())
				if c.get("email_id"):
					opted_out.add(c["email_id"].strip().lower())
			# someone without a Contact is only here
			unsubscribed = frappe.get_all(
				"Email Unsubscribe", filters={"email": ["in", chunk], "global_unsubscribe": 1}, pluck="email"
			)
			opted_out.update(email.strip().lower() for email in unsubscribed)

	return opted_out
