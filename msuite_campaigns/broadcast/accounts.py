# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Which channels and accounts can send a broadcast."""

from __future__ import annotations

from typing import Any

import frappe

from msuite_campaigns.broadcast import adapters
from msuite_campaigns.broadcast.constants import CHANNEL_EMAIL, CHANNEL_SMS, CHANNEL_WHATSAPP, CHANNELS
from msuite_core.services.plans import plan_enforcer

# Per channel, the account DocType and the filters that each mean "this account can send".
# The same rule as `validate_channel` in each channel app, which checks the chosen account at launch.
_CAN_SEND: dict[str, tuple[str, tuple[dict[str, Any], ...]]] = {
	CHANNEL_WHATSAPP: ("WhatsApp Account", ({"status": "Active", "needs_reauth": 0},)),
	CHANNEL_EMAIL: (
		"Email Account",
		(
			# MSuite sends for a connected mailbox itself, so its outgoing email stays off
			{"provider": ["is", "set"], "status": "Active"},
			{"provider": ["is", "not set"], "enable_outgoing": 1},
		),
	),
	CHANNEL_SMS: ("SMS Account", ({"status": "Active"},)),
}


def connected_channels() -> list[str]:
	"""Return the channels that can send: the app is installed, the plan includes it, and an account is connected."""
	registered = {name.lower() for name in adapters.get_channel_adapters()}
	return [
		channel
		for channel in CHANNELS
		if channel.lower() in registered
		and plan_enforcer.is_bulk_enabled(channel.lower())
		and sending_accounts(channel)
	]


def sending_accounts(channel: str) -> list[str]:
	"""Return the accounts that can send a broadcast on a channel whose app is installed.

	Does not check permissions, so do not show the names to a user who may not read them.
	"""
	doctype, rules = _CAN_SEND[channel]
	return [name for rule in rules for name in frappe.get_all(doctype, filters=rule, pluck="name")]
