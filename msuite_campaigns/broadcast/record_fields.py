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
from frappe import _
from frappe.model import get_permitted_fields
from frappe.share import get_shared

from msuite_campaigns.broadcast.constants import RECORD_FILL_DOCTYPES
from msuite_campaigns.broadcast.recipients import MESSAGE_DOCTYPE, has_message_log

FILL_FIELD = "Field"
# Where a recipient's name is looked up, in this order: {doctype: (email field, name fields)}
NAME_FIELDS: dict[str, tuple[str, tuple[str, ...]]] = {
	"CRM Lead": ("email", ("first_name", "last_name", "lead_name")),
	"Contact": ("email_id", ("first_name", "last_name", "full_name")),
}
CHUNK_SIZE = 1000


def check_record_doctype(doctype: str) -> None:
	"""Refuse a Reference Doctype that is not in RECORD_FILL_DOCTYPES."""
	if doctype not in RECORD_FILL_DOCTYPES:
		frappe.throw(
			_("Reference Doctype {0} is not allowed for template variables.").format(doctype),
			frappe.ValidationError,
		)


def check_mapped_fields_readable(broadcast_doc: Any) -> None:
	"""Throw PermissionError if the session user cannot read the reference doctype or any mapped field."""
	doctype = broadcast_doc.get("reference_doctype")
	fields = mapped_fields(broadcast_doc)
	if not doctype or not fields:
		return
	if not frappe.has_permission(doctype, "read"):
		frappe.throw(
			_("You do not have permission to read {0}.").format(_(doctype)),
			frappe.PermissionError,
		)
	permitted = set(get_permitted_fields(doctype, permission_type="read"))
	denied = [f for f in fields if f not in permitted]
	if denied:
		frappe.throw(
			_("You do not have permission to read {0} on {1}.").format(", ".join(denied), _(doctype)),
			frappe.PermissionError,
		)


def mapped_fields(broadcast_doc: Any) -> list[str]:
	"""The fields of the Reference Doctype the broadcast's variables are filled from."""
	if not broadcast_doc.get("reference_doctype"):
		return []
	fields = {
		row.get("field")
		for row in broadcast_doc.get("template_variable_map") or []
		if (row.get("fill_type") or FILL_FIELD) == FILL_FIELD and row.get("field")
	}
	return sorted(fields)


def fill_from_records(
	broadcast_doc: Any,
	channel: str,
	rows: list[dict],
	check_permissions: bool = False,
) -> None:
	"""Add each row's mapped field values, read from the record its address belongs to.

	Args:
		broadcast_doc: The Broadcast, for its Reference Doctype and variables.
		channel: "Email" matches the record's email fields; other channels its phone fields.
		rows: Dicts with `address` and `recipient_data` (JSON text or dict). Changed in place:
			`recipient_data` and `filled_from` are written back as JSON text.
		check_permissions: When True, enforce read permissions via frappe.get_list and
			permitted fields; when False, read all matching records with frappe.get_all.
	"""
	doctype = broadcast_doc.get("reference_doctype")
	fields = mapped_fields(broadcast_doc)
	if not doctype or not fields:
		return
	check_record_doctype(doctype)
	if not rows:
		return
	if check_permissions and not frappe.has_permission(doctype, "read"):
		return

	data_by_row = [_data(row.get("recipient_data")) for row in rows]
	missing = [
		(row, data) for row, data in zip(rows, data_by_row) if any(_blank(data.get(f)) for f in fields)
	]
	if not missing:
		return

	values = _record_values(
		doctype,
		channel,
		fields,
		{row["address"] for row, _ in missing if row.get("address")},
		check_permissions=check_permissions,
	)
	for row, data in missing:
		record = values.get(_key(channel, row.get("address")))
		if not record:
			continue
		filled_fields: list[str] = []
		for field in fields:
			if _blank(data.get(field)) and not _blank(record.get(field)):
				data[field] = record[field]
				filled_fields.append(field)
		if filled_fields:
			row["recipient_data"] = json.dumps(data, default=str)
			meta_info = _data(row.get("filled_from"))
			data_map = meta_info.get("data")
			if not isinstance(data_map, dict):
				data_map = {}
			for field in filled_fields:
				data_map[field] = [doctype, record["name"], [field]]
			meta_info["data"] = data_map
			row["filled_from"] = json.dumps(meta_info)


def _address_fields(meta: Any, channel: str) -> list[str]:
	"""Return address fieldnames on meta for the given channel."""
	kind = "Email" if channel == "Email" else "Phone"
	address_fields = [df.fieldname for df in meta.fields if df.fieldtype == "Data" and df.options == kind]
	if kind == "Phone":
		address_fields += [df.fieldname for df in meta.fields if df.fieldtype == "Phone"]
	return address_fields


def _address_lookups(channel: str, addresses: set[str]) -> tuple[set[str], set[str]]:
	"""Return normalized keys and raw lookup strings for querying matching records."""
	wanted = {_key(channel, a) for a in addresses}
	wanted.discard("")
	lookups = {str(a).strip() for a in addresses if str(a or "").strip()} | wanted
	if channel != "Email":
		lookups |= {a.lstrip("+") for a in wanted}
	lookups.discard("")
	return wanted, lookups


def _matching_records_by_address(
	doctype: str,
	channel: str,
	fields: list[str],
	addresses: set[str],
	check_permissions: bool = False,
) -> dict[str, list[dict]]:
	"""Find records of doctype matching addresses, ordered by modified desc, keyed by normalized address."""
	meta = frappe.get_meta(doctype)
	address_fields = _address_fields(meta, channel)
	readable = [f for f in fields if f == "name" or meta.has_field(f)]
	if check_permissions:
		permitted = set(get_permitted_fields(doctype, permission_type="read"))
		address_fields = [f for f in address_fields if f in permitted]
		readable = [f for f in readable if f in permitted]
	if not address_fields or not readable or not addresses:
		return {}

	wanted, lookups = _address_lookups(channel, addresses)
	if not wanted or not lookups:
		return {}

	query_fn = frappe.get_list if check_permissions else frappe.get_all
	lookup_list = list(lookups)
	select_fields = list({"name", *readable})
	by_key: dict[str, list[dict]] = {}
	seen_per_key: dict[str, set[str]] = {}
	for address_field in address_fields:
		qry_fields = list({address_field, *select_fields})
		for i in range(0, len(lookup_list), CHUNK_SIZE):
			records = query_fn(
				doctype,
				filters={address_field: ["in", lookup_list[i : i + CHUNK_SIZE]]},
				fields=qry_fields,
				order_by="modified desc",
				limit=0,
			)
			if check_permissions:
				records = _only_readable(doctype, records)
			for record in records:
				key = _key(channel, record.get(address_field))
				rec_name = record.get("name")
				if key in wanted and rec_name and rec_name not in seen_per_key.get(key, set()):
					seen_per_key.setdefault(key, set()).add(rec_name)
					by_key.setdefault(key, []).append(record)
	return by_key


def _record_values(
	doctype: str,
	channel: str,
	fields: list[str],
	addresses: set[str],
	check_permissions: bool = False,
) -> dict[str, dict]:
	"""The mapped fields (plus name) of the records these addresses belong to, by address.

	When two records share an address, the one changed last is used.
	"""
	matches = _matching_records_by_address(
		doctype, channel, fields, addresses, check_permissions=check_permissions
	)
	return {key: recs[0] for key, recs in matches.items() if recs}


def _only_readable(doctype: str, records: list[dict]) -> list[dict]:
	"""Keep the get_list records the session user may read, not just select.

	get_list also returns records to a role with only "select" (link pickers). Without a role that
	reads the doctype, only the records shared with the user are readable.
	"""
	if frappe.has_permission(doctype, "read", ignore_share_permissions=True):
		return records
	shared = set(get_shared(doctype))
	return [record for record in records if record["name"] in shared]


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


def fill_names(channel: str, rows: list[dict], check_permissions: bool = False) -> None:
	"""Give a recipient with no name the name of the lead or contact with their address.

	Someone typed in by address alone would otherwise be greeted "Dear there",
	and the lead made for them named after their mailbox. A CRM Lead's name is
	used first, then a Contact's. Only Email addresses are looked up.

	Args:
		channel: The channel; other channels than Email are left as they are.
		rows: Dicts with `address` and `recipient_name`, changed in place (also updates `filled_from`).
		check_permissions: When True, enforce read permissions via frappe.get_list and
			permitted fields; when False, read all matching records with frappe.get_all.
	"""
	if channel != "Email":
		return
	nameless = {str(r.get("address") or "").strip().lower() for r in rows if not (r.get("recipient_name") or "").strip()}
	nameless.discard("")
	if not nameless:
		return
	entries = _names("CRM Lead", nameless, check_permissions)
	entries.update(_names("Contact", nameless - set(entries), check_permissions))
	for row in rows:
		if not (row.get("recipient_name") or "").strip():
			address = str(row.get("address") or "").strip().lower()
			entry = entries.get(address)
			if not entry:
				continue
			name, doctype, rec_name, used_fields = entry
			if name and not is_mailbox_name(name, address):
				row["recipient_name"] = name
				meta_info = _data(row.get("filled_from"))
				meta_info["name"] = [doctype, rec_name, used_fields]
				row["filled_from"] = json.dumps(meta_info)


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


def _query_names(
	doctype: str,
	email_field: str,
	name_fields: tuple[str, ...],
	emails: set[str],
	check_permissions: bool,
) -> list[dict]:
	"""Fetch record name, email, and name fields from a record doctype, enforcing permissions if requested."""
	if check_permissions and not frappe.has_permission(doctype, "read"):
		return []
	select_fields = ["name", email_field, *name_fields]
	if check_permissions:
		permitted = set(get_permitted_fields(doctype, permission_type="read"))
		if email_field not in permitted:
			return []
		permitted_name_fields = [f for f in name_fields if f in permitted]
		if not permitted_name_fields:
			return []
		select_fields = ["name", email_field, *permitted_name_fields]
	query_fn = frappe.get_list if check_permissions else frappe.get_all
	email_list = list(emails)
	rows: list[dict] = []
	for i in range(0, len(email_list), CHUNK_SIZE):
		rows.extend(
			query_fn(
				doctype,
				filters={email_field: ["in", email_list[i : i + CHUNK_SIZE]]},
				fields=select_fields,
				order_by="modified desc",
				limit=0,
			)
		)
	return _only_readable(doctype, rows) if check_permissions else rows


def _name_and_fields(doctype: str, record: dict) -> tuple[str, list[str]]:
	"""Return a lead's or contact's name and the fields it is made of; ("", []) when it has none.

	A lead's first and last name come before its full-name field, a contact's after it.
	"""
	parts = [f for f in ("first_name", "last_name") if str(record.get(f) or "").strip()]
	full = [f for f in ("lead_name", "full_name") if str(record.get(f) or "").strip()]
	used = (parts or full) if doctype == "CRM Lead" else (full or parts)
	return " ".join(record[f] for f in used).strip(), used


def _name_records(doctype: str, emails: set[str], check_permissions: bool = False) -> list[tuple[str, dict]]:
	"""Return (email, record) for each record of a NAME_FIELDS doctype with one of these emails, newest first."""
	if not emails or not frappe.db.exists("DocType", doctype):
		return []
	email_field, name_fields = NAME_FIELDS[doctype]
	records = _query_names(doctype, email_field, name_fields, emails, check_permissions)
	return [(_key("Email", record.get(email_field)), record) for record in records]


def _names(
	doctype: str, emails: set[str], check_permissions: bool = False
) -> dict[str, tuple[str, str, str, list[str]]]:
	"""Return {email: (display name, doctype, record name, fields used)} from one doctype."""
	found: dict[str, tuple[str, str, str, list[str]]] = {}
	for key, record in _name_records(doctype, emails, check_permissions):
		name, used = _name_and_fields(doctype, record)
		if key and name and key not in found:
			found[key] = (name, doctype, record["name"], used)
	return found


def _valid_source(entry: Any) -> bool:
	"""Return True if entry is a valid [doctype, record_name, [fields]] source descriptor."""
	return (
		isinstance(entry, (list, tuple))
		and len(entry) == 3
		and isinstance(entry[0], str)
		and bool(entry[0])
		and isinstance(entry[1], str)
		and bool(entry[1])
		and isinstance(entry[2], (list, tuple))
		and all(isinstance(f, str) for f in entry[2])
	)


def _parse_filled_from(raw: Any) -> dict | None:
	"""Parse filled_from JSON or dict; return None when NULL, blank, or malformed (legacy)."""
	if raw is None:
		return None
	if isinstance(raw, str):
		if not raw.strip():
			return None
		try:
			parsed = json.loads(raw)
		except (TypeError, ValueError):
			return None
	elif isinstance(raw, dict):
		parsed = raw
	else:
		return None

	if not isinstance(parsed, dict):
		return None
	name_src = parsed.get("name")
	if name_src is not None and not _valid_source(name_src):
		return None
	data_src = parsed.get("data")
	if data_src is not None:
		if not isinstance(data_src, dict) or not all(
			isinstance(k, str) and _valid_source(v) for k, v in data_src.items()
		):
			return None
	return parsed


def _legacy_name_sources(emails: set[str]) -> dict[str, list[list]]:
	"""Every CRM Lead and Contact a legacy row's name may have come from, by email."""
	sources: dict[str, list[list]] = {}
	for doctype, (_email_field, name_fields) in NAME_FIELDS.items():
		for key, record in _name_records(doctype, emails):
			# a record with no name today may have had one then: ask for all its name fields
			used = _name_and_fields(doctype, record)[1] or list(name_fields)
			sources.setdefault(key, []).append([doctype, record["name"], used])
	return sources


def _legacy_data_records(broadcast_doc: Any, rows: list[dict]) -> dict[tuple[str, str], list[str]]:
	"""Every Reference Doctype record with a legacy row's address, by (channel, address key).

	Old broadcasts may use a doctype no longer in RECORD_FILL_DOCTYPES, so any is looked up. When it
	no longer exists, each row gets one record that no one can read: its values cannot be checked.
	"""
	doctype = broadcast_doc.get("reference_doctype")
	if not mapped_fields(broadcast_doc):
		return {}
	if not frappe.db.exists("DocType", doctype):
		return {(row.get("channel") or "", _key(row.get("channel") or "", row.get("address"))): [""] for row in rows}
	addresses: dict[str, set[str]] = {}
	for row in rows:
		if row.get("address"):
			addresses.setdefault(row.get("channel") or "", set()).add(row["address"])
	return {
		(channel, key): [record["name"] for record in records]
		for channel, found in addresses.items()
		for key, records in _matching_records_by_address(doctype, channel, ["name"], found).items()
	}


def _batch_check_permissions(
	needed_by_doctype: dict[str, set[str]],
) -> tuple[dict[str, set[str]], dict[str, set[str]]]:
	"""Check DocType read, permitted fields, and readable record names in chunks of CHUNK_SIZE."""
	readable_records: dict[str, set[str]] = {}
	permitted_by_doctype: dict[str, set[str]] = {}
	for doctype, names in needed_by_doctype.items():
		if not names or not frappe.db.exists("DocType", doctype) or not frappe.has_permission(doctype, "read"):
			readable_records[doctype] = set()
			permitted_by_doctype[doctype] = set()
			continue
		permitted_by_doctype[doctype] = set(get_permitted_fields(doctype, permission_type="read")) | {"name"}
		allowed: set[str] = set()
		name_list = list(names)
		for i in range(0, len(name_list), CHUNK_SIZE):
			records = frappe.get_list(
				doctype, filters={"name": ["in", name_list[i : i + CHUNK_SIZE]]}, fields=["name"], limit=0
			)
			allowed.update(record["name"] for record in _only_readable(doctype, records))
		readable_records[doctype] = allowed
	return readable_records, permitted_by_doctype


def filled_name_rows(rows: list[dict]) -> set[str]:
	"""Return row names whose recipient_name was filled from a record (or legacy Email matching Lead/Contact)."""
	if not rows:
		return set()
	result: set[str] = set()
	legacy_emails: set[str] = set()
	legacy_rows: list[dict] = []
	for row in rows:
		ff = _parse_filled_from(row.get("filled_from"))
		if ff is not None:
			if ff.get("name") and row.get("name"):
				result.add(row["name"])
		elif row.get("channel") == "Email" and (row.get("address") or "").strip():
			addr = _key("Email", row.get("address"))
			if addr:
				legacy_emails.add(addr)
				legacy_rows.append(row)

	if legacy_emails:
		sources = _legacy_name_sources(legacy_emails)
		for row in legacy_rows:
			if row.get("name") and _key("Email", row.get("address")) in sources:
				result.add(row["name"])
	return result


def without_filled_values(broadcast_doc: Any, recipient: dict) -> tuple[dict, bool]:
	"""Copy a recipient without the values filled from records, for text anyone may read.

	Unlike hide_unreadable_values this does not depend on the session user. A recipient from before
	`filled_from` has no recorded source, so its Email name and every mapped field are removed.

	Args:
		broadcast_doc: The Broadcast, for its Reference Doctype and variables.
		recipient: Recipient row with channel, recipient_name, recipient_data and filled_from.

	Returns:
		tuple[dict, bool]: The copy, and whether anything was removed from it.
	"""
	filled_from = _parse_filled_from(recipient.get("filled_from"))
	if filled_from is None:
		name_filled, fields = recipient.get("channel") == "Email", mapped_fields(broadcast_doc)
	else:
		name_filled, fields = bool(filled_from.get("name")), filled_from.get("data") or {}

	safe = dict(recipient)
	removed = False
	if name_filled and (recipient.get("recipient_name") or "").strip():
		safe["recipient_name"] = ""
		removed = True
	raw = recipient.get("recipient_data")
	data = _data(raw)
	kept = {key: value for key, value in data.items() if key not in fields}
	if len(kept) < len(data):
		safe["recipient_data"] = kept if isinstance(raw, dict) else json.dumps(kept)
		removed = True
	return safe, removed


def can_read_all_values() -> bool:
	"""Return whether the session user may read every recipient's name and values."""
	return has_message_log() and "recipient_data" in get_permitted_fields(MESSAGE_DOCTYPE, permission_type="read")


def hide_unreadable_values(broadcast_doc: Any, rows: list[dict]) -> set[str]:
	"""Blank unreadable recipient_name and remove unreadable recipient_data keys in place.

	Pops `filled_from` from every row. For users with level 1 read access on
	Channel Message, nothing is hidden. Otherwise checks record and field
	read permissions in batches (failing closed for legacy rows) and returns the
	names of rows where something was hidden.
	"""
	if not rows:
		return set()

	if can_read_all_values():
		for row in rows:
			row.pop("filled_from", None)
		return set()

	parsed = [(row, _parse_filled_from(row.pop("filled_from", None))) for row in rows]
	legacy = [row for row, filled_from in parsed if filled_from is None]
	legacy_names = _legacy_name_sources(
		{_key("Email", row.get("address")) for row in legacy if row.get("channel") == "Email"} - {""}
	)
	legacy_records = _legacy_data_records(broadcast_doc, legacy)
	reference_doctype = broadcast_doc.get("reference_doctype")
	legacy_fields = mapped_fields(broadcast_doc)

	# (row, the recipient_data key or None for the name, the sources that must all be readable)
	checks: list[tuple[dict, str | None, list]] = []
	for row, filled_from in parsed:
		if filled_from is not None:
			name_sources = [filled_from["name"]] if filled_from.get("name") else []
			data_sources = {field: [source] for field, source in (filled_from.get("data") or {}).items()}
		else:
			channel = row.get("channel") or ""
			key = _key(channel, row.get("address"))
			name_sources = legacy_names.get(key, []) if channel == "Email" else []
			records = legacy_records.get((channel, key), [])
			data_sources = {f: [[reference_doctype, r, [f]] for r in records] for f in legacy_fields}
		if row.get("recipient_name") and name_sources:
			checks.append((row, None, name_sources))
		data = _data(row.get("recipient_data"))
		checks += [(row, field, sources) for field, sources in data_sources.items() if field in data and sources]

	needed: dict[str, set[str]] = {}
	for _row, _field, sources in checks:
		for doctype, record_name, _fields in sources:
			needed.setdefault(doctype, set()).add(record_name)
	readable_records, permitted_fields = _batch_check_permissions(needed)

	hidden_rows: set[str] = set()
	for row, field, sources in checks:
		if all(
			record_name in readable_records[doctype] and permitted_fields[doctype].issuperset(fields)
			for doctype, record_name, fields in sources
		):
			continue
		if field is None:
			row["recipient_name"] = ""
		else:
			raw = row["recipient_data"]
			data = _data(raw)
			del data[field]
			row["recipient_data"] = data if isinstance(raw, dict) else json.dumps(data)
		hidden_rows.add(row["name"])
	return hidden_rows
