# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Test helpers to create and read broadcast recipients, which are Channel Messages.

They take and return the recipient field names and status words that
`msuite_campaigns.broadcast.recipients` gives its callers.
"""

from __future__ import annotations

from typing import Any

import frappe

from msuite_campaigns.broadcast import recipients


class Recipient(frappe._dict):
	"""A recipient row that a test can change and read again, as it could with a document."""

	def reload(self) -> None:
		"""Read the row again."""
		self.update(get_all(self.name)[0])

	def db_set(self, field: Any, value: Any = None, **kwargs: Any) -> None:
		"""Set one field, or a dict of fields, in the table and here."""
		set_value(self.name, field, value)
		self.reload()


def _filters(filters: Any) -> Any:
	"""Return filters for a recipient name, a dict or a list of conditions."""
	return {"name": filters} if isinstance(filters, str) else filters


def get_all(filters: Any = None, fields: Any = None, order_by: str = "name asc", **kwargs: Any) -> list:
	"""Return the recipients that match, with every field for None or ["*"]."""
	pluck = kwargs.pop("pluck", None)
	if not fields or list(fields) == ["*"]:
		fields = recipients.RECIPIENT_FIELDS
	rows = recipients.get_recipients(
		_filters(filters or {}), [pluck] if pluck else fields, order_by=order_by, limit=kwargs.get("limit")
	)
	return [row[pluck] for row in rows] if pluck else rows


def get_value(filters: Any, fields: Any = "name", as_dict: bool = False) -> Any:
	"""Return one field, or several, of the first recipient that matches."""
	names = [fields] if isinstance(fields, str) else fields
	row = recipients.get_recipient(_filters(filters), names)
	if row is None or as_dict:
		return row
	return row[fields] if isinstance(fields, str) else tuple(row[name] for name in names)


def count(filters: Any = None) -> int:
	"""Return how many recipients match."""
	return recipients.count_recipients(_filters(filters or {}))


def exists(filters: Any) -> str | None:
	"""Return the name of the first recipient that matches."""
	return get_value(filters)


def set_value(filters: Any, field: Any, value: Any = None, **kwargs: Any) -> None:
	"""Set one field, or a dict of fields, on the recipients that match."""
	values = field if isinstance(field, dict) else {field: value}
	frappe.db.set_value(
		recipients.MESSAGE_DOCTYPE,
		{"name": ["in", get_all(filters, pluck="name")]},
		{recipients.MESSAGE_FIELDS.get(f, f): recipients.message_value(f, v) for f, v in values.items()},
		update_modified=False,
	)


def apply_by_id(
	broadcast: str, channel: str, provider_message_id: str, new_status: str | None, **fields: Any
) -> bool:
	"""Apply a result as a webhook does: find the recipient by the provider's id, then update it."""
	name = exists({"broadcast": broadcast, "channel": channel, "provider_message_id": provider_message_id})
	return bool(name) and recipients.update_recipient(name, new_status, provider_message_id, **fields)


def insert(**values: Any) -> Recipient:
	"""Add one recipient, also for a broadcast that does not exist, and return it."""
	values.pop("doctype", None)
	row = {"status": "Queued", **values}
	name = row.pop("name", None) or frappe.generate_hash(length=10)
	row.setdefault("provider_message_id", name)
	columns = {recipients.MESSAGE_FIELDS.get(f, f): recipients.message_value(f, v) for f, v in row.items()}
	columns.update(name=name, reference_doctype="Broadcast", reference_name=row["broadcast"], direction="Outbound")
	columns = {
		column: frappe.as_json(value) if isinstance(value, (dict, list)) else value for column, value in columns.items()
	}
	frappe.db.bulk_insert(recipients.MESSAGE_DOCTYPE, list(columns), [tuple(columns.values())])
	return Recipient(get_all(name)[0])


def delete(filters: Any) -> None:
	"""Delete the recipients that match."""
	for name in get_all(filters, pluck="name"):
		frappe.db.delete(recipients.MESSAGE_DOCTYPE, {"name": name})
