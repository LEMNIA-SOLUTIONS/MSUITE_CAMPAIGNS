# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Add the "Email Unsubscribed" checkbox to CRM leads and deals.

Creates the field, ticks it on every lead and deal whose email address is
unsubscribed, and adds it after Email on each one's Data tab.
"""

from msuite_campaigns.broadcast.crm_unsubscribe_flag import (
	add_to_data_tab,
	backfill,
	sync_custom_fields,
)


def execute():
	sync_custom_fields()
	backfill()
	add_to_data_tab()
