# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Email checks that this site already has, so an address is not checked again in another list.

A check costs money. Its result is in Contact Validation Cache, or, when that row is gone (an
older version let it expire), on a contact of a Recipient List that was validated.
"""

from __future__ import annotations

from collections.abc import Iterable, Iterator

import frappe

from msuite_core.services.validation import cache
from msuite_core.services.validation import email as email_validator

_CONTACT = "Recipient Contact"
# `error` is not one of these: the check service gave no answer, so there is nothing to reuse
_RESULTS = tuple(sorted(email_validator.VALID_RESULTS))
_CHUNK = 1000


def stored_verdicts(emails: Iterable[str]) -> dict[str, dict]:
	"""Return the results that this site has for these addresses. Nothing is sent or written.

	Args:
		emails: Normalised (lowercase) email addresses.

	Returns:
		dict[str, dict]: {email: {"status", "checked_at"}}, without the addresses never checked.
	"""
	wanted = sorted({email for email in emails if email})
	found: dict[str, dict] = {}
	for chunk in _chunks(wanted):
		for row in frappe.get_all(
			cache.DOCTYPE,
			filters={
				"identifier": ["in", chunk],
				"identifier_type": cache.EMAIL,
				"status": ["in", _RESULTS],
			},
			fields=["identifier as email", "status", "checked_at"],
		):
			found[row.email.lower()] = {"status": row.status, "checked_at": row.checked_at}
	found.update(_from_lists([email for email in wanted if email not in found]))
	return found


def keep_list_verdicts(emails: Iterable[str]) -> None:
	"""Store the results that only a list has, so that a validation does not pay for them again.

	Args:
		emails: Normalised (lowercase) email addresses that are about to be validated.

	Side effects:
		Writes Contact Validation Cache rows.
	"""
	wanted = {email for email in emails if email}
	cached: set[str] = set()
	for chunk in _chunks(sorted(wanted)):
		cached.update(
			email.lower()
			for email in frappe.get_all(
				cache.DOCTYPE,
				filters={
					"identifier": ["in", chunk],
					"identifier_type": cache.EMAIL,
					"status": ["in", _RESULTS],
				},
				pluck="identifier",
			)
		)
	for email, verdict in _from_lists(sorted(wanted - cached)).items():
		cache.put(email, cache.EMAIL, verdict["status"], email_validator.PROVIDER)


def _from_lists(emails: list[str]) -> dict[str, dict]:
	"""Return the newest result per address from the contacts of all Recipient Lists."""
	found: dict[str, dict] = {}
	for chunk in _chunks(emails):
		for row in frappe.get_all(
			_CONTACT,
			filters={
				"parenttype": "Recipient List",
				"email_normalized": ["in", chunk],
				"email_status": ["in", _RESULTS],
				# set only by a validation: a badly typed address is marked invalid without one
				"email_checked_at": ["is", "set"],
			},
			fields=["email_normalized as email", "email_status as status", "email_checked_at as checked_at"],
			order_by="email_checked_at asc",
		):
			found[row.email.lower()] = {"status": row.status, "checked_at": row.checked_at}
	return found


def _chunks(emails: list[str]) -> Iterator[list[str]]:
	for start in range(0, len(emails), _CHUNK):
		yield emails[start : start + _CHUNK]
