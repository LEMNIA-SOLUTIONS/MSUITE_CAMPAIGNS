# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Clear "Unparseable" on recipient contacts that have no phone number.

The phone check reports an empty number as Unparseable. A contact without a
phone now has an empty phone status, as a contact without an email has an
empty email status.
"""

import frappe


def execute():
	frappe.db.sql(
		"""
		update `tabRecipient Contact`
		set phone_status = ''
		where phone_status = 'Unparseable'
			and ifnull(raw_phone, '') = ''
			and ifnull(phone_e164, '') = ''
		"""
	)
