# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
Fill template variables from each recipient's own record.

A broadcast can fill a template variable from a field of a record type (its
Reference Doctype), such as `{{ organization }}` from CRM Lead's Organization.
At send time the value is read from the recipient's `recipient_data`, which
holds only the fields its list kept. A list made from leads without those
fields gave every email a blank. So when the broadcast takes its recipients,
each one's record is found by its address and the mapped fields are added.
A value the list already holds is kept.
"""

from __future__ import annotations

import json
from typing import Any

import frappe

FILL_FIELD = "Field"


def mapped_fields(broadcast_doc: Any) -> list[str]:
	"""The fields of the Reference Doctype the broadcast's variables are filled from."""
	if not broadcast_doc.get("reference_doctype"):
		return []
	fields = {
		row.field
		for row in broadcast_doc.get("template_variable_map") or []
		if (row.get("fill_type") or FILL_FIELD) == FILL_FIELD and row.get("field")
	}
	return sorted(fields)


def fill_from_records(broadcast_doc: Any, channel: str, rows: list[dict]) -> None:
	"""Add each row's mapped field values, read from the record its address belongs to.

	Args:
		broadcast_doc: The Broadcast, for its Reference Doctype and variables.
		channel: "Email" matches the record's email fields; other channels its phone fields.
		rows: Dicts with `address` and `recipient_data` (JSON text or dict). Changed in place:
			`recipient_data` is written back as JSON text.
	"""
	doctype = broadcast_doc.get("reference_doctype")
	fields = mapped_fields(broadcast_doc)
	if not doctype or not fields or not rows:
		return

	data_by_row = [_data(row.get("recipient_data")) for row in rows]
	missing = [
		(row, data) for row, data in zip(rows, data_by_row) if any(_blank(data.get(f)) for f in fields)
	]
	if not missing:
		return

	values = _record_values(doctype, channel, fields, {row["address"] for row, _ in missing if row.get("address")})
	for row, data in missing:
		record = values.get(_key(channel, row.get("address")))
		if not record:
			continue
		for field in fields:
			if _blank(data.get(field)) and not _blank(record.get(field)):
				data[field] = record[field]
		row["recipient_data"] = json.dumps(data, default=str)


def _record_values(doctype: str, channel: str, fields: list[str], addresses: set[str]) -> dict[str, dict]:
	"""The mapped fields of the records these addresses belong to, by address.

	When two records share an address, the one changed last is used.
	"""
	meta = frappe.get_meta(doctype)
	kind = "Email" if channel == "Email" else "Phone"
	address_fields = [df.fieldname for df in meta.fields if df.fieldtype == "Data" and df.options == kind]
	if kind == "Phone":
		address_fields += [df.fieldname for df in meta.fields if df.fieldtype == "Phone"]
	readable = [f for f in fields if f == "name" or meta.has_field(f)]
	if not address_fields or not readable or not addresses:
		return {}

	wanted = {_key(channel, a) for a in addresses}
	lookups = set(addresses) | wanted
	if kind == "Phone":
		lookups |= {a.lstrip("+") for a in wanted}

	found: dict[str, dict] = {}
	for address_field in address_fields:
		records = frappe.get_all(
			doctype,
			filters={address_field: ["in", list(lookups)]},
			fields=list({address_field, *readable}),
			order_by="modified desc",
		)
		for record in records:
			key = _key(channel, record.get(address_field))
			if key in wanted and key not in found:
				found[key] = record
	return found


def _key(channel: str, address: Any) -> str:
	text = str(address or "").strip()
	if channel == "Email":
		return text.lower()
	digits = "".join(ch for ch in text if ch.isdigit())
	return f"+{digits}" if digits else ""


def _data(raw: Any) -> dict:
	if isinstance(raw, dict):
		return dict(raw)
	try:
		value = json.loads(raw) if raw else {}
	except (TypeError, ValueError):
		return {}
	return value if isinstance(value, dict) else {}


def _blank(value: Any) -> bool:
	return value is None or (isinstance(value, str) and not value.strip())


def fill_names(channel: str, rows: list[dict]) -> None:
	"""Give a recipient with no name the name of the lead or contact with their address.

	Someone typed in by address alone would otherwise be greeted "Dear there",
	and the lead made for them named after their mailbox. A CRM Lead's name is
	used first, then a Contact's. Only Email addresses are looked up.

	Args:
		channel: The channel; other channels than Email are left as they are.
		rows: Dicts with `address` and `recipient_name`, changed in place.
	"""
	if channel != "Email":
		return
	nameless = {str(r.get("address") or "").strip().lower() for r in rows if not (r.get("recipient_name") or "").strip()}
	nameless.discard("")
	if not nameless:
		return
	names = _lead_names(nameless)
	missing = nameless - set(names)
	if missing:
		names.update({k: v for k, v in _contact_names(missing).items() if k not in names})
	for row in rows:
		if not (row.get("recipient_name") or "").strip():
			address = str(row.get("address") or "").strip().lower()
			name = names.get(address)
			if name and not is_mailbox_name(name, address):
				row["recipient_name"] = name


def is_mailbox_name(name: str, address: str) -> bool:
	"""Whether a lead's name is only its address, or the part before the @.

	A lead made for an address with no name was named after its mailbox
	("kdb9gb6dh"). Greeting someone with that reads wrong, so such a name
	counts as none and the template's default ({{ first_name or 'there' }})
	is used instead.
	"""
	name = (name or "").strip().lower()
	address = (address or "").strip().lower()
	mailbox = address.split("@")[0]
	return not name or "@" in name or name in (address, mailbox) or name.replace(" ", "") == mailbox


def _lead_names(emails: set[str]) -> dict[str, str]:
	if not frappe.db.exists("DocType", "CRM Lead"):
		return {}
	found: dict[str, str] = {}
	for lead in frappe.get_all(
		"CRM Lead",
		filters={"email": ["in", list(emails)]},
		fields=["email", "first_name", "last_name", "lead_name"],
		order_by="modified desc",
	):
		key = (lead.email or "").strip().lower()
		name = " ".join(filter(None, [lead.first_name, lead.last_name])) or lead.lead_name
		if key and name and key not in found:
			found[key] = name.strip()
	return found


def _contact_names(emails: set[str]) -> dict[str, str]:
	found: dict[str, str] = {}
	for contact in frappe.get_all(
		"Contact",
		filters={"email_id": ["in", list(emails)]},
		fields=["email_id", "first_name", "last_name", "full_name"],
		order_by="modified desc",
	):
		key = (contact.email_id or "").strip().lower()
		name = contact.full_name or " ".join(filter(None, [contact.first_name, contact.last_name]))
		if key and name and key not in found:
			found[key] = name.strip()
	return found
