"""Scripts that fit Frappe CRM's own list and record pages (CRM 16.11) to our DocTypes.

CRM reads them from CRM Form Script records. Each only calls crm_ext: `src/crmLists.js` for the
Create button and our Delete, `src/crmRecords.js` for the buttons, tabs and choices of a record.
"""

from __future__ import annotations

import frappe

FORM_SCRIPT = "CRM Form Script"
LIST_DOCTYPES = ("Broadcast", "Recipient List", "Email Unsubscribe")
LIST_VIEW = "List"
RECORD_VIEW = "Form"

# The hooks of each DocType's record script: class name -> {hook: event of crmRecords.js}. The first
# class is the DocType's own, the others are those of its tables' rows. CRM calls a hook named as a
# field when that field changes.
RECORD_HOOKS = {
	"Broadcast": {
		"Broadcast": {
			"recipient_source": "recipient_source",
			"recipient_list": "recipient_list",
			"reference_doctype": "reference_doctype",
		},
		"BroadcastChannel": {
			"channel": "channel",
			"whatsapp_template": "template",
			"email_template": "template",
			"sms_template": "template",
			"is_mpm": "is_mpm",
			"channels_add": "channels_add",
			"channels_remove": "channels_remove",
		},
		"BroadcastTemplateVariable": {"field": "variable_field"},
	},
	"Recipient List": {"RecipientList": {"list_name": "list_name"}, "RecipientContact": {"contacts_add": "contacts_add"}},
	"Email Unsubscribe": {"EmailUnsubscribe": {}},
}
TABLES = {
	"BroadcastChannel": "channels",
	"BroadcastTemplateVariable": "template_variable_map",
	"RecipientContact": "contacts",
}


def script_name(doctype: str, view: str = LIST_VIEW) -> str:
	"""The name of the CRM Form Script record of a DocType's list or record page."""
	return f"MSuite {doctype} {'Page' if view == LIST_VIEW else 'Record'}"


def script_source(doctype: str, view: str = LIST_VIEW) -> str:
	"""The classes CRM runs when the page opens. CRM wants each named as its DocType, without spaces."""
	if view == RECORD_VIEW:
		return "\n".join(_record_class(doctype, name, hooks) for name, hooks in RECORD_HOOKS[doctype].items())
	return f"""class {doctype.replace(" ", "")} {{
	onLoad() {{
		window.msuiteCrmList?.(this, "{doctype}")
	}}
}}
"""


def _record_class(doctype: str, class_name: str, hooks: dict[str, str]) -> str:
	table = TABLES.get(class_name)
	methods = []
	if not table:
		methods += [(hook, f'window.msuiteCrmRecord?.(this, "{doctype}")') for hook in ("onRender", "onSave")]
	for hook, event in hooks.items():
		row = ""
		if hook.endswith("_add"):
			row = ", this.value"
		elif table:
			row = f", (this.doc.{table} || []).find((row) => row.idx === this.currentRowIdx)"
		methods.append((hook, f'window.msuiteCrmRecord?.(this, "{doctype}", "{event}"{row})'))
	body = "".join(f"\t{hook}() {{\n\t\treturn {call}\n\t}}\n" for hook, call in methods)
	return f"class {class_name} {{\n{body}}}\n"


def sync_crm_list_scripts() -> None:
	"""Create the list and record scripts, or bring their code up to date. Does nothing without Frappe CRM.

	Returns:
		None.

	Side effects:
		Writes CRM Form Script records. One an admin turned off stays off. Errors are logged, not
		raised, so a migrate never fails here.
	"""
	if not frappe.db.exists("DocType", FORM_SCRIPT):
		return
	for doctype in LIST_DOCTYPES:
		for view in (LIST_VIEW, RECORD_VIEW):
			try:
				_sync(doctype, view)
			except Exception:
				frappe.log_error(title=f"Could not add the CRM {view} script of {doctype}")


def _sync(doctype: str, view: str) -> None:
	name, script = script_name(doctype, view), script_source(doctype, view)
	if not frappe.db.exists(FORM_SCRIPT, name):
		frappe.get_doc(
			{
				"doctype": FORM_SCRIPT,
				"name": name,
				"dt": doctype,
				"view": view,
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
	return _doctypes_with_script(LIST_VIEW)


def doctypes_with_crm_record() -> list[str]:
	"""The DocTypes whose records open in CRM's own record page: as `doctypes_with_crm_list`, for its script."""
	return _doctypes_with_script(RECORD_VIEW)


def _doctypes_with_script(view: str) -> list[str]:
	if not _crm_has_list_pages():
		return []
	names = [script_name(doctype, view) for doctype in LIST_DOCTYPES]
	on = set(frappe.get_all(FORM_SCRIPT, filters={"name": ["in", names], "enabled": 1}, pluck="dt"))
	return [doctype for doctype in LIST_DOCTYPES if doctype in on and frappe.has_permission(doctype, "read")]


def _crm_has_list_pages() -> bool:
	"""CRM has list and record pages that a script can change: from 16.11, as its configurable sidebar."""
	try:
		from crm.fcrm.sidebar import SIDEBAR  # noqa: F401
	except ImportError:
		return False
	return True
