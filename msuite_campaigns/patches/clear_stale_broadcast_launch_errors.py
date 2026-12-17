# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Clear launch errors left by an earlier failed launch on broadcasts that then went out.

A failed launch wrote `launch_error`, and a later launch that succeeded did not
clear it, so a Completed broadcast still showed the old error.
"""

import frappe

# Statuses of a broadcast that launched; a failed channel would make it
# Partially Failed or Failed, which keep their error.
LAUNCHED_STATUSES = ("Queued", "In Progress", "Paused", "Completed")


def execute():
	names = frappe.get_all(
		"Broadcast",
		filters={"status": ["in", LAUNCHED_STATUSES], "launch_error": ["is", "set"]},
		pluck="name",
	)
	for name in names:
		failed = frappe.db.exists("Broadcast Channel", {"parent": name, "parenttype": "Broadcast", "status": "Failed"})
		if failed:
			continue
		frappe.db.set_value("Broadcast", name, "launch_error", "", update_modified=False)
		frappe.db.set_value(
			"Broadcast Channel",
			{"parent": name, "parenttype": "Broadcast", "launch_error": ["is", "set"]},
			"launch_error",
			"",
			update_modified=False,
		)
