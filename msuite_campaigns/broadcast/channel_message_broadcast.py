"""Show the Broadcast an email belongs to on its Inbox Channel Message.

A broadcast email is recorded with Reference Doctype "Broadcast" and the
broadcast ID as Reference Name, near the end of the form. The read-only
"Broadcast" field under Direction shows it where people look, and also on
a reply to a broadcast email, found through the email it replies to.
"""

from __future__ import annotations

from typing import Any

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

DOCTYPE = "Channel Message"
FIELD = "broadcast"

_FIELD = {
	"fieldname": FIELD,
	"fieldtype": "Link",
	"label": "Broadcast",
	"options": "Broadcast",
	"insert_after": "direction",
	"read_only": 1,
	"depends_on": f"eval:doc.{FIELD}",
	"in_standard_filter": 1,
	"search_index": 1,
}


def sync_custom_fields() -> None:
	"""Create or update the Broadcast field and its indexes when the Inbox app is installed.

	The unique index allows one message per person, broadcast and channel. Messages
	without a recipient address (replies, one-to-one messages) are not limited by it.

	Side effects:
		Changes the Channel Message table. Adding an index commits the transaction.
	"""
	if not frappe.db.exists("DocType", DOCTYPE):
		return
	create_custom_fields({DOCTYPE: [_FIELD]}, ignore_validate=True)
	if frappe.db.has_column(DOCTYPE, "recipient_address"):  # an older Inbox app does not have it
		frappe.db.add_unique(
			DOCTYPE,
			[FIELD, "channel_type", "recipient_address"],
			constraint_name="unique_broadcast_channel_recipient",
		)
		frappe.db.add_index(DOCTYPE, [FIELD, "channel_type", "status"])


def set_broadcast(doc: Any, method: str | None = None) -> None:
	"""Channel Message before_insert: fill the Broadcast field."""
	if not doc.meta.has_field(FIELD) or doc.get(FIELD):
		return
	doc.set(FIELD, broadcast_for(doc))


def broadcast_for(doc: Any) -> str | None:
	"""The Broadcast a message was sent by, or replies to."""
	if doc.get("reference_doctype") == "Broadcast" and doc.get("reference_name"):
		return doc.reference_name
	parent_id = (doc.get("reply_to_platform_id") or "").strip().strip("<>")
	if not parent_id:
		return None
	for id_field in ("platform_message_id", "secondary_platform_message_id"):
		broadcast = frappe.db.get_value(DOCTYPE, {id_field: parent_id, FIELD: ["is", "set"]}, FIELD)
		if broadcast:
			return broadcast
	return None


def backfill() -> int:
	"""Fill the Broadcast field on Channel Messages saved before it existed.

	Returns:
		int: How many messages were filled.
	"""
	if not frappe.db.exists("DocType", DOCTYPE):
		return 0
	sync_custom_fields()
	filled = frappe.db.sql(
		f"""
		UPDATE `tab{DOCTYPE}`
		SET `{FIELD}` = reference_name
		WHERE reference_doctype = 'Broadcast' AND IFNULL(reference_name, '') != ''
			AND IFNULL(`{FIELD}`, '') = ''
		"""
	)
	replies = frappe.get_all(
		DOCTYPE,
		filters={FIELD: ["is", "not set"], "reply_to_platform_id": ["is", "set"]},
		fields=["name", "reply_to_platform_id", "reference_doctype", "reference_name"],
	)
	count = 0
	for row in replies:
		broadcast = broadcast_for(frappe._dict(row))
		if broadcast:
			frappe.db.set_value(DOCTYPE, row.name, FIELD, broadcast, update_modified=False)
			count += 1
	return count
