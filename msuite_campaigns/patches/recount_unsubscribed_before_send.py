# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recount broadcasts that skipped an already unsubscribed address.

Unsubscribed counted those addresses too, though they were never sent, so a
broadcast could show "Sent 2, Unsubscribed 1 (50% of sent)" when nobody it
reached unsubscribed.
"""

from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.recipients import get_recipients


def execute():
	people = get_recipients(
		{"status": "Unsubscribed", "sent_at": ["is", "not set"]}, ("broadcast", "channel")
	)
	for broadcast, channel in {(person.broadcast, person.channel) for person in people}:
		refresh_counters(broadcast, channel)
