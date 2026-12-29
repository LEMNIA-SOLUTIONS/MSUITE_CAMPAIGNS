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
import re
from typing import Any

import frappe
from frappe import _
from frappe.utils.jinja import get_jenv
from jinja2 import TemplateSyntaxError, meta, nodes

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
			names |= meta.find_undeclared_variables(env.parse(straighten_jinja_quotes(source)))
		except TemplateSyntaxError:
			continue
	return names - set(env.globals)


def required_variables(template: str, subject_override: str = "") -> set[str]:
	"""The variables a template needs a value for: used at least once without a default.

	`{{ company or 'your team' }}`, `{{ company | default('your team') }}` and
	`{% if company %}` all cope with an empty value, so a variable used only like
	that is not required.

	Args:
		template: Email Template name.
		subject_override: The channel's subject, used instead of the template's subject.

	Returns:
		set[str]: Variable names; empty when the template is missing or cannot be parsed.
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
			_bare_names(env.parse(straighten_jinja_quotes(source)), names)
		except TemplateSyntaxError:
			continue
	return names - set(env.globals)


def _bare_names(
	node: nodes.Node, names: set[str], guarded: bool = False, checked: frozenset[str] = frozenset()
) -> None:
	"""Collect the variables read without a default, walking down from `node`.

	`checked` holds the names an enclosing `{% if %}` tested, so `{{ c }}` inside
	`{% if c %}` is safe too.
	"""
	if isinstance(node, nodes.Name):
		if node.ctx == "load" and not guarded and node.name not in checked:
			names.add(node.name)
		return
	if isinstance(node, nodes.Or):
		_bare_names(node.left, names, True, checked)
		_bare_names(node.right, names, guarded, checked)
		return
	if isinstance(node, nodes.Filter) and node.name in ("default", "d"):
		_bare_names(node.node, names, True, checked)
		for arg in node.args:
			_bare_names(arg, names, guarded, checked)
		return
	if isinstance(node, nodes.If | nodes.CondExpr):
		_bare_names(node.test, names, True, checked)
		# find_all looks below the test, not at it: `{% if c %}` tests the Name itself
		found = [node.test, *node.test.find_all(nodes.Name)]
		tested = checked | {n.name for n in found if isinstance(n, nodes.Name)}
		body = node.body if isinstance(node, nodes.If) else [node.expr1]
		for child in body:
			_bare_names(child, names, guarded, tested)
		rest = ("test", "body") if isinstance(node, nodes.If) else ("test", "expr1")
		for child in node.iter_child_nodes(exclude=rest):
			_bare_names(child, names, guarded, checked)
		return
	for child in node.iter_child_nodes():
		_bare_names(child, names, guarded, checked)


# Rich text editors turn ' and " into curly quotes as they are typed, which
# breaks a Jinja expression such as {{ first_name or 'there' }}.
_JINJA_TAG = re.compile(r"\{\{.*?\}\}|\{%.*?%\}", re.DOTALL)
_CURLY = str.maketrans({"\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"'})


def straighten_jinja_quotes(source: str) -> str:
	"""Turn curly quotes back into straight ones inside {{ }} and {% %}; text outside is kept."""
	if not source or not any(q in source for q in "\u2018\u2019\u201c\u201d"):
		return source
	return _JINJA_TAG.sub(lambda m: m.group(0).translate(_CURLY), source)


def straighten_template_quotes(doc: Any, method: str | None = None) -> None:
	"""before_validate (Email Template): straight quotes inside {{ }} and {% %}.

	Frappe checks the template's Jinja when it is saved, so a rich text body
	whose editor turned 'there' into curly quotes could not be saved.
	"""
	for fieldname in ("subject", "response", "response_html"):
		value = doc.get(fieldname)
		if isinstance(value, str):
			straightened = straighten_jinja_quotes(value)
			if straightened != value:
				doc.set(fieldname, straightened)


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


class BlankTemplateVariables(frappe.ValidationError):
	"""Some emails or WhatsApp messages would have an empty variable; launching anyway is allowed."""


def variable_mapping(channel_row: Any) -> dict[str, dict]:
	"""A channel row's compiled `template_variables`: name to {"type", "value"}."""
	raw = channel_row.get("template_variables") if channel_row else None
	try:
		mapping = json.loads(raw) if raw else {}
	except (TypeError, ValueError):
		return {}
	if not isinstance(mapping, dict):
		return {}
	return {str(k).strip(): v for k, v in mapping.items() if isinstance(v, dict)}


def empty_variables(required: set[str], mapping: dict[str, dict], recipients: list[dict]) -> dict[str, int]:
	"""Count, per required variable, the recipients it would be empty for (see `empty_recipients`)."""
	return {name: len(who) for name, who in empty_recipients(required, mapping, recipients).items()}


def empty_recipients(required: set[str], mapping: dict[str, dict], recipients: list[dict]) -> dict[str, list[str]]:
	"""Per required variable, the recipients it would be empty for, by address.

	Args:
		required: Variables the template needs a value for.
		mapping: The broadcast's variable mapping (see `variable_mapping`).
		recipients: Dicts with `address`, `recipient_name` and `recipient_data`, after
			their record's mapped fields were added.

	Returns:
		dict[str, list[str]]: Variable name to the addresses (or names) it is empty for,
			in recipient order; variables filled for everyone are left out.
	"""
	missing: dict[str, list[str]] = {}
	for name in sorted(required):
		entry = mapping.get(name) or {}
		who: list[str] = []
		for recipient in recipients:
			if entry.get("type") == "static":
				value = entry.get("value")
			else:
				data = _data(recipient.get("recipient_data"))
				key = entry.get("value") if entry.get("type") == "field" else name
				value = data.get(key)
				if value in (None, "") and name in ("recipient_name", "first_name"):
					value = recipient.get("recipient_name")
			if value is None or not str(value).strip():
				who.append(recipient.get("address") or recipient.get("recipient_name") or "?")
		if who:
			missing[name] = who
	return missing


def whatsapp_variables(template: str) -> list[str]:
	"""The variables of a WhatsApp Template's message; none without the msuite_whatsapp app."""
	if not template or "msuite_whatsapp" not in frappe.get_installed_apps():
		return []
	from msuite_whatsapp.services.templates.template_variables import get_variable_names

	return get_variable_names(frappe.db.get_value("WhatsApp Templates", template, "template"))


def check_whatsapp_mapped(channel_row: Any) -> None:
	"""Refuse to launch a WhatsApp channel that has a variable nobody chose a value for.

	Raises:
		frappe.ValidationError: Naming the variables.
	"""
	if channel_row.get("channel") != "WhatsApp":
		return
	mapping = variable_mapping(channel_row)
	names = whatsapp_variables(channel_row.get("whatsapp_template"))
	unmapped = [
		name
		for place, name in enumerate(names, start=1)
		if not str((mapping.get(name) or mapping.get(str(place)) or {}).get("value") or "").strip()
	]
	if unmapped:
		frappe.throw(whatsapp_unfilled_message(unmapped), title=_("Template variables not filled"))


def whatsapp_unfilled_message(names: list[str]) -> str:
	"""Say which variables stop a WhatsApp launch, and what to do."""
	return _("WhatsApp template variables have no value: {0}. Fill each one under Template variables to launch.").format(
		", ".join(f"{{{{{name}}}}}" for name in names)
	)


def empty_whatsapp_recipients(
	names: list[str], mapping: dict[str, dict], recipients: list[dict]
) -> dict[str, list[str]]:
	"""Per variable of a WhatsApp message, the recipients it would be empty for, by address.

	Only the mapping fills a variable: a column with the variable's own name does not.
	A field is read from the recipient's data, where the send adds their name and number.

	Args:
		names: The message's variables, in order. A named one may be mapped by its place ("1").
		mapping: The broadcast's variable mapping (see `variable_mapping`).
		recipients: As in `empty_recipients`.
	"""
	missing: dict[str, list[str]] = {}
	for place, name in enumerate(names, start=1):
		entry = mapping.get(name) or mapping.get(str(place)) or {}
		who = [r.get("address") or "?" for r in recipients if not _whatsapp_value(entry, r)]
		if who:
			missing[name] = who
	return missing


def _whatsapp_value(entry: dict, recipient: dict) -> str:
	"""What one recipient's message has for a mapped variable, without spaces around it."""
	key = entry.get("value")
	if entry.get("type") != "field":
		return str(key or "").strip()
	data = _data(recipient.get("recipient_data"))
	full_name = str(recipient.get("recipient_name") or "").strip()
	sent_too = {
		"recipient_name": full_name,
		"first_name": full_name.split()[0] if full_name else "",
		"mobile_number": recipient.get("address"),
	}
	value = data[key] if key in data else sent_too.get(key)
	return "" if value is None else str(value).strip()


def _data(raw: Any) -> dict:
	if isinstance(raw, dict):
		return raw
	try:
		value = json.loads(raw) if raw else {}
	except (TypeError, ValueError):
		return {}
	return value if isinstance(value, dict) else {}


def mapped_variables(channel_row: Any) -> set[str]:
	"""Return the variable names a channel row's compiled `template_variables` fills."""
	raw = channel_row.get("template_variables") if channel_row else None
	try:
		mapping = json.loads(raw) if raw else {}
	except (TypeError, ValueError):
		return set()
	return {str(k).strip() for k in mapping} if isinstance(mapping, dict) else set()
