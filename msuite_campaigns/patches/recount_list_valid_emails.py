# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Mark list contacts that unsubscribed everywhere, and count each valid phone and email once.

Valid Emails is the number of people an email broadcast goes to: an address that is not checked, or
that the check could not confirm, is emailed too, and was left out. An address in two rows counts
once. The rules are those of `RecipientList.recompute_rollups`.
"""

import frappe

from msuite_core.services.validation import email, phone


def execute():
	if not frappe.db.table_exists("Recipient Contact"):
		return
	frappe.db.sql(
		"""
		UPDATE `tabRecipient Contact` c
		-- no LOWER(): the columns compare without letter case, and only so their indexes are used
		JOIN `tabEmail Unsubscribe` u ON u.email = c.email_normalized AND u.global_unsubscribe = 1
		SET c.unsubscribed_email = 1
		WHERE c.parenttype = 'Recipient List' AND c.email_normalized != '' AND IFNULL(c.unsubscribed_email, 0) = 0
		"""
	)
	frappe.db.sql(
		"""
		UPDATE `tabRecipient List` l
		LEFT JOIN (
			SELECT c.parent,
				COUNT(DISTINCT CASE
					WHEN c.phone_status = %(valid)s AND c.phone_type IN %(types)s
						AND IFNULL(c.unsubscribed_whatsapp, 0) = 0
					THEN NULLIF(c.phone_e164, '') END) AS phones,
				COUNT(DISTINCT CASE
					WHEN IFNULL(c.email_status, '') NOT IN %(refused)s AND IFNULL(c.unsubscribed_email, 0) = 0
					THEN NULLIF(LOWER(c.email_normalized), '') END) AS emails
			FROM `tabRecipient Contact` c
			WHERE c.parenttype = 'Recipient List'
			GROUP BY c.parent
		) counted ON counted.parent = l.name
		SET l.valid_phone_count = IFNULL(counted.phones, 0), l.valid_email_count = IFNULL(counted.emails, 0)
		""",
		{"valid": phone.VALID, "types": tuple(phone.WHATSAPP_REACHABLE_TYPES), "refused": (email.INVALID, email.DISPOSABLE)},
	)
