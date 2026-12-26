# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Disable and delete the templates on CRM's Templates page."""

from __future__ import annotations

import frappe
from frappe import _
from frappe.utils import cint, strip_html

from msuite_campaigns.broadcast.constants import (
	STATUS_IN_PROGRESS,
	STATUS_PAUSED,
	STATUS_QUEUED,
	STATUS_SCHEDULED,
)
from msuite_campaigns.broadcast.whatsapp_template_switch import FIELDNAME
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE as WHATSAPP_DOCTYPE

# The field of a broadcast's channel that names the template
CHANNEL_FIELDS = {"Email Template": "email_template", WHATSAPP_DOCTYPE: "whatsapp_template"}

# These broadcasts still read their template
NEEDS_TEMPLATE = (STATUS_SCHEDULED, STATUS_QUEUED, STATUS_IN_PROGRESS, STATUS_PAUSED)


@frappe.whitelist(methods=["POST"])
def set_whatsapp_enabled(name: str, enabled: int) -> dict:
	"""Turn a WhatsApp template on or off for broadcasts. Nothing changes on Meta.

	Params:
		name: Template name.
		enabled: 1 to turn it on, 0 to turn it off.

	Returns:
		dict: {"enabled": bool}

	Exceptions:
		frappe.PermissionError: If the user cannot write the template.
	"""
	doc = frappe.get_doc(WHATSAPP_DOCTYPE, name)
	doc.check_permission("write")
	# Only the switch: a full save would check the message again and could refuse an old template.
	# `modified` stays, so a page that has the template open can still save it.
	doc.db_set(FIELDNAME, int(not cint(enabled)), update_modified=False)
	return {"enabled": bool(cint(enabled))}


@frappe.whitelist(methods=["POST"])
def delete_template(doctype: str, name: str, unlink: int = 0) -> dict:
	"""Delete a template. A WhatsApp template that is on Meta is deleted there too, in every language.

	Params:
		doctype: "Email Template" or "WhatsApp Templates".
		name: Template name.
		unlink: 1 to first clear the template from the broadcasts that use it. One that is
			scheduled, sending or paused still needs it, and then nothing changes.

	Returns:
		dict: {"deleted": bool, "linked": only broadcasts are in the way and `unlink` can clear them,
			"reason": why it was not deleted, "messages": such as that Meta refused the delete}

	Exceptions:
		frappe.PermissionError: If the user cannot delete the template, or change a broadcast to unlink.
	"""
	if doctype not in CHANNEL_FIELDS:
		frappe.throw(_("Unsupported document type {0}").format(doctype))
	doc = frappe.get_doc(doctype, name)
	doc.check_permission("delete")

	# Checked here: the delete of msuite_whatsapp skips Frappe's link check, and Meta cannot undo it
	broadcasts = _broadcasts_using(doctype, name)
	if waiting := [row.name for row in broadcasts if row.status in NEEDS_TEMPLATE]:
		return _kept(_("{0} is scheduled or sending with it").format(", ".join(waiting[:3])))
	if broadcasts and not cint(unlink):
		return _kept(_("a broadcast uses it"), linked=True)

	savepoint = "delete_template"
	frappe.db.savepoint(savepoint)
	try:
		_unlink(doctype, name, [row.name for row in broadcasts])
		frappe.clear_messages()
		if doctype == WHATSAPP_DOCTYPE:
			from msuite_whatsapp.api.v1.app.crud import delete_whatsapp_template

			delete_whatsapp_template(name, delete_from_whatsapp=1 if doc.get("id") else 0)
		else:
			frappe.delete_doc(doctype, name)
	except frappe.LinkExistsError as exc:
		frappe.db.rollback(save_point=savepoint)
		frappe.clear_messages()
		return _kept(strip_html(str(exc))[:200])
	messages = [strip_html(str(entry.get("message") or "")) for entry in frappe.get_message_log()]
	frappe.clear_messages()
	return {"deleted": True, "linked": False, "reason": "", "messages": [m for m in messages if m]}


def _kept(reason: str, linked: bool = False) -> dict:
	return {"deleted": False, "linked": linked, "reason": reason, "messages": []}


def _broadcasts_using(doctype: str, name: str) -> list[dict]:
	"""Return the name and status of each broadcast with the template, also those the user may not see."""
	names = frappe.get_all(
		"Broadcast Channel",
		filters={CHANNEL_FIELDS[doctype]: name, "parenttype": "Broadcast"},
		pluck="parent",
	)
	if not names:
		return []
	return frappe.get_all("Broadcast", filters={"name": ["in", names]}, fields=["name", "status"])


def _unlink(doctype: str, name: str, broadcasts: list[str]) -> None:
	"""Clear the template from broadcasts. They are kept.

	Raises:
		frappe.PermissionError: The user cannot change one of them.
	"""
	for broadcast in broadcasts:
		frappe.has_permission("Broadcast", "write", doc=broadcast, throw=True)
	if broadcasts:
		field = CHANNEL_FIELDS[doctype]
		# Not a save: a launched broadcast refuses changes to its channels
		frappe.db.set_value(
			"Broadcast Channel",
			{"parent": ["in", broadcasts], "parenttype": "Broadcast", field: name},
			field,
			None,
			update_modified=False,
		)
