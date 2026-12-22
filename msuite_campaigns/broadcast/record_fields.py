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

from msuite_campaigns.broadcast.constants import RECORD_FILL_DOCTYPES

FILL_FIELD = "Field"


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
		row.field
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
			`recipient_data` is written back as JSON text.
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
		for field in fields:
			if _blank(data.get(field)) and not _blank(record.get(field)):
				data[field] = record[field]
		row["recipient_data"] = json.dumps(data, default=str)


def _record_values(
	doctype: str,
	channel: str,
	fields: list[str],
	addresses: set[str],
	check_permissions: bool = False,
) -> dict[str, dict]:
	"""The mapped fields of the records these addresses belong to, by address.

	When two records share an address, the one changed last is used.
	"""
	meta = frappe.get_meta(doctype)
	kind = "Email" if channel == "Email" else "Phone"
	address_fields = [df.fieldname for df in meta.fields if df.fieldtype == "Data" and df.options == kind]
	if kind == "Phone":
		address_fields += [df.fieldname for df in meta.fields if df.fieldtype == "Phone"]
	readable = [f for f in fields if f == "name" or meta.has_field(f)]
	if check_permissions:
		permitted = set(get_permitted_fields(doctype, permission_type="read"))
		address_fields = [f for f in address_fields if f in permitted]
		readable = [f for f in readable if f in permitted]
	if not address_fields or not readable or not addresses:
		return {}

	wanted = {_key(channel, a) for a in addresses}
	lookups = set(addresses) | wanted
	if kind == "Phone":
		lookups |= {a.lstrip("+") for a in wanted}

	query_fn = frappe.get_list if check_permissions else frappe.get_all
	found: dict[str, dict] = {}
	for address_field in address_fields:
		records = query_fn(
			doctype,
			filters={address_field: ["in", list(lookups)]},
			fields=list({address_field, *readable}),
			order_by="modified desc",
			limit=0,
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


def fill_names(channel: str, rows: list[dict], check_permissions: bool = False) -> None:
	"""Give a recipient with no name the name of the lead or contact with their address.

	Someone typed in by address alone would otherwise be greeted "Dear there",
	and the lead made for them named after their mailbox. A CRM Lead's name is
	used first, then a Contact's. Only Email addresses are looked up.

	Args:
		channel: The channel; other channels than Email are left as they are.
		rows: Dicts with `address` and `recipient_name`, changed in place.
		check_permissions: When True, enforce read permissions via frappe.get_list and
			permitted fields; when False, read all matching records with frappe.get_all.
	"""
	if channel != "Email":
		return
	nameless = {str(r.get("address") or "").strip().lower() for r in rows if not (r.get("recipient_name") or "").strip()}
	nameless.discard("")
	if not nameless:
		return
	names = _lead_names(nameless, check_permissions=check_permissions)
	missing = nameless - set(names)
	if missing:
		names.update(
			{
				k: v
				for k, v in _contact_names(missing, check_permissions=check_permissions).items()
				if k not in names
			}
		)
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


def _query_names(
	doctype: str,
	email_field: str,
	name_fields: tuple[str, ...],
	emails: set[str],
	check_permissions: bool,
) -> list[dict]:
	"""Fetch email and name fields from a record doctype, enforcing permissions if requested."""
	if check_permissions and not frappe.has_permission(doctype, "read"):
		return []
	select_fields = [email_field, *name_fields]
	if check_permissions:
		permitted = set(get_permitted_fields(doctype, permission_type="read"))
		if email_field not in permitted:
			return []
		select_fields = [email_field, *(f for f in name_fields if f in permitted)]
		if len(select_fields) == 1:
			return []
	query_fn = frappe.get_list if check_permissions else frappe.get_all
	return query_fn(
		doctype,
		filters={email_field: ["in", list(emails)]},
		fields=select_fields,
		order_by="modified desc",
		limit=0,
	)


def _lead_names(emails: set[str], check_permissions: bool = False) -> dict[str, str]:
	if not frappe.db.exists("DocType", "CRM Lead"):
		return {}
	found: dict[str, str] = {}
	for lead in _query_names(
		"CRM Lead", "email", ("first_name", "last_name", "lead_name"), emails, check_permissions
	):
		key = (lead.get("email") or "").strip().lower()
		full = " ".join(filter(None, [lead.get("first_name"), lead.get("last_name")]))
		name = full or lead.get("lead_name")
		if key and name and key not in found:
			found[key] = name.strip()
	return found


def _contact_names(emails: set[str], check_permissions: bool = False) -> dict[str, str]:
	found: dict[str, str] = {}
	for contact in _query_names(
		"Contact", "email_id", ("first_name", "last_name", "full_name"), emails, check_permissions
	):
		key = (contact.get("email_id") or "").strip().lower()
		name = contact.get("full_name") or " ".join(
			filter(None, [contact.get("first_name"), contact.get("last_name")])
		)
		if key and name and key not in found:
			found[key] = name.strip()
	return found
