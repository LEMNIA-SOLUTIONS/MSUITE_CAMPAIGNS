# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Turn a WhatsApp template on or off for broadcasts.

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


def check_enabled(channel_row: Any) -> None:
	"""Refuse to launch a channel whose WhatsApp template is disabled.

	Raises:
		frappe.ValidationError: The template is disabled.
	"""
	template = channel_row.get("whatsapp_template")
	if channel_row.get("channel") != "WhatsApp" or not template:
		return
	if not frappe.db.exists("DocType", TEMPLATE_DOCTYPE) or not frappe.get_meta(TEMPLATE_DOCTYPE).has_field(
		FIELDNAME
	):
		return
	if frappe.db.get_value(TEMPLATE_DOCTYPE, template, FIELDNAME):
		frappe.throw(_("WhatsApp Template {0} is disabled. Enable it, or choose another one.").format(template))
