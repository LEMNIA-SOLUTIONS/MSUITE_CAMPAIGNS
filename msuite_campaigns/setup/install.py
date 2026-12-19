"""Hooks called by hooks.py after_migrate.

Deliberately code-defined (no fixtures/*.json) — follow the pattern established
in apps/custom_crm/custom_crm/setup/install.py.
"""

from __future__ import annotations

import frappe

from msuite_campaigns.broadcast.channel_message_broadcast import (
	sync_custom_fields as sync_channel_message_broadcast_field,
)
from msuite_campaigns.broadcast.crm_unsubscribe_flag import sync_custom_fields as sync_crm_unsubscribe_field
from msuite_campaigns.setup.campaign_fields import sync_marketing_campaign_custom_fields
from msuite_campaigns.setup.crm_sidebar import add_crm_sidebar_rows


def after_migrate() -> None:
	"""Post-migration hook to sync code-declared custom fields and add the CRM sidebar rows.

	Args:
		None.

	Returns:
		None.
	"""
	sync_marketing_campaign_custom_fields()
	sync_crm_unsubscribe_field()
	sync_channel_message_broadcast_field()
	add_crm_sidebar_rows()
	frappe.db.commit()
