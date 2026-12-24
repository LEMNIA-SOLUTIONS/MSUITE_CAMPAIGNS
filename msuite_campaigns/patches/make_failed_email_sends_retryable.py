# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Let Retry failed send again the emails that failed before it could.

An email the channel could not send (error SEND_ERROR, or an error with no
code) was stored as not retryable, so Retry failed left it Failed and never
showed it as Retrying. An invalid address stays not retryable.
"""

import frappe


def execute():
	frappe.db.sql(
		"""
		UPDATE `tabBroadcast Recipient`
		SET `is_retryable` = 1
		WHERE `channel` = 'Email'
		  AND `status` = 'Failed'
		  AND `is_retryable` = 0
		  AND (`error_code` = 'SEND_ERROR' OR IFNULL(`error_code`, '') = '')
		"""
	)
