# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Show "Verified Emails" in the saved list views of recipient lists too.

CRM keeps the column labels in each saved view, so a new default label does not reach them.
"""

import json

import frappe

VIEWS = "CRM View Settings"


def execute():
	if not frappe.db.table_exists(VIEWS):
		return
	for view in frappe.get_all(VIEWS, filters={"dt": "Recipient List"}, fields=["name", "columns"]):
		try:
			columns = json.loads(view.columns or "[]")
		except ValueError:
			continue
		old = [c for c in columns if isinstance(c, dict) and c.get("key") == "valid_email_count" and c.get("label") == "Valid Emails"]
		if not old:
			continue
		for column in old:
			column["label"] = "Verified Emails"
		frappe.db.set_value(VIEWS, view.name, "columns", json.dumps(columns), update_modified=False)
