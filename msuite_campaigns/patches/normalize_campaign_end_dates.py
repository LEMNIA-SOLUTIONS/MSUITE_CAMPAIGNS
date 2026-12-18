"""Move Marketing Campaign end dates stored as midnight to the end of that day (UAT ADM3-010, ADM3-011).

A date picker sent the end day as 00:00:00, so a campaign "ending 1 Oct" ended at the start of 1 Oct and
its ads (which end at 23:59:59) looked like they ran past it. New saves are normalised by the controller;
this patch fixes the rows saved before that.
"""

import frappe
from frappe.utils import get_datetime

from msuite_core.utils.dates import normalize_end_of_day


def execute() -> None:
	"""Set `end_date` to 23:59:59 on campaigns whose end date is exactly midnight (idempotent).

	Returns:
		None.

	Side effects:
		Updates `end_date` with `frappe.db.set_value` (no modified bump, no hooks) and logs the count.
	"""
	rows = frappe.get_all("Marketing Campaign", filters={"end_date": ["is", "set"]}, fields=["name", "end_date"])
	fixed = 0
	for row in rows:
		end_of_day = normalize_end_of_day(row.end_date)
		if end_of_day != get_datetime(row.end_date):
			frappe.db.set_value("Marketing Campaign", row.name, "end_date", end_of_day, update_modified=False)
			fixed += 1
	frappe.logger("msuite_campaigns").info(f"normalize_campaign_end_dates: {fixed} of {len(rows)} campaigns moved to end of day")
