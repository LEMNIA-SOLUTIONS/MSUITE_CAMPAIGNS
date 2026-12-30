# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Broadcast controller."""

from __future__ import annotations

from datetime import datetime

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import get_datetime, now_datetime

from msuite_campaigns.broadcast.constants import (
	CHANNEL_EMAIL,
	CHANNEL_SMS,
	CHANNEL_WHATSAPP,
	CHANNELS,
	SCHEDULE_MODES,
	SCHEDULE_PER_CHANNEL,
	SCHEDULE_SAME,
	STATUS_DRAFT,
	STATUS_SCHEDULED,
)
from msuite_campaigns.broadcast.recipients import delete_unsent_recipients
from msuite_campaigns.broadcast.schedule_time import to_site_datetime

# Required fields per channel (fieldname, label lookup key)
REQUIRED_CHANNEL_FIELDS: dict[str, tuple[str, ...]] = {
	CHANNEL_WHATSAPP: ("whatsapp_account", "whatsapp_template"),
	CHANNEL_EMAIL: ("email_account", "email_template"),
	CHANNEL_SMS: ("sms_account", "sms_template"),
}

# Channel-specific fields that cannot appear on rows of a different channel
CHANNEL_SPECIFIC_FIELDS: dict[str, tuple[str, ...]] = {
	CHANNEL_WHATSAPP: (
		"whatsapp_account",
		"whatsapp_template",
		"variable_type",
		"from_number",
		"attach",
		"is_mpm",
		"mpm_header",
		"thumbnail_product_retailer_id",
		"is_carousel_template",
		"carousel_catalog",
		"offer_expires_at",
		"coupon_code",
		"tap_target_url",
		"tap_target_title",
	),
	CHANNEL_EMAIL: (
		"email_account",
		"email_template",
		"subject_override",
		"from_name",
	),
	CHANNEL_SMS: (
		"sms_account",
		"sms_template",
		"estimated_credits",
		"actual_credits",
	),
}


# How a Template Variables row is filled.
FILL_FIELD = "Field"
FILL_FIXED = "Fixed text"
# A column of the Recipient List, or the person's own name (recipient_name, first_name).
FILL_COLUMN = "List column"


class Broadcast(Document):
	"""Broadcast document managing multi-channel outbound message campaigns."""

	@staticmethod
	def default_list_data() -> dict:
		"""Columns for the Broadcasts page in the Frappe CRM sidebar."""
		columns = [
			{"label": "Title", "type": "Data", "key": "title", "width": "16rem"},
			{"label": "Status", "type": "Select", "key": "status", "width": "9rem"},
			{"label": "Recipient List", "type": "Link", "key": "recipient_list", "width": "12rem"},
			{"label": "Recipients", "type": "Int", "key": "total_recipients", "width": "8rem"},
			{"label": "Scheduled Time", "type": "Datetime", "key": "scheduled_time", "width": "10rem"},
			{"label": "Last Modified", "type": "Datetime", "key": "modified", "width": "8rem"},
		]
		rows = [
			"name", "title", "status", "recipient_list",
			"total_recipients", "scheduled_time", "modified",
		]
		return {"columns": columns, "rows": rows}

	def before_validate(self) -> None:
		"""Prepare Broadcast fields before validation.

		1. Normalize scheduled times (parent and child rows) to site naive datetimes.
		2. Handle schedule mode switches:
		   - Per channel -> Same for all channels: clear row scheduled times.
		   - Same for all channels -> Per channel: seed row scheduled times from parent scheduled_time.
		3. In Per channel mode, derive parent scheduled_time as earliest row time.

		Raises:
			None.

		Side effects:
			Mutates child row scheduled_time or self.scheduled_time.
		"""
		self._normalize_scheduled_times()
		self._handle_schedule_mode_switch()
		self._derive_parent_scheduled_time()

	def _normalize_scheduled_times(self) -> None:
		"""Normalize parent and child row scheduled_time to naive site datetimes.

		Raises:
			frappe.ValidationError: If any scheduled_time string is invalid.

		Side effects:
			Converts self.scheduled_time and row.scheduled_time to naive datetime objects.
		"""
		if self.scheduled_time:
			self.scheduled_time = to_site_datetime(self.scheduled_time)
		for row in self.channels or []:
			st = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
			if st:
				normalized = to_site_datetime(st)
				if isinstance(row, dict):
					row["scheduled_time"] = normalized
				else:
					row.scheduled_time = normalized

	def _handle_schedule_mode_switch(self) -> None:
		"""Handle schedule mode switch between Same and Per channel.

		Switching Per channel -> Same clears row scheduled times on Draft and Scheduled rows.
		Switching Same -> Per channel seeds row scheduled times from parent scheduled_time
		only when parent scheduled_time is strictly in the future.
		Locked rows (not Draft or Scheduled) are never mutated.

		Raises:
			None.

		Side effects:
			Modifies row.scheduled_time on child channel rows.
		"""
		if self.is_new():
			return

		prev_doc = self.get_doc_before_save()
		if not prev_doc and self.name and frappe.db.exists(self.doctype, self.name):
			prev_doc = frappe.get_doc(self.doctype, self.name)

		if not prev_doc:
			return

		prev_mode = getattr(prev_doc, "schedule_mode", None) or SCHEDULE_SAME
		curr_mode = self.schedule_mode or SCHEDULE_SAME

		if prev_mode != curr_mode:
			if curr_mode == SCHEDULE_SAME:
				for row in self.channels or []:
					status = row.get("status") if isinstance(row, dict) else getattr(row, "status", None)
					if status in (STATUS_DRAFT, STATUS_SCHEDULED, None):
						row.scheduled_time = None
			elif curr_mode == SCHEDULE_PER_CHANNEL:
				is_parent_future = False
				if self.scheduled_time:
					st_dt = to_site_datetime(self.scheduled_time)
					if st_dt and st_dt > now_datetime():
						is_parent_future = True

				for row in self.channels or []:
					status = row.get("status") if isinstance(row, dict) else getattr(row, "status", None)
					if status in (STATUS_DRAFT, STATUS_SCHEDULED, None):
						st = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
						if not st and is_parent_future:
							row.scheduled_time = self.scheduled_time

	def _derive_parent_scheduled_time(self) -> None:
		"""Derive parent scheduled_time in Per channel mode from earliest row time.

		In Per channel mode, parent scheduled_time is derived as the earliest
		non-empty scheduled_time among child channel rows. If no rows have
		scheduled_time, parent scheduled_time is set to None.

		Raises:
			None.

		Side effects:
			Sets self.scheduled_time.
		"""
		mode = self.schedule_mode or SCHEDULE_SAME
		if mode == SCHEDULE_PER_CHANNEL:
			row_times = []
			for row in self.channels or []:
				st = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
				if st:
					st_dt = to_site_datetime(st)
					if st_dt:
						row_times.append(st_dt)
			if row_times:
				self.scheduled_time = min(row_times)
			else:
				self.scheduled_time = None

	def validate(self) -> None:
		"""Validate Broadcast document invariants.

		Order of validation:
		1. Derive parent scheduled_time in Per channel mode if not already run.
		2. Locked channel rows cannot be removed or have scheduled_time changed.
		3. At least one channel row is present (not for a draft: see check_ready_to_launch).
		4. At most one row per channel type (names duplicate channel on failure).
		5. Each launched channel row contains its required account and template fields.
		6. Channel rows do not carry fields belonging to another channel.
		7. Recipient list is required when recipient_source is 'Recipient List' (not for a
		   draft) and must be empty when 'Individual'.
		8. Broadcast products child rows are only allowed when a WhatsApp channel is present.
		9. Schedule mode and channel row scheduled times are valid.
		10. Scheduled time cannot be in the past when status is 'Scheduled'.

		Raises:
			frappe.ValidationError: If any of the invariants are violated.

		Side effects:
			None. Pure in-memory document validation.
		"""
		self._derive_parent_scheduled_time()
		self._validate_locked_rows()
		self._validate_channel_count()
		self._validate_unique_channels()
		self._validate_channel_required_fields()
		self._validate_foreign_channel_fields()
		self._validate_recipient_source()
		self._validate_products()
		self._validate_record_source()
		self._compile_template_variables()
		self._validate_schedule_mode()
		self._validate_scheduled_time()

	def is_draft(self) -> bool:
		"""Return True while nothing of this broadcast has been launched.

		A draft can be saved with only a title, so work can be kept early; what a
		launch needs is checked by check_ready_to_launch.
		"""
		return (self.status or STATUS_DRAFT) == STATUS_DRAFT and all(
			(row.get("status") or STATUS_DRAFT) == STATUS_DRAFT for row in self.channels or []
		)

	def check_ready_to_launch(
		self, individual_rows: list[dict] | None = None, allow_blank_variables: bool = False
	) -> None:
		"""Refuse a launch while the draft is missing what sending needs.

		Raises:
			frappe.ValidationError: If there is no channel, a Draft channel row lacks its
				account or template or fails its channel's own checks (such as a disabled
				template), or the Recipient List is not picked.
		"""
		if not self.channels:
			frappe.throw(_("Turn on at least one channel before launching."))
		child_meta = frappe.get_meta("Broadcast Channel")
		for row in self.channels:
			if (row.get("status") or STATUS_DRAFT) != STATUS_DRAFT:
				continue
			for fieldname in REQUIRED_CHANNEL_FIELDS.get(row.channel, ()):
				if not row.get(fieldname):
					label = child_meta.get_label(fieldname) or fieldname
					frappe.throw(_("{0} is required for channel {1}.").format(label, row.channel))
		if self.recipient_source == "Recipient List" and not self.recipient_list:
			frappe.throw(_("Pick a recipient list before launching."))

		# Each channel's own checks (account can send, template exists and is
		# enabled, ...), so a launch is refused before anything goes out.
		from msuite_campaigns.broadcast.adapters import get_channel_adapter
		from msuite_campaigns.broadcast.whatsapp_template_switch import check_enabled

		for row in self.channels:
			if (row.get("status") or STATUS_DRAFT) != STATUS_DRAFT:
				continue
			check_enabled(row)
			validate_channel = (get_channel_adapter(row.channel) or {}).get("validate_channel")
			if callable(validate_channel):
				validate_channel(self, row)

		if problem := self.unfilled_whatsapp_problem(individual_rows):
			frappe.throw(problem, title=_("Template variables not filled"))
		self.check_variables_filled(individual_rows, allow_blank=allow_blank_variables)

	def unfilled_whatsapp_problem(self, individual_rows: list[dict] | None = None) -> str:
		"""Say which WhatsApp variables are empty for everyone, or return "".

		No message could be sent, so such a launch is refused and cannot be allowed.
		"""
		from msuite_campaigns.broadcast import template_check

		missing, total = self._whatsapp_recipients_without_a_value(individual_rows)
		names = [name for name, who in missing.items() if len(who) == total]
		return template_check.whatsapp_unfilled_message(names) if names else ""

	def check_variables_filled(self, individual_rows: list[dict] | None = None, allow_blank: bool = False) -> None:
		"""Warn before a launch whose emails or WhatsApp messages would have an empty variable.

		In an email, a variable is required when the template uses it at least once
		without a default (`{{ x or 'y' }}`, `| default`, `{% if x %}` are defaults). It
		is empty for a recipient when nothing gives it a value: no fixed text, no value
		in the mapped field of their record, no non-empty column of that name in their data.

		A WhatsApp template has no defaults, and only Template variables fill it. A person
		without a value gets no message. A variable that is empty for everyone stops the
		launch before this (see `unfilled_whatsapp_problem`).

		Args:
			individual_rows: The people typed in, for a broadcast sent to them.
			allow_blank: The person launching saw the warning and goes ahead.

		Raises:
			template_check.BlankTemplateVariables: Naming each empty variable and how
				many of the recipients it is empty for.
		"""
		from msuite_campaigns.broadcast import template_check

		if allow_blank:
			return
		warnings = []
		if missing := self._empty_email_variables(individual_rows):
			warnings.append(
				_("Some emails would have an empty value where the template uses a variable:")
				+ missing
				+ _(
					"Fill each one under Template variables, give it a default in the template "
					"(such as {0}), or launch anyway."
				).format("{{ company or 'your team' }}")
			)
		if missing := self._empty_whatsapp_variables(individual_rows):
			warnings.append(
				_("Some WhatsApp messages would have an empty value, and WhatsApp refuses to send those:")
				+ missing
				+ _("Fill each one under Template variables, or launch anyway: those people get no WhatsApp message.")
			)
		if warnings:
			frappe.throw(
				"<br><br>".join(warnings),
				exc=template_check.BlankTemplateVariables,
				title=_("Template variables not filled"),
			)

	def _draft_row(self, channel: str, template_field: str) -> Document | None:
		"""The channel's row when it is still to be launched and has a template."""
		for row in self.channels or []:
			if row.channel == channel and (row.get("status") or STATUS_DRAFT) == STATUS_DRAFT and row.get(template_field):
				return row
		return None

	def _empty_email_variables(self, individual_rows: list[dict] | None) -> str:
		"""The email's empty variables as an HTML list, or ""."""
		from msuite_campaigns.broadcast import template_check
		from msuite_campaigns.broadcast.record_fields import fill_from_records, fill_names

		row = self._draft_row("Email", "email_template")
		if not row:
			return ""
		required = template_check.required_variables(row.email_template, row.subject_override)
		required.discard("email_address")
		recipients = self._email_recipients(individual_rows) if required else []
		if not recipients:
			return ""
		fill_from_records(self, "Email", recipients, check_permissions=True)
		fill_names("Email", recipients, check_permissions=True)
		missing = template_check.empty_recipients(required, template_check.variable_mapping(row), recipients)
		return _empty_list({f"{{{{ {name} }}}}": who for name, who in missing.items()}, len(recipients))

	def _empty_whatsapp_variables(self, individual_rows: list[dict] | None) -> str:
		"""The WhatsApp message's empty variables as an HTML list, or ""."""
		missing, total = self._whatsapp_recipients_without_a_value(individual_rows)
		return _empty_list({f"{{{{{name}}}}}": who for name, who in missing.items()}, total)

	def _whatsapp_recipients_without_a_value(
		self, individual_rows: list[dict] | None
	) -> tuple[dict[str, list[str]], int]:
		"""Return who each WhatsApp variable is empty for, and how many people get the message."""
		from msuite_campaigns.broadcast import template_check
		from msuite_campaigns.broadcast.record_fields import fill_from_records

		row = self._draft_row(CHANNEL_WHATSAPP, "whatsapp_template")
		names = template_check.whatsapp_variables(row.whatsapp_template) if row else []
		recipients = self._whatsapp_recipients(individual_rows) if names else []
		if not recipients:
			return {}, 0
		fill_from_records(self, CHANNEL_WHATSAPP, recipients, check_permissions=True)
		missing = template_check.empty_whatsapp_recipients(names, template_check.variable_mapping(row), recipients)
		return missing, len(recipients)

	def recent_marketing_warning(self, individual_rows: list[dict] | None = None) -> str:
		"""Say who got a WhatsApp marketing template in the day before this one goes out, or "".

		It never stops a launch: Meta decides, and may still deliver the message.
		"""
		from msuite_campaigns.broadcast import marketing_limit

		row = self._draft_row(CHANNEL_WHATSAPP, "whatsapp_template")
		if not row or not marketing_limit.is_marketing(row.whatsapp_template):
			return ""
		own_time = row.scheduled_time if self.schedule_mode == SCHEDULE_PER_CHANNEL else None
		launch_at = max(to_site_datetime(own_time or self.scheduled_time) or now_datetime(), now_datetime())
		addresses = [person["address"] for person in self._whatsapp_recipients(individual_rows)]
		recent = marketing_limit.recently_messaged(addresses, launch_at)
		if not recent:
			return ""
		return _(
			"{0} of {1} people got a WhatsApp marketing template less than 24 hours before this one ({2}). "
			"Meta limits marketing messages, so it may not deliver this one to them. "
			"Wait 24 to 48 hours, or launch anyway."
		).format(len(recent), len(addresses), _named(recent))

	def _whatsapp_recipients(self, individual_rows: list[dict] | None) -> list[dict]:
		"""The people the WhatsApp message goes to, with their name and data, before launch."""
		from msuite_campaigns.broadcast.materializer import clean_address
		from msuite_core.services.validation import phone as phone_validator

		if self.recipient_source == "Recipient List" and self.recipient_list:
			rec_list = frappe.get_doc("Recipient List", self.recipient_list)
			return [
				{
					"address": c["phone_e164"],
					"recipient_name": c.get("full_name") or "",
					"recipient_data": c["recipient_data"],
				}
				for c in rec_list.contacts_for(CHANNEL_WHATSAPP)
			]
		region = phone_validator.get_system_default_region()
		people: dict[str, dict] = {}
		for r in individual_rows or []:
			address = clean_address(CHANNEL_WHATSAPP, r.get("address"), region)
			if address and address not in people:
				people[address] = {
					"address": address,
					"recipient_name": r.get("recipient_name") or "",
					"recipient_data": r.get("recipient_data") or "{}",
				}
		return list(people.values())

	def _email_recipients(self, individual_rows: list[dict] | None) -> list[dict]:
		"""The people the email goes to, with their name and data, before launch."""
		if self.recipient_source == "Recipient List" and self.recipient_list:
			rec_list = frappe.get_doc("Recipient List", self.recipient_list)
			return [
				{"address": c["email"], "recipient_name": c.get("full_name") or "", "recipient_data": c["recipient_data"]}
				for c in rec_list.contacts_for("Email")
			]
		return [
			{
				"address": (r.get("address") or r.get("email") or "").strip(),
				"recipient_name": r.get("recipient_name") or "",
				"recipient_data": r.get("recipient_data") or "{}",
			}
			for r in individual_rows or []
			# a phone number is for the other channels
			if "@" in (r.get("address") or r.get("email") or "")
		]

	def _validate_locked_rows(self) -> None:
		"""Ensure locked channel rows (not Draft or Scheduled) cannot be removed or rescheduled.

		Raises:
			frappe.ValidationError: If a launched/locked channel row was removed or its
				scheduled_time was modified.

		Side effects:
			None.
		"""
		if self.is_new():
			return

		prev_doc = self.get_doc_before_save()
		if not prev_doc and self.name and frappe.db.exists(self.doctype, self.name):
			prev_doc = frappe.get_doc(self.doctype, self.name)

		if not prev_doc:
			return

		curr_channels = {getattr(r, "channel", None) for r in self.channels or []}
		curr_names = {getattr(r, "name", None) for r in self.channels or [] if getattr(r, "name", None)}

		for prev_row in prev_doc.channels or []:
			prev_status = getattr(prev_row, "status", None)
			if prev_status not in (STATUS_DRAFT, STATUS_SCHEDULED):
				row_name = getattr(prev_row, "name", None)
				row_channel = getattr(prev_row, "channel", None)

				# Check if locked row was removed
				if (row_name and row_name not in curr_names) and (row_channel not in curr_channels):
					frappe.throw(
						_("Cannot remove channel {0} because it is in status {1}.").format(
							row_channel, prev_status
						)
					)

				# Find matching current row
				curr_row = None
				if row_name and row_name in curr_names:
					curr_row = next((r for r in self.channels or [] if getattr(r, "name", None) == row_name), None)
				if not curr_row and row_channel in curr_channels:
					curr_row = next((r for r in self.channels or [] if getattr(r, "channel", None) == row_channel), None)

				if curr_row:
					prev_time = to_site_datetime(getattr(prev_row, "scheduled_time", None))
					curr_time = to_site_datetime(getattr(curr_row, "scheduled_time", None))
					if prev_time != curr_time:
						frappe.throw(
							_("Cannot change scheduled time for channel {0} because it is in status {1}.").format(
								row_channel, prev_status
							)
						)

	def _validate_channel_count(self) -> None:
		"""Ensure at least one channel row is defined.

		Raises:
			frappe.ValidationError: If self.channels is empty.

		Side effects:
			None.
		"""
		if not self.channels and not self.is_draft():
			frappe.throw(_("At least one channel is required."))

	def _validate_unique_channels(self) -> None:
		"""Ensure only one row per valid channel type exists.

		Raises:
			frappe.ValidationError: If channel is missing, invalid, or duplicate rows
				are detected.

		Side effects:
			None.
		"""
		seen_channels: set[str] = set()
		for row in self.channels:
			channel = row.get("channel")
			if not channel:
				frappe.throw(_("Channel is required on each channel row."))
			if channel not in CHANNELS:
				frappe.throw(_("Invalid channel {0}.").format(channel))
			if channel in seen_channels:
				frappe.throw(_("Channel {0} cannot be added more than once.").format(channel))
			seen_channels.add(channel)

	def _validate_channel_required_fields(self) -> None:
		"""Ensure each channel row contains its required account and template.

		Raises:
			frappe.ValidationError: If required fields are missing on a channel row.

		Side effects:
			None.
		"""
		child_meta = frappe.get_meta("Broadcast Channel")
		for row in self.channels:
			# A draft row may be half set up; launching checks it (check_ready_to_launch).
			if (row.get("status") or STATUS_DRAFT) == STATUS_DRAFT:
				continue
			channel = row.get("channel")
			required_fields = REQUIRED_CHANNEL_FIELDS.get(channel, ())
			for fieldname in required_fields:
				if not row.get(fieldname):
					label = child_meta.get_label(fieldname) or fieldname
					frappe.throw(_("{0} is required for channel {1}.").format(label, channel))

	def _validate_foreign_channel_fields(self) -> None:
		"""Ensure channel rows do not carry fields belonging to other channels.

		Raises:
			frappe.ValidationError: If a foreign-channel field is populated.

		Side effects:
			None.
		"""
		child_meta = frappe.get_meta("Broadcast Channel")
		for row in self.channels:
			current_channel = row.get("channel")
			for channel_type, fields in CHANNEL_SPECIFIC_FIELDS.items():
				if channel_type == current_channel:
					continue
				for fieldname in fields:
					val = row.get(fieldname)
					if val not in (None, "", 0, 0.0, "0"):
						label = child_meta.get_label(fieldname) or fieldname
						frappe.throw(
							_("Field {0} ({1}) is not allowed for channel {2}.").format(
								label, fieldname, current_channel
							)
						)

	def _validate_recipient_source(self) -> None:
		"""Ensure recipient list presence aligns with recipient source.

		Raises:
			frappe.ValidationError: If recipient_list is missing for 'Recipient List'
				or populated for 'Individual'.

		Side effects:
			None.
		"""
		meta = self.meta
		rl_label = meta.get_label("recipient_list") or "Recipient List"
		rs_label = meta.get_label("recipient_source") or "Recipient Source"

		if self.recipient_source == "Recipient List":
			if not self.recipient_list and not self.is_draft():
				frappe.throw(_("{0} is required when {1} is Recipient List.").format(rl_label, rs_label))
		elif self.recipient_source == "Individual":
			if self.recipient_list:
				frappe.throw(_("{0} must be empty when {1} is Individual.").format(rl_label, rs_label))

	def _validate_products(self) -> None:
		"""Ensure products child rows are only present when WhatsApp channel exists.

		Raises:
			frappe.ValidationError: If products exist without a WhatsApp channel row.

		Side effects:
			None.
		"""
		if self.products:
			has_whatsapp = any(row.get("channel") == CHANNEL_WHATSAPP for row in self.channels or [])
			if not has_whatsapp:
				p_label = self.meta.get_label("products") or "Products"
				frappe.throw(_("{0} are only allowed when a WhatsApp channel is present.").format(p_label))

	def _validate_record_source(self) -> None:
		"""Validate Reference Doctype and mapped field read permissions on Broadcast save."""
		from msuite_campaigns.broadcast.record_fields import (
			check_mapped_fields_readable,
			check_record_doctype,
			mapped_fields,
		)

		fields = mapped_fields(self)
		if not fields:
			return

		before = self.get_doc_before_save()
		changed = (
			not before
			or before.get("reference_doctype") != self.reference_doctype
			or mapped_fields(before) != fields
		)
		if changed or self.is_draft():
			check_record_doctype(self.reference_doctype)
		if changed:
			check_mapped_fields_readable(self)

	def _compile_template_variables(self) -> None:
		"""Write the Template Variables table into each channel row's `template_variables` JSON.

		Builds `{variable: {"type": "field", "value": fieldname}}` for rows filled from a
		field or a list column, read from the recipient's `recipient_data` at send time, and
		`{variable: {"type": "static", "value": text}}` for rows filled with fixed text,
		the same for every recipient. Both are shapes the channel senders read. Channel
		rows already launched keep their current JSON. Nothing changes when the table
		is empty.

		Raises:
			frappe.ValidationError: If a field row exists without a Reference Doctype, a
				row names a field that does not exist on it, or a fixed-text row has no text.

		Side effects:
			Sets `template_variables` on editable channel rows.
		"""
		if not self.template_variable_map:
			return

		field_rows = [v for v in self.template_variable_map if (v.fill_type or FILL_FIELD) == FILL_FIELD]
		if field_rows and not self.reference_doctype:
			frappe.throw(_("Set Reference Doctype to fill Template Variables from a field."))
		meta = frappe.get_meta(self.reference_doctype) if self.reference_doctype else None

		mapping: dict[str, dict[str, str]] = {}
		for var in self.template_variable_map:
			name = var.variable.strip()
			if (var.fill_type or FILL_FIELD) == FILL_FIXED:
				if not (var.value or "").strip():
					frappe.throw(_("Template Variables row {0}: enter the text for {1}.").format(var.idx, name))
				mapping[name] = {"type": "static", "value": var.value}
				continue
			if not var.field:
				frappe.throw(_("Template Variables row {0}: pick a field for {1}.").format(var.idx, name))
			if var.fill_type == FILL_COLUMN:
				mapping[name] = {"type": "field", "value": var.field}
				continue
			if var.field != "name" and not meta.has_field(var.field):
				frappe.throw(
					_("Template Variables row {0}: {1} has no field {2}.").format(
						var.idx, self.reference_doctype, var.field
					)
				)
			mapping[name] = {"type": "field", "value": var.field}

		compiled = frappe.as_json(mapping, indent=None)
		for row in self.channels or []:
			if row.status in (STATUS_DRAFT, STATUS_SCHEDULED, None):
				row.template_variables = compiled

	def _validate_schedule_mode(self) -> None:
		"""Validate schedule mode and channel row scheduled times.

		Rules:
		1. schedule_mode must be one of SCHEDULE_MODES.
		2. In 'Same for all channels' mode, channel rows cannot have scheduled_time set.
		3. In 'Per channel' mode, channel row scheduled_time cannot be in the past for
		   unlaunched (Draft/Scheduled) rows.

		Raises:
			frappe.ValidationError: If schedule_mode is invalid, if row times are set
				in Same mode, or if any row time is in the past in Per channel mode.

		Side effects:
			None.
		"""
		mode = self.schedule_mode or SCHEDULE_SAME
		if mode not in SCHEDULE_MODES:
			frappe.throw(_("Invalid schedule mode {0}.").format(mode))

		if mode == SCHEDULE_SAME:
			for row in self.channels or []:
				status = row.get("status") if isinstance(row, dict) else getattr(row, "status", None)
				if status not in (STATUS_DRAFT, STATUS_SCHEDULED, None):
					continue
				st = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
				if st:
					channel = row.get("channel") if isinstance(row, dict) else getattr(row, "channel", None)
					frappe.throw(
						_("Channel {0} cannot have a scheduled time when schedule mode is {1}.").format(
							channel, SCHEDULE_SAME
						)
					)
		elif mode == SCHEDULE_PER_CHANNEL:
			for row in self.channels or []:
				st = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
				status = row.get("status") if isinstance(row, dict) else getattr(row, "status", None)
				if st and status in (STATUS_DRAFT, STATUS_SCHEDULED, None):
					st_dt = to_site_datetime(st)
					if st_dt and st_dt < now_datetime():
						channel = row.get("channel") if isinstance(row, dict) else getattr(row, "channel", None)
						frappe.throw(
							_("Scheduled time for channel {0} cannot be in the past.").format(channel)
						)

	def _validate_scheduled_time(self) -> None:
		"""Ensure scheduled_time is not in the past when status is Scheduled.

		Raises:
			frappe.ValidationError: If status is Scheduled and scheduled_time is missing
				or earlier than the current time.

		Side effects:
			None.
		"""
		if self.status == STATUS_SCHEDULED:
			st_label = self.meta.get_label("scheduled_time") or "Scheduled Time"
			if not self.scheduled_time:
				frappe.throw(_("{0} is required when status is Scheduled.").format(st_label))
			st_dt = to_site_datetime(self.scheduled_time)
			if st_dt and st_dt < now_datetime():
				frappe.throw(_("{0} cannot be in the past.").format(st_label))

	def effective_time(self, row: dict | Document | None = None) -> datetime | None:
		"""Return the effective scheduled datetime for a channel row.

		In 'Same for all channels' mode, returns the parent Broadcast.scheduled_time.
		In 'Per channel' mode, returns the row's scheduled_time (None means send at launch).

		Args:
			row: Broadcast Channel child document or dict, or None.

		Returns:
			datetime | None: Effective scheduled time in site time zone, or None.

		Raises:
			None.

		Side effects:
			None.
		"""
		mode = self.schedule_mode or SCHEDULE_SAME
		if mode == SCHEDULE_PER_CHANNEL:
			if not row:
				return None
			val = row.get("scheduled_time") if isinstance(row, dict) else getattr(row, "scheduled_time", None)
			return to_site_datetime(val) if val else None

		return to_site_datetime(self.scheduled_time) if self.scheduled_time else None

	def channel_row(self, channel: str) -> "Document | None":
		"""Return the child row for the given channel, or None if absent.

		Args:
			channel: Channel identifier (e.g. 'WhatsApp', 'Email', 'SMS').

		Returns:
			BroadcastChannel row document matching the channel, or None.

		Raises:
			None.

		Side effects:
			None.
		"""
		for row in self.channels or []:
			if row.get("channel") == channel:
				return row
		return None

	def on_trash(self) -> None:
		"""Delete the recipients that are in no conversation; sent messages stay in the Inbox.

		Side effects:
			See `delete_unsent_recipients`.
		"""
		delete_unsent_recipients(self.name)


# How many recipients a launch warning names for each empty variable
NAMED_IN_WARNING = 5


def _empty_list(missing: dict[str, list[str]], total: int) -> str:
	"""Each variable and who it is empty for, as an HTML list; "" when there is none."""
	lines = "".join(
		"<li>{0} ({1})</li>".format(
			_("{0}: empty for {1} of {2} recipients").format(frappe.utils.escape_html(name), len(who), total),
			frappe.utils.escape_html(_named(who)),
		)
		for name, who in missing.items()
	)
	return f"<ul>{lines}</ul>" if lines else ""


def _named(who: list[str]) -> str:
	"""The first few recipients, and how many more: "a@x.com, b@y.com and 3 more"."""
	shown = ", ".join(who[:NAMED_IN_WARNING])
	rest = len(who) - NAMED_IN_WARNING
	return _("{0} and {1} more").format(shown, rest) if rest > 0 else shown
