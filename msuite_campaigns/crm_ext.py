"""Adds the Recipient List and Broadcast pages to Frappe CRM's /crm page.

Frappe CRM's sidebar and routes are fixed in its own frontend, so another app
cannot add pages to it. Instead this adds msuite_campaigns' own script and
stylesheet (built from crm_ext/ into public/crm_ext/) to every /crm page; the
script adds the sidebar items and pages to the running CRM. CRM is not changed.
"""

from __future__ import annotations

import hashlib
import os
import re

import frappe

ASSET_URL = "/assets/msuite_campaigns/crm_ext"
SCRIPT = "crm_ext.js"
STYLESHEET = "crm_ext.css"
# Marks a page the tags were already added to.
MARKER = "data-msuite-crm-ext"
# The first stylesheet or style block of the page.
FIRST_STYLE = re.compile(r"<link\b[^>]*\brel=[\"']?stylesheet|<style\b", re.IGNORECASE)

_version_cache: dict[str, tuple[float, str]] = {}


def add_to_crm_page(response, request) -> None:
	"""after_request hook: add the script and stylesheet to a /crm page.

	Args:
		response: the werkzeug Response about to be sent.
		request: the werkzeug Request it answers.

	Returns:
		None.

	Side effects:
		Rewrites the HTML body of a successful GET of /crm or /crm/... . Errors are
		logged, never raised, so CRM keeps working without the pages.
	"""
	try:
		if not is_crm_page(request, response):
			return
		html = response.get_data(as_text=True)
		if MARKER in html or "</head>" not in html or "</body>" not in html:
			return
		response.set_data(with_tags(html, asset_version()))
	except Exception:
		frappe.log_error(title="Could not add the Campaigns pages to Frappe CRM")


def is_crm_page(request, response) -> bool:
	"""A full HTML page of the CRM app, not an API call or an asset."""
	path = request.path.rstrip("/")
	return (
		request.method == "GET"
		and (path == "/crm" or path.startswith("/crm/"))
		and response.status_code == 200
		and response.mimetype == "text/html"
		and not response.direct_passthrough
	)


def with_tags(html: str, version: str) -> str:
	"""The page with the stylesheet in its head and the script at the end of its body.

	The stylesheet goes before CRM's own stylesheets. It repeats utility classes
	that CRM also has (such as `inline-flex`), and of two equal rules the later
	one wins: loaded after CRM, these copies beat CRM's resets, such as the
	`[all:unset]` on its list rows, and moved the rows of Call Logs.
	"""
	css = f'<link {MARKER} rel="stylesheet" href="{ASSET_URL}/{STYLESHEET}?v={version}">'
	js = f'<script {MARKER} type="module" src="{ASSET_URL}/{SCRIPT}?v={version}"></script>'
	head_end = html.find("</head>")
	first = FIRST_STYLE.search(html, 0, head_end)
	at = first.start() if first else head_end
	html = html[:at] + css + html[at:]
	head, _, tail = html.rpartition("</body>")
	return f"{head}{js}</body>{tail}"


def asset_version() -> str:
	"""A short hash of the built script, so a new build is fetched, not a cached one."""
	path = frappe.get_app_path("msuite_campaigns", "public", "crm_ext", SCRIPT)
	mtime = os.path.getmtime(path)
	cached = _version_cache.get(path)
	if cached and cached[0] == mtime:
		return cached[1]
	with open(path, "rb") as f:
		version = hashlib.sha1(f.read()).hexdigest()[:10]
	_version_cache[path] = (mtime, version)
	return version


def set_template_html_flag(doc, method=None):
	"""Set Email Template `use_html` from the Content Type CRM's template editor sends.

	CRM's New Template form sends `content_type` ("Rich Text" or "HTML") but never
	sets `use_html`, so a template made there with HTML content was stored as
	rich text, and CRM's email composer then used the rich text instead of the
	HTML (and dropped a button added with Insert Button). Its Edit form sets
	`use_html` itself and sends no `content_type`, so this changes nothing there.
	"""
	content_type = doc.get("content_type")
	if content_type == "HTML":
		doc.use_html = 1
	elif content_type == "Rich Text":
		doc.use_html = 0


# The added CRM lists whose quick filters can be customized
QUICK_FILTER_DOCTYPES = ("Broadcast", "Recipient List", "Email Unsubscribe", "WhatsApp Flow")


@frappe.whitelist()
def get_list_quick_filters(doctype: str) -> dict:
	"""The quick filters of an added CRM list, and whether they were customized.

	CRM's own get_quick_filters falls back to the fields marked as standard
	filters when nobody has customized them; the added lists show their own
	defaults then instead.

	Returns:
		dict: {"customized": bool, "filters": CRM's quick filter fields}
	"""
	if doctype not in QUICK_FILTER_DOCTYPES:
		frappe.throw(frappe._("Unsupported document type {0}").format(doctype))
	# The Unsubscribes list is open to Broadcast readers (Email Unsubscribe is System Manager only)
	frappe.has_permission("Broadcast" if doctype == "Email Unsubscribe" else doctype, "read", throw=True)
	from crm.api.doc import get_quick_filters

	customized = bool(frappe.db.exists("CRM Global Settings", {"dt": doctype, "type": "Quick Filters"}))
	return {"customized": customized, "filters": get_quick_filters(doctype, cached=False) if customized else []}


# The subscription product the CRM's Recipients, Broadcasts and Unsubscribes
# pages belong to (plans are sold as products; see plan_enforcer).
CAMPAIGNS_PRODUCT = "CAMPAIGNS"


@frappe.whitelist()
def get_campaigns_access() -> dict:
	"""What the CRM pages need to know about this site: whether to show or lock them, and which apps it has.

	Display only: the server still checks each write against the plan.

	Returns:
		dict: {"allowed": the subscription includes Campaigns,
			"has_msuite_frontend": the MSuite editor for WhatsApp templates is there,
			"has_whatsapp_flows": the site has WhatsApp flows and the user may read them,
			"sidebar_doctypes": DocTypes with a row in CRM's own sidebar, hidden rows included,
			"crm_lists": DocTypes that show in CRM's own list page,
			"crm_records": DocTypes whose records open in CRM's own record page}
	"""
	# perm: no data, only whether the site's plan includes Campaigns, which apps it has and what the user may open
	from msuite_core.services.plans.plan_enforcer import is_product_enabled
	from msuite_core.utils.apps import is_app_installed

	from msuite_campaigns.setup.crm_list_scripts import doctypes_with_crm_list, doctypes_with_crm_record

	return {
		"allowed": bool(is_product_enabled(CAMPAIGNS_PRODUCT)),
		"has_msuite_frontend": is_app_installed("msuite_frontend"),
		"has_whatsapp_flows": is_app_installed("msuite_whatsapp") and bool(frappe.has_permission("WhatsApp Flow", "read")),
		"sidebar_doctypes": _crm_sidebar_doctypes(),
		"crm_lists": doctypes_with_crm_list(),
		"crm_records": doctypes_with_crm_record(),
	}


def _crm_sidebar_doctypes() -> list[str]:
	"""The DocTypes the site's CRM sidebar has a row for. CRM before 16.11 has a fixed sidebar: none."""
	try:
		from crm.fcrm.sidebar import get_site_doctypes
	except ImportError:
		return []
	try:
		return get_site_doctypes()
	except Exception:
		# The pages must open also when CRM changes this function
		frappe.log_error(title="Could not read the rows of the CRM sidebar")
		return []


@frappe.whitelist(methods=["GET", "POST"])
def get_list_view(**kwargs) -> dict:
	"""CRM's `get_list_view`, without CRM's Delete on our lists (Broadcasts, Recipients, Unsubscribes).

	CRM's Delete can delete every record linked to the selected ones, for a broadcast its WhatsApp
	conversation messages, and also deletes a broadcast that is sending. After it, an unsubscribed address would
	keep its opt-outs. Those lists have our Delete instead (crm_ext/src/crmLists.js).

	Returns:
		dict: what CRM's method returns.
	"""
	# perm: CRM's method checks the read permission
	from crm.api.list_view import get_list_view as crm_get_list_view

	from msuite_campaigns.setup.crm_list_scripts import doctypes_with_crm_list

	res = frappe.call(crm_get_list_view, **kwargs)
	if res.get("permissions") and kwargs.get("doctype") in doctypes_with_crm_list():
		res["permissions"]["delete"] = False
	return res


@frappe.whitelist(methods=["GET", "POST"])
def get_doc_permissions(doctype: str, docname: str | int) -> dict:
	"""Frappe's `get_doc_permissions`, without delete and create on records of ours in CRM's record page.

	CRM reads it only to offer its own Delete and Duplicate there. Its Delete has the problem told in
	`get_list_view`, and its Duplicate opens a small empty dialog. Our own buttons take their place
	(crm_ext/src/crmRecords.js), and the server checks the real permissions on each of them.

	Returns:
		dict: what Frappe's method returns.
	"""
	# perm: Frappe's method answers only for a document the user may read
	from frappe.client import get_doc_permissions as frappe_get_doc_permissions

	from msuite_campaigns.setup.crm_list_scripts import LIST_DOCTYPES, doctypes_with_crm_record

	res = frappe_get_doc_permissions(doctype, docname)
	if doctype in LIST_DOCTYPES and res.get("permissions") and doctype in doctypes_with_crm_record():
		res["permissions"] = {**res["permissions"], "delete": 0, "create": 0}
	return res


@frappe.whitelist(methods=["POST"])
def discard_untouched(doctype: str, name: str, modified: str) -> bool:
	"""Delete a broadcast or recipient list that Create just made and its user left as it was.

	CRM's record page shows only saved records, so Create saves one before anything is filled in.

	Args:
		doctype: "Broadcast" or "Recipient List".
		name: The record.
		modified: Its `modified` when it was made.

	Returns:
		bool: whether it was deleted. A record that was changed, commented on, assigned or given a file
			stays, as does another user's.

	Side effects:
		Deletes the record.
	"""
	if doctype not in ("Broadcast", "Recipient List") or not frappe.db.exists(doctype, name):
		return False
	doc = frappe.get_doc(doctype, name)
	if doc.owner != frappe.session.user or str(doc.modified) != str(modified):
		return False
	if doc.get("contacts") or doc.get("status", "Draft") != "Draft" or not doc.has_permission("delete"):
		return False
	used = (
		("File", {"attached_to_doctype": doctype, "attached_to_name": name}),
		("Comment", {"reference_doctype": doctype, "reference_name": name, "comment_type": "Comment"}),
		("ToDo", {"reference_type": doctype, "reference_name": name}),
	)
	if any(frappe.db.exists(other, filters) for other, filters in used):
		return False
	try:
		frappe.delete_doc(doctype, name)
	except frappe.LinkExistsError:
		return False
	return True
