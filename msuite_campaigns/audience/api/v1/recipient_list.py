# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recipient List Whitelisted API.

Provides CRUD, import, validation, and reachability query endpoints for
the unified Recipient List and Recipient Contact doctypes.
"""

from __future__ import annotations

import json

import frappe
from frappe import _
from frappe.utils import now_datetime

from msuite_campaigns.audience.api.v1.audience import _loads
from msuite_campaigns.audience.services import message_activity as activity_service
from msuite_campaigns.audience.services.email_verdicts import keep_list_verdicts
from msuite_campaigns.audience.services.import_filters import combine_filters
from msuite_campaigns.broadcast.constants import (
	BROADCAST_CHANNEL_DOCTYPE,
	BROADCAST_DOCTYPE,
	CHANNELS,
	STATUS_DRAFT,
	STATUS_IN_PROGRESS,
	STATUS_QUEUED,
	STATUS_SCHEDULED,
)
from msuite_core.services.validation import phone as phone_validator
from msuite_core.utils.import_guard import assert_importable
from msuite_core.utils.pagination import cap_rows, clamp_page_length

DOCTYPE: str = "Recipient List"
CHILD_DOCTYPE: str = "Recipient Contact"

DEFAULT_LIST_LIMIT: int = 100
MAX_LIST_LIMIT: int = 1000
DEFAULT_PAGE_LENGTH: int = 50
MAX_PAGE_LENGTH: int = 500
MAX_BULK_DELETE_COUNT: int = 100
# A broadcast in these states still reads its list, so the list stays linked
_SENDING_STATUSES: tuple[str, ...] = (STATUS_QUEUED, STATUS_IN_PROGRESS)
# A broadcast in these states has not sent a message yet
_UNSENT_STATUSES: tuple[str, ...] = (STATUS_DRAFT, STATUS_SCHEDULED)
MAX_CONTACTS_PAYLOAD: int = 5000
VALID_SOURCES: set[str] = {"Manual", "CSV Upload", "DocType Import"}


@frappe.whitelist()
def list_recipient_lists(search: str = "", limit: int = DEFAULT_LIST_LIMIT, start: int = 0) -> list[dict]:
	"""List Recipient Lists with optional search and pagination.

	Args:
		search: Optional text filter matching against list_name.
		limit: Number of records to return (capped by MAX_LIST_LIMIT).
		start: Offset for pagination.

	Returns:
		list[dict]: List of recipient list record summaries.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	limit_val = max(1, min(int(limit or DEFAULT_LIST_LIMIT), MAX_LIST_LIMIT))
	start_val = max(0, int(start or 0))

	filters = {}
	if search:
		filters["list_name"] = ["like", f"%{search}%"]

	return frappe.get_list(
		DOCTYPE,
		filters=filters,
		fields=[
			"name",
			"list_name",
			"description",
			"source",
			"total_contacts",
			"valid_phone_count",
			"valid_email_count",
			"last_validated_at",
			"modified",
		],
		order_by="modified desc",
		limit=limit_val,
		start=start_val,
	)


@frappe.whitelist()
def get_recipient_list(name: str) -> dict:
	"""Fetch a full Recipient List document by name.

	Args:
		name: ID / name of the Recipient List document.

	Returns:
		dict: Serialized Recipient List document.

	Raises:
		frappe.PermissionError: If caller lacks read permission.
		frappe.DoesNotExistError: If document does not exist.

	Side effects:
		None (read only).
	"""
	if not name or not frappe.db.exists(DOCTYPE, name):
		frappe.throw(_("Recipient List {0} not found.").format(name), frappe.DoesNotExistError)
	return frappe.get_doc(DOCTYPE, name, check_permission=True).as_dict()


@frappe.whitelist(methods=["POST"])
def save_recipient_list(doc: str | dict) -> dict:
	"""Create or update a Recipient List document with optional contact rows.

	Args:
		doc: JSON string or dict payload representing the Recipient List.

	Returns:
		dict: {"name": the saved document's name, "duplicates": rows left out because an earlier row
			has the same phone and email}.

	Raises:
		frappe.PermissionError: If caller lacks create/write permission.
		frappe.ValidationError: If payload contacts exceed MAX_CONTACTS_PAYLOAD or is invalid.

	Side effects:
		Inserts or updates Recipient List and child Recipient Contact rows in database.
	"""
	data = _loads(doc, {})
	if not isinstance(data, dict):
		frappe.throw(_("Invalid document payload."), frappe.ValidationError)

	source = data.get("source")
	if source not in VALID_SOURCES:
		source = "Manual"

	contacts_data = data.get("contacts") or data.get("members") or []
	if not isinstance(contacts_data, list):
		frappe.throw(_("Contacts must be a list."), frappe.ValidationError)

	if len(contacts_data) > MAX_CONTACTS_PAYLOAD:
		frappe.throw(
			_("Contacts payload exceeds maximum limit of {0}.").format(MAX_CONTACTS_PAYLOAD),
			frappe.ValidationError,
		)

	cleaned_contacts = []
	for c in contacts_data:
		rec_data = c.get("recipient_data")
		if isinstance(rec_data, (dict, list)):
			rec_data_str = json.dumps(rec_data)
		elif isinstance(rec_data, str) and rec_data.strip():
			rec_data_str = rec_data.strip()
		else:
			rec_data_str = "{}"
		cleaned_contacts.append({
			"full_name": (c.get("full_name") or "").strip(),
			"raw_phone": (c.get("raw_phone") or "").strip(),
			"raw_email": (c.get("raw_email") or "").strip(),
			"recipient_data": rec_data_str,
		})

	region = (data.get("default_region") or "").strip()
	added = 0
	name = data.get("name")
	if name and frappe.db.exists(DOCTYPE, name):
		frappe.has_permission(DOCTYPE, "write", name, throw=True)
		recipient_list = frappe.get_doc(DOCTYPE, name)
		recipient_list.check_permission("write")
		recipient_list.description = data.get("description") or ""
		recipient_list.source = source
		recipient_list.default_region = region or recipient_list.default_region
		if contacts_data:
			recipient_list.contacts = []
			added = recipient_list.add_contacts(cleaned_contacts)
	else:
		frappe.has_permission(DOCTYPE, "create", throw=True)
		recipient_list = frappe.new_doc(DOCTYPE)
		recipient_list.list_name = data.get("list_name") or data.get("name")
		recipient_list.description = data.get("description") or ""
		recipient_list.source = source
		recipient_list.default_region = region
		if cleaned_contacts:
			added = recipient_list.add_contacts(cleaned_contacts)

	recipient_list.save()
	with_address = sum(1 for c in cleaned_contacts if c["raw_phone"] or c["raw_email"])
	return {"name": recipient_list.name, "duplicates": with_address - added}


@frappe.whitelist(methods=["POST"])
def delete_recipient_list(name: str) -> dict:
	"""Delete a single Recipient List document by name.

	Args:
		name: Name of the Recipient List document to delete.

	Returns:
		dict: {"ok": True} on success.

	Raises:
		frappe.PermissionError: If caller lacks delete permission.
		frappe.DoesNotExistError: If document does not exist.

	Side effects:
		Deletes Recipient List and cascading child rows from database.
	"""
	if not name or not frappe.db.exists(DOCTYPE, name):
		frappe.throw(_("Recipient List {0} not found.").format(name), frappe.DoesNotExistError)
	frappe.has_permission(DOCTYPE, "delete", name, throw=True)
	frappe.delete_doc(DOCTYPE, name, ignore_permissions=False)
	return {"ok": True}


@frappe.whitelist(methods=["POST"])
def bulk_delete_recipient_lists(names: str | list, unlink: int | str = 0) -> dict:
	"""Batch delete recipient lists by list of names.

	Args:
		names: JSON array string or Python list of recipient list names.
		unlink: When truthy, first clear the list from the broadcasts and
			automation steps that use it, so it can be deleted.

	Returns:
		dict: {"ok": True, "deleted": int, "failed": [{"name", "reason"}]}. A list
		that cannot go, such as one a broadcast uses, is left and reported in
		"failed" with "linked": True; the others are still deleted.

	Raises:
		frappe.PermissionError: If caller lacks delete permission.
		frappe.ValidationError: If payload exceeds MAX_BULK_DELETE_COUNT.

	Side effects:
		Deletes documents and their child records from database.
	"""
	frappe.has_permission(DOCTYPE, "delete", throw=True)
	name_list = _loads(names, [])
	if not isinstance(name_list, list):
		name_list = [names]

	if len(name_list) > MAX_BULK_DELETE_COUNT:
		frappe.throw(
			_("Exceeded maximum bulk delete count of {0}.").format(MAX_BULK_DELETE_COUNT),
			frappe.ValidationError,
		)

	deleted = 0
	failed: list[dict[str, str]] = []
	for idx, name in enumerate(name_list):
		if name and frappe.db.exists(DOCTYPE, name):
			frappe.has_permission(DOCTYPE, "delete", name, throw=True)
			savepoint = f"delete_recipient_list_{idx}"
			frappe.db.savepoint(savepoint)
			try:
				if frappe.utils.cint(unlink):
					unlink_recipient_list(name)
				frappe.delete_doc(DOCTYPE, name, ignore_permissions=False)
				deleted += 1
			except frappe.LinkExistsError:
				frappe.db.rollback(save_point=savepoint)
				frappe.clear_messages()
				failed.append({"name": name, "reason": _("A broadcast uses this list."), "linked": True})
			except frappe.ValidationError as exc:
				frappe.db.rollback(save_point=savepoint)
				frappe.clear_messages()
				failed.append({"name": name, "reason": frappe.utils.strip_html(str(exc))[:200]})
	return {"ok": True, "deleted": deleted, "failed": failed}


def unlink_recipient_list(name: str) -> None:
	"""Clear a recipient list from every record that links to it.

	A broadcast that is queued or sending keeps the list, since it still
	reads from it; the delete of the list then fails as before.

	Args:
		name: Recipient List document name.

	Side effects:
		Sets the link field to NULL on the linked records.
	"""
	from frappe.model.rename_doc import get_link_fields

	for field in get_link_fields(DOCTYPE):
		if field.get("issingle"):
			continue
		table = frappe.qb.DocType(field["parent"])
		query = (
			frappe.qb.update(table)
			.set(table[field["fieldname"]], None)
			.where(table[field["fieldname"]] == name)
		)
		if field["parent"] == "Broadcast":
			query = query.where(table.status.notin(_SENDING_STATUSES))
		query.run()


@frappe.whitelist()
def get_contacts(
	recipient_list: str,
	search: str = "",
	start: int = 0,
	page_length: int = DEFAULT_PAGE_LENGTH,
	status: str = "",
) -> dict:
	"""Paged contact list querying the child table directly.

	Args:
		recipient_list: Name of the parent Recipient List document.
		search: Optional text filter on full_name, phone_e164, or email_normalized.
		start: Pagination offset.
		page_length: Number of rows to return (capped by MAX_PAGE_LENGTH).
		status: Optional filter ('phone_invalid' or 'email_rejected').

	Returns:
		dict: {"rows": list[dict], "total": int}

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List.
		frappe.DoesNotExistError: If recipient list does not exist.

	Side effects:
		None (read only).
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)
	frappe.has_permission(DOCTYPE, "read", recipient_list, throw=True)

	start_val = max(0, int(start or 0))
	limit_val = max(1, min(int(page_length or DEFAULT_PAGE_LENGTH), MAX_PAGE_LENGTH))

	filters = {"parent": recipient_list, "parenttype": DOCTYPE}
	if status == "phone_invalid":
		filters["phone_status"] = ["!=", "Valid"]
	elif status == "email_rejected":
		filters["email_status"] = ["in", ["invalid", "disposable", "unknown"]]

	or_filters = {}
	if search:
		search_str = str(search).strip()
		or_filters = {
			"full_name": ["like", f"%{search_str}%"],
			"phone_e164": ["like", f"%{search_str}%"],
			"email_normalized": ["like", f"%{search_str}%"],
		}

	rows = frappe.get_all(
		CHILD_DOCTYPE,
		filters=filters,
		or_filters=or_filters or None,
		fields=[
			"name",
			"idx",
			"full_name",
			"raw_phone",
			"phone_e164",
			"phone_country",
			"phone_type",
			"phone_status",
			"raw_email",
			"email_normalized",
			"email_status",
			"validation_error",
			"is_existing",
			"existing_reason",
			"unsubscribed_whatsapp",
			"unsubscribed_sms",
			"unsubscribed_email",
		],
		order_by="idx asc",
		start=start_val,
		page_length=limit_val,
	)
	if or_filters:
		from frappe.query_builder.functions import Count

		total = int(
			frappe.qb.get_query(
				table=CHILD_DOCTYPE,
				filters=filters,
				or_filters=or_filters,
				fields=Count("*"),
			).run()[0][0]
			or 0
		)
	else:
		total = frappe.db.count(CHILD_DOCTYPE, filters)
	return {"rows": rows, "total": total}


@frappe.whitelist(methods=["POST"])
def update_contact(
	contact_name: str,
	full_name: str = "",
	raw_phone: str = "",
	raw_email: str = "",
) -> dict:
	"""Edit one contact's identity fields and re-validate just that row.

	Args:
		contact_name: Name (ID) of the child Recipient Contact row.
		full_name: New contact name.
		raw_phone: New contact phone string.
		raw_email: New contact email string.

	Returns:
		dict: Updated contact dictionary.

	Raises:
		frappe.PermissionError: If caller lacks write permission on parent.
		frappe.DoesNotExistError: If contact or parent does not exist.

	Side effects:
		Updates contact row, re-validates via pipeline, recomputes rollups, saves parent doc.
	"""
	from msuite_core.services.validation import pipeline

	if not contact_name:
		frappe.throw(_("Contact name is required."), frappe.DoesNotExistError)

	parent_name = frappe.db.get_value(CHILD_DOCTYPE, contact_name, "parent")
	if not parent_name or not frappe.db.exists(DOCTYPE, parent_name):
		frappe.throw(_("Contact {0} not found.").format(contact_name), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", parent_name, throw=True)
	doc = frappe.get_doc(DOCTYPE, parent_name)
	doc.check_permission("write")

	contact = next((c for c in (doc.contacts or []) if c.name == contact_name), None)
	if not contact:
		frappe.throw(_("Contact {0} not found.").format(contact_name), frappe.DoesNotExistError)

	contact.full_name = full_name
	contact.raw_phone = raw_phone
	contact.raw_email = raw_email

	keep_list_verdicts([(contact.raw_email or "").strip().lower()])
	out = pipeline.validate_rows(
		[{"phone": contact.raw_phone, "email": contact.raw_email}], doc.region()
	)
	doc.apply_verdict(contact, out["rows"][0], now_datetime())
	doc.recompute_rollups()
	doc.save()

	return contact.as_dict()


@frappe.whitelist(methods=["POST"])
def delete_contact(contact_name: str) -> dict:
	"""Remove one contact row and refresh the parent's rollup counts.

	Args:
		contact_name: Name (ID) of the child Recipient Contact row to remove.

	Returns:
		dict: {"ok": True} on success.

	Raises:
		frappe.PermissionError: If caller lacks write permission on parent.
		frappe.DoesNotExistError: If contact or parent does not exist.

	Side effects:
		Deletes contact row, recomputes rollups, saves parent doc.
	"""
	if not contact_name:
		frappe.throw(_("Contact name is required."), frappe.DoesNotExistError)

	parent_name = frappe.db.get_value(CHILD_DOCTYPE, contact_name, "parent")
	if not parent_name or not frappe.db.exists(DOCTYPE, parent_name):
		frappe.throw(_("Contact {0} not found.").format(contact_name), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", parent_name, throw=True)
	doc = frappe.get_doc(DOCTYPE, parent_name)
	doc.check_permission("write")

	contact_exists = any(c.name == contact_name for c in (doc.contacts or []))
	if not contact_exists:
		frappe.throw(_("Contact {0} not found.").format(contact_name), frappe.DoesNotExistError)

	doc.contacts = [c for c in doc.contacts if c.name != contact_name]
	doc.recompute_rollups()
	doc.save()

	return {"ok": True}


@frappe.whitelist(methods=["POST"])
def add_contacts_manual(recipient_list: str, contacts: str | list) -> dict:
	"""Append manual contact rows to an existing Recipient List and trigger validation.

	Args:
		recipient_list: Name of the Recipient List document.
		contacts: JSON string or list of contact dicts.

	Returns:
		dict: {"added": int, "skipped": int, "summary": dict}

	Raises:
		frappe.PermissionError: If caller lacks write permission.
		frappe.DoesNotExistError: If recipient list does not exist.
		frappe.ValidationError: If contacts payload is invalid or exceeds MAX_CONTACTS_PAYLOAD.

	Side effects:
		Appends contacts, saves parent doc, runs validation pipeline.
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", recipient_list, throw=True)
	doc = frappe.get_doc(DOCTYPE, recipient_list)
	doc.check_permission("write")

	contact_rows = _loads(contacts, [])
	if not isinstance(contact_rows, list):
		frappe.throw(_("Contacts must be a list of contact objects."), frappe.ValidationError)

	if len(contact_rows) > MAX_CONTACTS_PAYLOAD:
		frappe.throw(
			_("Contacts payload exceeds maximum limit of {0}.").format(MAX_CONTACTS_PAYLOAD),
			frappe.ValidationError,
		)

	added = doc.add_contacts(contact_rows)
	doc.save()
	summary = doc.validate_contacts()
	return {"added": added, "skipped": len(contact_rows) - added, "summary": summary}


@frappe.whitelist()
def preview_file(file_url: str) -> dict:
	"""Parse an uploaded CSV/XLSX file and report detected columns.

	Args:
		file_url: URL / path to uploaded CSV or Excel file.

	Returns:
		dict: Column inspection preview mapping.

	Raises:
		frappe.PermissionError: If caller lacks create permission on Recipient List.
		frappe.ValidationError: If file_url is empty.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "create", throw=True)
	if not file_url:
		frappe.throw(_("File URL is required."), frappe.ValidationError)

	from msuite_core.utils.files import require_file_read

	require_file_read(file_url)
	from msuite_campaigns.audience import validation_import_adapter as import_adapter
	return import_adapter.preview(file_url)


@frappe.whitelist()
def parse_file_rows(
	file_url: str,
	phone_column: str = "",
	email_column: str = "",
	name_column: str = "",
	data_columns: str = "",
) -> list[dict]:
	"""Parse uploaded CSV/Excel file into standard contact rows in memory.

	Args:
		file_url: URL to uploaded file.
		phone_column: Name of column containing phone numbers.
		email_column: Name of column containing email addresses.
		name_column: Name of column containing full names.
		data_columns: JSON string or list of extra column names to carry into recipient_data.

	Returns:
		list[dict]: Parsed contact row dictionaries.

	Raises:
		frappe.PermissionError: If caller lacks create permission on Recipient List.
		frappe.ValidationError: If file_url is empty.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "create", throw=True)
	if not file_url:
		frappe.throw(_("File URL is required."), frappe.ValidationError)

	from msuite_core.utils.files import require_file_read

	require_file_read(file_url)
	from msuite_campaigns.audience import validation_import_adapter as import_adapter
	return import_adapter.rows_from_file(
		file_url,
		phone_column=phone_column,
		email_column=email_column,
		name_column=name_column,
		data_columns=_loads(data_columns, None) or None,
	)


@frappe.whitelist()
def fetch_doctype_contacts(
	doctype_to_import: str,
	phone_field: str = "",
	email_field: str = "",
	name_field: str = "",
	filters: str = "",
	limit: int = 0,
	message_activity: str | dict | None = None,
) -> dict:
	"""Fetch contact rows from a specified DocType into memory, bounded by ``MAX_LIST_LIMIT``.

	Args:
		doctype_to_import: Name of the DocType to import from.
		phone_field: DocType fieldname containing phone numbers.
		email_field: DocType fieldname containing email addresses.
		name_field: DocType fieldname containing full names.
		filters: Optional JSON string or dict of filters.
		limit: Maximum number of rows to retrieve (0, negative, invalid, or above
			``MAX_LIST_LIMIT`` are clamped to ``MAX_LIST_LIMIT``).
		message_activity: Optional filter by what people did with a broadcast's message,
			as in the Recipient List field with this name. The limit counts the people who stay.

	Returns:
		dict: ``{"rows": list[dict], "truncated": bool}`` where ``truncated`` is
			``True`` when more than the effective limit matched.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List or target DocType,
			or may not see the broadcasts that ``message_activity`` filters by.
		frappe.ValidationError: If target DocType is not importable, or ``message_activity``
			cannot be followed.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)

	if not doctype_to_import:
		frappe.throw(_("DocType to import is required."), frappe.ValidationError)

	assert_importable(doctype_to_import)
	frappe.has_permission(doctype_to_import, "read", throw=True, ignore_share_permissions=True)

	meta = frappe.get_meta(doctype_to_import)
	valid_fields = {df.fieldname for df in meta.fields} | {"name", "owner", "creation", "modified"}

	fields = ["name"]
	for f in (phone_field, email_field, name_field):
		if f and f in valid_fields and f not in fields:
			fields.append(f)

	parsed_filters = _loads(filters, {})
	limit_val = clamp_page_length(limit, MAX_LIST_LIMIT, maximum=MAX_LIST_LIMIT)
	activity = activity_service.read_message_activity(
		message_activity,
		# a field that does not exist was skipped above, and the filter cannot work without it
		phone_field if phone_field in fields else "",
		email_field if email_field in fields else "",
		phone_validator.get_system_default_region(),
	)

	rows = frappe.get_list(
		doctype_to_import,
		filters=parsed_filters,
		fields=fields,
		limit=0 if activity else limit_val + 1,
	)
	contacts = [
		{
			"full_name": (r.get(name_field) if name_field else "") or "",
			"raw_phone": (r.get(phone_field) if phone_field else "") or "",
			"raw_email": (r.get(email_field) if email_field else "") or "",
			"recipient_data": "{}",
		}
		for r in rows
	]
	if activity:
		# one more, to know that the result was cut
		contacts = activity.filter(contacts, limit_val + 1)
	contacts, truncated = cap_rows(contacts, limit_val)
	return {"rows": contacts, "truncated": truncated}


@frappe.whitelist()
def fetch_doctype_members(
	doctype_to_import: str,
	phone_field: str = "",
	email_field: str = "",
	name_field: str = "",
	filters: str = "",
	limit: int = 0,
	message_activity: str | dict | None = None,
) -> dict:
	"""Compatibility alias for fetch_doctype_contacts."""
	return fetch_doctype_contacts(
		doctype_to_import=doctype_to_import,
		phone_field=phone_field,
		email_field=email_field,
		name_field=name_field,
		filters=filters,
		limit=limit,
		message_activity=message_activity,
	)


@frappe.whitelist(methods=["POST"])
def import_contacts(
	recipient_list: str,
	file_url: str = "",
	phone_column: str = "",
	email_column: str = "",
	name_column: str = "",
	data_columns: str = "",
	validate_now: int = 1,
) -> dict:
	"""Import contact rows from an uploaded file into an existing Recipient List.

	Args:
		recipient_list: Name of the Recipient List document.
		file_url: URL to uploaded file.
		phone_column: Name of phone column.
		email_column: Name of email column.
		name_column: Name of name column.
		data_columns: JSON string or list of extra column names.
		validate_now: 1 to run validation immediately, 0 to skip.

	Returns:
		dict: {"added": int, "skipped": int, "summary": dict}

	Raises:
		frappe.PermissionError: If caller lacks write permission.
		frappe.DoesNotExistError: If recipient list does not exist.

	Side effects:
		Appends contacts, updates doc source to CSV Upload, saves doc, runs validation if validate_now=1.
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", recipient_list, throw=True)
	doc = frappe.get_doc(DOCTYPE, recipient_list)
	doc.check_permission("write")

	from msuite_campaigns.audience import validation_import_adapter as import_adapter
	rows = import_adapter.rows_from_file(
		file_url,
		phone_column=phone_column,
		email_column=email_column,
		name_column=name_column,
		data_columns=_loads(data_columns, None) or None,
	)
	added = doc.add_contacts(rows)
	doc.source = "CSV Upload"
	doc.save()

	summary = {}
	if int(validate_now or 0):
		summary = doc.validate_contacts()

	return {"added": added, "skipped": len(rows) - added, "summary": summary}


@frappe.whitelist(methods=["POST"])
def import_from_doctype(
	recipient_list: str,
	doctype_to_import: str = "",
	phone_field: str = "",
	email_field: str = "",
	name_field: str = "",
) -> dict:
	"""Pull contacts from a specified DocType into an existing Recipient List.

	Args:
		recipient_list: Name of target Recipient List.
		doctype_to_import: Name of source DocType.
		phone_field: Phone fieldname.
		email_field: Email fieldname.
		name_field: Name fieldname.

	Returns:
		dict: {"added": int, "summary": dict}

	Raises:
		frappe.PermissionError: If caller lacks write permission.
		frappe.DoesNotExistError: If recipient list does not exist.

	Side effects:
		Updates DocType import settings on parent, executes import, saves doc, runs validation.
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", recipient_list, throw=True)
	doc = frappe.get_doc(DOCTYPE, recipient_list, check_permission="write")
	if doctype_to_import:
		doc.source = "DocType Import"
		doc.doctype_to_import = doctype_to_import
		doc.phone_field = phone_field
		doc.email_field = email_field
		doc.name_field = name_field
		doc.save()
	added = doc.import_from_linked_doctype()
	return {"added": added, "summary": doc.validate_contacts()}


@frappe.whitelist()
def preview_doctype_import(doc: str | dict) -> dict:
	"""Build contact rows from the configured DocType for an unsaved Recipient List form.

	Nothing is saved: the caller appends the returned rows to its form and saves when ready.

	Args:
		doc: The Recipient List form state (JSON string or dict), including its current contacts.

	Returns:
		dict: {"contacts": list[dict], "skipped": int}

	Raises:
		frappe.PermissionError: If caller lacks write permission or read on the source DocType.
		frappe.ValidationError: If the import configuration is invalid.

	Side effects:
		None (read only).
	"""
	recipient_list = _in_memory_list(doc)
	return _new_contacts(recipient_list, recipient_list.fetch_linked_rows())


@frappe.whitelist()
def count_doctype_import(doc: str | dict) -> int:
	"""Count the records that `preview_doctype_import` reads for the same form state.

	Args:
		doc: The Recipient List form state (JSON string or dict). Its contacts are not used.

	Returns:
		int: Number of records, before the ones without an address or already in the list are skipped.

	Raises:
		frappe.PermissionError: If caller lacks write permission or read on the source DocType.
		frappe.ValidationError: If the import configuration is invalid.
	"""
	return len(_in_memory_list(doc).fetch_linked_rows())


@frappe.whitelist()
def count_matching_records(doctype: str, filters: str | list | dict | None = None) -> int:
	"""Count the records that the import filters match, before an address field is picked.

	Args:
		doctype: The DocType to import from.
		filters: The import filters, as saved in `import_filters`.

	Returns:
		int: Number of records that the user can read.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List or the DocType.
		frappe.ValidationError: If the DocType cannot be imported from.
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	assert_importable(doctype)
	frappe.has_permission(doctype, "read", throw=True, ignore_share_permissions=True)
	rows = frappe.get_list(
		doctype,
		filters=combine_filters(frappe.parse_json(filters)),
		fields=[{"COUNT": "name", "as": "total"}],
		order_by=None,
	)
	return rows[0].total if rows else 0


@frappe.whitelist()
def get_message_activity_channels() -> list[dict]:
	"""Return what a form needs to offer the Message Activity filter.

	Returns:
		list[dict]: One dict per channel that the user can filter by, none when no channel can send:
			channel: Email, WhatsApp or SMS.
			address_field: The Recipient List field that must be set, email_field or phone_field.
			show: The choices as {"value", "label"}, the default first.
			template_doctype, template_filters: Where the template picker searches, and its filters.
			template_field: The Broadcast Channel field to filter the broadcast picker by a template.
			broadcast_filters: The filters of the broadcast picker.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List.
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	labels = activity_service.show_labels()
	return [
		{
			"channel": channel,
			"address_field": activity_service.address_field(channel),
			"show": [{"value": value, "label": label} for value, label in labels[channel].items()],
			"template_doctype": activity_service.template_doctype(channel),
			# a broadcast can have used a template that was switched off later
			"template_filters": {"include_disabled": 1},
			"template_field": activity_service.template_field(channel),
			"broadcast_filters": [
				[BROADCAST_CHANNEL_DOCTYPE, "channel", "=", channel],
				[BROADCAST_DOCTYPE, "status", "not in", _UNSENT_STATUSES],
			],
		}
		for channel in activity_service.activity_channels()
	]


@frappe.whitelist()
def preview_file_import(
	doc: str | dict,
	file_url: str,
	phone_column: str = "",
	email_column: str = "",
	name_column: str = "",
	data_columns: str = "",
) -> dict:
	"""Build contact rows from an uploaded CSV/Excel file for an unsaved Recipient List form.

	Nothing is saved: the caller appends the returned rows to its form and saves when ready.

	Args:
		doc: The Recipient List form state (JSON string or dict), including its current contacts.
		file_url: URL to uploaded file.
		phone_column: Name of phone column.
		email_column: Name of email column.
		name_column: Name of name column.
		data_columns: JSON string or list of extra column names.

	Returns:
		dict: {"contacts": list[dict], "skipped": int}

	Raises:
		frappe.PermissionError: If caller cannot create or edit Recipient Lists.
		frappe.ValidationError: If file_url is empty.

	Side effects:
		None (read only).
	"""
	if not file_url:
		frappe.throw(_("File URL is required."), frappe.ValidationError)

	recipient_list = _in_memory_list(doc)
	recipient_list.check_permission("write" if recipient_list.get("creation") else "create")

	from msuite_campaigns.audience import validation_import_adapter as import_adapter

	rows = import_adapter.rows_from_file(
		file_url,
		phone_column=phone_column,
		email_column=email_column,
		name_column=name_column,
		data_columns=_loads(data_columns, None) or None,
	)
	return _new_contacts(recipient_list, rows)


def _in_memory_list(doc: str | dict):
	"""Build an unsaved Recipient List document from client form state."""
	data = _loads(doc, {})
	if not isinstance(data, dict):
		frappe.throw(_("Invalid Recipient List data."), frappe.ValidationError)
	data["doctype"] = DOCTYPE
	recipient_list = frappe.get_doc(data)
	# as `validate` does when the list is saved
	recipient_list.import_from_doctype = int(recipient_list.source == "DocType Import")
	return recipient_list


def _new_contacts(recipient_list, rows: list[dict]) -> dict:
	"""Normalise and de-duplicate rows against the list's current contacts.

	Returns:
		dict: {"contacts": rows that were added, "skipped": rows dropped as empty or duplicate}
	"""
	before = len(recipient_list.contacts or [])
	added = recipient_list.add_contacts(rows)
	return {
		"contacts": [
			c.as_dict(no_default_fields=True, no_child_table_fields=True)
			for c in recipient_list.contacts[before:]
		],
		"skipped": len(rows) - added,
	}


@frappe.whitelist(methods=["POST"])
def validate_recipient_list(recipient_list: str, force: int = 0) -> dict:
	"""Trigger validation for a Recipient List, enqueuing background job if large.

	Args:
		recipient_list: Name of the Recipient List document.
		force: 1 to bypass cached validation verdicts, 0 otherwise.

	Returns:
		dict: {"queued": bool, "summary": dict} or {"queued": True, "total": int}

	Raises:
		frappe.PermissionError: If caller lacks write permission.
		frappe.DoesNotExistError: If recipient list does not exist.

	Side effects:
		May enqueue background job or execute inline validation saving contact verdicts.
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "write", recipient_list, throw=True)
	doc = frappe.get_doc(DOCTYPE, recipient_list)
	doc.check_permission("write")

	from msuite_core.services.validation.pipeline import INLINE_LIMIT
	total = frappe.db.count(CHILD_DOCTYPE, {"parent": recipient_list, "parenttype": DOCTYPE})
	if total > INLINE_LIMIT:
		frappe.enqueue(
			"msuite_campaigns.audience.api.v1.recipient_list._validate_job",
			queue="long",
			timeout=3600,
			job_name=f"validate_recipient_list_{recipient_list}",
			recipient_list=recipient_list,
			force=int(force),
		)
		return {"queued": True, "total": total}

	return {"queued": False, "summary": doc.validate_contacts(force=int(force))}


def _validate_job(recipient_list: str, force: int = 0) -> None:
	"""Background job executing validation on a Recipient List document.

	Args:
		recipient_list: Name of the Recipient List document.
		force: 1 to bypass cached verdicts.

	Side effects:
		Executes validate_contacts and commits verdicts to database.
	"""
	frappe.get_doc(DOCTYPE, recipient_list).validate_contacts(force=force)


@frappe.whitelist()
def get_validation_summary(recipient_list: str) -> dict:
	"""Per-bucket counts and reachability breakdown for the Recipient List detail page.

	Args:
		recipient_list: Name of the Recipient List document.

	Returns:
		dict: Summary with total, phone verdicts, email verdicts, and channel reachability breakdowns.

	Raises:
		frappe.PermissionError: If caller lacks read permission.
		frappe.DoesNotExistError: If recipient list does not exist.

	Side effects:
		None (read only).
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "read", recipient_list, throw=True)
	doc = frappe.get_doc(DOCTYPE, recipient_list)

	phone: dict[str, int] = {}
	email: dict[str, int] = {}
	for c in doc.contacts or []:
		p = c.phone_status or "unset"
		phone[p] = phone.get(p, 0) + 1
		e = c.email_status or "unset"
		email[e] = email.get(e, 0) + 1

	channels = {}
	for label in CHANNELS:
		channels[label] = {
			"reachable": len(doc.contacts_for(label)),
			"reasons": doc.rejection_breakdown(label),
		}

	return {
		"total": len(doc.contacts or []),
		"valid_phone_count": doc.valid_phone_count or 0,
		"valid_email_count": doc.valid_email_count or 0,
		"phone": phone,
		"email": email,
		"channels": channels,
		"last_validated_at": doc.last_validated_at,
	}


@frappe.whitelist()
def search_doctypes(query: str = "") -> list[str]:
	"""Search allow-listed DocTypes for recipient list import.

	Args:
		query: Search string to filter DocType names.

	Returns:
		list[str]: Filtered list of allowed and readable DocType names.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	from msuite_core.utils.import_guard import importable_doctypes
	return importable_doctypes(query)


@frappe.whitelist()
def get_doctype_fields(doctype: str = "") -> dict:
	"""Inspect a DocType to suggest fields (phone, email, name) for column mapping.

	Args:
		doctype: Name of the DocType to inspect.

	Returns:
		dict: {"fields": list[str], "defaults": dict[str, str]}

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List or target DocType.
		frappe.ValidationError: If DocType is not importable.

	Side effects:
		None (read only).
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	from msuite_core.utils.import_guard import assert_importable

	if not doctype or not frappe.db.exists("DocType", doctype):
		return {"fields": [], "defaults": {}}
	assert_importable(doctype)

	frappe.has_permission(doctype, "read", throw=True, ignore_share_permissions=True)

	meta = frappe.get_meta(doctype)
	fields = [df.fieldname for df in meta.fields if df.fieldname]
	fields.extend(["name", "owner", "creation", "modified"])
	fields.sort()

	# Smart defaults detection
	phone_field = next(
		(f for f in fields if any(k in f.lower() for k in ["mobile", "phone", "cell", "contact_no"])),
		"",
	)
	email_field = next((f for f in fields if "email" in f.lower()), "")
	name_field = next(
		(
			f
			for f in fields
			if any(k in f.lower() for k in ["full_name", "lead_name", "customer_name", "first_name", "contact_name", "title"])
		),
		"",
	)

	return {
		"fields": fields,
		"defaults": {
			"phone_field": phone_field or ("mobile_no" if "mobile_no" in fields else ""),
			"email_field": email_field or ("email_id" if "email_id" in fields else ""),
			"name_field": name_field or ("name" if "name" in fields else ""),
		},
	}


@frappe.whitelist()
def get_list_columns(recipient_list: str) -> list[dict]:
	"""The columns a list keeps for each contact, which can fill a broadcast's template variables.

	They are the columns of an uploaded file, or the "Extra data to keep" of a list built from
	records. A column that only repeats every contact's name is left out: the form offers the name itself.

	Args:
		recipient_list: Name of the Recipient List document.

	Returns:
		list[dict]: {"value": column, "label": its name for people}, in the order of the file.

	Raises:
		frappe.PermissionError: If caller lacks read permission.
		frappe.DoesNotExistError: If recipient list does not exist.
	"""
	frappe.has_permission(DOCTYPE, "read", recipient_list, throw=True)
	contacts = frappe.get_all(
		"Recipient Contact",
		filters={"parent": recipient_list, "parenttype": DOCTYPE},
		fields=["full_name", "recipient_data"],
		order_by="idx asc",
		limit=0,
	)
	# column -> whether it has a value that is not the contact's name
	columns: dict[str, bool] = {}
	for contact in contacts:
		data = _loads(contact.recipient_data, {})
		if not isinstance(data, dict):
			continue
		name = (contact.full_name or "").strip()
		for column, value in data.items():
			text = "" if value is None else str(value).strip()
			columns[column] = columns.get(column, False) or text != name

	source = frappe.db.get_value(DOCTYPE, recipient_list, "doctype_to_import")
	meta = frappe.get_meta(source) if source and frappe.db.exists("DocType", source) else None
	return [
		{"value": column, "label": _(meta.get_label(column)) if meta and meta.has_field(column) else column}
		for column, is_more_than_name in columns.items()
		if column and is_more_than_name
	]


@frappe.whitelist()
def get_reachable_contacts(recipient_list: str, channel: str = "WhatsApp") -> list[dict]:
	"""Return reachable contacts for a channel formatted as address and recipient_name.

	Excludes invalid addresses and opted-out contacts, and deduplicates addresses.

	Args:
		recipient_list: Name of the Recipient List document.
		channel: Channel name ("WhatsApp", "Email", or "SMS"). Defaults to "WhatsApp".

	Returns:
		list[dict]: List of recipient dicts with 'address' and 'recipient_name'.

	Raises:
		frappe.PermissionError: If caller lacks read permission on Recipient List.
		frappe.DoesNotExistError: If recipient list does not exist.
		frappe.ValidationError: If channel is not one of CHANNELS.

	Side effects:
		None (read only).
	"""
	if not recipient_list or not frappe.db.exists(DOCTYPE, recipient_list):
		frappe.throw(_("Recipient List {0} not found.").format(recipient_list), frappe.DoesNotExistError)

	frappe.has_permission(DOCTYPE, "read", recipient_list, throw=True)

	if channel not in CHANNELS:
		frappe.throw(
			_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)),
			frappe.ValidationError,
		)

	doc = frappe.get_doc(DOCTYPE, recipient_list)
	contacts = doc.contacts_for(channel)

	is_email = channel == "Email"
	return [
		{
			"address": c.get("email") if is_email else c.get("phone_e164"),
			"recipient_name": c.get("full_name") or "",
		}
		for c in contacts
	]


@frappe.whitelist()
def validate_phone(raw_phone: str, default_region: str | None = None) -> dict:
	"""Check one phone number with the rules that a Recipient List uses, before it is added.

	Args:
		raw_phone: Phone number as it was typed.
		default_region: Two-letter country code for a number without one. Blank: the site's region.

	Returns:
		dict: See `phone.normalize`: status, e164, country, number_type and reason.

	Raises:
		frappe.PermissionError: If the caller cannot read Recipient Lists.
	"""
	frappe.has_permission(DOCTYPE, "read", throw=True)
	return phone_validator.normalize(raw_phone, (default_region or "").strip())
