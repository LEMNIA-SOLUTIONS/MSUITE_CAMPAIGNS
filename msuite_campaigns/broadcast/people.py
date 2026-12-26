# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The recipients of a broadcast by person: one row for all messages to somebody.

A recipient is one message to one address. The broadcast's Recipient List holds the phone number
and the email address of each contact, so it tells which messages went to the same person. People
who only share a name are never put together.
"""

from __future__ import annotations

import frappe

from msuite_campaigns.broadcast.recipients import get_recipients


def get_people(
	recipient_list: str | None, filters: list, or_filters: list | None = None, start: int = 0, limit: int = 50
) -> tuple[list[list[str]], int]:
	"""Return one page of the people who got a matching message.

	Does not check permissions: the caller checks the Broadcast, its channels and the Recipient List.

	Args:
		recipient_list: The list the broadcast was sent to. Without it each message is a person.
		filters: Which messages count, and are returned. See `get_recipients`.
		or_filters: Finds the people, such as a search. All their messages in `filters` are returned.
		start: People to skip.
		limit: Most people to return.

	Returns:
		tuple[list[list[str]], int]: The names of each person's messages, in the order of the list,
			and how many people there are.
	"""
	# Grouped here and not in SQL: joining the messages to the list took three times as long
	contacts = _contacts_by_address(recipient_list) if recipient_list else {}
	people: dict[int | str, list[str]] = {}
	for message in get_recipients(filters, ["name", "address"], order_by=""):
		person = contacts.get(message.address.lower(), message.name)
		people.setdefault(person, []).append(message.name)

	if or_filters:
		found = {row.name for row in get_recipients(filters, ["name"], or_filters, order_by="")}
		people = {person: names for person, names in people.items() if not found.isdisjoint(names)}

	# contacts in the order of the list, then the messages to nobody on it
	order = sorted(people, key=lambda person: (isinstance(person, str), person))
	return [sorted(people[person]) for person in order[start : start + limit]], len(order)


def update_total_recipients(broadcast: str) -> None:
	"""Save how many people a broadcast has messages to, as its report counts them.

	Someone reached by WhatsApp and by email is one person. The largest channel is not the
	answer: each channel can reach people that the other one leaves out.
	"""
	source, recipient_list = frappe.db.get_value("Broadcast", broadcast, ["recipient_source", "recipient_list"])
	_people, total = get_people(
		recipient_list if source == "Recipient List" else None, [["broadcast", "=", broadcast]], limit=0
	)
	frappe.db.set_value("Broadcast", broadcast, "total_recipients", total, update_modified=False)


def _contacts_by_address(recipient_list: str) -> dict[str, int]:
	"""Return the row number of the first contact of a list with each phone number and email address."""
	contacts: dict[str, int] = {}
	for idx, phone, email in frappe.get_all(
		"Recipient Contact",
		filters={"parent": recipient_list, "parenttype": "Recipient List"},
		fields=["idx", "phone_e164", "email_normalized"],
		order_by="idx asc",
		as_list=True,
	):
		for address in (phone, email):
			if address:
				contacts.setdefault(address.lower(), idx)
	return contacts
