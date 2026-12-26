# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Shared planned recipient count helpers for Draft and Scheduled Broadcasts."""

from __future__ import annotations

import json
from collections.abc import Iterable
from typing import Any

import frappe
from frappe.utils import cint

from msuite_campaigns.audience.doctype.recipient_list.recipient_list import count_reachable
from msuite_campaigns.broadcast.constants import (
	CHANNEL_EMAIL,
	CHANNEL_WHATSAPP,
	CHANNELS,
	STATUS_CANCELLED,
	STATUS_COMPLETED,
	STATUS_DRAFT,
	STATUS_FAILED,
	STATUS_PARTIALLY_FAILED,
	STATUS_SCHEDULED,
)

# No channel of such a broadcast waits for a launch, see lifecycle.rollup_status
FINISHED_STATUSES = (STATUS_COMPLETED, STATUS_PARTIALLY_FAILED, STATUS_FAILED, STATUS_CANCELLED)


def _attr_or_key(obj: dict | Any, key: str, default: Any = None) -> Any:
	val = getattr(obj, key, None)
	if val is not None:
		return val
	return obj.get(key, default) if isinstance(obj, dict) else default


def people_on(planned: dict[frozenset[str], int], channels: Iterable[str]) -> int:
	"""Count the people that at least one of these channels reaches."""
	wanted = set(channels)
	return sum(people for reached_by, people in planned.items() if not wanted.isdisjoint(reached_by))


def fetch_planned_counts(broadcast_rows: list[dict | Any]) -> dict[str, dict[frozenset[str], int]]:
	"""Count whom each broadcast would reach if it was launched now, for a whole page at once.

	Args:
		broadcast_rows: Broadcasts with name, status, recipient_source and recipient_list. The
			caller checked that the user may read them.

	Returns:
		dict: {broadcast: {channels: people}}, see `count_reachable` and `people_on`. Finished broadcasts are not in it, and neither are
			those whose list is empty, deleted, or not readable by the user.
	"""
	list_of, by_hand = {}, []
	for row in broadcast_rows or []:
		if _attr_or_key(row, "status") in FINISHED_STATUSES:
			continue
		source = _attr_or_key(row, "recipient_source")
		if source == "Recipient List" and _attr_or_key(row, "recipient_list"):
			list_of[_attr_or_key(row, "name")] = _attr_or_key(row, "recipient_list")
		elif source == "Individual":
			by_hand.append(_attr_or_key(row, "name"))

	reachable = count_reachable(_readable_lists(set(list_of.values())))
	counts = {broadcast: reachable[name] for broadcast, name in list_of.items() if name in reachable}
	return {**counts, **_count_people_by_hand(by_hand)}


def _readable_lists(names: set[str]) -> list[str]:
	"""Return the Recipient Lists of these that exist and that the user may read."""
	if not names or not frappe.has_permission("Recipient List", "read"):
		return []
	found = frappe.get_list("Recipient List", filters={"name": ["in", list(names)]}, pluck="name")
	return [name for name in found if frappe.has_permission("Recipient List", "read", doc=name)]


def _count_people_by_hand(broadcasts: list[str]) -> dict[str, dict[frozenset[str], int]]:
	"""Count the people that drafts have saved, with the rules of `hub.preview`.

	Each has one address, so every message is to another person, as in the report.
	"""
	if not broadcasts:
		return {}
	from msuite_campaigns.broadcast.materializer import _get_opted_out_addresses, clean_address
	from msuite_core.services.validation.phone import get_system_default_region

	saved = frappe.get_all(
		"Broadcast",
		filters={"name": ["in", broadcasts], "individual_recipients": ["is", "set"]},
		fields=["name", "individual_recipients"],
		limit_page_length=len(broadcasts),
	)
	people = {row.name: _saved_addresses(row.individual_recipients) for row in saved}
	counts: dict[str, dict[frozenset[str], int]] = {name: {} for name in people}
	region = get_system_default_region() if people else ""
	for channel in CHANNELS:
		clean = {name: {clean_address(channel, a, region) for a in raw} - {None} for name, raw in people.items()}
		opted_out = _get_opted_out_addresses(channel, sorted(set().union(*clean.values())))
		for name, addresses in clean.items():
			counts[name][frozenset([channel])] = len(addresses - opted_out)
	return counts


def _saved_addresses(saved: str) -> list[Any]:
	"""Return the addresses in a broadcast's saved people; none when they cannot be read."""
	try:
		people = json.loads(saved)
	except ValueError:
		return []
	return [person.get("address") for person in people if isinstance(person, dict)] if isinstance(people, list) else []


def planned_recipient_count(
	doc_or_row: dict | Any,
	channel_row: dict | Any | None = None,
	counts: dict[str, dict[frozenset[str], int]] | None = None,
) -> int:
	"""Return how many people a broadcast, or one channel of it, has or will have.

	A Draft or Scheduled one without recipients shows whom a launch would reach now.

	Args:
		doc_or_row: The Broadcast.
		channel_row: One of its channels, or None for the whole broadcast.
		counts: See `fetch_planned_counts`. Leave it out for a single broadcast.
	"""
	row, stored_in = (doc_or_row, "total_recipients") if channel_row is None else (channel_row, "recipient_count")
	stored = cint(_attr_or_key(row, stored_in, 0))
	if _attr_or_key(row, "status") not in (STATUS_DRAFT, STATUS_SCHEDULED) or stored > 0:
		return stored

	if counts is None:
		counts = fetch_planned_counts([doc_or_row])
	planned = counts.get(_attr_or_key(doc_or_row, "name")) or {}
	if channel_row is not None:
		return people_on(planned, [_attr_or_key(channel_row, "channel")])
	if channels := _attr_or_key(doc_or_row, "channels", []):
		return people_on(planned, [_attr_or_key(channel, "channel") for channel in channels])
	# no channel is chosen yet
	return people_on(planned, [CHANNEL_WHATSAPP]) or people_on(planned, [CHANNEL_EMAIL])
