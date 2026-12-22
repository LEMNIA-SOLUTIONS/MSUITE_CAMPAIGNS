"""
Campaign composer REST surface.

Thin wrapper around `frappe.client` and the existing `campaign.runner`
RPCs. The Vue SPA at `/campaign?name=<X>` reads through here so it
doesn't need to talk to the doctype directly. Mirrors the
`ads.api.v1.composer` shape so the two composers feel consistent on
the wire.

Endpoints:
  • get_campaign(name="")     — load full state + counts of children
  • save_campaign(name, payload) — patch the umbrella doctype
  • check_campaign_name(name, exclude) — is this campaign name already taken?
  • list_channels(campaign)   — Social Posts + Ad Campaigns + Bulk WA
                                rows linked to this Campaign, with status
"""

from __future__ import annotations

import json

import frappe
from frappe import _
from frappe.model import get_permitted_fields
from frappe.utils import cint

from msuite_campaigns.campaign.doctype.marketing_campaign.marketing_campaign import campaign_name_exists
from msuite_core.utils.pagination import clamp_page_length

_DEFAULT_LIST_LIMIT = 50
_CAMPAIGN_LIST_DEFAULT_LIMIT = 100
_CAMPAIGN_DEFAULT_FIELDS = (
	"name",
	"campaign_name",
	"status",
	"objective",
	"start_date",
	"end_date",
	"budget",
	"spent",
	"modified",
)


def _validate_campaign_query_access(
	fields: list | None = None,
	filters: list | dict | None = None,
) -> None:
	"""Refuse caller-chosen fields or filter fields the session user cannot read.

	Args:
		fields: Optional parsed ``fields`` list from the caller.
		filters: Optional parsed ``filters`` list or dict from the caller.

	Returns:
		None.

	Raises:
		frappe.PermissionError: If any requested field or filter references a
			field or DocType the session user is not permitted to read.
		frappe.ValidationError: If ``fields`` or ``filters`` has an invalid shape.

	Side effects:
		None.
	"""
	permitted_fields = set(get_permitted_fields("Marketing Campaign", permission_type="read"))

	if fields is not None:
		if not isinstance(fields, list):
			frappe.throw(_("fields must be a JSON list"), frappe.ValidationError)
		for field in fields:
			if not isinstance(field, str) or not field.strip():
				frappe.throw(_("Invalid field in fields list"), frappe.ValidationError)
			if field == "*":
				continue
			if field not in permitted_fields:
				frappe.throw(
					_("No read permission for field {0} on Marketing Campaign").format(field),
					frappe.PermissionError,
				)

	if not filters:
		return

	if isinstance(filters, dict):
		for fieldname in filters:
			if not isinstance(fieldname, str) or fieldname not in permitted_fields:
				frappe.throw(
					_("No read permission for filter field {0} on Marketing Campaign").format(fieldname),
					frappe.PermissionError,
				)
		return

	if not isinstance(filters, list):
		frappe.throw(_("filters must be a JSON list or object"), frappe.ValidationError)

	for condition in filters:
		if isinstance(condition, (list, tuple)) and len(condition) == 3:
			fieldname = condition[0]
			if not isinstance(fieldname, str) or fieldname not in permitted_fields:
				frappe.throw(
					_("No read permission for filter field {0} on Marketing Campaign").format(fieldname),
					frappe.PermissionError,
				)
		elif isinstance(condition, (list, tuple)) and len(condition) == 4:
			target_doctype, fieldname = condition[0], condition[1]
			if target_doctype == "Marketing Campaign":
				if not isinstance(fieldname, str) or fieldname not in permitted_fields:
					frappe.throw(
						_("No read permission for filter field {0} on Marketing Campaign").format(fieldname),
						frappe.PermissionError,
					)
			else:
				if (
					not isinstance(target_doctype, str)
					or not frappe.db.exists("DocType", target_doctype)
					or not frappe.has_permission(target_doctype, "read")
				):
					frappe.throw(_("No read permission for {0}").format(target_doctype), frappe.PermissionError)
				target_permitted = set(
					get_permitted_fields(
						target_doctype,
						parenttype="Marketing Campaign",
						permission_type="read",
					)
				)
				if not isinstance(fieldname, str) or fieldname not in target_permitted:
					frappe.throw(
						_("No read permission for filter field {0} on {1}").format(fieldname, target_doctype),
						frappe.PermissionError,
					)
		else:
			frappe.throw(_("Invalid filter condition"), frappe.ValidationError)


def _can_list(doctype: str) -> bool:
	"""Return True when ``doctype`` is installed and the session user may read it (DocType level).

	Parameters:
		doctype (str): DocType name.

	Returns:
		bool: Whether a permission-aware list of that DocType may be attempted.
	"""
	return bool(frappe.db.exists("DocType", doctype)) and frappe.has_permission(doctype, "read")

# ── Load + save ─────────────────────────────────────────────────────────


@frappe.whitelist()
def get_campaign(name: str = "") -> dict:
	"""Hydrated state for the composer. Returns a blank skeleton when
	`name` is empty so the new-campaign flow has the same shape as
	editing an existing one.
	"""
	if not name:
		return _blank_state()
	if not frappe.has_permission("Marketing Campaign", "read", doc=name):
		frappe.throw(_("No read permission for Marketing Campaign {0}").format(name), frappe.PermissionError)
	doc = frappe.get_doc("Marketing Campaign", name)
	return _serialize(doc)


@frappe.whitelist(methods=["POST"])
def save_campaign(name: str = "", payload: str = "") -> dict:
	"""Insert (name="") or patch an existing Campaign. The Vue composer
	sends only the fields it owns; everything else stays untouched.
	"""
	data = json.loads(payload or "{}")
	if not name:
		if not frappe.has_permission("Marketing Campaign", "create"):
			frappe.throw(_("No create permission for Marketing Campaign"), frappe.PermissionError)
		# New campaign — create as Draft by default.
		doc = frappe.new_doc("Marketing Campaign")
		doc.status = "Draft"
	else:
		if not frappe.has_permission("Marketing Campaign", "write", doc=name):
			frappe.throw(
				_("No write permission for Marketing Campaign {0}").format(name), frappe.PermissionError
			)
		doc = frappe.get_doc("Marketing Campaign", name)

	for fld in _EDITABLE_FIELDS:
		if fld in data:
			setattr(doc, fld, data[fld])

	if not name:
		doc.insert()
	else:
		doc.save()
	return _serialize(doc)


@frappe.whitelist()
def check_campaign_name(name: str = "", exclude: str = "") -> dict:
	"""Tell the composer whether a campaign name is already taken, so the
	drawer can warn before the user submits. Same trimmed, case-insensitive
	rule that `save_campaign` enforces, which stays the final guard.

	Args:
		name: Campaign name typed by the user.
		exclude: Optional Marketing Campaign id to ignore (the campaign being renamed).

	Returns:
		dict: `{"exists": bool}`; False for an empty or whitespace-only name.

	Raises:
		frappe.PermissionError: If the user cannot read Marketing Campaign.
	"""
	if not frappe.has_permission("Marketing Campaign", "read"):
		frappe.throw(_("No read permission for Marketing Campaign"), frappe.PermissionError)
	return {"exists": campaign_name_exists(name, exclude_name=exclude or None)}


# ── Children ────────────────────────────────────────────────────────────


@frappe.whitelist()
def list_channels(campaign: str = "") -> dict:
	"""Children linked to this Campaign, grouped by channel type.

	WhatsApp children come from Broadcast rows with campaign = <campaign>
	that have a WhatsApp Broadcast Channel row, respecting the caller's read
	permission. Legacy Bulk WhatsApp Message rows are also included when the old
	doctype exists (additive, deduplicated against migrated Broadcasts).

	Args:
		campaign: Name of the Marketing Campaign.

	Returns:
		dict: Grouped children dictionary:
		  {
		    "social":   [{name, title, status, platform_count, scheduled_at}],
		    "ads":      [{name, ad_campaign_name, status, platform, objective}],
		    "whatsapp": [{name, title, status, scheduled_at, recipients_count, recipient_count, is_paused}]
		  }

	Raises:
		frappe.PermissionError: If caller lacks read permission on the Marketing Campaign.

	Side effects:
		None (read-only query).
	"""
	if not campaign:
		return {"social": [], "ads": [], "whatsapp": [], "ai_call": []}

	if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
		frappe.throw(
			_("No read permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
		)

	# Social Posts — one Social Post per platform push. The
	# user-visible label is the `title` field (Social Post's
	# `title_field`); we ship it as `title` and the SPA falls back to
	# `name` for unsaved rows.
	social = []
	if _can_list("Social Post"):
		social = frappe.get_list(
			"Social Post",
			filters={"campaign": campaign},
			# `is_paused` powers the SPA's hasPausableChildren /
			# hasResumableChildren getters so the Pause / Resume buttons
			# surface based on real per-child state, not just Ad status.
			fields=["name", "title", "status", "scheduled_at", "is_paused"],
			order_by="creation desc",
			limit=_DEFAULT_LIST_LIMIT,
		)
		# Enrich each Social Post with the per-account post rollup so
		# the Campaign mission-control page can show counts + clickable
		# URLs without a per-row round-trip.
		social_names = [row["name"] for row in social]
		all_posts = []
		if social_names:
			all_posts = frappe.get_all(
				"Social Post Destination",
				filters={"parent": ["in", social_names], "parenttype": "Social Post"},
				fields=[
					"parent",
					"idx",
					"platform",
					"social_account",
					"status",
					"platform_post_id",
					"platform_post_url",
					"failure_reason",
				],
				order_by="idx asc",
			)

		account_names = list({p.social_account for p in all_posts if p.social_account})
		handle_by_name = {}
		if account_names and frappe.has_permission("Social Account", "read"):
			handle_by_name = {
				r.name: (r.account_name or r.name)
				for r in frappe.get_list(
					"Social Account",
					filters={"name": ["in", account_names]},
					fields=["name", "account_name"],
				)
			}

		posts_by_campaign = {}
		for p in all_posts:
			parent = p.parent
			if parent not in posts_by_campaign:
				posts_by_campaign[parent] = []
			posts_by_campaign[parent].append(p)

		for row in social:
			posts = posts_by_campaign.get(row["name"], [])
			row["platform_count"] = len(posts)
			row["post_summary"] = {
				"total": len(posts),
				"published": sum(1 for p in posts if p.status == "Published"),
				"scheduled": sum(1 for p in posts if p.status == "Scheduled"),
				"publishing": sum(1 for p in posts if p.status == "Publishing"),
				"failed": sum(1 for p in posts if p.status == "Failed"),
				"draft": sum(1 for p in posts if p.status == "Draft"),
			}
			row["posts"] = [
				{
					"idx": p.idx,
					"platform": p.platform,
					"account": p.social_account,
					"account_label": handle_by_name.get(p.social_account, p.social_account),
					"status": p.status,
					"platform_post_id": p.platform_post_id or "",
					"platform_post_url": p.platform_post_url or "",
					"failure_reason": (p.failure_reason or "")[:200],
				}
				for p in posts
			]

	# Ad Campaigns — one per Meta/Google launch.
	ads = []
	if _can_list("Ad Campaign"):
		ads = frappe.get_list(
			"Ad Campaign",
			filters={"campaign": campaign},
			fields=["name", "campaign_name", "status", "platform", "objective", "platform_campaign_id"],
			order_by="creation desc",
			limit=_DEFAULT_LIST_LIMIT,
		)

	# Broadcasts — Broadcast rows with campaign = campaign and any permitted
	# messaging channel (WhatsApp / Email / SMS), plus legacy Bulk WhatsApp Message
	# rows when the doctype exists (additive, deduplicated).
	whatsapp = []
	seen_broadcast_names = set()

	from msuite_campaigns.broadcast.constants import CHANNELS
	from msuite_campaigns.broadcast.permissions import permitted_channels
	from msuite_campaigns.broadcast.planned_counts import (
		fetch_recipient_list_counts,
		planned_recipient_count,
	)

	user_channels = permitted_channels(frappe.session.user)
	has_wa_perm = "WhatsApp" in user_channels
	allowed_broadcast_channels = [ch for ch in CHANNELS if ch in user_channels]

	# 1. New Broadcasts
	if frappe.db.exists("DocType", "Broadcast") and allowed_broadcast_channels:
		if frappe.has_permission("Broadcast", "read"):
			candidate_bcs = frappe.get_list(
				"Broadcast",
				filters={"campaign": campaign},
				fields=[
					"name",
					"title",
					"status",
					"scheduled_time",
					"total_recipients",
					"recipient_source",
					"recipient_list",
					"creation",
				],
				order_by="creation desc",
				limit=50,
			)
			if candidate_bcs:
				list_counts = fetch_recipient_list_counts(candidate_bcs)
				bc_names = [b["name"] for b in candidate_bcs]
				bc_channel_rows = {}
				if frappe.db.exists("DocType", "Broadcast Channel"):
					rows = frappe.get_all(
						"Broadcast Channel",
						filters={"parent": ["in", bc_names], "channel": ["in", allowed_broadcast_channels]},
						fields=["parent", "channel", "status", "recipient_count"],
					)
					for r in rows:
						# Keep one row per Broadcast; prefer WhatsApp if multi-channel for parity.
						if r["parent"] not in bc_channel_rows or r.get("channel") == "WhatsApp":
							bc_channel_rows[r["parent"]] = r
				else:
					for name in bc_names:
						bc_channel_rows[name] = {"parent": name, "status": "Draft", "recipient_count": 0}

				for b in candidate_bcs:
					b_name = b["name"]
					if b_name not in bc_channel_rows:
						continue

					ch_row = bc_channel_rows[b_name]
					rec_count = planned_recipient_count(b, ch_row, list_counts=list_counts) or b.get("total_recipients") or 0
					ch_status = ch_row.get("status") or "Draft"
					is_paused = 1 if ch_status == "Paused" else 0

					whatsapp.append(
						{
							"name": b_name,
							"title": b.get("title") or "",
							"status": ch_status,
							"scheduled_at": _iso(b.get("scheduled_time")),
							"recipients_count": rec_count,
							"recipient_count": rec_count,
							"is_paused": is_paused,
						}
					)
					seen_broadcast_names.add(b_name)

	# 2. Legacy Bulk WhatsApp Message (additive, avoid duplicates)
	if has_wa_perm and _can_list("Bulk WhatsApp Message"):
		from msuite_campaigns.broadcast.legacy import resolve

		wa_meta = frappe.get_meta("Bulk WhatsApp Message")
		schedule_field = (
			"scheduled_time"
			if wa_meta.has_field("scheduled_time")
			else ("scheduled_at" if wa_meta.has_field("scheduled_at") else None)
		)
		wa_fields = ["name", "status", "recipient_count"]
		if wa_meta.has_field("title"):
			wa_fields.append("title")
		if schedule_field:
			wa_fields.append(schedule_field)
		if wa_meta.has_field("is_paused"):
			wa_fields.append("is_paused")

		blasts = frappe.get_list(
			"Bulk WhatsApp Message",
			filters={"campaign": campaign},
			fields=wa_fields,
			order_by="creation desc",
			limit=_DEFAULT_LIST_LIMIT,
		)
		for wa in blasts:
			wa_name = wa.get("name")
			resolved_bc = resolve("Bulk WhatsApp Message", wa_name)
			if resolved_bc:
				# If already shown as a Broadcast, skip to avoid duplicate
				if resolved_bc in seen_broadcast_names:
					continue

				# If resolved to a Broadcast not yet loaded in candidate_bcs, load it as Broadcast if readable
				if frappe.db.exists("Broadcast", resolved_bc):
					if frappe.has_permission("Broadcast", "read", doc=resolved_bc):
						has_wa_channel = True
						ch_row = None
						if frappe.db.exists("DocType", "Broadcast Channel"):
							ch_row = frappe.db.get_value(
								"Broadcast Channel",
								{"parent": resolved_bc, "channel": "WhatsApp"},
								["status", "recipient_count"],
								as_dict=True,
							)
							has_wa_channel = bool(ch_row)

						if has_wa_channel:
							bc_doc = frappe.db.get_value(
								"Broadcast",
								resolved_bc,
								["name", "title", "status", "scheduled_time", "total_recipients"],
								as_dict=True,
							)
							if bc_doc:
								rec_count = (ch_row.get("recipient_count") if ch_row else None) or bc_doc.get("total_recipients") or 0
								ch_status = (ch_row.get("status") if ch_row else None) or "Draft"
								is_paused = 1 if ch_status == "Paused" else 0
								whatsapp.append(
									{
										"name": resolved_bc,
										"title": bc_doc.get("title") or "",
										"status": ch_status,
										"scheduled_at": _iso(bc_doc.get("scheduled_time")),
										"recipients_count": rec_count,
										"recipient_count": rec_count,
										"is_paused": is_paused,
									}
								)
								seen_broadcast_names.add(resolved_bc)
				# Migrated blast must never fall through to legacy row, even if unreadable
				continue

			# Unmigrated legacy blast
			whatsapp.append(
				{
					"name": wa_name,
					"title": wa.get("title") or "",
					"status": wa.get("status") or "Draft",
					"scheduled_at": _iso(wa.get(schedule_field)) if schedule_field else "",
					"recipients_count": wa.get("recipient_count") or 0,
					"recipient_count": wa.get("recipient_count") or 0,
					"is_paused": int(wa.get("is_paused") or 0),
				}
			)

	return {"social": social, "ads": ads, "whatsapp": whatsapp, "ai_call": _ai_call_rows(campaign)}


def _ai_call_rows(campaign: str) -> list[dict]:
	"""AI call broadcasts in this campaign, from the channel's own adapter (ai_calling), so
	this module never reads that app's doctypes. Empty when AI Calling is not installed."""
	from msuite_campaigns.campaign.services.relationships import get_adapters

	adapter = get_adapters().get("ai_call")
	if not adapter:
		return []
	return [
		{
			"name": r.get("name"),
			"title": r.get("title") or "",
			"status": r.get("status") or "Draft",
			"recipients_count": r.get("recipients") or 0,
			"ready": bool(r.get("ready")),
			"reason": r.get("reason") or "",
		}
		for r in adapter["preview"](campaign)
	]


@frappe.whitelist()
def list_whatsapp_blasts(campaign: str = "", search: str = "", limit: int = 50) -> dict:
	"""List Bulk WhatsApp Message rows the marketer can link to this Campaign.

	Args:
		campaign: Optional Marketing Campaign name. When given, caller must hold
			read permission on that campaign.
		search: Optional title substring filter.
		limit: Requested page size, clamped via ``clamp_page_length``.

	Returns:
		dict: ``{"current": [<name>, ...], "rows": [...]}`` where ``linked_to``
			names any other campaign already linked to the blast.

	Raises:
		frappe.PermissionError: If caller lacks read permission on the supplied
			Marketing Campaign or on Bulk WhatsApp Message.

	Side effects:
		None (read-only query).
	"""
	if campaign:
		if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
			frappe.throw(
				_("No read permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
			)

	if not frappe.db.exists("DocType", "Bulk WhatsApp Message"):
		return {"current": [], "rows": []}

	if not campaign:
		frappe.has_permission("Bulk WhatsApp Message", "read", throw=True)

	meta = frappe.get_meta("Bulk WhatsApp Message")

	# Some app variants name the schedule field `scheduled_time` (current),
	# others `scheduled_at` (legacy value). Pick whichever exists.
	schedule_field = (
		"scheduled_time"
		if meta.has_field("scheduled_time")
		else ("scheduled_at" if meta.has_field("scheduled_at") else None)
	)
	has_recipient_count = meta.has_field("recipient_count")

	fields = ["name", "title", "status", "modified", "campaign"]
	if has_recipient_count:
		fields.append("recipient_count")
	if schedule_field:
		fields.append(schedule_field)

	filters: dict = {}
	if search:
		# Match on title OR name — marketers usually remember the title
		# ("Summer launch blast"), not the auto-id.
		filters = {"title": ["like", f"%{search}%"]}

	raw = frappe.get_list(
		"Bulk WhatsApp Message",
		filters=filters,
		fields=fields,
		order_by="modified desc",
		limit=clamp_page_length(limit, _DEFAULT_LIST_LIMIT),
	)

	rows = []
	current = []
	for r in raw:
		if campaign and r.get("campaign") == campaign:
			current.append(r.get("name"))
		rows.append(
			{
				"name": r.get("name") or "",
				"title": r.get("title") or "",
				"status": r.get("status") or "Draft",
				"recipient_count": r.get("recipient_count") or 0,
				"scheduled": _iso(r.get(schedule_field)) if schedule_field else "",
				# `linked_to` is the *other* campaign's name when this blast
				# is already linked elsewhere. Self-link is empty — the SPA
				# marks it via `current` instead.
				"linked_to": (r.get("campaign") or "") if r.get("campaign") != campaign else "",
			}
		)

	return {"current": current, "rows": rows}


@frappe.whitelist()
def list_broadcasts_for_campaign(campaign: str = "", search: str = "", limit: int = 50) -> dict:
	"""List Broadcast rows that can be linked to a Marketing Campaign.

	Mirrors `list_whatsapp_blasts` output shape:
	  {
	    "current": [<name>, ...],   # broadcasts already linked to this Campaign
	    "rows": [
	      {name, title, status, recipient_count, scheduled, linked_to}
	    ]
	  }

	Args:
		campaign: Optional name of the Marketing Campaign.
		search: Optional search term matching on Broadcast title.
		limit: Maximum number of rows to return (default 50).

	Returns:
		dict: Pick feed containing 'current' list and 'rows' list.

	Raises:
		frappe.PermissionError: If user lacks read permission on Marketing Campaign or Broadcast.

	Side effects:
		None.
	"""
	if campaign:
		if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
			frappe.throw(
				_("No read permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
			)

	if not frappe.db.exists("DocType", "Broadcast"):
		return {"current": [], "rows": []}

	if not frappe.has_permission("Broadcast", "read"):
		frappe.throw(_("No read permission for Broadcast"), frappe.PermissionError)

	current = []
	if campaign:
		current = frappe.get_list("Broadcast", filters={"campaign": campaign}, pluck="name")

	filters: dict = {}
	if search:
		filters = {"title": ["like", f"%{search}%"]}

	raw = frappe.get_list(
		"Broadcast",
		filters=filters,
		fields=["name", "title", "status", "scheduled_time", "total_recipients", "campaign", "modified"],
		order_by="modified desc",
		limit=int(limit or 50),
	)

	rows = []
	for r in raw:
		rows.append(
			{
				"name": r.get("name") or "",
				"title": r.get("title") or "",
				"status": r.get("status") or "Draft",
				"recipient_count": r.get("total_recipients") or 0,
				"scheduled": _iso(r.get("scheduled_time")),
				"linked_to": (r.get("campaign") or "") if r.get("campaign") != campaign else "",
			}
		)

	return {"current": current, "rows": rows}


@frappe.whitelist(methods=["POST"])
def link_broadcast(campaign: str, broadcast: str) -> dict:
	"""Link an existing Broadcast to a Marketing Campaign.

	Sets the broadcast's own `campaign` field (1:N relationship).

	Args:
		campaign: Name of the Marketing Campaign.
		broadcast: Name of the Broadcast.

	Returns:
		dict: {"status": "success", "broadcast": broadcast, "campaign": campaign}

	Raises:
		frappe.DoesNotExistError: If campaign or broadcast does not exist.
		frappe.PermissionError: If user lacks write permission on Marketing Campaign or Broadcast.

	Side effects:
		Updates Broadcast.campaign in the database and commits.
	"""
	if not frappe.db.exists("Marketing Campaign", campaign):
		frappe.throw(_("Marketing Campaign {0} not found.").format(campaign), frappe.DoesNotExistError)
	if not frappe.db.exists("Broadcast", broadcast):
		frappe.throw(_("Broadcast {0} not found.").format(broadcast), frappe.DoesNotExistError)

	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(
			_("No write permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
		)
	frappe.has_permission("Broadcast", "write", doc=broadcast, throw=True)

	frappe.db.set_value("Broadcast", broadcast, "campaign", campaign, update_modified=True)
	frappe.db.commit()
	return {"status": "success", "broadcast": broadcast, "campaign": campaign}


@frappe.whitelist(methods=["POST"])
def unlink_broadcast(broadcast: str) -> dict:
	"""Detach a Broadcast from whichever Marketing Campaign it is currently linked to.

	Args:
		broadcast: Name of the Broadcast.

	Returns:
		dict: {"status": "success", "broadcast": broadcast}

	Raises:
		frappe.DoesNotExistError: If broadcast does not exist.
		frappe.PermissionError: If user lacks write permission on Broadcast.

	Side effects:
		Clears Broadcast.campaign in the database and commits.
	"""
	if not frappe.db.exists("Broadcast", broadcast):
		frappe.throw(_("Broadcast {0} not found.").format(broadcast), frappe.DoesNotExistError)

	frappe.has_permission("Broadcast", "write", doc=broadcast, throw=True)

	frappe.db.set_value("Broadcast", broadcast, "campaign", "", update_modified=True)
	frappe.db.commit()
	return {"status": "success", "broadcast": broadcast}


@frappe.whitelist(methods=["POST"])
def link_whatsapp_blast(campaign: str, blast: str) -> dict:
	"""Link an existing Bulk WhatsApp Message to this Campaign — sets
	the broadcast's own `campaign` field (the real, 1:N relationship).
	A blast can only belong to one Campaign at a time; re-linking moves
	it.
	"""
	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(
			_("No write permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
		)
	if not frappe.db.exists("DocType", "Bulk WhatsApp Message"):
		frappe.throw(_("DocType Bulk WhatsApp Message not found"), frappe.DoesNotExistError)
	if not frappe.has_permission("Bulk WhatsApp Message", "write", doc=blast):
		frappe.throw(
			_("No write permission for Bulk WhatsApp Message {0}").format(blast), frappe.PermissionError
		)

	frappe.db.set_value("Bulk WhatsApp Message", blast, "campaign", campaign, update_modified=True)
	frappe.db.commit()
	return {"status": "success", "blast": blast, "campaign": campaign}


@frappe.whitelist(methods=["POST"])
def unlink_whatsapp_blast(blast: str) -> dict:
	"""Detach a Bulk WhatsApp Message from whichever Campaign it's
	currently linked to."""
	if not frappe.db.exists("DocType", "Bulk WhatsApp Message"):
		frappe.throw(_("DocType Bulk WhatsApp Message not found"), frappe.DoesNotExistError)
	if not frappe.has_permission("Bulk WhatsApp Message", "write", doc=blast):
		frappe.throw(
			_("No write permission for Bulk WhatsApp Message {0}").format(blast), frappe.PermissionError
		)

	frappe.db.set_value("Bulk WhatsApp Message", blast, "campaign", "", update_modified=True)
	frappe.db.commit()
	return {"status": "success", "blast": blast}


def _iso(v) -> str:
	"""Datetime → ISO string, blank when unset."""
	if not v:
		return ""
	if hasattr(v, "isoformat"):
		return v.isoformat()
	return str(v)


# ── Helpers ─────────────────────────────────────────────────────────────


# Fields the composer is allowed to write. Mirrors the Overview-tab
# field order in `campaign.json` so we don't accidentally expose
# read-only computed fields (spent, next_run_at, parent_recurring).
_EDITABLE_FIELDS = (
	"campaign_name",
	"objective",
	"goal",
	# `status` flips via the Hero's Activate / Cancel buttons —
	# accepted here so the composer doesn't bounce to Desk just for
	# a single-field state change.
	"status",
	"start_date",
	"end_date",
	"budget",
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_term",
	"first_comment_template",
	"recurrence_pattern",
	"recurrence_interval",
	"recurrence_end_at",
	# `whatsapp_blast` deliberately excluded — it's the deprecated
	# single-Link field (read-only on the doctype now). WhatsApp
	# broadcasts are linked via `link_whatsapp_blast` /
	# `unlink_whatsapp_blast`, which set `Bulk WhatsApp Message
	# .campaign` directly (1:N).
)


def _blank_state() -> dict:
	"""Defaults for a never-saved Campaign — matches `Campaign` defaults
	so the Vue form binds cleanly on mount."""
	return {
		"name": "",
		"campaign_name": "",
		"objective": "",
		"goal": "",
		"status": "Draft",
		"start_date": "",
		"end_date": "",
		"budget": 0,
		"spent": 0,
		"utm_source": "",
		"utm_medium": "social",
		"utm_campaign": "",
		"utm_term": "",
		"first_comment_template": "",
		"recurrence_pattern": "",
		"recurrence_interval": 1,
		"recurrence_end_at": "",
		"next_run_at": "",
		"parent_recurring_campaign": "",
		"whatsapp_blast": "",
	}


def _serialize(doc) -> dict:
	"""Doc → plain dict shape the SPA reads. Coerces dates to ISO so
	the Vue datetime-local inputs round-trip cleanly."""
	out = {fld: doc.get(fld) for fld in _EDITABLE_FIELDS}
	out["name"] = doc.name
	out["status"] = doc.status
	out["spent"] = doc.spent or 0
	out["next_run_at"] = doc.next_run_at.isoformat() if doc.next_run_at else ""
	out["parent_recurring_campaign"] = doc.parent_recurring_campaign or ""
	# Legacy, read-only display value — not in _EDITABLE_FIELDS (see
	# comment there), but kept in the response shape so it matches
	# `_blank_state()` and any SPA code still reading it defensively.
	out["whatsapp_blast"] = doc.whatsapp_blast or ""
	# Stringify any date / datetime values
	for k in ("start_date", "end_date", "recurrence_end_at"):
		v = out.get(k)
		if hasattr(v, "isoformat"):
			out[k] = v.isoformat()
		elif v is None:
			out[k] = ""
	return out


def _check_child_permissions(
	doctype: str,
	names: list[str],
	ptype: str,
	*,
	check_create: bool = False,
) -> None:
	"""Verify ``ptype`` (and optionally ``create``) permission for every record in ``names``."""
	for doc_name in names:
		frappe.has_permission(doctype, ptype, doc=doc_name, throw=True)
		if check_create:
			frappe.has_permission(doctype, "create", throw=True)


def _check_duplicate_permissions(name: str, duplicate_children: int) -> None:
	"""Verify read/create permissions on the campaign and all child assets before cloning."""
	frappe.has_permission("Marketing Campaign", "read", doc=name, throw=True)
	frappe.has_permission("Marketing Campaign", "create", throw=True)

	if not int(duplicate_children):
		return

	if frappe.db.exists("DocType", "Social Post"):
		social_posts = frappe.get_all("Social Post", filters={"campaign": name}, pluck="name")
		_check_child_permissions("Social Post", social_posts, "read", check_create=True)

	if frappe.db.exists("DocType", "Ad Campaign"):
		ad_campaigns = frappe.get_all("Ad Campaign", filters={"campaign": name}, pluck="name")
		_check_child_permissions("Ad Campaign", ad_campaigns, "read", check_create=True)
		if ad_campaigns and frappe.db.exists("DocType", "Ad Set"):
			ad_sets = frappe.get_all("Ad Set", filters={"ad_campaign": ["in", ad_campaigns]}, pluck="name")
			_check_child_permissions("Ad Set", ad_sets, "read", check_create=True)
			if ad_sets and frappe.db.exists("DocType", "Ad"):
				ads = frappe.get_all("Ad", filters={"ad_set": ["in", ad_sets]}, pluck="name")
				_check_child_permissions("Ad", ads, "read", check_create=True)

	old_blasts: list[str] = []
	if frappe.db.exists("DocType", "Bulk WhatsApp Message"):
		old_blasts = frappe.get_all("Bulk WhatsApp Message", filters={"campaign": name}, pluck="name")
		_check_child_permissions("Bulk WhatsApp Message", old_blasts, "read", check_create=True)

	if frappe.db.exists("DocType", "Email Campaign"):
		email_campaigns = frappe.get_all("Email Campaign", filters={"campaign_name": name}, pluck="name")
		_check_child_permissions("Email Campaign", email_campaigns, "read", check_create=True)

	if frappe.db.exists("DocType", "Broadcast"):
		old_blasts_set = set(old_blasts)
		broadcasts = frappe.get_all(
			"Broadcast",
			filters={"campaign": name},
			fields=["name", "legacy_doctype", "legacy_name"],
		)
		broadcast_names = [
			b.name
			for b in broadcasts
			if not (b.legacy_doctype == "Bulk WhatsApp Message" and b.legacy_name in old_blasts_set)
		]
		_check_child_permissions("Broadcast", broadcast_names, "read", check_create=True)


def _check_ad_descendant_delete_permissions(ad_campaigns: list[str]) -> None:
	"""Verify delete permission on the Ad Sets and Ads that an Ad Campaign delete removes."""
	if not frappe.db.exists("DocType", "Ad Set"):
		return
	ad_sets = frappe.get_all("Ad Set", filters={"ad_campaign": ["in", ad_campaigns]}, pluck="name")
	_check_child_permissions("Ad Set", ad_sets, "delete")
	if ad_sets and frappe.db.exists("DocType", "Ad"):
		ads = frappe.get_all("Ad", filters={"ad_set": ["in", ad_sets]}, pluck="name")
		_check_child_permissions("Ad", ads, "delete")


def _check_delete_permissions(name: str, cascade: int) -> None:
	"""Verify delete permissions on the campaign and, when cascading, all child assets."""
	frappe.has_permission("Marketing Campaign", "delete", doc=name, throw=True)
	if not int(cascade):
		return

	child_specs = (
		("Social Post", "campaign"),
		("Ad Campaign", "campaign"),
		("Bulk WhatsApp Message", "campaign"),
		("Email Campaign", "campaign_name"),
		("Broadcast", "campaign"),
	)
	for doctype, campaign_field in child_specs:
		if frappe.db.exists("DocType", doctype):
			names = frappe.get_all(doctype, filters={campaign_field: name}, pluck="name")
			_check_child_permissions(doctype, names, "delete")
			if doctype == "Ad Campaign" and names:
				# AdCampaign.on_trash deletes its Ad Sets and Ads with ignore_permissions.
				_check_ad_descendant_delete_permissions(names)


@frappe.whitelist(methods=["POST"])
def duplicate_campaign(name: str, duplicate_children: int = 0) -> dict:
	"""Duplicate a Marketing Campaign.

	If duplicate_children is 1, also duplicates associated child campaigns (Social,
	Ads, WhatsApp blasts, and Broadcasts). Migrated WhatsApp broadcasts whose legacy
	blasts are duplicated in the same call are skipped to prevent duplicate blasts.

	Args:
		name: The name of the Marketing Campaign to duplicate.
		duplicate_children: If 1, duplicate child campaigns and blasts; if 0, duplicate only the campaign document.

	Returns:
		dict: Serialized dictionary of the newly created Marketing Campaign.

	Raises:
		frappe.PermissionError: If the user lacks read/create permission on the campaign or any child asset.

	Side effects:
		Inserts cloned Marketing Campaign and child documents into the database,
		commits the database transaction (frappe.db.commit).
	"""
	_check_duplicate_permissions(name, duplicate_children)

	# 1. Copy the Marketing Campaign doc
	from msuite_campaigns.campaign.doctype.marketing_campaign.marketing_campaign import (
		make_unique_campaign_name,
	)

	old_mc = frappe.get_doc("Marketing Campaign", name)
	new_mc = frappe.copy_doc(old_mc)
	new_mc.campaign_name = make_unique_campaign_name(f"{old_mc.campaign_name} (Copy)")
	new_mc.status = "Draft"
	new_mc.spent = 0
	new_mc.next_run_at = None
	new_mc.parent_recurring_campaign = ""
	new_mc.whatsapp_blast = ""  # reset WhatsApp blast link first, we will set it if we duplicate it
	new_mc.flags.keep_legacy_objective = True  # a copy of a Traffic/Sales campaign keeps its objective
	new_mc.insert()

	# 2. Duplicate child records if requested
	if int(duplicate_children):
		# A. Duplicate Social Posts
		if frappe.db.exists("DocType", "Social Post"):
			social_posts = frappe.get_all("Social Post", filters={"campaign": name}, pluck="name")
			for sc_name in social_posts:
				old_sc = frappe.get_doc("Social Post", sc_name)
				new_sc = frappe.copy_doc(old_sc)
				new_sc.campaign = new_mc.name
				new_sc.status = "Draft"
				# Reset post fields
				for p in getattr(new_sc, "posts", []):
					p.status = "Draft"
					p.platform_post_id = ""
					p.platform_post_url = ""
					p.failure_reason = ""
				new_sc.insert()

		# Helper to deep-clone configuration docs so duplicate does not share mutable config with original
		def _clone_config_link(doc, fieldname: str, doctype: str) -> None:
			old_name = getattr(doc, fieldname, None)
			if old_name and frappe.db.exists(doctype, old_name):
				old_cfg = frappe.get_doc(doctype, old_name)
				new_cfg = frappe.copy_doc(old_cfg)
				new_cfg.insert(ignore_permissions=True)
				setattr(doc, fieldname, new_cfg.name)

		# B. Duplicate Ad Campaigns
		if frappe.db.exists("DocType", "Ad Campaign"):
			ad_campaigns = frappe.get_all("Ad Campaign", filters={"campaign": name}, pluck="name")
			for ac_name in ad_campaigns:
				old_ac = frappe.get_doc("Ad Campaign", ac_name)
				new_ac = frappe.copy_doc(old_ac)
				new_ac.campaign = new_mc.name
				new_ac.platform_campaign_id = ""
				new_ac.effective_status = ""
				new_ac.last_published_at = None
				new_ac.last_synced_at = None
				new_ac.error_message = ""
				new_ac.status = "Draft"
				new_ac.launch_on_run = 0
				new_ac.flags.allow_hidden_objective = True  # a copy of a legacy Traffic/Sales ad keeps its objective
				_clone_config_link(new_ac, "budget_configuration", "Budget Configuration")
				_clone_config_link(new_ac, "conversion_configuration", "Conversion Configuration")
				new_ac.insert()

				# Duplicate associated Ad Sets and Ads
				ad_sets = frappe.get_all("Ad Set", filters={"ad_campaign": ac_name}, fields=["name"])
				for old_as_meta in ad_sets:
					old_as = frappe.get_doc("Ad Set", old_as_meta.name)
					new_as = frappe.copy_doc(old_as)
					new_as.ad_campaign = new_ac.name
					_clone_config_link(new_as, "targeting", "Ad Targeting")
					_clone_config_link(new_as, "budget_configuration", "Budget Configuration")
					_clone_config_link(new_as, "conversion_configuration", "Conversion Configuration")
					_clone_config_link(new_as, "tracking_configuration", "Tracking Configuration")
					new_as.insert()

					# Duplicate Ads under this Ad Set
					ads = frappe.get_all("Ad", filters={"ad_set": old_as.name}, fields=["name"])
					for old_ad_meta in ads:
						old_ad = frappe.get_doc("Ad", old_ad_meta.name)
						new_ad = frappe.copy_doc(old_ad)
						new_ad.ad_campaign = new_ac.name
						new_ad.ad_set = new_as.name
						_clone_config_link(new_ad, "tracking_configuration", "Tracking Configuration")
						new_ad.insert()

		# C. Duplicate every Bulk WhatsApp Message under the campaign
		# (1:N via Bulk WhatsApp Message.campaign).
		old_blasts = []
		if frappe.db.exists("DocType", "Bulk WhatsApp Message"):
			old_blasts = frappe.get_all("Bulk WhatsApp Message", filters={"campaign": name}, pluck="name")
			for old_blast_name in old_blasts:
				old_wa = frappe.get_doc("Bulk WhatsApp Message", old_blast_name)
				new_wa = frappe.copy_doc(old_wa)
				new_wa.campaign = new_mc.name
				new_wa.status = "Draft"
				new_wa.sent_count = 0
				new_wa.is_paused = 0
				new_wa.scheduled_time = None
				new_wa.insert(ignore_links=True)

		# D. Duplicate Email Campaigns
		if frappe.db.exists("DocType", "Email Campaign"):
			email_campaigns = frappe.get_all("Email Campaign", filters={"campaign_name": name}, pluck="name")
			for ec_name in email_campaigns:
				old_ec = frappe.get_doc("Email Campaign", ec_name)
				new_ec = frappe.copy_doc(old_ec)
				new_ec.campaign_name = new_mc.name
				new_ec.status = "Draft"
				new_ec.insert(ignore_links=True)

		# E. Duplicate Broadcasts under the campaign
		if frappe.db.exists("DocType", "Broadcast"):
			old_broadcasts = frappe.get_all("Broadcast", filters={"campaign": name}, pluck="name")
			old_blasts_set = set(old_blasts)
			for old_b_name in old_broadcasts:
				old_b = frappe.get_doc("Broadcast", old_b_name)
				# Do not duplicate a Broadcast that is the migrated copy of a legacy blast being duplicated in this call
				if (
					old_b.legacy_doctype == "Bulk WhatsApp Message"
					and old_b.legacy_name in old_blasts_set
				):
					continue

				new_b = frappe.copy_doc(old_b)
				new_b.campaign = new_mc.name
				new_b.status = "Draft"
				new_b.scheduled_time = None
				new_b.launched_at = None
				new_b.launch_error = ""
				new_b.legacy_doctype = ""
				new_b.legacy_name = ""
				new_b.total_recipients = 0
				for ch in getattr(new_b, "channels", []):
					ch.status = "Draft"
					ch.launch_error = ""
					ch.recipient_count = 0
					ch.sent_count = 0
					ch.delivered_count = 0
					ch.read_count = 0
					ch.failed_count = 0
					ch.bounced_count = 0
					ch.opened_count = 0
					ch.clicked_count = 0
					ch.unsubscribed_count = 0
					ch.retry_count = 0
					if getattr(ch, "channel", None) != "WhatsApp":
						setattr(ch, "variable_type", "")
					if getattr(ch, "channel", None) == "SMS":
						ch.actual_credits = 0
				new_b.insert(ignore_links=True)

				# For recipient_source == "Individual", clone Broadcast Recipient rows via recipients.bulk_insert_recipients
				if getattr(old_b, "recipient_source", None) == "Individual":
					from msuite_campaigns.broadcast import recipients

					old_recipients = frappe.get_all(
						"Broadcast Recipient",
						filters={"broadcast": old_b.name},
						fields=[
							"channel",
							"address",
							"recipient_name",
							"recipient_data",
							"filled_from",
							"source_contact",
						],
					)
					by_channel: dict[str, list[dict]] = {}
					for r in old_recipients:
						ch_name = r.get("channel")
						if not ch_name:
							continue
						by_channel.setdefault(ch_name, []).append(
							{
								"address": r.get("address"),
								"recipient_name": r.get("recipient_name"),
								"recipient_data": r.get("recipient_data"),
								"filled_from": r.get("filled_from"),
								"source_contact": r.get("source_contact"),
								"status": "Queued",
								"provider_message_id": None,
							}
						)

					for ch_name, rows in by_channel.items():
						recipients.bulk_insert_recipients(new_b.name, ch_name, rows)
						ch_count = frappe.db.count(
							"Broadcast Recipient", {"broadcast": new_b.name, "channel": ch_name}
						)
						ch_row_name = frappe.db.get_value(
							"Broadcast Channel", {"parent": new_b.name, "channel": ch_name}, "name"
						)
						if ch_row_name:
							frappe.db.set_value(
								"Broadcast Channel", ch_row_name, "recipient_count", ch_count, update_modified=False
							)

					all_channel_counts = frappe.db.get_values(
						"Broadcast Channel",
						{"parent": new_b.name},
						"recipient_count",
						as_dict=True,
					)
					total_recipients = max([c.get("recipient_count") or 0 for c in all_channel_counts] or [0])
					frappe.db.set_value(
						"Broadcast", new_b.name, "total_recipients", total_recipients, update_modified=False
					)

	frappe.db.commit()
	return _serialize(new_mc)


@frappe.whitelist(methods=["POST"])
def delete_campaign(name: str, cascade: int = 0) -> dict:
	"""Delete a Marketing Campaign. If cascade is 0 and child records exist,
	we warn the user. If cascade is 1, checks delete permissions on all children
	before performing cascade delete.
	"""
	_check_delete_permissions(name, cascade)

	counts = _get_relationship_counts(name)
	has_children = any(v > 0 for v in counts.values())

	if has_children and not int(cascade):
		return {"status": "warning", "message": "This campaign contains child assets.", "counts": counts}

	# Cascade delete
	if int(cascade):
		# Delete Social Posts
		if frappe.db.exists("DocType", "Social Post"):
			social_posts = frappe.get_all("Social Post", filters={"campaign": name}, pluck="name")
			for sc in social_posts:
				frappe.delete_doc("Social Post", sc, force=True)

		# Delete Ad Campaigns (this invokes on_trash which deletes all child Ad assets!)
		if frappe.db.exists("DocType", "Ad Campaign"):
			ad_campaigns = frappe.get_all("Ad Campaign", filters={"campaign": name}, pluck="name")
			for ac in ad_campaigns:
				frappe.delete_doc("Ad Campaign", ac, force=True)

		# Delete every Bulk WhatsApp Message under the campaign (1:N)
		if frappe.db.exists("DocType", "Bulk WhatsApp Message"):
			blasts = frappe.get_all("Bulk WhatsApp Message", filters={"campaign": name}, pluck="name")
			for blast in blasts:
				frappe.delete_doc("Bulk WhatsApp Message", blast, force=True)

		# Delete Email Campaigns
		if frappe.db.exists("DocType", "Email Campaign"):
			email_campaigns = frappe.get_all("Email Campaign", filters={"campaign_name": name}, pluck="name")
			for ec in email_campaigns:
				frappe.delete_doc("Email Campaign", ec, force=True)

		# Delete Broadcasts under the campaign
		if frappe.db.exists("DocType", "Broadcast"):
			broadcasts = frappe.get_all("Broadcast", filters={"campaign": name}, pluck="name")
			for b in broadcasts:
				frappe.delete_doc("Broadcast", b, force=True)

	# AI call broadcasts are never deleted with the campaign: they hold call recordings,
	# transcripts and outcomes, and a running one must be stopped first. They are detached
	# instead (cascade or not), and stay under AI Calling, Broadcasts.
	if frappe.db.exists("DocType", "AI Calling Broadcast") and frappe.get_meta("AI Calling Broadcast").has_field("campaign"):
		frappe.db.set_value("AI Calling Broadcast", {"campaign": name}, "campaign", None, update_modified=False)

	# Delete parent campaign itself
	frappe.delete_doc("Marketing Campaign", name, force=True)
	frappe.db.commit()

	return {"status": "success", "message": "Campaign deleted successfully."}


def _get_relationship_counts(campaign_name: str) -> dict:
	social_posts = 0
	ad_campaigns = 0
	email_campaigns = 0
	whatsapp_blasts = 0
	broadcasts = 0
	ai_call_broadcasts = 0

	if frappe.db.exists("DocType", "Social Post"):
		posts = frappe.get_all("Social Post", filters={"campaign": campaign_name}, pluck="name")
		if posts:
			social_posts = frappe.db.count(
				"Social Post", {"parent": ["in", posts], "parenttype": "Social Post"}
			)

	if frappe.db.exists("DocType", "Ad Campaign"):
		ad_campaigns = frappe.db.count("Ad Campaign", {"campaign": campaign_name})

	if frappe.db.exists("DocType", "Email Campaign"):
		email_campaigns = frappe.db.count("Email Campaign", {"campaign_name": campaign_name})

	if frappe.db.exists("DocType", "Bulk WhatsApp Message"):
		whatsapp_blasts = frappe.db.count("Bulk WhatsApp Message", {"campaign": campaign_name})

	if frappe.db.exists("DocType", "Broadcast"):
		broadcasts = frappe.db.count("Broadcast", {"campaign": campaign_name})
	if frappe.db.exists("DocType", "AI Calling Broadcast") and frappe.get_meta("AI Calling Broadcast").has_field("campaign"):
		ai_call_broadcasts = frappe.db.count("AI Calling Broadcast", {"campaign": campaign_name})

	return {
		"social_posts": social_posts,
		"ad_campaigns": ad_campaigns,
		"email_campaigns": email_campaigns,
		"whatsapp_blasts": whatsapp_blasts,
		"broadcasts": broadcasts,
		"ai_call_broadcasts": ai_call_broadcasts,
	}


@frappe.whitelist()
def list_marketing_campaigns(
	filters: str = "[]", fields: str = "[]", order_by: str = "modified desc", limit: int = 100, start: int = 0
) -> list:
	"""List Marketing Campaigns visible to the caller, enforcing User Permissions and field-level read access.

	Args:
		filters: JSON-encoded Frappe filter list or dict.
		fields: JSON-encoded list of Marketing Campaign field names to return.
		order_by: SQL order-by expression (default ``modified desc``).
		limit: Requested page size, clamped via ``clamp_page_length``.
		start: Zero-based pagination offset.

	Returns:
		list[dict]: Permitted Marketing Campaign rows.

	Raises:
		frappe.PermissionError: If the user lacks Marketing Campaign read permission
			or requests/filters on a field they cannot read.
		frappe.ValidationError: If ``fields`` or ``filters`` has an invalid structure.

	Side effects:
		None (read-only query).
	"""
	if not frappe.has_permission("Marketing Campaign", "read"):
		frappe.throw(_("No read permission for Marketing Campaign"), frappe.PermissionError)

	parsed_filters = json.loads(filters or "[]")
	parsed_fields = json.loads(fields or "[]")
	_validate_campaign_query_access(fields=parsed_fields or None, filters=parsed_filters)

	if not parsed_fields:
		parsed_fields = list(_CAMPAIGN_DEFAULT_FIELDS)

	return frappe.get_list(
		"Marketing Campaign",
		filters=parsed_filters,
		fields=parsed_fields,
		order_by=order_by,
		limit=clamp_page_length(limit, _CAMPAIGN_LIST_DEFAULT_LIMIT),
		start=max(0, cint(start)),
	)


@frappe.whitelist()
def count_marketing_campaigns(filters: str = "[]") -> dict:
	"""Status-tab counts for the List page — one permission-scoped query, grouped by status,
	plus the unfiltered total. Kept separate from `list_marketing_campaigns`
	so adding pagination there didn't need a return-shape change (still a
	plain list, not `{rows, total}`) — existing callers keep working.

	Args:
		filters: JSON-encoded Frappe filter list or dict.

	Returns:
		dict: ``{"total": int, "by_status": dict[str, int]}`` over permitted rows.

	Raises:
		frappe.PermissionError: If the user lacks Marketing Campaign read permission
			or filters on a field they cannot read.
		frappe.ValidationError: If ``filters`` has an invalid structure.

	Side effects:
		None (read-only query).
	"""
	if not frappe.has_permission("Marketing Campaign", "read"):
		frappe.throw(_("No read permission for Marketing Campaign"), frappe.PermissionError)

	parsed_filters = json.loads(filters or "[]")
	_validate_campaign_query_access(filters=parsed_filters)
	# Raw SQL function strings (e.g. "count(name) as count") aren't
	# permitted in `fields` on this Frappe version — fetch just the
	# status column and count in Python instead.
	rows = frappe.get_list("Marketing Campaign", filters=parsed_filters, fields=["status"])
	counts: dict[str, int] = {}
	for row in rows:
		counts[row["status"]] = counts.get(row["status"], 0) + 1
	return {"total": len(rows), "by_status": counts}


@frappe.whitelist(methods=["POST"])
def update_campaign_status(name: str, status: str) -> dict:
	"""Generic status-editor RPC behind the form's Hero buttons — a
	bare status flip, deliberately with no channel fan-out (use
	`campaign.api.runner.run_campaign`/`pause_campaign`/etc. for that).

	Still emits the matching lifecycle event (Phase 4 / lifecycle
	standardization) via `lifecycle.emit_for_status_change` — this RPC
	used to be a silent bypass of the event architecture entirely.
	"""
	if not frappe.has_permission("Marketing Campaign", "write", doc=name):
		frappe.throw(_("No write permission for Marketing Campaign {0}").format(name), frappe.PermissionError)

	from msuite_campaigns.campaign.services.lifecycle import (
		emit_for_status_change,
		validate_status_transition,
	)

	doc = frappe.get_doc("Marketing Campaign", name)
	old_status = doc.status
	validate_status_transition(old_status, status)
	doc.status = status
	doc.save()
	frappe.db.commit()
	emit_for_status_change(doc.name, old_status, doc.status)
	return doc.as_dict()


CAMPAIGN_ACTIVITY_LIMIT = 8


@frappe.whitelist()
def get_campaign_activity(campaign: str) -> list:
	"""Fetch recent audit log (Version rows) for a Marketing Campaign.

	Includes both current 'Marketing Campaign' and legacy 'Campaign'
	ref_doctype rows. Requires read permission on Marketing Campaign.

	:param campaign: Name of the Marketing Campaign.
	:return: List of dicts with fields name, owner, creation, data.
	"""
	if not frappe.db.exists("Marketing Campaign", campaign):
		if not frappe.has_permission("Marketing Campaign", "read"):
			frappe.throw(
				_("No read permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
			)
		return []

	if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
		frappe.throw(
			_("No read permission for Marketing Campaign {0}").format(campaign), frappe.PermissionError
		)

	return frappe.get_all(
		"Version",
		filters={"ref_doctype": ["in", ["Campaign", "Marketing Campaign"]], "docname": campaign},
		fields=["name", "owner", "creation", "data"],
		order_by="creation desc",
		limit=CAMPAIGN_ACTIVITY_LIMIT,
	)


@frappe.whitelist(methods=["POST"])
def bulk_delete_campaigns(names: str, cascade: int = 0) -> list[dict]:
	"""Bulk delete Marketing Campaigns after verifying delete permissions on all targets and children."""
	import json

	campaign_names = json.loads(names)
	for name in campaign_names:
		_check_delete_permissions(name, cascade)

	results = []
	for name in campaign_names:
		try:

			counts = _get_relationship_counts(name)
			has_children = any(v > 0 for v in counts.values())
			if has_children and not int(cascade):
				linked_types = []
				if counts.get("social_posts"):
					linked_types.append(_("Social Posts"))
				if counts.get("ad_campaigns"):
					linked_types.append(_("Ads"))
				if counts.get("whatsapp_blasts"):
					linked_types.append(_("WhatsApp Blasts"))
				if counts.get("email_campaigns"):
					linked_types.append(_("Email Campaigns"))
				if counts.get("broadcasts"):
					linked_types.append(_("Broadcasts"))

				if len(linked_types) > 1:
					linked_str = ", ".join(linked_types[:-1]) + _(" or ") + linked_types[-1]
				elif len(linked_types) == 1:
					linked_str = linked_types[0]
				else:
					linked_str = _("linked records")

				results.append(
					{
						"name": name,
						"deleted": False,
						"failed": True,
						"reason": _("contains linked {0}.").format(linked_str),
					}
				)
				continue

			# Perform cascade delete if cascade=1
			if int(cascade):
				if frappe.db.exists("DocType", "Social Post"):
					social_posts = frappe.get_all("Social Post", filters={"campaign": name}, pluck="name")
					for sc in social_posts:
						frappe.delete_doc("Social Post", sc, force=True)

				if frappe.db.exists("DocType", "Ad Campaign"):
					ad_campaigns = frappe.get_all("Ad Campaign", filters={"campaign": name}, pluck="name")
					for ac in ad_campaigns:
						frappe.delete_doc("Ad Campaign", ac, force=True)

				if frappe.db.exists("DocType", "Bulk WhatsApp Message"):
					blasts = frappe.get_all("Bulk WhatsApp Message", filters={"campaign": name}, pluck="name")
					for blast in blasts:
						frappe.delete_doc("Bulk WhatsApp Message", blast, force=True)

				if frappe.db.exists("DocType", "Email Campaign"):
					email_campaigns = frappe.get_all(
						"Email Campaign", filters={"campaign_name": name}, pluck="name"
					)
					for ec in email_campaigns:
						frappe.delete_doc("Email Campaign", ec, force=True)

				if frappe.db.exists("DocType", "Broadcast"):
					broadcasts = frappe.get_all("Broadcast", filters={"campaign": name}, pluck="name")
					for b in broadcasts:
						frappe.delete_doc("Broadcast", b, force=True)

			frappe.delete_doc("Marketing Campaign", name, force=True)
			frappe.db.commit()

			results.append({"name": name, "deleted": True, "failed": False, "reason": ""})
		except Exception as e:
			frappe.db.rollback()
			results.append({"name": name, "deleted": False, "failed": True, "reason": str(e)})

	return results


@frappe.whitelist(methods=["POST"])
def bulk_update_campaign_status(names: str, status: str) -> list[dict]:
	"""Same bare-status-flip contract as `update_campaign_status`, looped
	over multiple campaigns — see that function's docstring for why
	`emit_for_status_change` is called per row (Phase 4 / lifecycle
	standardization)."""
	import json

	from msuite_campaigns.campaign.services.lifecycle import (
		emit_for_status_change,
		validate_status_transition,
	)

	campaign_names = json.loads(names)
	results = []
	for name in campaign_names:
		try:
			if not frappe.has_permission("Marketing Campaign", "write", doc=name):
				results.append({"name": name, "success": False, "reason": _("No write permission.")})
				continue
			doc = frappe.get_doc("Marketing Campaign", name)
			old_status = doc.status
			validate_status_transition(old_status, status)
			doc.status = status
			doc.save()
			emit_for_status_change(doc.name, old_status, doc.status)
			results.append({"name": name, "success": True, "reason": ""})
		except Exception as e:
			results.append({"name": name, "success": False, "reason": str(e)})
	frappe.db.commit()
	return results


@frappe.whitelist(methods=["POST"])
def bulk_duplicate_campaigns(names: str, duplicate_children: int = 0) -> list[dict]:
	"""Bulk duplicate Marketing Campaigns after verifying permissions on all targets and children."""
	# perm: pre-checked across all items via _check_duplicate_permissions before any clone
	import json

	campaign_names = json.loads(names)
	for name in campaign_names:
		_check_duplicate_permissions(name, duplicate_children)

	results = []
	for name in campaign_names:
		try:
			res = duplicate_campaign(name, duplicate_children)
			results.append({"name": name, "success": True, "new_name": res.get("name"), "reason": ""})
		except Exception as e:
			results.append({"name": name, "success": False, "new_name": "", "reason": str(e)})
	return results


@frappe.whitelist(methods=["POST"])
def bulk_pause_campaigns(names: str) -> list[dict]:
	# perm: delegated to runner.pause_campaign
	import json

	from msuite_campaigns.campaign.api.runner import pause_campaign

	campaign_names = json.loads(names)
	results = []
	for name in campaign_names:
		try:
			res = pause_campaign(name)
			results.append({"name": name, "success": True, "result": res, "reason": ""})
		except Exception as e:
			results.append({"name": name, "success": False, "result": {}, "reason": str(e)})
	return results


@frappe.whitelist(methods=["POST"])
def bulk_resume_campaigns(names: str) -> list[dict]:
	# perm: delegated to runner.resume_campaign
	import json

	from msuite_campaigns.campaign.api.runner import resume_campaign

	campaign_names = json.loads(names)
	results = []
	for name in campaign_names:
		try:
			res = resume_campaign(name)
			results.append({"name": name, "success": True, "result": res, "reason": ""})
		except Exception as e:
			results.append({"name": name, "success": False, "result": {}, "reason": str(e)})
	return results
