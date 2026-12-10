"""Recipients and Broadcasts rows in the Frappe CRM sidebar.

Frappe CRM versions with a configurable sidebar keep it in the "Frappe CRM" Sidebar
record, and a site layer holds what the site adds to it. This adds a DocType row for
Recipient List and one for Broadcast to that site layer, after "Call Logs", through
CRM's own sidebar module, as CRM's Customize sidebar dialog does.

It runs once per site: a row an admin later removes stays removed. On a CRM without
the configurable sidebar it does nothing.
"""

from __future__ import annotations

import frappe

# (DocType, sidebar label, icon), in sidebar order.
SIDEBAR_ROWS = (
	("Recipient List", "Recipients", "users"),
	("Broadcast", "Broadcasts", "send"),
)
# The row the new ones follow: CRM's built-in Call Logs page.
ANCHOR_PAGE = "Call Logs"
# Set once the rows have been added, so a removed row is not put back.
DONE_KEY = "msuite_campaigns_crm_sidebar_rows_added"


def add_crm_sidebar_rows() -> None:
	"""Add the Recipients and Broadcasts rows to the CRM sidebar's site layer, once.

	Returns:
		None.

	Side effects:
		Saves CRM's site sidebar layer and sets the DONE_KEY default. Errors are logged,
		not raised, so a migrate never fails on the sidebar.
	"""
	if frappe.db.get_default(DONE_KEY):
		return
	crm_sidebar = _crm_sidebar_module()
	if not crm_sidebar or not frappe.db.exists("Sidebar", crm_sidebar.SIDEBAR):
		return
	try:
		state = crm_sidebar.get_layer("site")
		items = with_rows(state["items"])
		if items is not None:
			crm_sidebar.save("site", items, state.get("modified"), None)
		frappe.db.set_default(DONE_KEY, "1")
	except Exception:
		frappe.log_error(title="Could not add Recipients and Broadcasts to the CRM sidebar")


def with_rows(items: list[dict]) -> list[dict] | None:
	"""The layer's rows with the missing Recipients and Broadcasts rows put after Call Logs.

	A row already on the layer, hidden or not, is left as it is.

	Args:
		items: the site layer's rows in order, as CRM's get_layer returns them.

	Returns:
		list[dict] | None: the new ordered rows, or None when nothing is missing.
	"""
	present = {item.get("link_to") for item in items if item.get("link_type") == "DocType"}
	new_rows = [
		{
			"type": "Link",
			"link_type": "DocType",
			"link_to": doctype,
			"label": label,
			"icon": icon,
			"child": 0,
			"added": 1,
		}
		for doctype, label, icon in SIDEBAR_ROWS
		if doctype not in present
	]
	if not new_rows:
		return None
	at = _insert_position(items)
	return items[:at] + new_rows + items[at:]


def _insert_position(items: list[dict]) -> int:
	"""Just after Call Logs; else after the last main list row, ahead of the sections."""
	for idx, item in enumerate(items):
		if item.get("link_to") == ANCHOR_PAGE and not item.get("child"):
			return idx + 1
	for idx, item in enumerate(items):
		if item.get("type") in ("Section Break", "View Section"):
			return idx
	return len(items)


def _crm_sidebar_module():
	"""CRM's sidebar module, or None on a CRM without the configurable sidebar."""
	try:
		from crm.fcrm import sidebar
	except ImportError:
		return None
	return sidebar
