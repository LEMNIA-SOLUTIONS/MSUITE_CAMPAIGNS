# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Which WhatsApp templates a broadcast can use, and the switch that turns one off.

The status of a WhatsApp template belongs to Meta, so the switch is a custom field, "Disabled".
A template from before the field, or one that comes from Meta, is enabled. An Email Template needs
none of this: it has its own Enabled field, which MSuite Email checks at a launch.
"""

from __future__ import annotations

from typing import Any

import frappe
from frappe import _
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

TEMPLATE_DOCTYPE = "WhatsApp Templates"
FIELDNAME = "msuite_disabled"
LOGIN_CODE_CATEGORIES = ("AUTHENTICATION", "OTP")

_FIELD = {
	"fieldname": FIELDNAME,
	"label": "Disabled",
	"fieldtype": "Check",
	"insert_after": "status",
	"default": "0",
	"no_copy": 1,
	"description": "Broadcasts cannot use a disabled template. Nothing changes on Meta.",
}


def sync_custom_field() -> None:
	"""Create or update the field when msuite_whatsapp is installed."""
	if frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
		create_custom_fields({TEMPLATE_DOCTYPE: [_FIELD]}, ignore_validate=True)


def template_problem(channel_row: Any) -> str:
	"""Say why a broadcast cannot use the WhatsApp template of a channel, or return "".

	Meta sends only an approved template. One for login codes needs a code made for each person.
	"""
	template = channel_row.get("whatsapp_template")
	if channel_row.get("channel") != "WhatsApp" or not template:
		return ""
	if not frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
		return ""
	has_switch = frappe.get_meta(TEMPLATE_DOCTYPE).has_field(FIELDNAME)
	fields = ["status", "category", *([FIELDNAME] if has_switch else [])]
	values = frappe.db.get_value(TEMPLATE_DOCTYPE, template, fields, as_dict=True)
	if not values:
		return ""  # the channel's own check says that it does not exist
	if values.get(FIELDNAME):
		return _("WhatsApp Template {0} is disabled. Enable it, or choose another one.").format(template)
	if values.category in LOGIN_CODE_CATEGORIES:
		return _("WhatsApp Template {0} is for login codes. Choose another one.").format(template)
	if values.status != "APPROVED":
		return _("WhatsApp Template {0} is not approved by WhatsApp (status: {1}). Choose an approved one.").format(
			template, _(values.status or "Draft")
		)
	return ""


def check_enabled(channel_row: Any) -> None:
	"""Refuse to launch a channel whose WhatsApp template cannot be used.

	Raises:
		frappe.ValidationError: See `template_problem`.
	"""
	if problem := template_problem(channel_row):
		frappe.throw(problem)
