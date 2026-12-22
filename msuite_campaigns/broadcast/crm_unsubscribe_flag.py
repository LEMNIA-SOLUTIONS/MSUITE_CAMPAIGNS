# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The "Email Unsubscribed" checkbox on CRM Leads and Deals.

A custom field, shown on the record's Data tab, that is ticked when the
record's email address is unsubscribed from broadcast emails. It follows what
stops a send: the global unsubscribe registry (Email Unsubscribe) or an email
opt-out on the address's Contact.

It is set when a lead or deal is saved, and again on every lead and deal with
the address when an Email Unsubscribe record is created, changed or deleted.
A Contact opt-out written straight to the database shows on the next save.

A user may also tick or untick it. Ticking unsubscribes the address
everywhere; unticking resubscribes it, which takes the right to delete
Email Unsubscribe records (the same as on the CRM Unsubscribes page).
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
	"read_only": 0,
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
	"""CRM Lead / CRM Deal validate: set the field, or note the user's change to it.

	A changed email address, or a field nobody touched, takes the address's
	status. A tick or untick by the user is kept and carried out on save
	(apply_record_flag).
	"""
	if not doc.meta.has_field(FIELDNAME):
		return
	email = (doc.get("email") or "").strip().lower()
	current = is_email_unsubscribed(email)
	wanted = bool(doc.get(FIELDNAME))
	user_changed = (
		email
		and wanted != current
		and not doc.has_value_changed("email")
		and (doc.has_value_changed(FIELDNAME) or (doc.is_new() and wanted))
	)
	if not user_changed:
		doc.set(FIELDNAME, 1 if current else 0)
		return
	if not wanted and not frappe.has_permission("Email Unsubscribe", "delete"):
		frappe.throw(
			frappe._("You are not allowed to resubscribe {0}. Ask a System Manager.").format(email),
			frappe.PermissionError,
		)
	doc.flags.email_unsubscribe_change = "unsubscribe" if wanted else "resubscribe"


def apply_record_flag(doc, method=None) -> None:
	"""CRM Lead / CRM Deal on_update: carry out a tick or untick made by the user."""
	change = doc.flags.pop("email_unsubscribe_change", None)
	email = (doc.get("email") or "").strip().lower()
	if not change or not email:
		return
	if change == "unsubscribe":
		unsubscribe_email(email, doc.doctype, doc.name)
	else:
		resubscribe_email(email)


def unsubscribe_email(email: str, reference_doctype: str | None = None, reference_name: str | None = None) -> None:
	"""Unsubscribe `email` from all broadcast emails, as its unsubscribe link would."""
	if not unsubscribe_record(email):
		doc = frappe.new_doc("Email Unsubscribe")
		doc.update(
			{
				"email": email,
				"global_unsubscribe": 1,
				"reference_doctype": reference_doctype,
				"reference_name": reference_name,
			}
		)
		if doc.meta.has_field("unsubscribed_at"):
			doc.unsubscribed_at = frappe.utils.now_datetime()
		doc.insert(ignore_permissions=True)
	mark_email_opted_out(email, reason="Unsubscribed in CRM")


def mark_email_opted_out(email: str | None, reason: str = "Unsubscribed") -> None:
	"""Tick the email opt-out on the address's Contacts and recipient lists, then its leads' checkbox."""
	from msuite_campaigns.audience.services.contact_sync_service import record_channel_opt_out

	email = (email or "").strip().lower()
	if not email:
		return
	record_channel_opt_out("Email", email, reason=reason)
	if frappe.db.table_exists("Recipient Contact"):
		frappe.db.sql(
			"UPDATE `tabRecipient Contact` SET unsubscribed_email = 1"
			" WHERE email_normalized = %(email)s OR LOWER(raw_email) = %(email)s",
			{"email": email},
		)
	sync_email(email)


def resubscribe_email(email: str) -> None:
	"""Let broadcast emails reach `email` again: remove its global unsubscribe and opt-outs."""
	clear_email_opt_outs(email)
	for name in frappe.get_all("Email Unsubscribe", {"email": email, "global_unsubscribe": 1}, pluck="name"):
		frappe.delete_doc("Email Unsubscribe", name, ignore_permissions=True)
	sync_email(email)


def clear_email_opt_outs(email: str) -> None:
	"""Clear the email opt-out on `email`'s Contacts and recipient lists."""
	from msuite_campaigns.audience.services.contact_sync_service import record_channel_opt_in

	email = (email or "").strip().lower()
	if not email:
		return
	record_channel_opt_in("Email", email, reason="Resubscribed in CRM")
	if frappe.db.table_exists("Recipient Contact"):
		frappe.db.sql(
			"UPDATE `tabRecipient Contact` SET unsubscribed_email = 0"
			" WHERE email_normalized = %(email)s OR LOWER(raw_email) = %(email)s",
			{"email": email},
		)
	# The Contact change above is a direct write: refresh the leads' checkbox
	sync_email(email)


def on_unsubscribe_change(doc, method=None) -> None:
	"""Email Unsubscribe after_insert / on_update / after_delete.

	A new global unsubscribe, however it was made (the link in an email, an
	import, Desk), also marks the address's Contact and list contacts opted out.
	"""
	if method == "after_insert" and doc.get("global_unsubscribe"):
		mark_email_opted_out(doc.email)
		return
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


def block_email_to_unsubscribed(doc, method=None) -> None:
	"""Communication before_insert: refuse an email from a CRM Lead or Deal to an unsubscribed address.

	CRM's New Email and Reply save a Communication and queue it. Frappe's email
	queue drops a globally unsubscribed recipient only at send time, and never
	looks at a Contact's opt-out, so the lead showed the email as sent. Stopping
	it here says so in the composer instead. Set doc.flags.ignore_unsubscribe to
	send anyway.
	"""
	if (
		doc.get("communication_medium") != "Email"
		or doc.get("sent_or_received") != "Sent"
		or doc.get("communication_type") != "Communication"
		or doc.get("reference_doctype") not in CRM_RECORD_DOCTYPES
		or doc.flags.get("ignore_unsubscribe")
	):
		return
	from frappe.utils import split_emails

	addresses = []
	for field in ("recipients", "cc", "bcc"):
		for entry in split_emails(doc.get(field) or ""):
			address = (frappe.utils.parse_addr(entry)[1] or entry).strip().lower()
			if address and address not in addresses:
				addresses.append(address)
	blocked = [address for address in addresses if is_email_unsubscribed(address)]
	if blocked:
		frappe.throw(
			frappe._(
				"{0} unsubscribed from emails. Remove them from To, CC and BCC, or resubscribe them first."
			).format(", ".join(blocked)),
			title=frappe._("Unsubscribed"),
		)
