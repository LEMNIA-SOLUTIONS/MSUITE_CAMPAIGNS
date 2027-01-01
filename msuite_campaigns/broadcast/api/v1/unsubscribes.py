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
def get_unsubscribes(
	search: str = "", start: int = 0, length: int = 50, broadcast: str = "", filters: str | dict = ""
) -> dict:
	"""Email addresses that unsubscribed, newest first.

	Args:
		search: Part of an email address to match.
		start: Offset for paging.
		length: Page size, at most MAX_PAGE_LENGTH.
		broadcast: Part of the source broadcast's title or ID to match.
		filters: {fieldname: value} from the list's quick filters (see _query).

	Returns:
		dict: {"rows": [{name, email, unsubscribed_at, broadcast, broadcast_title,
		reference_doctype, reference_name}], "total": int, "can_delete": bool}
	"""
	frappe.has_permission("Broadcast", "read", throw=True)
	q = _query(search, broadcast, filters)

	total = frappe.db.sql(f"SELECT COUNT(*) FROM `tabEmail Unsubscribe` u {q['joins']} WHERE {q['where']}", q["values"])[0][0]
	values = {**q["values"], "start": max(cint(start), 0), "length": min(max(cint(length), 1), MAX_PAGE_LENGTH)}
	rows = frappe.db.sql(f"{q['select']} LIMIT %(length)s OFFSET %(start)s", values, as_dict=True)
	_add_leads(rows)
	return {
		"rows": rows,
		"total": total,
		"can_delete": bool(frappe.has_permission("Email Unsubscribe", "delete")),
	}


def _add_leads(rows: list[dict]) -> None:
	"""Add `lead` and `lead_title`: the newest CRM Lead with each row's address."""
	emails = list({(r.email or "").lower() for r in rows if r.get("email")})
	if not emails or not frappe.db.exists("DocType", "CRM Lead") or not frappe.has_permission("CRM Lead", "read"):
		return
	leads: dict[str, dict] = {}
	for lead in frappe.get_list(
		"CRM Lead", filters={"email": ["in", emails]}, fields=["name", "lead_name", "email"], order_by="modified desc"
	):
		leads.setdefault((lead.email or "").lower(), lead)
	for row in rows:
		lead = leads.get((row.get("email") or "").lower())
		row["lead"] = lead.name if lead else None
		row["lead_title"] = (lead.lead_name or lead.name) if lead else None


MAX_EXPORT_ROWS = 50000


@frappe.whitelist()
def export_unsubscribes(
	file_format: str = "Excel",
	search: str = "",
	broadcast: str = "",
	filters: str | dict = "",
	names: str | list = "",
) -> None:
	"""Download the unsubscribes that match the list's filters, or the selected ones, as Excel or CSV.

	Open to anyone who can read Broadcasts, like the list: Frappe's own report
	export needs export rights on Email Unsubscribe, which only System Manager has.
	"""
	frappe.has_permission("Broadcast", "read", throw=True)
	q = _query(search, broadcast, filters, names)
	rows = frappe.db.sql(f"{q['select']} LIMIT {MAX_EXPORT_ROWS}", q["values"], as_dict=True)
	data = [["Email", "Unsubscribed At", "Source Broadcast", "Broadcast Title", "Reference Document Type", "Reference Name"]]
	for r in rows:
		data.append(
			[
				r.email,
				frappe.utils.get_datetime_str(r.unsubscribed_at) if r.unsubscribed_at else "",
				r.broadcast or "",
				r.broadcast_title or "",
				r.reference_doctype or "",
				r.reference_name or "",
			]
		)
	if (file_format or "").upper() == "CSV":
		from frappe.utils.csvutils import build_csv_response

		build_csv_response(data, "Unsubscribes")
	else:
		from frappe.utils.xlsxutils import build_xlsx_response

		build_xlsx_response(data, "Unsubscribes")


# Quick filter fields matched in full; any other field matches part of the value
_EXACT_FIELDTYPES = {"Check", "Select", "Int", "Float", "Currency", "Percent"}


def _query(search: str = "", broadcast: str = "", filters: str | dict = "", names: str | list = "") -> dict:
	"""The SQL for the global unsubscribes that match the filters.

	`filters` holds the list's quick filters by fieldname. Only fields of
	Email Unsubscribe count; source_broadcast matches the broadcast's title or
	ID, and the old `search` and `broadcast` arguments are kept as the email
	and broadcast filters.
	"""
	meta = frappe.get_meta("Email Unsubscribe")
	at = "COALESCE(u.unsubscribed_at, u.creation)" if meta.has_field("unsubscribed_at") else "u.creation"
	source = "u.source_broadcast" if meta.has_field("source_broadcast") else "NULL"

	wanted = frappe.parse_json(filters) if isinstance(filters, str) and filters else (filters or {})
	if not isinstance(wanted, dict):
		wanted = {}
	wanted = {k: v for k, v in wanted.items() if v not in (None, "")}
	if (search or "").strip():
		wanted.setdefault("email", search.strip())
	if (broadcast or "").strip():
		wanted.setdefault("source_broadcast", broadcast.strip())

	conditions = ["u.global_unsubscribe = 1"]
	values: dict = {}
	for idx, (fieldname, value) in enumerate(wanted.items()):
		key = f"f{idx}"
		value = str(value).strip()
		if fieldname == "source_broadcast":
			conditions.append(f"({source} LIKE %({key})s OR b.title LIKE %({key})s)")
			values[key] = f"%{value}%"
			continue
		field = meta.get_field(fieldname)
		if not field or field.fieldtype in ("Table", "Table MultiSelect") or field.is_virtual:
			continue
		if field.fieldtype in ("Date", "Datetime"):
			# a day picked in the date filter: everything on that day
			conditions.append(f"DATE(u.`{fieldname}`) = %({key})s")
			values[key] = value
		elif field.fieldtype in _EXACT_FIELDTYPES:
			conditions.append(f"u.`{fieldname}` = %({key})s")
			values[key] = value
		else:
			conditions.append(f"u.`{fieldname}` LIKE %({key})s")
			values[key] = f"%{value}%"

	# only these records, such as the rows selected in the list
	selected = frappe.parse_json(names) if isinstance(names, str) and names else (names or [])
	if selected:
		conditions.append("u.name IN %(names)s")
		values["names"] = tuple(str(n) for n in selected)

	joins = f"LEFT JOIN `tabBroadcast` b ON b.name = {source}"
	where = " AND ".join(conditions)
	select = f"""
		SELECT u.name, u.email, {at} AS unsubscribed_at, {source} AS broadcast,
			b.title AS broadcast_title, u.reference_doctype, u.reference_name
		FROM `tabEmail Unsubscribe` u
		{joins}
		WHERE {where}
		ORDER BY {at} DESC
	"""
	return {"select": select, "joins": joins, "where": where, "values": values}


@frappe.whitelist(methods=["POST"])
def add_unsubscribe(email: str) -> dict:
	"""Unsubscribe an address by hand, as its unsubscribe link would.

	Open to those who can run broadcasts (write on Broadcast), like Retry.

	Returns:
		dict: {"name": the Email Unsubscribe record}
	"""
	from frappe.utils import validate_email_address

	from msuite_campaigns.broadcast.crm_unsubscribe_flag import unsubscribe_email, unsubscribe_record

	frappe.has_permission("Broadcast", "write", throw=True)
	email = (email or "").strip().lower()
	if not validate_email_address(email, throw=False):
		frappe.throw(frappe._("Enter a valid email address."))
	if unsubscribe_record(email):
		frappe.throw(frappe._("{0} is already unsubscribed.").format(email))
	unsubscribe_email(email)
	return {"name": unsubscribe_record(email)}


@frappe.whitelist(methods=["POST"])
def resubscribe(name: str) -> dict:
	"""Let broadcast emails reach an unsubscribed address again.

	Removes its global unsubscribe and the opt-outs on its Contacts and
	recipient lists. Open to those who can run broadcasts.

	Returns:
		dict: {"email": the address}
	"""
	from msuite_campaigns.broadcast.crm_unsubscribe_flag import resubscribe_email

	frappe.has_permission("Broadcast", "write", throw=True)
	email = frappe.db.get_value("Email Unsubscribe", name, "email")
	if not email:
		frappe.throw(frappe._("Unsubscribe record {0} not found").format(name), frappe.DoesNotExistError)
	resubscribe_email(email)
	return {"email": email}


def linked_records(email: str | None) -> list[dict]:
	"""The CRM Leads and Deals with this email address, newest first."""
	email = (email or "").strip()
	if not email:
		return []
	records: list[dict] = []
	for doctype, title in (("CRM Lead", "lead_name"), ("CRM Deal", "organization")):
		if not frappe.db.exists("DocType", doctype) or not frappe.has_permission(doctype, "read"):
			continue
		for row in frappe.get_list(
			doctype, filters={"email": email}, fields=["name", title], order_by="modified desc", limit=5
		):
			records.append({"doctype": doctype, "name": row.name, "title": row.get(title) or row.name})
	return records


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
		"linked_records": linked_records(doc.email),
		"can_resubscribe": bool(frappe.has_permission("Broadcast", "write")),
		# Saving goes through frappe.client, so Email Unsubscribe's own write permission decides
		"can_edit": bool(frappe.has_permission("Email Unsubscribe", "write", doc=doc)),
		"can_delete": bool(frappe.has_permission("Email Unsubscribe", "delete", doc=doc)),
	}


# The record's own fields that the CRM page edits
_EDITABLE = ("email", "reference_doctype", "reference_name", "global_unsubscribe")


@frappe.whitelist(methods=["POST"])
def save_unsubscribe(name: str, values: str | dict) -> dict:
	"""Save the CRM record page's edits to an Email Unsubscribe record (POST only).

	Frappe does not let a global unsubscribe be unticked ("Delete this record
	to allow sending to this email address"). Unticking here does what that
	asks: the record is replaced by one covering only its reference document,
	and the address's email opt-outs on Contacts and recipient lists are
	cleared, so broadcast emails reach it again.

	Params:
		name: Email Unsubscribe record name.
		values: Field edits as a dict or JSON string (only editable fields apply).

	Returns:
		dict: {"name": the record's name, new when it was replaced}

	Raises:
		frappe.PermissionError: If the user lacks required permissions on Email Unsubscribe.
		frappe.ValidationError: If unticking global_unsubscribe without a reference document.

	Side effects:
		Updates or replaces the Email Unsubscribe record and clears email opt-outs on Contacts
		and recipient lists when unticking global_unsubscribe.
	"""
	frappe.has_permission("Email Unsubscribe", "write", doc=name, throw=True)
	values = frappe.parse_json(values) if isinstance(values, str) else values
	changes = {key: values[key] for key in _EDITABLE if key in values}
	doc = frappe.get_doc("Email Unsubscribe", name)

	if doc.global_unsubscribe and "global_unsubscribe" in changes and not cint(changes["global_unsubscribe"]):
		return {"name": _replace_with_reference_only(doc, changes)}

	doc.update(changes)
	doc.save()
	return {"name": doc.name}


def _replace_with_reference_only(doc, changes: dict) -> str:
	frappe.has_permission("Email Unsubscribe", "delete", doc=doc, throw=True)
	frappe.has_permission("Email Unsubscribe", "create", throw=True)
	reference_doctype = changes.get("reference_doctype", doc.reference_doctype)
	reference_name = changes.get("reference_name", doc.reference_name)
	if not (reference_doctype and reference_name):
		frappe.throw(
			frappe._("Choose a Reference Document to keep the unsubscribe for, or delete this record.")
		)

	new = frappe.copy_doc(doc)
	new.update(changes)
	new.global_unsubscribe = 0
	new.reference_doctype, new.reference_name = reference_doctype, reference_name
	frappe.delete_doc("Email Unsubscribe", doc.name)
	new.insert()
	_clear_email_opt_outs(doc.email)
	if (new.email or "").lower() != (doc.email or "").lower():
		_clear_email_opt_outs(new.email)
	return new.name


def _clear_email_opt_outs(email: str) -> None:
	from msuite_campaigns.broadcast.crm_unsubscribe_flag import clear_email_opt_outs

	clear_email_opt_outs(email)



MAX_BULK_DELETE = 500


@frappe.whitelist(methods=["POST"])
def delete_unsubscribes(names: str | list) -> dict:
	"""Delete unsubscribe records, so broadcast emails reach those addresses again.

	Deleting a global unsubscribe resubscribes the address: its email opt-outs
	on Contacts and recipient lists are cleared too, as Frappe asks ("Delete
	this record to allow sending to this email address").

	Returns:
		dict: {"deleted": [names], "failed": [{"name", "reason"}]}
	"""
	from msuite_campaigns.broadcast.crm_unsubscribe_flag import resubscribe_email

	name_list = frappe.parse_json(names) if isinstance(names, str) else names
	if not isinstance(name_list, list):
		name_list = [name_list]
	if len(name_list) > MAX_BULK_DELETE:
		frappe.throw(frappe._("Cannot delete more than {0} at once.").format(MAX_BULK_DELETE))

	deleted: list[str] = []
	failed: list[dict[str, str]] = []
	for idx, name in enumerate(name_list):
		if not name or not frappe.db.exists("Email Unsubscribe", name):
			continue
		if not frappe.has_permission("Email Unsubscribe", "delete", doc=name):
			failed.append({"name": name, "reason": frappe._("Not permitted")})
			continue
		savepoint = f"delete_unsubscribe_{idx}"
		frappe.db.savepoint(savepoint)
		try:
			email, is_global = frappe.db.get_value("Email Unsubscribe", name, ["email", "global_unsubscribe"])
			if is_global:
				resubscribe_email(email)
			if frappe.db.exists("Email Unsubscribe", name):
				frappe.delete_doc("Email Unsubscribe", name, ignore_permissions=True)
			deleted.append(name)
		except Exception as exc:
			frappe.db.rollback(save_point=savepoint)
			frappe.clear_messages()
			failed.append({"name": name, "reason": frappe.utils.strip_html(str(exc))[:200]})
	return {"deleted": deleted, "failed": failed}
