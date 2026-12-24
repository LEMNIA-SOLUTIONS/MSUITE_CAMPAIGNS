# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recount broadcasts where someone unsubscribed after the email was sent.

The counters left those people out of Sent and Delivered, so a broadcast
could show "Sent 0, Unsubscribed 1".
"""

from msuite_campaigns.broadcast.counters import refresh_counters
from msuite_campaigns.broadcast.recipients import get_recipients


def execute():
	people = get_recipients({"status": "Unsubscribed", "sent_at": ["is", "set"]}, ("broadcast", "channel"))
	for broadcast, channel in {(person.broadcast, person.channel) for person in people}:
		refresh_counters(broadcast, channel)
