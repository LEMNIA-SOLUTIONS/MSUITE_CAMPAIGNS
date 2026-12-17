# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The "Email Unsubscribed" checkbox on CRM Leads and Deals.

A read-only custom field, shown on the record's Data tab, that is ticked when
the record's email address is unsubscribed from broadcast emails. It follows
what stops a send: the global unsubscribe registry (Email Unsubscribe) or an
email opt-out on the address's Contact.

It is set when a lead or deal is saved, and again on every lead and deal with
the address when an Email Unsubscribe record is created, changed or deleted.
A Contact opt-out written straight to the database shows on the next save.
"""

from __future__ import annotations

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

FIELDNAME = "email_unsubscribed"
CRM_RECORD_DOCTYPES = ("CRM Lead", "CRM Deal")

_FIELD = {
	"fieldname": FIELDNAME,
	"label": "Email Unsubscribed",
	"fieldtype": "Check",
	"insert_after": "email",
	"read_only": 1,
	"no_copy": 1,
	# Kept empty: an update must clear the help text an earlier version set
	"description": "",
}


def sync_custom_fields() -> None:
	"""Create or update the field on the CRM doctypes that exist."""
	payload = {dt: [_FIELD] for dt in CRM_RECORD_DOCTYPES if frappe.db.exists("DocType", dt)}
	if payload:
		create_custom_fields(payload, ignore_validate=True)


def is_email_unsubscribed(email: str | None) -> bool:
	"""True when broadcast emails to `email` are blocked by an unsubscribe."""
	return bool(unsubscribe_record(email)) or contact_opted_out(email)


def unsubscribe_record(email: str | None) -> str | None:
	"""Name of the global Email Unsubscribe record for `email`, if any."""
	email = (email or "").strip().lower()
	if not email:
		return None
	return frappe.db.get_value("Email Unsubscribe", {"email": email, "global_unsubscribe": 1}, "name")


def contact_opted_out(email: str | None) -> bool:
	"""True when a Contact with `email` is opted out of email."""
	email = (email or "").strip().lower()
	if not email:
		return False
	columns = set(frappe.db.get_table_columns("Contact"))
	flags = [f"`{c}` = 1" for c in ("unsubscribed_email", "unsubscribed") if c in columns]
	if not flags:
		return False
	match = "LOWER(email_id) = %(email)s"
	if "email_normalized" in columns:
		match = f"(email_normalized = %(email)s OR {match})"
	return bool(
		frappe.db.sql(
			f"SELECT name FROM `tabContact` WHERE {match} AND ({' OR '.join(flags)}) LIMIT 1",
			{"email": email},
		)
	)


def sync_email(email: str | None) -> None:
	"""Set the field on every lead and deal with `email`."""
	email = (email or "").strip().lower()
	if not email:
		return
	value = 1 if is_email_unsubscribed(email) else 0
	for doctype in _doctypes_with_field():
		# No save: the flag mirrors other records and is not an edit of the lead
		frappe.db.sql(
			f"UPDATE `tab{doctype}` SET `{FIELDNAME}` = %(value)s WHERE LOWER(email) = %(email)s",
			{"value": value, "email": email},
		)


def set_record_flag(doc, method=None) -> None:
	"""CRM Lead / CRM Deal validate: set the field from the record's email."""
	if doc.meta.has_field(FIELDNAME):
		doc.set(FIELDNAME, 1 if is_email_unsubscribed(doc.get("email")) else 0)


def on_unsubscribe_change(doc, method=None) -> None:
	"""Email Unsubscribe after_insert / on_update / after_delete."""
	sync_email(doc.email)
	before = doc.get_doc_before_save() if method == "on_update" else None
	if before and (before.email or "").lower() != (doc.email or "").lower():
		sync_email(before.email)


def backfill() -> None:
	"""Set the field on every lead and deal from the current unsubscribes."""
	for doctype in _doctypes_with_field():
		frappe.db.sql(f"UPDATE `tab{doctype}` SET `{FIELDNAME}` = 0")
		emails = frappe.db.sql_list(
			f"SELECT DISTINCT LOWER(email) FROM `tab{doctype}` WHERE IFNULL(email, '') != ''"
		)
		for email in emails:
			if is_email_unsubscribed(email):
				frappe.db.sql(
					f"UPDATE `tab{doctype}` SET `{FIELDNAME}` = 1 WHERE LOWER(email) = %(email)s",
					{"email": email},
				)


def add_to_data_tab() -> None:
	"""Put the field after Email in each record's Data tab layout, once."""
	for doctype in _doctypes_with_field():
		name = frappe.db.get_value("CRM Fields Layout", {"dt": doctype, "type": "Data Fields"}, "name")
		if not name:
			continue
		layout = frappe.parse_json(frappe.db.get_value("CRM Fields Layout", name, "layout") or "[]")
		if _layout_has(layout, FIELDNAME) or not _insert_after(layout, "email", FIELDNAME):
			continue
		frappe.db.set_value("CRM Fields Layout", name, "layout", frappe.as_json(layout, indent=None))


def _doctypes_with_field() -> list[str]:
	return [
		dt
		for dt in CRM_RECORD_DOCTYPES
		if frappe.db.exists("DocType", dt) and frappe.get_meta(dt).has_field(FIELDNAME)
	]


def _columns(layout):
	# CRM layouts are a list of sections (or tabs holding sections), each with columns
	for block in layout or []:
		for section in block.get("sections") or [block]:
			yield from section.get("columns") or []


def _layout_has(layout, fieldname: str) -> bool:
	return any(fieldname in (column.get("fields") or []) for column in _columns(layout))


def _insert_after(layout, after: str, fieldname: str) -> bool:
	for column in _columns(layout):
		fields = column.get("fields") or []
		if after in fields:
			fields.insert(fields.index(after) + 1, fieldname)
			return True
	return False
