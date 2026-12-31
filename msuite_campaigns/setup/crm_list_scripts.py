"""List scripts that fit Frappe CRM's own list page (CRM 16.11) to our lists.

CRM reads them from CRM Form Script records. Each only calls crm_ext (src/crmLists.js), which
opens our full page from the Create button and adds our Delete.
"""

from __future__ import annotations

import frappe

FORM_SCRIPT = "CRM Form Script"
LIST_DOCTYPES = ("Broadcast", "Recipient List", "Email Unsubscribe")


def script_name(doctype: str) -> str:
	"""The name of the CRM Form Script record of a DocType's list."""
	return f"MSuite {doctype} Page"


def script_source(doctype: str) -> str:
	"""The class CRM runs when the list opens. CRM wants it named as the DocType, without spaces."""
	return f"""class {doctype.replace(" ", "")} {{
	onLoad() {{
		window.msuiteCrmList?.(this, "{doctype}")
	}}
}}
"""


def sync_crm_list_scripts() -> None:
	"""Create the list scripts, or bring their code up to date. Does nothing without Frappe CRM.

	Returns:
		None.

	Side effects:
		Writes CRM Form Script records. One an admin turned off stays off. Errors are logged, not
		raised, so a migrate never fails here.
	"""
	if not frappe.db.exists("DocType", FORM_SCRIPT):
		return
	for doctype in LIST_DOCTYPES:
		try:
			_sync(doctype)
		except Exception:
			frappe.log_error(title=f"Could not add the CRM list script of {doctype}")


def _sync(doctype: str) -> None:
	name, script = script_name(doctype), script_source(doctype)
	if not frappe.db.exists(FORM_SCRIPT, name):
		frappe.get_doc(
			{
				"doctype": FORM_SCRIPT,
				"name": name,
				"dt": doctype,
				"view": "List",
				"script": script,
				"enabled": 1,
				"is_standard": 1,
			}
		).insert(ignore_permissions=True, set_name=name)
	elif frappe.db.get_value(FORM_SCRIPT, name, "script") != script:
		# CRM refuses a save of a standard script outside developer mode
		frappe.db.set_value(FORM_SCRIPT, name, "script", script)


def doctypes_with_crm_list() -> list[str]:
	"""The DocTypes that show in CRM's own list page here: CRM 16.11 or later, with the script on.

	One that the user may not read is left out: CRM would say "Not permitted", while our own
	Unsubscribes list is open to everyone who may read broadcasts.
	"""
	if not _crm_has_list_pages():
		return []
	on = set(
		frappe.get_all(
			FORM_SCRIPT, filters={"name": ["in", [script_name(d) for d in LIST_DOCTYPES]], "enabled": 1}, pluck="dt"
		)
	)
	return [doctype for doctype in LIST_DOCTYPES if doctype in on and frappe.has_permission(doctype, "read")]


def _crm_has_list_pages() -> bool:
	"""CRM has list pages that a script can change: from 16.11, as its configurable sidebar."""
	try:
		from crm.fcrm.sidebar import SIDEBAR  # noqa: F401
	except ImportError:
		return False
	return True
