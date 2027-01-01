# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Recipient List — unified contact list for WhatsApp, Email, and SMS.

Holds recipient contacts, validation verdicts, and reachability rollups.
Exposes reachability filtering via `contacts_for` and detailed exclusion metrics
via `rejection_breakdown`.
"""

from __future__ import annotations

import json

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import cint, now_datetime, validate_email_address
from phonenumbers import SUPPORTED_REGIONS

try:
	from msuite_campaigns.audience.doctype.audience.audience import existing_reason_from_verdict
except (ImportError, ModuleNotFoundError):
	def existing_reason_from_verdict(verdict: dict) -> str:
		"""Format why a recipient was flagged as existing from validation verdict.

		Args:
			verdict: Dictionary containing contact validation verdict flags.

		Returns:
			str: Formatted string indicating which identifier matched ("phone", "email", or "phone+email").
		"""
		matched = []
		if verdict.get("phone_e164") and verdict.get("phone_existing"):
			matched.append("phone")
		if verdict.get("email_normalized") and verdict.get("email_existing"):
			matched.append("email")
		return "+".join(matched)
from msuite_campaigns.audience.plan_gates import check_recipient_list_size_gate
from msuite_campaigns.audience.services.contact_sync_service import sync_recipient_list_to_contacts
from msuite_campaigns.audience.services.email_verdicts import keep_list_verdicts, stored_verdicts
from msuite_campaigns.audience.services.import_filters import combine_filters
from msuite_campaigns.audience.services.message_activity import read_message_activity
from msuite_campaigns.broadcast.constants import CHANNEL_EMAIL, CHANNEL_SMS, CHANNEL_WHATSAPP, CHANNELS
from msuite_core.services.validation import email as email_validator
from msuite_core.services.validation import phone as phone_validator


# Why an email is not sent to, for MillionVerifier results that carry no text.
EMAIL_STATUS_REASONS = {
	"invalid": "Not a valid email address",
	"disposable": "Disposable email address",
	"catch_all": "The domain accepts every address, so this mailbox cannot be confirmed",
	"unknown": "The mail server did not confirm this mailbox",
}


def labelled_reasons(phone_reason: str | None, email_reason: str | None) -> str:
	"""Join a contact's phone and email check reasons, each named by its check.

	A contact has one `validation_error` for both checks, so an unlabelled phone
	reason read as if it were about the email.
	"""
	parts = []
	if phone_reason:
		parts.append(_("Phone: {0}").format(phone_reason))
	if email_reason:
		parts.append(_("Email: {0}").format(_(email_reason)))
	return "; ".join(parts)


class RecipientList(Document):
	"""Recipient List document managing contacts across messaging channels."""

	@staticmethod
	def default_list_data() -> dict:
		"""Columns for the Recipient Lists page in the Frappe CRM sidebar."""
		columns = [
			{"label": "List Name", "type": "Data", "key": "list_name", "width": "16rem"},
			{"label": "Source", "type": "Select", "key": "source", "width": "10rem"},
			{"label": "Contacts", "type": "Int", "key": "total_contacts", "width": "8rem"},
			{"label": "Valid Phones", "type": "Int", "key": "valid_phone_count", "width": "8rem"},
			{"label": "Verified Emails", "type": "Int", "key": "valid_email_count", "width": "8rem"},
			{"label": "Last Modified", "type": "Datetime", "key": "modified", "width": "8rem"},
		]
		rows = [
			"name", "list_name", "source", "total_contacts",
			"valid_phone_count", "valid_email_count", "modified",
		]
		return {"columns": columns, "rows": rows}

	def validate(self) -> None:
		"""Validate Recipient List: enforce plan gates, sync contacts to master, recompute rollups.

		Side effects:
			- May raise frappe.ValidationError if plan size limit is exceeded.
			- Synchronizes contacts with tabContact.
			- Updates total_contacts, valid_phone_count, and valid_email_count on self.
		"""
		self.import_from_doctype = int(self.source == "DocType Import")
		self.check_region()
		self.flag_bad_formats()
		self.reuse_email_verdicts()
		self.flag_unsubscribed()
		check_recipient_list_size_gate(self)
		if self.contacts:
			sync_recipient_list_to_contacts(self)
		self.recompute_rollups()

	def check_region(self) -> None:
		"""Set the phone region of the site when there is none, and refuse a new one that is not a country.

		An old wrong region does not stop a save.

		Raises:
			frappe.ValidationError: The region is not a two-letter country code.
		"""
		if not self.has_value_changed("default_region"):
			return
		region = self.region()
		if not (self.default_region or "").strip():
			self.default_region = region
			return
		if region not in SUPPORTED_REGIONS:
			frappe.throw(
				_("Default Phone Region must be a two-letter country code, such as IN or US."), frappe.ValidationError
			)
		self.default_region = region

	def flag_bad_formats(self) -> None:
		"""Mark contacts whose address cannot be one, as soon as they are added.

		An email like "abc@" or a phone like "12" fails without asking the
		verification service, so it shows as invalid at once instead of Pending
		until Validate contacts is run. Contacts already checked keep their result.
		"""
		from frappe.utils import validate_email_address

		region = None
		for c in self.contacts or []:
			reasons = []
			raw_email = (c.raw_email or "").strip()
			if raw_email and (c.email_status or "Pending") == "Pending":
				if not validate_email_address(raw_email, throw=False):
					c.email_status = email_validator.INVALID
					reasons.append(("", "Not a valid email address"))
			raw_phone = (c.raw_phone or "").strip()
			if raw_phone and (c.phone_status or "Pending") == "Pending":
				region = region or self.region()
				verdict = phone_validator.normalize(raw_phone, region)
				c.phone_e164 = verdict["e164"]
				c.phone_country = verdict["country"]
				c.phone_type = verdict["number_type"]
				c.phone_status = verdict["status"]
				if verdict["reason"]:
					reasons.append((verdict["reason"], ""))
			for phone_reason, email_reason in reasons:
				label = labelled_reasons(phone_reason, email_reason)
				if label and label not in (c.validation_error or ""):
					c.validation_error = "; ".join(filter(None, [c.validation_error, label]))

	def reuse_email_verdicts(self) -> None:
		"""Show the result of an earlier check on contacts whose email was not checked in this list.

		The address was checked in another list, so it is not Pending here and is not checked again.
		"""
		unchecked = {}
		for c in self.contacts or []:
			if (c.email_status or "Pending") in ("Pending", email_validator.ERROR):
				address = c.email_normalized or validate_email_address((c.raw_email or "").strip(), throw=False)
				if address:
					unchecked[c] = address.lower()
		if not unchecked:
			return
		verdicts = stored_verdicts(unchecked.values())
		for c, address in unchecked.items():
			verdict = verdicts.get(address)
			if not verdict:
				continue
			c.email_normalized = address
			c.email_status = verdict["status"]
			c.email_checked_at = verdict["checked_at"]
			c.is_existing = 1
			c.existing_reason = "phone+email" if "phone" in (c.existing_reason or "") else "email"
			# the reason of a failed check goes, and the one about the phone stays
			email_label = labelled_reasons("", "|").split("|")[0]
			notes = [n for n in (c.validation_error or "").split("; ") if n and not n.startswith(email_label)]
			reason = labelled_reasons("", EMAIL_STATUS_REASONS.get(c.email_status, ""))
			c.validation_error = "; ".join(filter(None, [*notes, reason]))

	def flag_unsubscribed(self) -> None:
		"""Tick the email opt-out on contacts whose address unsubscribed everywhere.

		The global unsubscribe registry (Email Unsubscribe) stops a send, but a
		contact added later did not show it: no badge, and counted as valid.
		"""
		emails = {(c.email_normalized or "").lower() for c in self.contacts or [] if c.email_normalized}
		if not emails:
			return
		unsubscribed = {
			(e or "").lower()
			for e in frappe.get_all(
				"Email Unsubscribe",
				filters={"email": ["in", list(emails)], "global_unsubscribe": 1},
				pluck="email",
			)
		}
		for c in self.contacts or []:
			if (c.email_normalized or "").lower() in unsubscribed:
				c.unsubscribed_email = 1

	def recompute_rollups(self) -> None:
		"""Recompute total and reachable counts across contacts.

		Public entry point for callers modifying self.contacts outside validate().

		Side effects:
			Updates self.total_contacts, self.valid_phone_count, and self.valid_email_count.
		"""
		self.total_contacts = len(self.contacts or [])
		self._recompute_rollups()

	def _recompute_rollups(self) -> None:
		"""Calculate unique reachable phone and verified, subscribed email counts."""
		seen_phones: set[str] = set()
		seen_emails: set[str] = set()
		for c in self.contacts or []:
			if (
				c.phone_status == phone_validator.VALID
				and c.phone_e164
				and c.phone_type in phone_validator.WHATSAPP_REACHABLE_TYPES
				and not c.unsubscribed_whatsapp
			):
				seen_phones.add(c.phone_e164)
			# verified only (BRD-040): a catch-all or unknown address is still sent to, but not counted as verified
			if (
				c.email_normalized
				and validate_email_address(c.email_normalized, throw=False)
				and c.email_status == email_validator.OK
				and not c.unsubscribed_email
			):
				seen_emails.add(c.email_normalized.lower())
		self.valid_phone_count = len(seen_phones)
		self.valid_email_count = len(seen_emails)

	def region(self) -> str:
		"""Return default phone parsing region in uppercase.

		Returns:
			str: ISO 3166-1 alpha-2 country code.
		"""
		return (self.default_region or "").strip().upper() or phone_validator.get_system_default_region()

	@frappe.whitelist(methods=["POST"])
	def validate_contacts(self, force: int = 0) -> dict:
		"""Run the Phase 1 validation pipeline over every contact and persist verdicts.

		Args:
			force: When 1, ignores cached verdicts and re-validates.

		Returns:
			dict: Pipeline summary dict.

		Raises:
			frappe.PermissionError: If caller lacks write permission.
		"""
		self.check_permission("write")
		from msuite_core.services.validation import pipeline

		if not self.contacts:
			return {"total": 0}

		rows = [
			{"phone": c.raw_phone or c.phone_e164, "email": c.raw_email or c.email_normalized}
			for c in self.contacts
		]
		keep_list_verdicts((row["email"] or "").strip().lower() for row in rows)
		out = pipeline.validate_rows(rows, self.region(), force=bool(force))

		now = now_datetime()
		for contact, verdict in zip(self.contacts, out["rows"], strict=True):
			self.apply_verdict(contact, verdict, now)

		self.last_validated_at = now
		self.save(ignore_permissions=True)
		return out["summary"]

	def apply_verdict(self, contact, verdict: dict, now) -> None:
		"""Write one pipeline verdict onto one contact row.

		Args:
			contact: Recipient Contact child document.
			verdict: Verdict dict returned by validation pipeline.
			now: Timestamp of validation.
		"""
		contact.phone_e164 = verdict["phone_e164"]
		contact.phone_country = verdict["phone_country"]
		contact.phone_type = verdict["phone_type"]
		# No phone is not a bad phone: leave the status empty, as for a missing email.
		contact.phone_status = verdict["phone_status"] if verdict.get("phone") else ""
		contact.email_normalized = verdict["email_normalized"]
		contact.email_status = verdict["email_status"] or ("Pending" if not verdict["email_normalized"] else "")
		if verdict["email_normalized"]:
			contact.email_checked_at = now
		# A contact without a phone gets the phone reason "Empty", which is not an
		# error and would hide the email's reason.
		phone_reason = verdict["phone_reason"] if verdict.get("phone") else ""
		email_reason = verdict["email_reason"] or EMAIL_STATUS_REASONS.get(contact.email_status, "")
		contact.validation_error = labelled_reasons(phone_reason, email_reason)
		contact.is_existing = bool(verdict.get("is_existing"))
		contact.existing_reason = existing_reason_from_verdict(verdict)

	@frappe.whitelist(methods=["POST"])
	def import_from_linked_doctype(self) -> int:
		"""Pull contacts from another DocType (CRM Lead, Contact, etc.) and save.

		Returns:
			int: Number of contacts imported and added.

		Raises:
			frappe.PermissionError: If caller lacks write permission.
			frappe.ValidationError: If configuration or selected fields are invalid.
		"""
		added = self.add_contacts(self.fetch_linked_rows())
		self.source = "DocType Import"
		self.save(ignore_permissions=True)
		return added

	def fetch_linked_rows(self) -> list[dict]:
		"""Read contact rows from the configured DocType without changing this list.

		Returns:
			list[dict]: Rows in the shape `add_contacts` expects. The Message Activity filter
				is applied first, so Import Limit counts the people who stay.

		Raises:
			frappe.PermissionError: If caller lacks write permission, read on the source DocType,
				or the right to see the broadcasts that Message Activity filters by.
			frappe.ValidationError: If configuration or selected fields are invalid.
		"""
		self.check_permission("write")
		if not self.import_from_doctype or not self.doctype_to_import:
			frappe.throw(_("Enable 'Import From DocType' and pick a DocType first."))
		if not (self.phone_field or self.email_field):
			frappe.throw(_("Set at least one of Phone Field or Email Field."))

		if not frappe.db.exists("DocType", self.doctype_to_import):
			frappe.throw(_("DocType '{0}' does not exist.").format(self.doctype_to_import))
		from msuite_core.utils.import_guard import assert_importable

		assert_importable(self.doctype_to_import)

		frappe.has_permission(self.doctype_to_import, "read", throw=True, ignore_share_permissions=True)

		meta = frappe.get_meta(self.doctype_to_import)
		valid_fields = {df.fieldname for df in meta.fields} | {"name", "owner", "creation", "modified", "modified_by"}

		for field_label, f in [
			("Phone Field", self.phone_field),
			("Email Field", self.email_field),
			("Name Field", self.name_field),
		]:
			if f and f not in valid_fields:
				frappe.throw(
					_("{0} '{1}' does not exist on DocType '{2}'.").format(
						field_label, f, self.doctype_to_import
					)
				)

		filters = combine_filters(_loads(self.import_filters, default={}))
		extra = _loads(self.data_fields, default=[])

		for f in extra:
			if f and f not in valid_fields:
				frappe.throw(
					_("Data Field '{0}' does not exist on DocType '{1}'.").format(
						f, self.doctype_to_import
					)
				)

		fields = ["name"]
		for f in (self.phone_field, self.email_field, self.name_field):
			if f and f not in fields:
				fields.append(f)
		for f in extra:
			if f and f not in fields:
				fields.append(f)

		activity = read_message_activity(
			# `get`, because a site that is not migrated yet does not have this field
			self.get("message_activity"),
			self.phone_field,
			self.email_field,
			self.region(),
		)
		limit = max(cint(self.import_limit), 0)
		rows = frappe.get_list(
			self.doctype_to_import,
			filters=filters,
			fields=fields,
			limit=0 if activity else limit,
		)

		linked = [
			{
				"full_name": r.get(self.name_field) if self.name_field else None,
				"raw_phone": r.get(self.phone_field) if self.phone_field else None,
				"raw_email": r.get(self.email_field) if self.email_field else None,
				"recipient_data": {k: r.get(k) for k in extra if r.get(k) is not None},
			}
			for r in rows
		]
		if activity:
			linked = activity.filter(linked, limit)
		return linked

	def add_contacts(self, rows: list[dict]) -> int:
		"""Append contact rows, skipping duplicates present in the list.

		A duplicate has the same phone and the same email as an earlier row, compared on the
		normalised values, or as typed when an address is not valid. Rows with no usable
		address all stay: they can be different people.

		Args:
			rows: List of dicts with full_name, raw_phone, raw_email, recipient_data.

		Returns:
			int: Number of new contacts appended.
		"""
		region = self.region()
		seen = {
			(c.phone_e164 or (c.raw_phone or "").strip(), (c.email_normalized or c.raw_email or "").strip().lower())
			for c in (self.contacts or [])
		}

		added = 0
		for row in rows:
			raw_phone = (row.get("raw_phone") or "").strip()
			raw_email = (row.get("raw_email") or "").strip()

			if not raw_phone and not raw_email:
				continue

			verdict = phone_validator.normalize(raw_phone, region)
			valid_email = (validate_email_address(raw_email, throw=False) or "").lower() if raw_email else ""
			email_status = "Pending" if valid_email else (email_validator.INVALID if raw_email else "")
			email_reason = EMAIL_STATUS_REASONS["invalid"] if (raw_email and not valid_email) else ""
			key = (verdict["e164"] or raw_phone, valid_email or raw_email.lower())

			if verdict["e164"] or raw_email:
				if key in seen:
					continue
				seen.add(key)

			data = row.get("recipient_data") or {}
			self.append(
				"contacts",
				{
					"full_name": row.get("full_name"),
					"raw_phone": raw_phone,
					"phone_e164": verdict["e164"],
					"phone_country": verdict["country"],
					"phone_type": verdict["number_type"],
					"phone_status": verdict["status"] if raw_phone else "",
					"raw_email": raw_email,
					"email_normalized": valid_email,
					"email_status": email_status,
					"validation_error": labelled_reasons(verdict["reason"] if raw_phone else "", email_reason),
					"recipient_data": json.dumps(data) if isinstance(data, dict) else (data or "{}"),
				},
			)
			added += 1

		# a bad address shows as invalid at once, not Pending until Validate contacts
		self.flag_bad_formats()
		self.reuse_email_verdicts()
		return added

	def contacts_for(self, channel: str, risk_policy: dict | None = None) -> list[dict]:
		"""Return contacts reachable on the specified channel as plain dicts.

		Deduplicates by recipient address (phone_e164 for phone channels, email_normalized for Email)
		so each unique address is messaged only once per broadcast.

		Args:
			channel: Channel name ("WhatsApp", "Email", or "SMS"). Must be in CHANNELS.
			risk_policy: Optional dict with email risk acceptance rules (e.g. {"email_accept": ["ok"]}).

		Returns:
			list[dict]: List of recipient dicts (full_name, phone_e164, email, recipient_data).

		Raises:
			frappe.ValidationError: If channel is not in CHANNELS.
		"""
		if channel not in CHANNELS:
			frappe.throw(_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)))

		policy = risk_policy or {}
		accepted = set(policy.get("email_accept") or []) or None

		out = []
		seen_addresses: set[str] = set()

		for c in self.contacts or []:
			if channel == "Email":
				if (
					not c.email_normalized
					or not validate_email_address(c.email_normalized, throw=False)
					or c.unsubscribed_email
				):
					continue
				if not email_validator.accepts(c.email_status, accepted):
					continue
				email_addr = c.email_normalized.lower()
				if email_addr in seen_addresses:
					continue
				seen_addresses.add(email_addr)
				out.append(_as_dict(c))
				continue

			# Phone channels: WhatsApp, SMS
			if c.phone_status != phone_validator.VALID:
				continue
			if not c.phone_e164:
				continue
			if channel == "SMS":
				if c.unsubscribed_sms or c.phone_type not in phone_validator.SMS_REACHABLE_TYPES:
					continue
			else:  # WhatsApp
				if c.unsubscribed_whatsapp or c.phone_type not in phone_validator.WHATSAPP_REACHABLE_TYPES:
					continue

			if c.phone_e164 in seen_addresses:
				continue
			seen_addresses.add(c.phone_e164)
			out.append(_as_dict(c))

		return out

	def rejection_breakdown(self, channel: str, risk_policy: dict | None = None) -> dict[str, int]:
		"""Explain why contacts were dropped for a channel, keyed by reason.

		The sum of all values exactly equals the dropped count:
		len(self.contacts) - len(self.contacts_for(channel, risk_policy)).

		Args:
			channel: Channel name ("WhatsApp", "Email", or "SMS"). Must be in CHANNELS.
			risk_policy: Optional dict with email risk acceptance rules.

		Returns:
			dict[str, int]: Mapping from rejection reason string to count of dropped contacts.

		Raises:
			frappe.ValidationError: If channel is not in CHANNELS.
		"""
		reasons: dict[str, int] = {}
		for contact in self.rejected_contacts(channel, risk_policy):
			reasons[contact["reason"]] = reasons.get(contact["reason"], 0) + 1
		return reasons

	def rejected_contacts(self, channel: str, risk_policy: dict | None = None) -> list[dict]:
		"""The contacts a channel drops, each with its name, address and reason.

		Args:
			channel: Channel name ("WhatsApp", "Email", or "SMS"). Must be in CHANNELS.
			risk_policy: Optional dict with email risk acceptance rules.

		Returns:
			list[dict]: {"name", "address", "reason"} per dropped contact, in list order.

		Raises:
			frappe.ValidationError: If channel is not in CHANNELS.
		"""
		if channel not in CHANNELS:
			frappe.throw(_("Invalid channel: {0}. Must be one of {1}.").format(channel, ", ".join(CHANNELS)))

		policy = risk_policy or {}
		accepted = set(policy.get("email_accept") or []) or None
		rejected: list[dict] = []
		seen_addresses: set[str] = set()

		for c in self.contacts or []:
			reason = ""
			if channel == "Email":
				if not c.email_normalized:
					# a badly written address is only in raw_email
					reason = (
						f"Email verdict: {c.email_status or 'unchecked'}"
						if c.raw_email
						else "No email address"
					)
				elif c.unsubscribed_email:
					reason = "Unsubscribed from email"
				elif not email_validator.accepts(c.email_status, accepted):
					reason = f"Email verdict: {c.email_status or 'unchecked'}"
				else:
					email_addr = c.email_normalized.lower()
					if email_addr in seen_addresses:
						reason = "Duplicate email address"
					else:
						seen_addresses.add(email_addr)
				address = c.email_normalized or c.raw_email or ""
			else:
				# Phone channels: WhatsApp, SMS
				if not c.raw_phone and not c.phone_e164:
					reason = "No phone number"
				elif c.phone_status != phone_validator.VALID:
					reason = f"Phone {(c.phone_status or 'Pending').lower()}"
				elif not c.phone_e164:
					reason = "No phone number"
				elif channel == "SMS" and c.unsubscribed_sms:
					reason = "Unsubscribed from SMS"
				elif channel == "WhatsApp" and c.unsubscribed_whatsapp:
					reason = "Unsubscribed from WhatsApp"
				elif c.phone_type not in (
					phone_validator.SMS_REACHABLE_TYPES
					if channel == "SMS"
					else phone_validator.WHATSAPP_REACHABLE_TYPES
				):
					reason = f"{c.phone_type or 'Unknown'} cannot receive {channel}"
				elif c.phone_e164 in seen_addresses:
					reason = "Duplicate phone number"
				else:
					seen_addresses.add(c.phone_e164)
				address = c.phone_e164 or c.raw_phone or ""
			if reason:
				rejected.append({"name": c.full_name or "", "address": address, "reason": reason})
		return rejected


def count_reachable(lists: list[str]) -> dict[str, dict[frozenset[str], int]]:
	"""Count whom a broadcast reaches, per list, without loading the contacts.

	It has the rules of `RecipientList.contacts_for`: change both together. Only the check of
	the email format is simpler here. Contacts with the same address are one person, as in
	`broadcast.people.get_people`. Does not check permissions.

	Args:
		lists: Names of Recipient Lists.

	Returns:
		dict: {list: {channels: people}}, where `channels` are all those that reach these people.
			`planned_counts.people_on` adds them up. A list that reaches nobody is not in it.
	"""
	if not lists:
		return {}
	# ponytail: reads every contact of the lists, under a second for 20,000. Save the counts on
	# the list if that gets too slow, and update them on each unsubscribe.
	rows = frappe.db.sql(
		"""
		WITH contact AS (
			SELECT parent,
				MIN(idx) OVER (PARTITION BY parent, LOWER(email_normalized)) AS email_person,
				MIN(idx) OVER (PARTITION BY parent, phone_e164) AS phone_person,
				IFNULL(email_normalized LIKE %(email)s AND IFNULL(unsubscribed_email, 0) = 0
					AND LOWER(IFNULL(email_status, '')) NOT IN %(refused)s, 0) AS email,
				IFNULL(phone_status = %(valid)s AND phone_e164 != '' AND phone_type IN %(whatsapp_types)s
					AND IFNULL(unsubscribed_whatsapp, 0) = 0, 0) AS whatsapp,
				IFNULL(phone_status = %(valid)s AND phone_e164 != '' AND phone_type IN %(sms_types)s
					AND IFNULL(unsubscribed_sms, 0) = 0, 0) AS sms
			FROM `tabRecipient Contact`
			WHERE parenttype = 'Recipient List' AND parent IN %(lists)s
		), person AS (
			SELECT parent, person, MAX(email) AS email, MAX(whatsapp) AS whatsapp, MAX(sms) AS sms
			FROM (
				SELECT parent, email_person AS person, 1 AS email, 0 AS whatsapp, 0 AS sms FROM contact WHERE email
				UNION ALL
				SELECT parent, phone_person, 0, whatsapp, sms FROM contact WHERE whatsapp OR sms
			) AS message
			GROUP BY parent, person
		)
		SELECT parent, email, whatsapp, sms, COUNT(*) AS people
		FROM person
		GROUP BY parent, email, whatsapp, sms
		""",
		{
			"lists": lists,
			"email": "%_@_%._%",
			"refused": (email_validator.INVALID, email_validator.DISPOSABLE),
			"valid": phone_validator.VALID,
			"whatsapp_types": tuple(phone_validator.WHATSAPP_REACHABLE_TYPES),
			"sms_types": tuple(phone_validator.SMS_REACHABLE_TYPES),
		},
		as_dict=True,
	)
	counts: dict[str, dict[frozenset[str], int]] = {}
	for row in rows:
		reached_by = {CHANNEL_EMAIL: row.email, CHANNEL_WHATSAPP: row.whatsapp, CHANNEL_SMS: row.sms}
		channels = frozenset(channel for channel, reached in reached_by.items() if reached)
		counts.setdefault(row.parent, {})[channels] = row.people
	return counts


def _as_dict(contact) -> dict:
	"""Convert a Recipient Contact doc to plain recipient dictionary format.

	Args:
		contact: Recipient Contact child document.

	Returns:
		dict: Dictionary with full_name, phone_e164, email, and recipient_data.
	"""
	return {
		"full_name": contact.full_name or "",
		"phone_e164": contact.phone_e164 or "",
		"email": contact.email_normalized or "",
		"recipient_data": contact.recipient_data or "{}",
	}


def _loads(raw, default):
	"""Safely decode JSON string or return default value."""
	if not raw:
		return default
	try:
		return json.loads(raw) if isinstance(raw, str) else raw
	except (json.JSONDecodeError, TypeError):
		return default
