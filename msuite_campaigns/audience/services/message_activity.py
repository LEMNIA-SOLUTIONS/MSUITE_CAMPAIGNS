# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Filter the people of an import by what they did with a broadcast's message.

A Recipient List keeps the filter as JSON in `message_activity`:

	channel: Email, WhatsApp or SMS
	show: a choice from `show_labels`. "opened" means read on WhatsApp and delivered on SMS
	template, broadcasts, sent_from, sent_to: optional, and each one that is set must match
	broadcasts: a list of broadcast names; a person counts when one of them matches
	broadcast: one broadcast name, as lists saved before several could be picked have it

The messages of broadcasts are in Channel Message, which the Inbox app owns.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import date, datetime, time

import frappe
from frappe import _
from frappe.query_builder.functions import Coalesce
from frappe.utils import create_batch
from pypika.terms import Criterion

from msuite_campaigns.broadcast.accounts import connected_channels
from msuite_campaigns.broadcast.constants import (
	BROADCAST_CHANNEL_DOCTYPE,
	BROADCAST_DOCTYPE,
	CHANNEL_EMAIL,
	CHANNEL_SMS,
	CHANNEL_WHATSAPP,
	CHANNELS,
	RECIPIENT_INSERT_BATCH,
)
from msuite_campaigns.broadcast.permissions import permitted_channels
from msuite_campaigns.broadcast.recipients import MESSAGE_DOCTYPE, has_message_log
from msuite_core.services.validation import phone as phone_validator

SETTINGS = ("channel", "show", "template", "broadcast", "broadcasts", "sent_from", "sent_to")
# settings that hold a list of names; every other setting is one text
LIST_SETTINGS = ("broadcasts",)
DEFAULT_SHOW = "remove_opened"
# A message in one of these left and did not fail
SENT_STATUSES = ("sent", "delivered", "read")


def activity_channels() -> list[str]:
	"""Return the channels the user can filter by: they can send, and the user may see their broadcasts."""
	if not has_message_log():
		return []
	permitted = permitted_channels()
	return [channel for channel in connected_channels() if channel in permitted]


def show_labels() -> dict[str, dict[str, str]]:
	"""Return the Show choices of each channel with their labels, the default first."""
	return {
		CHANNEL_EMAIL: {
			"remove_opened": _("Remove people who opened it"),
			"sent_not_opened": _("Sent but not opened"),
			"only_opened": _("Only people who opened it"),
			"remove_clicked": _("Remove people who clicked a link"),
			"sent_not_clicked": _("Sent but no link clicked"),
			"only_clicked": _("Only people who clicked a link"),
		},
		CHANNEL_WHATSAPP: {
			"remove_opened": _("Remove people who read it"),
			"sent_not_opened": _("Sent but not read"),
			"only_opened": _("Only people who read it"),
		},
		CHANNEL_SMS: {
			"remove_opened": _("Remove people it was delivered to"),
			"sent_not_opened": _("Sent but not delivered"),
			"only_opened": _("Only people it was delivered to"),
		},
	}


def address_field(channel: str) -> str:
	"""Return the Recipient List field that names where the channel's addresses are."""
	return "email_field" if channel == CHANNEL_EMAIL else "phone_field"


def template_field(channel: str) -> str:
	"""Return the Broadcast Channel field that holds the channel's template."""
	return f"{channel.lower()}_template"


def template_doctype(channel: str) -> str:
	"""Return the DocType of the channel's templates."""
	return frappe.get_meta(BROADCAST_CHANNEL_DOCTYPE).get_options(template_field(channel))


def read_message_activity(
	setting: str | dict | None, phone_field: str | None, email_field: str | None, region: str
) -> MessageActivity | None:
	"""Check a Message Activity setting and return its filter, or None when nothing is set.

	Args:
		setting: The setting, see the top of this file.
		phone_field, email_field: The fields that the import reads the addresses from.
		region: Country code for phone numbers that are written without one.

	Raises:
		frappe.ValidationError: The setting cannot be followed. It is never skipped, because
			the list would then get everyone.
		frappe.PermissionError: The user may not see the broadcasts.
	"""
	values = _load(setting)
	if not values:
		return None
	channel = values.get("channel")
	_check_channel(channel)

	show = values.get("show", DEFAULT_SHOW)
	choices = show_labels()[channel]
	if show not in choices:
		frappe.throw(
			_("{0} does not have the choice '{1}'. Use one of these: {2}.").format(
				channel, show, ", ".join(choices)
			)
		)
	field, label = (
		(email_field, _("Email Field")) if channel == CHANNEL_EMAIL else (phone_field, _("Phone Field"))
	)
	if not field:
		frappe.throw(_("Choose the {0} to filter by {1} activity.").format(label, channel))

	sent_from, sent_to = _day(values.get("sent_from")), _day(values.get("sent_to"))
	if sent_from and sent_to and sent_to < sent_from:
		frappe.throw(_("Sent To cannot be before Sent From."))
	broadcasts = _broadcasts(channel, values.get("template"), _broadcast_names(values))
	return MessageActivity(channel, show, region, broadcasts, sent_from, sent_to)


@dataclass
class MessageActivity:
	"""A checked setting. Get one from `read_message_activity`.

	`broadcasts` is None when every broadcast of the channel counts.
	"""

	channel: str
	show: str
	region: str
	broadcasts: list[str] | None
	sent_from: date | None
	sent_to: date | None

	def __post_init__(self) -> None:
		"""Keep the message table, which each query uses."""
		self.message = frappe.qb.DocType(MESSAGE_DOCTYPE)

	def filter(self, rows: list[dict], limit: int = 0) -> list[dict]:
		"""Return the rows of the people that the Show choice keeps, in the same order.

		Args:
			rows: Dicts with raw_email and raw_phone, as an import reads them.
			limit: The most rows to return. The search stops there. 0 means every row.
		"""
		kept = []
		for batch in create_batch(rows, RECIPIENT_INSERT_BATCH):
			addresses = [self._address(row) for row in batch]
			staying = self._who_stays(set(addresses))
			kept += [row for row, address in zip(batch, addresses, strict=True) if address in staying]
			if limit and len(kept) >= limit:
				return kept[:limit]
		return kept

	def _address(self, row: dict) -> str:
		"""Return the person's address as a broadcast stores it, or "" when there is none to send to."""
		if self.channel == CHANNEL_EMAIL:
			return (row.get("raw_email") or "").strip().lower()
		return phone_validator.normalize(row.get("raw_phone"), self.region)["e164"]

	def _who_stays(self, addresses: set[str]) -> set[str]:
		"""Return the addresses that the Show choice keeps. "" got no message, so it only stays with "remove"."""
		reacted = self._find(addresses, self._reaction())
		if self.show.startswith("only"):
			return reacted
		if self.show.startswith("sent"):
			return self._find(addresses, self.message.status.isin(SENT_STATUSES)) - reacted
		return addresses - reacted

	def _reaction(self) -> Criterion:
		"""Return the condition for a message that was opened, read, delivered or clicked."""
		if self.show.endswith("clicked"):
			return self.message.clicked_at.isnotnull()
		# the old bulk messages have a status but no time
		if self.channel == CHANNEL_SMS:
			return self.message.delivered_at.isnotnull() | self.message.status.isin(("delivered", "read"))
		return self.message.read_at.isnotnull() | (self.message.status == "read")

	def _find(self, addresses: set[str], condition: Criterion) -> set[str]:
		"""Return the addresses that have a message with this condition."""
		stored = {address: address for address in addresses if address}
		if self.channel != CHANNEL_EMAIL:
			# the old bulk messages can have a phone number without its plus sign
			stored |= {address[1:]: address for address in stored}
		if not stored or self.broadcasts == []:
			return set()
		query = self._messages().where(self.message.recipient_address.isin(list(stored))).where(condition)
		# MariaDB ignores capitals and accents, but another accent is another person
		found = (address.lower() for address in query.run(pluck=True))
		return {stored[address] for address in found if address in stored}

	def _messages(self):
		"""Return the query for the addresses of the broadcast messages that count."""
		message = self.message
		# User Permissions can hide some broadcasts of a channel that the user may see
		visible = frappe.qb.get_query(BROADCAST_DOCTYPE, fields=["name"], ignore_permissions=False)
		query = (
			frappe.qb.from_(message)
			.select(message.recipient_address)
			.distinct()
			.where(message.channel_type == self.channel)
			.where(message.broadcast.isin(visible))
		)
		if self.broadcasts is not None:
			query = query.where(message.broadcast.isin(self.broadcasts))
		# a result can arrive before the provider's answer to the send, and then there is no sent time
		sent_on = Coalesce(message.sent_at, message.delivered_at, message.read_at, message.creation)
		if self.sent_from:
			query = query.where(sent_on >= self.sent_from)
		if self.sent_to:
			query = query.where(sent_on <= datetime.combine(self.sent_to, time.max))
		return query


def _load(setting: str | dict | None) -> dict[str, str]:
	"""Return the settings that have a value.

	Raises:
		frappe.ValidationError: It is not a JSON object, or a name or value in it is wrong.
	"""
	try:
		values = (json.loads(setting) if isinstance(setting, str) and setting else setting) or {}
	except ValueError:
		values = None
	if not isinstance(values, dict):
		frappe.throw(_("Message Activity must be a JSON object."))
	for name, value in values.items():
		if name not in SETTINGS:
			frappe.throw(_("Message Activity has no setting '{0}'.").format(name))
		if name in LIST_SETTINGS:
			if value and not (
				isinstance(value, list) and all(isinstance(item, str) and item for item in value)
			):
				frappe.throw(_("Message Activity needs a list of names for '{0}'.").format(name))
		elif value and not isinstance(value, str):
			frappe.throw(_("Message Activity needs a text for '{0}'.").format(name))
	return {name: value for name, value in values.items() if value}


def _check_channel(channel: str | None) -> None:
	"""Stop when the user cannot filter by this channel, with the reason."""
	if not channel:
		frappe.throw(_("Choose a channel for Message Activity."))
	if channel not in CHANNELS:
		frappe.throw(_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)))
	if channel not in permitted_channels():
		frappe.throw(_("You may not see {0} broadcasts.").format(channel), frappe.PermissionError)
	if not has_message_log():
		frappe.throw(_("Install the MSuite Inbox app to filter by message activity."))
	if channel not in activity_channels():
		frappe.throw(
			_(
				"You cannot filter by {0} activity. Check that your plan includes it, and connect its account."
			).format(channel)
		)


def _day(text: str | None) -> date | None:
	"""Return the date in a text like 2026-12-31. Any other form is refused, because 10-03 can be two days."""
	try:
		return date.fromisoformat(text) if text else None
	except ValueError:
		frappe.throw(_("{0} is not a valid date. Write it as YYYY-MM-DD.").format(text))


def _broadcast_names(values: dict) -> list[str]:
	"""Return the chosen broadcasts once each: those in `broadcasts`, and the one in `broadcast`."""
	names = list(values.get("broadcasts") or [])
	if values.get("broadcast"):
		names.append(values["broadcast"])
	return list(dict.fromkeys(names))


def _broadcasts(channel: str, template: str | None, names: list[str]) -> list[str] | None:
	"""Return the broadcasts that count, or None for every broadcast of the channel.

	Args:
		names: The chosen broadcasts. A person counts when one of them matches. [] means any.

	Raises:
		frappe.ValidationError: The template or a broadcast does not exist, or a broadcast did not
			use the channel or the template.
		frappe.PermissionError: The user may not read one of the broadcasts.
	"""
	if not (template or names):
		return None
	filters = {"parenttype": BROADCAST_DOCTYPE, "channel": channel}
	if template:
		_check_exists(template_doctype(channel), template)
		filters[template_field(channel)] = template
	for name in names:
		_check_exists(BROADCAST_DOCTYPE, name)
		frappe.has_permission(BROADCAST_DOCTYPE, "read", doc=name, throw=True)
	if names:
		filters["parent"] = ["in", names]
	found = list(dict.fromkeys(frappe.get_all(BROADCAST_CHANNEL_DOCTYPE, filters=filters, pluck="parent")))
	# one that did not match would add nobody, so the list would quietly miss people
	unused = [name for name in names if name not in found]
	if unused:
		frappe.throw(_("Broadcast {0} did not use {1}.").format(", ".join(unused), template or channel))
	return found


def _check_exists(doctype: str, name: str) -> None:
	"""Stop when a document was deleted since it was chosen."""
	if not frappe.db.exists(doctype, name):
		frappe.throw(_("{0} {1} does not exist.").format(_(doctype), name))
