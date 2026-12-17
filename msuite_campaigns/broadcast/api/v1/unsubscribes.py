# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The people who unsubscribed from email, for the CRM Unsubscribes page.

Core `Email Unsubscribe` is readable by System Manager only. Anyone who can
read Broadcasts may see who opted out of them, so this reads it for them.
"""

from __future__ import annotations

import frappe
from frappe.utils import cint

MAX_PAGE_LENGTH = 100


@frappe.whitelist()
def get_unsubscribes(search: str = "", start: int = 0, length: int = 50) -> dict:
	"""Email addresses that unsubscribed, newest first.

	Args:
		search: Part of an email address to match.
		start: Offset for paging.
		length: Page size, at most MAX_PAGE_LENGTH.

	Returns:
		dict: {"rows": [{name, email, unsubscribed_at, broadcast, broadcast_title,
		reference_doctype, reference_name}], "total": int}
	"""
	frappe.has_permission("Broadcast", "read", throw=True)

	conditions = ["u.global_unsubscribe = 1"]
	values: dict = {}
	term = (search or "").strip()
	if term:
		conditions.append("u.email LIKE %(term)s")
		values["term"] = f"%{term}%"
	where = " AND ".join(conditions)

	meta = frappe.get_meta("Email Unsubscribe")
	at = "COALESCE(u.unsubscribed_at, u.creation)" if meta.has_field("unsubscribed_at") else "u.creation"
	broadcast = "u.source_broadcast" if meta.has_field("source_broadcast") else "NULL"

	total = frappe.db.sql(f"SELECT COUNT(*) FROM `tabEmail Unsubscribe` u WHERE {where}", values)[0][0]
	values.update(start=max(cint(start), 0), length=min(max(cint(length), 1), MAX_PAGE_LENGTH))
	rows = frappe.db.sql(
		f"""
		SELECT u.name, u.email, {at} AS unsubscribed_at, {broadcast} AS broadcast,
			b.title AS broadcast_title, u.reference_doctype, u.reference_name
		FROM `tabEmail Unsubscribe` u
		LEFT JOIN `tabBroadcast` b ON b.name = {broadcast}
		WHERE {where}
		ORDER BY {at} DESC
		LIMIT %(length)s OFFSET %(start)s
		""",
		values,
		as_dict=True,
	)
	return {"rows": rows, "total": total}


@frappe.whitelist()
def get_unsubscribe(name: str) -> dict:
	"""One unsubscribe record, for its CRM page.

	Returns:
		dict: email, global_unsubscribe, unsubscribed_at, reference_doctype,
		reference_name, source_broadcast, broadcast_title, source_campaign, can_edit, can_delete.
	"""
	frappe.has_permission("Broadcast", "read", throw=True)
	if not frappe.db.exists("Email Unsubscribe", name):
		frappe.throw(frappe._("Unsubscribe record {0} not found").format(name), frappe.DoesNotExistError)

	doc = frappe.get_doc("Email Unsubscribe", name)
	broadcast = doc.get("source_broadcast") or (
		doc.reference_name if doc.reference_doctype == "Broadcast" else None
	)
	return {
		"name": doc.name,
		"email": doc.email,
		"global_unsubscribe": cint(doc.global_unsubscribe),
		"unsubscribed_at": doc.get("unsubscribed_at") or doc.creation,
		"reference_doctype": doc.reference_doctype,
		"reference_name": doc.reference_name,
		"source_broadcast": broadcast,
		"broadcast_title": frappe.db.get_value("Broadcast", broadcast, "title") if broadcast else None,
		"source_campaign": doc.get("source_campaign"),
		# Saving goes through frappe.client, so Email Unsubscribe's own write permission decides
		"can_edit": bool(frappe.has_permission("Email Unsubscribe", "write", doc=doc)),
		"can_delete": bool(frappe.has_permission("Email Unsubscribe", "delete", doc=doc)),
	}


# CRM records that carry an email address and get a status badge
CRM_RECORD_DOCTYPES = ("CRM Lead", "CRM Deal")


@frappe.whitelist()
def get_unsubscribe_status(doctype: str, name: str) -> dict:
	"""Whether a CRM Lead's or Deal's email address is unsubscribed from email.

	Matches what blocks sending: the global unsubscribe registry, or an
	email opt-out on the address's Contact.

	Returns:
		dict: {"unsubscribed": bool, "record": Email Unsubscribe name or None,
		"email": the address}
	"""
	if doctype not in CRM_RECORD_DOCTYPES:
		frappe.throw(frappe._("Unsupported document type {0}").format(doctype))
	frappe.has_permission(doctype, "read", doc=name, throw=True)

	email = (frappe.db.get_value(doctype, name, "email") or "").strip().lower()
	if not email:
		return {"unsubscribed": False, "record": None, "email": ""}

	record = frappe.db.get_value("Email Unsubscribe", {"email": email, "global_unsubscribe": 1}, "name")
	unsubscribed = bool(record) or _contact_opted_out(email)
	return {"unsubscribed": unsubscribed, "record": record, "email": email}


def _contact_opted_out(email: str) -> bool:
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
