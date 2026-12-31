"""Hooks called by hooks.py after_app_install and after_migrate.

Deliberately code-defined (no fixtures/*.json) — follow the pattern established
in apps/custom_crm/custom_crm/setup/install.py.
"""

from __future__ import annotations

import frappe

from msuite_campaigns.broadcast.channel_message_broadcast import (
	sync_custom_fields as sync_channel_message_broadcast_field,
)
from msuite_campaigns.broadcast.crm_unsubscribe_flag import sync_custom_fields as sync_crm_unsubscribe_field
from msuite_campaigns.broadcast.crm_unsubscribe_list import show_email_as_title
from msuite_campaigns.broadcast.template_fixed_values import sync_custom_field as sync_template_fixed_values_field
from msuite_campaigns.broadcast.whatsapp_template_switch import sync_custom_field as sync_template_disabled_field
from msuite_campaigns.patches import copy_recipients_to_channel_message
from msuite_campaigns.setup.campaign_fields import sync_marketing_campaign_custom_fields
from msuite_campaigns.setup.crm_list_scripts import sync_crm_list_scripts
from msuite_campaigns.setup.crm_sidebar import add_crm_sidebar_rows

INBOX_APP = "msuite_inbox"  # owns Channel Message


def after_app_install(app_name: str) -> None:
	"""Prepare Channel Message for broadcasts when the Inbox app is added to a site later.

	The patch skipped a site without that app, and a new site only marks patches as done.

	Args:
		app_name: The app that was just installed.

	Side effects:
		See `copy_recipients_to_channel_message.execute`.
	"""
	if app_name == INBOX_APP:
		copy_recipients_to_channel_message.execute()


def after_migrate() -> None:
	"""Post-migration hook to sync code-declared custom fields and add the CRM sidebar rows.

	The patches of all apps are done here, so the old recipients' table can go too.

	Args:
		None.

	Returns:
		None.
	"""
	sync_marketing_campaign_custom_fields()
	sync_crm_unsubscribe_field()
	sync_template_fixed_values_field()
	sync_template_disabled_field()
	sync_channel_message_broadcast_field()
	add_crm_sidebar_rows()
	sync_crm_list_scripts()
	show_email_as_title()
	frappe.db.commit()
	copy_recipients_to_channel_message.drop_old_table()
