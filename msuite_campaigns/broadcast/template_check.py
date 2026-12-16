# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
Find the variables an email template uses that nothing fills.

Frappe leaves an unknown `{{ name }}` in the rendered email as literal text, so
a template variable without a value goes out to the recipient as `{{ name }}`.
A variable is filled when it is one the Email channel always sets, a row of the
broadcast's Template Variables table, or a column of the recipient's
`recipient_data` (an uploaded file's columns, or the fields of imported records).
"""

from __future__ import annotations

import json
from typing import Any

import frappe
from frappe.utils.jinja import get_jenv
from jinja2 import TemplateSyntaxError, meta

# Set by the Email channel for every recipient.
BUILTIN_VARIABLES = frozenset({"email_address", "recipient_name", "first_name"})


def template_variables(template: str, subject_override: str = "") -> set[str]:
	"""Return the variable names an Email Template's subject and body use.

	Args:
		template: Email Template name.
		subject_override: The channel's subject override, used instead of the template's subject.

	Returns:
		set[str]: Undeclared Jinja variable names, without Jinja globals such as `frappe`.
			Empty when the template is missing or cannot be parsed.
	"""
	if not template:
		return set()
	values = frappe.db.get_value("Email Template", template, ["subject", "response_html", "response"], as_dict=True)
	if not values:
		return set()

	env = get_jenv()
	names: set[str] = set()
	for source in (subject_override or values.subject, values.response_html or values.response):
		if not source:
			continue
		try:
			names |= meta.find_undeclared_variables(env.parse(source))
		except TemplateSyntaxError:
			continue
	return names - set(env.globals)


def recipient_columns(recipient_data: Any) -> set[str]:
	"""Return the column names a recipient's `recipient_data` holds."""
	if not recipient_data:
		return set()
	if isinstance(recipient_data, str):
		try:
			recipient_data = json.loads(recipient_data)
		except (TypeError, ValueError):
			return set()
	return set(recipient_data) if isinstance(recipient_data, dict) else set()


def unfilled_variables(used: set[str], mapped: set[str], recipients: list[Any]) -> dict[str, int]:
	"""Count, per variable, the recipients for whom nothing fills it.

	Args:
		used: Variables the template uses.
		mapped: Variables filled by the broadcast's Template Variables table.
		recipients: Each recipient's `recipient_data` (dict or JSON). With no
			recipients, one recipient without columns is assumed.

	Returns:
		dict[str, int]: Variable name to the number of recipients it is empty for.
	"""
	open_vars = used - BUILTIN_VARIABLES - mapped
	if not open_vars:
		return {}
	column_sets = [recipient_columns(r) for r in recipients] or [set()]
	missing: dict[str, int] = {}
	for name in sorted(open_vars):
		count = sum(1 for columns in column_sets if name not in columns)
		if count:
			missing[name] = count
	return missing


def mapped_variables(channel_row: Any) -> set[str]:
	"""Return the variable names a channel row's compiled `template_variables` fills."""
	raw = channel_row.get("template_variables") if channel_row else None
	try:
		mapping = json.loads(raw) if raw else {}
	except (TypeError, ValueError):
		return set()
	return {str(k).strip() for k in mapping} if isinstance(mapping, dict) else set()
