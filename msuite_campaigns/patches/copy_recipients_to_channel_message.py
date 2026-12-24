# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Copy the recipients of old broadcasts from Broadcast Recipient to Channel Message.

A broadcast used to have two records per person: a Broadcast Recipient, and a Channel
Message in the Inbox when it was sent. Now the Channel Message is the only one. The old
DocType is gone, and its table is only read here. It is safe to run again: people already
copied are skipped, and so are those of a deleted broadcast. drop_old_table then drops it.

A frappe.ValidationError stops the migrate when the Inbox app is too old, or when a count per
broadcast, channel and status is not what it was. Frappe then rolls the copy back.

Without the Inbox app there is nothing to copy to. The after_app_install hook runs this when
that app is added.
"""

from __future__ import annotations

from collections import Counter

import frappe
from frappe import _

from msuite_campaigns.broadcast.channel_message_broadcast import sync_custom_fields
from msuite_campaigns.broadcast.constants import (
	CHANNEL_EMAIL,
	CHANNEL_SMS,
	CHANNEL_WHATSAPP,
	RECIPIENT_INSERT_BATCH,
	SENDABLE_RECIPIENT_STATUSES,
)
from msuite_campaigns.broadcast.recipients import (
	MESSAGE_DOCTYPE,
	MESSAGE_FIELDS,
	RECIPIENT_FIELDS,
	has_message_log,
	insert_bare_recipients,
	message_value,
)

OLD_DOCTYPE = "Broadcast Recipient"

# The old recipients without a Channel Message. Those of a deleted broadcast do not count
_NOT_COPIED = """
	FROM `tabBroadcast Recipient` recipient
	JOIN `tabBroadcast` broadcast ON broadcast.name = recipient.broadcast
	LEFT JOIN `tabChannel Message` message
		ON message.broadcast = recipient.broadcast
		AND message.channel_type = recipient.channel
		AND message.recipient_address = recipient.address
	WHERE message.name IS NULL
"""

# A send through AWS was recorded in the Inbox under "{prefix}-{broadcast}-{recipient}"
AWS_COPY_PREFIXES = {CHANNEL_EMAIL: "aws-em", CHANNEL_WHATSAPP: "aws-wa", CHANNEL_SMS: "aws-sms"}

# Handled apart: the name can change, and Channel Message does not store the last two
COPIED_FIELDS = [f for f in RECIPIENT_FIELDS if f not in ("name", "source_contact", "opened_at")]

# How many wrong counts the error names
SHOWN_DIFFERENCES = 5


def execute() -> None:
	"""Copy the recipients of old broadcasts to Channel Message, and compare the counts."""
	# A migrate prints the text above. After the commit of prepare_channel_message, this
	# updates and inserts rows in Channel Message without a commit.
	if not prepare_channel_message() or not frappe.db.table_exists(OLD_DOCTYPE):
		return

	expected = _count_messages()
	last_name = ""
	while recipients := _next_recipients(last_name):
		copy_recipients(recipients)
		expected.update((r.broadcast, r.channel, message_value("status", r.status)) for r in recipients)
		last_name = recipients[-1].name
	_compare(expected, _count_messages())


def drop_old_table() -> None:
	"""Drop the old table when everybody in it has a Channel Message.

	A migrate calls it last: Frappe has deleted the DocType by then, but it keeps the table.
	If someone is missing, the table stays, and the output says how to copy them.

	Side effects:
		Commits, and drops tabBroadcast Recipient.
	"""
	is_due = (
		frappe.db.table_exists(OLD_DOCTYPE, cached=False)
		and not frappe.db.exists("DocType", OLD_DOCTYPE)
		and has_message_log()
	)
	if not is_due:
		return
	missing = frappe.db.sql(f"SELECT COUNT(*) {_NOT_COPIED}")[0][0]
	if missing:
		print(
			f"Kept the table of {OLD_DOCTYPE}: {missing} people in it have no {MESSAGE_DOCTYPE}. To copy them, "
			f"run: bench --site {frappe.local.site} execute {__name__}.execute. Then migrate again."
		)
		return
	frappe.db.sql_ddl(f"DROP TABLE IF EXISTS `tab{OLD_DOCTYPE}`")
	print(f"Dropped the table of {OLD_DOCTYPE}.")


def prepare_channel_message() -> bool:
	"""Add the Broadcast field to Channel Message, so that it can hold recipients.

	Returns:
		bool: False on a site without the Inbox app.

	Raises:
		frappe.ValidationError: The Inbox app is too old.

	Side effects:
		See `sync_custom_fields`. It commits.
	"""
	if not frappe.db.table_exists(MESSAGE_DOCTYPE):
		return False
	sync_custom_fields()
	if not has_message_log():
		# Not skipped: the patch would count as done, and nobody would ever be copied
		frappe.throw(_("Update the MSuite Inbox app, then migrate again."))
	return True


def _next_recipients(after: str) -> list[frappe._dict]:
	"""Return the next old recipients, by name, that Channel Message does not have yet."""
	return frappe.db.sql(
		f"SELECT recipient.* {_NOT_COPIED} AND recipient.name > %s ORDER BY recipient.name LIMIT %s",
		(after, RECIPIENT_INSERT_BATCH),
		as_dict=True,
	)


def copy_recipients(recipients: list[frappe._dict]) -> None:
	"""Put each person's values on their message in the Inbox, or add a message in no conversation.

	Args:
		recipients: Rows of the old table, or the same fields of someone from a legacy bulk message.

	Side effects:
		Updates and inserts rows in tabChannel Message (no commit; caller commits).
	"""
	messages = _find_messages(recipients)
	updates, missing = {}, []
	for recipient in recipients:
		found = (messages.pop(key, None) for key in _message_keys(recipient))
		message = next((m for m in found if m), None)
		if message:
			updates[message.name] = _message_values(recipient, message)
			continue
		missing.append(
			{
				**{f: recipient[f] for f in ("name", "owner", "creation", "modified", "modified_by")},
				"reference_doctype": "Broadcast",
				"reference_name": recipient.broadcast,
				"direction": "Outbound",
				"content_type": "Text",
				"sender_type": "Bot",
				**_message_values(recipient, frappe._dict(name=recipient.name)),
			}
		)
	frappe.db.bulk_update(MESSAGE_DOCTYPE, updates, update_modified=False)
	insert_bare_recipients(missing)


def _message_keys(recipient: frappe._dict) -> list[tuple[str, str, str]]:
	"""Return what the person's message can be found by: the provider's id, then that of an AWS send."""
	aws_id = f"{AWS_COPY_PREFIXES[recipient.channel]}-{recipient.broadcast}-{recipient.name}"
	return [
		(recipient.broadcast, recipient.channel, message_id)
		for message_id in (recipient.provider_message_id, aws_id)
		if message_id
	]


def _find_messages(recipients: list[frappe._dict]) -> dict[tuple[str, str, str], frappe._dict]:
	"""Return the messages in the Inbox that can belong to these people, by broadcast, channel and id."""
	keys = [key for recipient in recipients for key in _message_keys(recipient)]
	messages = frappe.get_all(
		MESSAGE_DOCTYPE,
		filters={
			"platform_message_id": ["in", list({message_id for _broadcast, _channel, message_id in keys})],
			"broadcast": ["in", list({broadcast for broadcast, _channel, _id in keys})],
			"direction": "Outbound",
			"recipient_address": ["is", "not set"],
		},
		fields=["name", "broadcast", "channel_type", "platform_message_id", "delivered_at", "read_at"],
		order_by="name desc",  # the first message wins when an id is there twice
	)
	return {(m.broadcast, m.channel_type, m.platform_message_id): m for m in messages}


def _message_values(recipient: frappe._dict, message: frappe._dict) -> dict:
	"""Return the recipient's values under their Channel Message field names.

	Args:
		recipient: The old recipient.
		message: The message that gets them: its name, and its times when it is in the Inbox.
	"""
	# get: an older site never had the column `filled_from`
	values = {MESSAGE_FIELDS.get(f, f): message_value(f, recipient.get(f)) for f in COPIED_FIELDS}
	values["read_at"] = recipient.opened_at or recipient.read_at
	if recipient.channel == CHANNEL_WHATSAPP:
		# Webhooks saved these in UTC on the recipient, and in the time of the site on the message
		values.update({f: message.get(f) or values[f] for f in ("delivered_at", "read_at")})
	if not recipient.provider_message_id or recipient.status in SENDABLE_RECIPIENT_STATUSES:
		# As for a new broadcast: until the provider gives an id, results find the message by its name
		values["platform_message_id"] = message.name
	if recipient.failure_reason:
		values["status_error"] = recipient.failure_reason  # what a chat shows under a failed message
	return values


def _count_messages() -> Counter:
	"""Count the recipients in Channel Message by broadcast, channel and status."""
	rows = frappe.db.sql(
		"""
		SELECT broadcast, channel_type, LOWER(status), COUNT(*)
		FROM `tabChannel Message`
		WHERE broadcast IS NOT NULL AND recipient_address IS NOT NULL
		GROUP BY broadcast, channel_type, LOWER(status)
		"""
	)
	return Counter({(broadcast, channel, status): count for broadcast, channel, status, count in rows})


def _compare(expected: Counter, found: Counter) -> None:
	"""Stop when a count differs.

	Raises:
		frappe.ValidationError: Names the first differences.
	"""
	wrong = sorted((key for key in expected.keys() | found.keys() if expected[key] != found[key]), key=str)
	if wrong:
		shown = "; ".join(
			f"{' '.join(map(str, key))}: {expected[key]} -> {found[key]}" for key in wrong[:SHOWN_DIFFERENCES]
		)
		frappe.throw(
			_("The recipients of old broadcasts were not copied. {0} counts differ (expected -> found): {1}").format(
				len(wrong), shown
			)
		)
