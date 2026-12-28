# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""How the "Only records where" filters of a Recipient List import are combined."""

from __future__ import annotations

# Two of these on one field ask for either value: a lead has one industry, so
# "Manufacturing" and "Education" together would never match. The others narrow the
# result ("not equals A" and "not equals B", "more than 5" and "less than 10").
# crm_ext/src/components/RecipientListForm.vue shows the same rule between the rows.
_EITHER_OPERATORS = ("=", "like", "in")


def combine_filters(filters: list | dict | None) -> list | dict:
	"""Join the filters on one field with "or", and those on different fields with "and".

	Args:
		filters: A saved import filter: {field: value}, or a list of [field, operator, value]
			or [doctype, field, operator, value].

	Returns:
		list | dict: Filters for `frappe.get_list`. They are returned as given when no field
			is asked for twice.
	"""
	if not isinstance(filters, list) or not all(_is_condition(f) for f in filters):
		return {} if filters is None else filters

	groups: dict[object, list[list]] = {}
	for index, condition in enumerate(filters):
		# a desk filter has a fifth item, whether it is hidden
		condition = list(condition[:4])
		key = tuple(condition[:-2]) if _matches_either(condition) else index
		groups.setdefault(key, []).append(condition)
	if len(groups) == len(filters):
		return filters

	combined: list = []
	for conditions in groups.values():
		if len(conditions) > 1:
			# a row whose value is not picked yet must not add the records with an empty field
			conditions = [c for c in conditions if not _is_blank(c)] or conditions[:1]
		combined += ["and", _join(conditions, "or")]
	return _join_one(combined[1:])


def _is_condition(condition) -> bool:
	"""Return whether this is [field, operator, value] or [doctype, field, operator, value, …]."""
	return (
		isinstance(condition, list | tuple)
		and len(condition) >= 3
		and all(isinstance(part, str) for part in condition[:2])
	)


def _matches_either(condition: list) -> bool:
	operator, value = str(condition[-2]).lower(), condition[-1]
	return operator in _EITHER_OPERATORS or (operator == "is" and value == "not set")


def _is_blank(condition: list) -> bool:
	value = condition[-1]
	return value is None or (isinstance(value, str | list) and not value) or (
		isinstance(value, str) and not value.strip("% ")
	)


def _join(conditions: list[list], word: str) -> list:
	"""Return [a, word, b, word, c], or the condition itself when there is one."""
	if len(conditions) == 1:
		return conditions[0]
	joined: list = [conditions[0]]
	for condition in conditions[1:]:
		joined += [word, condition]
	return joined


def _join_one(combined: list) -> list:
	"""Unwrap a single group; a single condition stays in a list, as get_list expects."""
	if len(combined) > 1:
		return combined
	only = combined[0]
	return [only] if isinstance(only[0], str) else only
