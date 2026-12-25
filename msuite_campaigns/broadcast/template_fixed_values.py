# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Fixed text for a WhatsApp template's variables.

A WhatsApp Template maps a variable to a field of a record, but has no place for
text that is the same for everyone. CRM's template page keeps it in this custom
field, and the broadcast form starts such a variable as "Fixed text".
"""

from __future__ import annotations

import json
from typing import Any

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

TEMPLATE_DOCTYPE = "WhatsApp Templates"
FIELDNAME = "msuite_fixed_values"

_FIELD = {
	"fieldname": FIELDNAME,
	"label": "Fixed Variable Values",
	"fieldtype": "Long Text",
	"insert_after": "field_names",
	# Edited on CRM's template page, one text beside each variable
	"hidden": 1,
	"description": 'JSON: {"variable": "text"}. Set on the CRM Templates page.',
}


def sync_custom_field() -> None:
	"""Create or update the field when msuite_whatsapp is installed."""
	if frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
		create_custom_fields({TEMPLATE_DOCTYPE: [_FIELD]}, ignore_validate=True)


def get_fixed_values(template: Any) -> dict[str, str]:
	"""Return the fixed text of each variable of a WhatsApp Templates document. Blank ones are left out."""
	try:
		values = json.loads(template.get(FIELDNAME) or "{}")
	except (TypeError, ValueError):
		return {}
	if not isinstance(values, dict):
		return {}
	return {str(name): str(text).strip() for name, text in values.items() if str(text or "").strip()}
