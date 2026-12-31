"""How Email Unsubscribe shows in Frappe CRM's own list page (CRM 16.11)."""

from __future__ import annotations

import frappe
from frappe.model.document import Document

DOCTYPE = "Email Unsubscribe"
# keys added to each row, read by crm_ext/src/crmLists.js
TIME_KEY = "msuite_unsubscribed_at"
BROADCAST_KEY = "msuite_broadcast_title"


class UnsubscribeListHooks(Document):
	"""The list hooks CRM looks for on a DocType's controller (see `extend_doctype_class`)."""

	@staticmethod
	def default_list_data() -> dict:
		"""The columns of the list until a user or admin picks others."""
		columns = [
			{"label": "Email", "type": "Data", "key": "email", "width": "18rem"},
			{"label": "Unsubscribed", "type": "Datetime", "key": "unsubscribed_at", "width": "12rem"},
			{"label": "From broadcast", "type": "Link", "options": "Broadcast", "key": "source_broadcast", "width": "16rem"},
			{"label": "Global Unsubscribe", "type": "Check", "key": "global_unsubscribe", "width": "10rem"},
		]
		meta = frappe.get_meta(DOCTYPE)
		columns = [column for column in columns if meta.has_field(column["key"])]
		return {"columns": columns, "rows": ["name", *(column["key"] for column in columns)]}

	@staticmethod
	def get_additional_list_data(records: list[dict]) -> dict[str, dict]:
		"""Each row's broadcast title, and its time: older records only have when they were made."""
		names = [record["name"] for record in records]
		has_source = frappe.get_meta(DOCTYPE).has_field("source_broadcast")
		has_time = frappe.get_meta(DOCTYPE).has_field("unsubscribed_at")
		fields = ["name", "creation"] + ["source_broadcast"] * has_source + ["unsubscribed_at"] * has_time
		# the list already checked that the user may read these records
		rows = frappe.get_all(DOCTYPE, filters={"name": ["in", names]}, fields=fields)
		sources = {row.source_broadcast for row in rows if row.get("source_broadcast")}
		titles = {}
		if sources:
			titles = dict(
				frappe.get_list("Broadcast", filters={"name": ["in", list(sources)]}, fields=["name", "title"], as_list=True)
			)
		return {
			row.name: {
				TIME_KEY: row.get("unsubscribed_at") or row.creation,
				BROADCAST_KEY: titles.get(row.get("source_broadcast")) or "",
			}
			for row in rows
		}


def show_email_as_title() -> None:
	"""Make the address the record's title, not its random ID, and a quick filter of its lists.

	Side effects:
		Adds two Property Setters, once. One that is already there is left as it is.
	"""
	_set_once({"property": "title_field", "value": "email", "property_type": "Data"})
	_set_once({"property": "in_standard_filter", "value": "1", "property_type": "Check", "fieldname": "email"})


def _set_once(setter: dict) -> None:
	existing = {"doc_type": DOCTYPE, "property": setter["property"]}
	if setter.get("fieldname"):
		existing["field_name"] = setter["fieldname"]
	if frappe.db.exists("Property Setter", existing):
		return
	level = "DocField" if setter.get("fieldname") else "DocType"
	frappe.make_property_setter(
		{"doctype": DOCTYPE, "doctype_or_field": level, **setter}, validate_fields_for_doctype=False
	)
