# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Mark list contacts that unsubscribed everywhere, and count only verified emails as valid.

A recipient list's Valid emails counted catch-all and unchecked addresses, and
contacts whose address is on the global unsubscribe list, who showed no badge.
"""

import frappe


def execute():
	if not frappe.db.table_exists("Recipient Contact"):
		return
	frappe.db.sql(
		"""
		UPDATE `tabRecipient Contact` c
		JOIN `tabEmail Unsubscribe` u ON LOWER(u.email) = LOWER(c.email_normalized) AND u.global_unsubscribe = 1
		SET c.unsubscribed_email = 1
		WHERE c.parenttype = 'Recipient List' AND IFNULL(c.unsubscribed_email, 0) = 0
		"""
	)
	frappe.db.sql(
		"""
		UPDATE `tabRecipient List` l
		SET l.valid_email_count = (
			SELECT COUNT(*) FROM `tabRecipient Contact` c
			WHERE c.parent = l.name AND c.parenttype = 'Recipient List'
			  AND IFNULL(c.email_normalized, '') != ''
			  AND c.email_status = 'ok'
			  AND IFNULL(c.unsubscribed_email, 0) = 0
		)
		"""
	)
