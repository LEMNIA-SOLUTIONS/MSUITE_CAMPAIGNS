# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Find the people who got a WhatsApp marketing template shortly before a launch.

Meta limits how many marketing messages a person gets, and refuses the rest with error
131049. It also counts messages of other businesses, which nobody but Meta can see: so
this finds the people at risk, and is no promise for the others.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any

import frappe
from frappe.utils import add_to_date, create_batch

from msuite_campaigns.broadcast.constants import CHANNEL_WHATSAPP
from msuite_campaigns.broadcast.recipients import has_message_log
from msuite_campaigns.broadcast.whatsapp_template_switch import TEMPLATE_DOCTYPE

MARKETING = "MARKETING"
RECENT_HOURS = 24
ADDRESS_BATCH = 1000

# Meta bills a marketing message as "marketing" or "marketing_lite"
_IS_MARKETING = "(template.category = %(marketing)s OR message.pricing_category LIKE 'marketing%%')"
_GOT_IT = """message.channel_type = %(channel)s AND message.direction = 'Outbound'
	AND message.status IN ('sent', 'delivered', 'read')
	AND COALESCE(message.sent_at, message.creation) > %(since)s"""


def is_marketing(template: str | None) -> bool:
	"""Say whether this WhatsApp template is a marketing one."""
	if not template or not frappe.db.exists("DocType", TEMPLATE_DOCTYPE):
		return False
	return frappe.db.get_value(TEMPLATE_DOCTYPE, template, "category") == MARKETING


def can_retry(channel_row: Any) -> bool:
	"""Say whether failed messages of this Broadcast channel may be sent again.

	Not a WhatsApp marketing template: Meta limits those per person, and another try counts against the sender.
	"""
	return channel_row.channel != CHANNEL_WHATSAPP or not is_marketing(channel_row.whatsapp_template)


def recently_messaged(addresses: list[str], launch_at: datetime) -> list[str]:
	"""Return those of these phone numbers that got a marketing template in the day before a launch.

	Does not check permissions.

	Args:
		addresses: Phone numbers in E.164 form.
		launch_at: When the new message goes out.
	"""
	if not addresses or not has_message_log():
		return []
	values = {
		"marketing": MARKETING,
		"channel": CHANNEL_WHATSAPP,
		"since": add_to_date(launch_at, hours=-RECENT_HOURS),
	}
	found: set[str] = set()
	for batch in create_batch(addresses, ADDRESS_BATCH):
		found.update(
			frappe.db.sql_list(
				f"""
				SELECT DISTINCT message.recipient_address
				FROM `tabChannel Message` message
				LEFT JOIN `tabBroadcast Channel` channel_row
					ON channel_row.parent = message.broadcast AND channel_row.channel = %(channel)s
				LEFT JOIN `tab{TEMPLATE_DOCTYPE}` template
					ON template.name = COALESCE(NULLIF(message.template_name, ''), channel_row.whatsapp_template)
				WHERE message.recipient_address IN %(addresses)s AND {_GOT_IT} AND {_IS_MARKETING}
				""",
				{**values, "addresses": batch},
			)
		)
	# Sent from a chat or an automation: these have a Channel Handle, and no address of their own
	handles = frappe.db.sql_list(
		f"""
		SELECT DISTINCT handle.platform_handle
		FROM `tabChannel Message` message
		JOIN `tabChannel Handle` handle ON handle.name = message.channel_handle
		LEFT JOIN `tab{TEMPLATE_DOCTYPE}` template ON template.name = message.template_name
		WHERE message.creation > %(since)s AND message.recipient_address IS NULL AND {_GOT_IT} AND {_IS_MARKETING}
		""",
		values,
	)
	numbers = {_digits(number) for number in (*found, *handles)}
	return [address for address in addresses if _digits(address) in numbers]


def _digits(number: str | None) -> str:
	return "".join(c for c in number or "" if c.isdigit())
