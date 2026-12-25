# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Fixed text for a WhatsApp template's variables.

A WhatsApp Template maps a variable to a field of a record, but has no place for
text that is the same for everyone. The texts are kept as JSON in one custom field of
the template, which CRM's template page saves and the broadcast form reads.

Desk shows them as a column of the variables table. `read_table` takes over what was
typed there, and `fill_table` then makes the table equal to the saved texts.
"""

from __future__ import annotations

import json
from typing import Any

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

TEMPLATE_DOCTYPE = "WhatsApp Templates"
FIELDNAME = "msuite_fixed_values"
ROW_DOCTYPE = "WhatsApp Template Variable"
ROW_FIELDNAME = "msuite_fixed_text"

_FIELDS = {
	TEMPLATE_DOCTYPE: [
		{
			"fieldname": FIELDNAME,
			"label": "Fixed Variable Values",
			"fieldtype": "Long Text",
			"insert_after": "field_names",
			# Edited as one text beside each variable: in the table, or on the CRM Templates page
			"hidden": 1,
			"description": 'JSON: {"variable": "text"}. Set in the variables table or on the CRM Templates page.',
		}
	],
	ROW_DOCTYPE: [
		{
			"fieldname": ROW_FIELDNAME,
			"label": "Fixed Text",
			"fieldtype": "Small Text",
			"insert_after": "source_field",
			"in_list_view": 1,
			"description": "A broadcast sends this text to everyone, instead of the value of Field.",
		}
	],
}


def sync_custom_field() -> None:
	"""Create or update the fields when msuite_whatsapp is installed."""
	if frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
		create_custom_fields(_FIELDS, ignore_validate=True)


def get_fixed_values(template: Any) -> dict[str, str]:
	"""Return the fixed text of each variable of a WhatsApp Templates document. Blank ones are left out."""
	try:
		values = json.loads(template.get(FIELDNAME) or "{}")
	except (TypeError, ValueError):
		return {}
	return _without_blanks(values) if isinstance(values, dict) else {}


def read_table(doc: Any, method: str | None = None) -> None:
	"""Before a template is validated: save the texts that were changed in its variables table.

	Only a changed row counts. So a save by a web editor, which does not know the table, keeps the
	texts it sent, and a template from before the column keeps the texts that its table does not show.
	"""
	before = doc.get_doc_before_save()
	old = _table_texts(before) if before else {}
	typed = {name: text for name, text in _table_texts(doc).items() if text != old.get(name, "")}
	if typed:
		_set_values(doc, {**get_fixed_values(doc), **typed})


def fill_table(doc: Any, method: str | None = None) -> None:
	"""After the table has one row per variable of the message: show the saved texts in it.

	The text of a variable that is not in the message any more is removed.
	"""
	values = get_fixed_values(doc)
	for row in doc.template_variables:
		row.set(ROW_FIELDNAME, values.get(row.variable_name, ""))
	_set_values(doc, _table_texts(doc))


def _table_texts(doc: Any) -> dict[str, str]:
	"""Return the text of each row of the variables table, blank ones too."""
	return {row.variable_name: (row.get(ROW_FIELDNAME) or "").strip() for row in doc.template_variables}


def _set_values(doc: Any, values: dict[str, str]) -> None:
	"""Store the texts on the template, without the blank ones."""
	values = _without_blanks(values)
	doc.set(FIELDNAME, json.dumps(values, ensure_ascii=False) if values else "")


def _without_blanks(values: dict) -> dict[str, str]:
	"""Return the texts that have something in them, without spaces around them."""
	return {str(name): str(text).strip() for name, text in values.items() if str(text or "").strip()}
