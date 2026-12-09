# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
Unified dispatch hub — one audience, N channels, one action.

What this module does: resolve the umbrella campaign, re-validate the
audience, materialize one blast per selected channel, submit them.

What it deliberately does NOT do: queue anything, send anything, or manage a
blast's lifecycle. `doc.submit()` hands control to each engine's existing
`on_submit`, and pause/resume/stop/rollup route through the
`campaign_channel_adapters` registry that already exists in `hooks.py`. The
hub is a seam, not an engine — adding orchestration here would create the
second dispatcher the architecture notes warn about.

Channel availability is discovered, not hard-coded: a channel is offered when
its bulk doctype exists. That is what lets Phase 3 add SMS without editing
this file.
"""

from __future__ import annotations

import hashlib
import json
import secrets
import time

import frappe
from frappe import _

from msuite_campaigns.dispatch import materializer

AUDIENCE_DOCTYPE = "Audience"

# Window given to a campaign the hub creates on the fly. Marketing Campaign
# validates end > start; a one-shot blast has no natural end date, so this is
# a nominal window rather than a meaningful schedule.
DEFAULT_WINDOW_DAYS = 30

# Default stale window (seconds) after which an abandoned `Preparing` launch
# claim may be reclaimed. Overridable via site_config `msuite_launch_claim_stale_seconds`.
LAUNCH_CLAIM_STALE_SECONDS = 900
LAUNCH_CLAIM_STALE_CONFIG_KEY = "msuite_launch_claim_stale_seconds"
LAUNCH_DEDUPE_CACHE_PREFIX = "dispatch_launch_dedupe:"
LAUNCH_DEDUPE_TTL_SECONDS = 300
LAUNCH_DEDUPE_TTL_CONFIG_KEY = "msuite_launch_dedupe_ttl_seconds"
LAUNCH_DEDUPE_LOCK_SECONDS = 10
LAUNCH_ERROR_MAX_LENGTH = 500

_RELEASE_DEDUPE_LOCK_LUA = """
if redis.call("get", KEYS[1]) == ARGV[1] then
	return redis.call("del", KEYS[1])
end
return 0
"""

LAUNCH_STATUS_PREPARING = "Preparing"
LAUNCH_STATUS_LAUNCHED = "Launched"
LAUNCH_STATUS_FAILED = "Failed"
LAUNCH_STATUS_PARTIALLY_FAILED = "Partially Failed"


def available_channels() -> list[str]:
	"""Channels installed on this site, in a stable order."""
	return [key for key in ("whatsapp", "sms", "email", "ai_call") if materializer.is_offered(key)]


def _authorize(payload: dict, channels: list[str]) -> None:
	"""Verify audience read, channel create, and Marketing Campaign write or create permissions."""
	audience = payload.get("audience")
	if not audience:
		frappe.throw(_("An audience is required."))
	frappe.has_permission(AUDIENCE_DOCTYPE, "read", doc=audience, throw=True)

	for channel in channels:
		doctype = materializer.CHANNEL_DOCTYPE.get(channel)
		if doctype:
			frappe.has_permission(doctype, "create", throw=True)

	mc = payload.get("marketing_campaign")
	if mc:
		frappe.has_permission("Marketing Campaign", "write", doc=mc, throw=True)
	else:
		frappe.has_permission("Marketing Campaign", "create", throw=True)


def preview(payload: dict) -> dict:
	"""Everything `launch` would do, without writing anything.

	Powers the wizard's Review step. It calls the same
	`members_for` / `rejection_breakdown` the real dispatch uses, so the
	preview can never disagree with what actually gets sent.
	"""
	channels = _requested_channels(payload)
	_authorize(payload, channels)
	audience = _load_audience(payload)
	policy = payload.get("risk_policy") or {}

	out = {}
	for channel in channels:
		label = materializer.CHANNEL_LABEL[channel]
		members = audience.members_for(label, policy)
		out[channel] = {
			"queued": len(members),
			"reasons": audience.rejection_breakdown(label, policy),
		}
		out[channel]["dropped"] = sum(out[channel]["reasons"].values())

	return {
		"audience": audience.name,
		"total_members": len(audience.members or []),
		"channels": out,
	}


def _launch_claim_stale_seconds() -> int:
	"""Return the stale window in seconds for an in-flight `Preparing` claim.

	Reads `msuite_launch_claim_stale_seconds` from `frappe.conf` and falls back
	to `LAUNCH_CLAIM_STALE_SECONDS` when unset, non-numeric, or negative.

	Returns:
		int: Non-negative stale threshold in seconds.
	"""
	raw = frappe.conf.get(LAUNCH_CLAIM_STALE_CONFIG_KEY)
	if raw is None:
		return LAUNCH_CLAIM_STALE_SECONDS
	try:
		value = int(raw)
	except (TypeError, ValueError):
		return LAUNCH_CLAIM_STALE_SECONDS
	return value if value >= 0 else LAUNCH_CLAIM_STALE_SECONDS


def _launch_dedupe_ttl_seconds() -> int:
	"""Return the TTL in seconds for nameless launch deduplication keys.

	Reads `msuite_launch_dedupe_ttl_seconds` from `frappe.conf` and falls back
	to `LAUNCH_DEDUPE_TTL_SECONDS` when unset, non-numeric, or non-positive.

	Returns:
		int: Positive TTL in seconds.
	"""
	raw = frappe.conf.get(LAUNCH_DEDUPE_TTL_CONFIG_KEY)
	if raw is None:
		return LAUNCH_DEDUPE_TTL_SECONDS
	try:
		value = int(raw)
	except (TypeError, ValueError):
		return LAUNCH_DEDUPE_TTL_SECONDS
	return value if value > 0 else LAUNCH_DEDUPE_TTL_SECONDS


def _release_dedupe_lock(lock_key: bytes | str, token: str) -> None:
	"""Release the nameless launch dedupe lock only if it still holds our token."""
	try:
		frappe.cache.eval(_RELEASE_DEDUPE_LOCK_LUA, 1, lock_key, token)
	except Exception:
		frappe.logger().warning(f"Failed to release launch dedupe lock {lock_key}", exc_info=True)


def _nameless_launch_cache_key(payload: dict) -> str:
	"""Derive a deterministic cache key for a launch without `marketing_campaign`.

	Hashes the current user together with audience, campaign_name, schedule
	(`start_date`, `end_date`), channel/template configuration, and `risk_policy`.

	Args:
		payload: Launch payload dictionary.

	Returns:
		str: Cache key prefixed with `LAUNCH_DEDUPE_CACHE_PREFIX`.
	"""
	key_parts = {
		"user": frappe.session.user or "",
		"audience": payload.get("audience") or "",
		"campaign_name": payload.get("campaign_name") or "",
		"start_date": str(payload.get("start_date") or ""),
		"end_date": str(payload.get("end_date") or ""),
		"channels": payload.get("channels") or {},
		"risk_policy": payload.get("risk_policy") or {},
	}
	digest = hashlib.sha256(
		json.dumps(key_parts, sort_keys=True, default=str).encode("utf-8")
	).hexdigest()
	return f"{LAUNCH_DEDUPE_CACHE_PREFIX}{digest}"


def _has_claim_ownership(
	campaign: str, claim_time: str | None = None, for_update: bool = False
) -> bool:
	"""Check whether this worker still owns the active `Preparing` claim.

	Re-reads `launch_status` and `modified` from `Marketing Campaign`. Returns
	`False` if the row is missing, no longer `Preparing`, or its `modified`
	timestamp changed due to a stale-window takeover by a newer claimant.

	Args:
		campaign: Marketing Campaign document name.
		claim_time: Optional `modified` timestamp captured when the claim was acquired.
		for_update: Whether to acquire a `FOR UPDATE` row lock when reading.

	Returns:
		bool: `True` if this caller still owns the `Preparing` claim.
	"""
	row = frappe.db.get_value(
		"Marketing Campaign",
		campaign,
		["launch_status", "modified"],
		as_dict=True,
		for_update=for_update,
	)
	if not row or row.get("launch_status") != LAUNCH_STATUS_PREPARING:
		return False
	if claim_time is not None:
		current_modified = frappe.utils.get_datetime(row.get("modified"))
		expected_modified = frappe.utils.get_datetime(claim_time)
		if current_modified != expected_modified:
			return False
	return True


def _claim_launch(campaign: str) -> bool:
	"""Atomically claim the launch slot for a Marketing Campaign.

	Acquires a row-level lock (`FOR UPDATE`) on the Marketing Campaign row.
	Refuses the claim when `launch_status` is `Launched`, or when it is
	`Preparing` and its `modified` timestamp is within the stale window.
	Allows claiming when `launch_status` is empty, `Failed`,
	`Partially Failed`, or a stale `Preparing` claim.

	Args:
		campaign: Marketing Campaign document name.

	Returns:
		bool: `True` if this caller acquired the claim, `False` if a launch is
			already running or already completed.

	Raises:
		frappe.DoesNotExistError: If `campaign` does not exist.

	Side effects:
		Row-locks `tabMarketing Campaign` and sets `launch_status='Preparing'`,
		`launch_error=''`, updating `modified` on claim acquisition.
	"""
	row = frappe.db.get_value(
		"Marketing Campaign",
		campaign,
		["launch_status", "modified"],
		as_dict=True,
		for_update=True,
	)
	if not row:
		frappe.throw(_("Marketing Campaign {0} not found.").format(campaign), frappe.DoesNotExistError)

	status = row.get("launch_status") or ""
	if status == LAUNCH_STATUS_LAUNCHED:
		return False

	if status == LAUNCH_STATUS_PREPARING and row.get("modified"):
		age_seconds = (
			frappe.utils.now_datetime() - frappe.utils.get_datetime(row.get("modified"))
		).total_seconds()
		if age_seconds <= _launch_claim_stale_seconds():
			return False

	frappe.db.set_value(
		"Marketing Campaign",
		campaign,
		{"launch_status": LAUNCH_STATUS_PREPARING, "launch_error": ""},
		update_modified=True,
	)
	return True


def prepare(payload: dict) -> dict:
	"""Fast, synchronous validation + atomic launch claim.

	Runs inside the web request so the user gets immediate feedback on bad
	input (missing template, unknown channel, plan gate). Atomically claims
	the campaign launch slot (`Preparing`) so duplicate concurrent requests
	cannot enqueue duplicate background jobs.

	Args:
		payload: Launch payload containing `audience`, `channels`, and optional
			`marketing_campaign`, `campaign_name`, `start_date`, `end_date`,
			and `risk_policy`.

	Returns:
		dict: `{"campaign": str, "audience": str | None, "channels": list[str], "already_running": bool, "claim_time": str | None}`.

	Side effects:
		May insert a Marketing Campaign and row-locks/updates `launch_status`
		to `Preparing` when claimed.
	"""
	channels = _requested_channels(payload)
	_authorize(payload, channels)
	_load_audience(payload)  # validates existence
	_check_plan(channels)
	_validate_channel_configs(channels, payload)
	campaign = _resolve_campaign(payload)

	claimed = _claim_launch(campaign)
	claim_time = (
		str(frappe.db.get_value("Marketing Campaign", campaign, "modified"))
		if claimed
		else None
	)
	return {
		"campaign": campaign,
		"audience": payload.get("audience"),
		"channels": channels,
		"already_running": not claimed,
		"claim_time": claim_time,
	}


def launch(payload: dict) -> dict:
	"""Create and submit one blast per selected channel synchronously.

	Steps, in order:
	  1. gate on the plan, once, before any write
	  2. resolve or create the Marketing Campaign umbrella
	  3. atomically claim the launch slot (returns `already_running` if locked/launched)
	  4. re-validate the audience (cache-served, so effectively free)
	  5. materialize + submit each channel, each in its own savepoint
	  6. link the blasts back onto the campaign and settle `launch_status`

	Args:
		payload: Launch payload dictionary.

	Returns:
		dict: Launch result summary, or `{"campaign", "audience", "status": "already_running"}`
			if the campaign is already preparing or launched.

	Side effects:
		Creates/updates Marketing Campaign and channel blast documents; marks
		`launch_status='Failed'` if an unexpected exception aborts the run.
	"""
	if payload.get("dry_run"):
		return preview(payload)

	channels = _requested_channels(payload)
	_authorize(payload, channels)
	audience = _load_audience(payload)

	_check_plan(channels)
	_validate_channel_configs(channels, payload)

	campaign = _resolve_campaign(payload)
	if not _claim_launch(campaign):
		return {
			"campaign": campaign,
			"audience": audience.name,
			"status": "already_running",
		}

	try:
		# Cheap because every verdict is cache-served — but an audience imported
		# weeks ago may carry stale verdicts, and this is the last point at which
		# a bad address can still be stopped for free.
		audience.validate_members()
		audience.reload()

		results = {}
		for channel in channels:
			results[channel] = _launch_one(channel, campaign, audience, payload)

		_link_blasts(campaign, results)

		queued_total = sum(r.get("queued", 0) for r in results.values())
		errors = [f"{channel}: {r.get('error')}" for channel, r in results.items() if r.get("error")]
		statuses = [r.get("status") for r in results.values()]

		if all(s == "Failed" for s in statuses):
			launch_status = LAUNCH_STATUS_FAILED
			campaign_status = "Failed"
		elif any(s == "Failed" for s in statuses):
			launch_status = LAUNCH_STATUS_PARTIALLY_FAILED
			campaign_status = "Partially Failed"
		else:
			launch_status = LAUNCH_STATUS_LAUNCHED
			campaign_status = "Scheduled" if payload.get("start_date") and frappe.utils.get_datetime(payload["start_date"]) > frappe.utils.now_datetime() else "In Progress"

		error_msg = "; ".join(errors)[:LAUNCH_ERROR_MAX_LENGTH] if errors else ""

		frappe.db.set_value(
			"Marketing Campaign", campaign,
			{
				"status": campaign_status,
				"launch_status": launch_status,
				"launch_error": error_msg,
				"queued_total": queued_total,
			},
			update_modified=False,
		)

		return {
			"campaign": campaign,
			"audience": audience.name,
			"channels": results,
			"queued_total": queued_total,
		}
	except Exception as e:
		frappe.db.set_value(
			"Marketing Campaign",
			campaign,
			{
				"status": "Failed",
				"launch_status": LAUNCH_STATUS_FAILED,
				"launch_error": str(e)[:LAUNCH_ERROR_MAX_LENGTH],
			},
			update_modified=False,
		)
		raise


def launch_async(payload: dict, campaign: str, claim_time: str | None = None) -> None:
	"""Background-job entry point: materialise + submit all channels.

	Called by `frappe.enqueue` from the API layer. The campaign already
	exists and holds a `Preparing` claim (created by `prepare`). Before
	fanning out, verifies that the `Preparing` claim (and `claim_time`, when
	provided) has not been taken over by a newer claimant. Ensures
	`launch_status` is settled to `Launched`, `Partially Failed`, or `Failed`
	even on unexpected failure so the campaign is never left locked.

	Args:
		payload: Launch payload dictionary.
		campaign: Marketing Campaign document name.
		claim_time: Optional `modified` timestamp from `prepare` used to detect
			stale-window claim takeovers.

	Side effects:
		Materializes/submits channel blasts, updates Marketing Campaign status,
		and commits or rolls back the database transaction.
	"""
	claim_lost = False
	try:
		if not _has_claim_ownership(campaign, claim_time):
			claim_lost = True
			return

		channels = _requested_channels(payload)
		audience = _load_audience(payload)

		audience.validate_members()
		audience.reload()

		results = {}
		for channel in channels:
			results[channel] = _launch_one(channel, campaign, audience, payload)

		_link_blasts(campaign, results)

		queued_total = sum(r.get("queued", 0) for r in results.values())
		errors = [f"{channel}: {r.get('error')}" for channel, r in results.items() if r.get("error")]
		statuses = [r.get("status") for r in results.values()]

		if all(s == "Failed" for s in statuses):
			launch_status = LAUNCH_STATUS_FAILED
			campaign_status = "Failed"
		elif any(s == "Failed" for s in statuses):
			launch_status = LAUNCH_STATUS_PARTIALLY_FAILED
			campaign_status = "Partially Failed"
		else:
			launch_status = LAUNCH_STATUS_LAUNCHED
			campaign_status = "Scheduled" if payload.get("start_date") and frappe.utils.get_datetime(payload["start_date"]) > frappe.utils.now_datetime() else "In Progress"

		error_msg = "; ".join(errors)[:LAUNCH_ERROR_MAX_LENGTH] if errors else ""

		if not _has_claim_ownership(campaign, claim_time, for_update=True):
			claim_lost = True
			frappe.db.rollback()
			return

		frappe.db.set_value(
			"Marketing Campaign", campaign,
			{
				"status": campaign_status,
				"launch_status": launch_status,
				"launch_error": error_msg,
				"queued_total": queued_total,
			},
			update_modified=False,
		)
		frappe.db.commit()
	except Exception as e:
		frappe.db.rollback()
		frappe.log_error(
			title=f"Dispatch hub: async launch failed for {campaign}",
			message=frappe.get_traceback(),
		)
		if not claim_lost and _has_claim_ownership(campaign, claim_time, for_update=True):
			frappe.db.set_value(
				"Marketing Campaign", campaign,
				{"status": "Failed", "launch_status": LAUNCH_STATUS_FAILED, "launch_error": str(e)[:LAUNCH_ERROR_MAX_LENGTH]},
				update_modified=False,
			)
			frappe.db.commit()
	finally:
		if not claim_lost and _has_claim_ownership(campaign, claim_time):
			# Interrupted (e.g. job timeout): drop half-written work, then record the failure.
			frappe.db.rollback()
			frappe.db.set_value(
				"Marketing Campaign",
				campaign,
				{
					"status": "Failed",
					"launch_status": LAUNCH_STATUS_FAILED,
					"launch_error": "Launch interrupted unexpectedly",
				},
				update_modified=False,
			)
			frappe.db.commit()


def get_launch_status(campaign: str) -> dict:
	"""Poll endpoint for the frontend to check async launch progress."""
	row = frappe.db.get_value(
		"Marketing Campaign", campaign,
		["launch_status", "launch_error", "queued_total",
		 "whatsapp_blast", "email_blast", "sms_blast"],
		as_dict=True,
	)
	if not row:
		frappe.throw(_("Campaign {0} not found.").format(campaign))
	return dict(row)


def _launch_one(channel: str, campaign: str, audience, payload: dict) -> dict:
	"""One channel, wrapped in a savepoint.

	A failure in one channel must not roll back the others — a marketer whose
	email blast went out should not discover it was silently undone because
	the WhatsApp template was rejected.
	"""
	config = dict((payload.get("channels") or {}).get(channel) or {})
	config.setdefault("risk_policy", payload.get("risk_policy"))
	config.setdefault("title", payload.get("campaign_name"))
	if channel in materializer.ADAPTER_BUILT:
		# The wizard's "send later" is the payload's start_date; the other engines take it
		# from their own scheduled_time, an AI call broadcast from its start date.
		config.setdefault("start_date", payload.get("start_date"))

	savepoint = f"dispatch_{channel}"
	frappe.db.savepoint(savepoint)
	try:
		result = materializer.build(channel, campaign, audience, config)
		if result.get("name") and channel in materializer.ADAPTER_BUILT:
			# Started, not submitted: the channel app launches its own blast.
			result["status"] = materializer.channel_adapter(channel)["launch"](result["name"], config)
		elif result.get("name"):
			doc = frappe.get_doc(materializer.CHANNEL_DOCTYPE[channel], result["name"])
			# perm: authorised in _authorize
			doc.flags.ignore_permissions = True
			doc.submit()
			result["status"] = doc.status
		else:
			result["status"] = "Skipped"
			result["error"] = "No reachable recipients for this channel"
		return result
	except Exception as e:
		frappe.db.rollback(save_point=savepoint)
		frappe.log_error(
			title=f"Dispatch hub: {channel} failed",
			message=frappe.get_traceback(),
		)
		return {"name": None, "queued": 0, "dropped": 0, "status": "Failed", "error": str(e)[:300]}


def _requested_channels(payload: dict) -> list[str]:
	requested = list((payload.get("channels") or {}).keys())
	if not requested:
		frappe.throw(_("Select at least one channel."))

	available = available_channels()
	unknown = [c for c in requested if c not in available]
	if unknown:
		frappe.throw(
			_("Channel(s) not available on this site: {0}").format(", ".join(unknown))
		)
	# Preserve the canonical order rather than dict insertion order, so two
	# identical launches produce identically ordered reports.
	return [c for c in available if c in requested]


# Fields each engine marks `reqd` on its bulk doctype. Checked up front so a
# missing template fails with one clear message instead of a Frappe
# MandatoryError raised after other channels have already been created.
_REQUIRED_CONFIG = {
	"whatsapp": (("template", "a WhatsApp template"),),
	"email": (("template", "an email template"), ("account", "a sender email account")),
	"sms": (("template", "an SMS template"), ("account", "an SMS account")),
	"ai_call": (("assistant", "an assistant"), ("phone_number", "a number to call from")),
}


def _validate_channel_configs(channels: list[str], payload: dict) -> None:
	problems = []
	for channel in channels:
		config = (payload.get("channels") or {}).get(channel) or {}
		for field, description in _REQUIRED_CONFIG.get(channel, ()):
			if not config.get(field):
				problems.append(f"{materializer.CHANNEL_LABEL[channel]} needs {description}.")
	if problems:
		frappe.throw("<br>".join(problems))


def _load_audience(payload: dict):
	name = payload.get("audience")
	if not name:
		frappe.throw(_("An audience is required."))
	if not frappe.db.exists("DocType", AUDIENCE_DOCTYPE) or not frappe.db.exists(AUDIENCE_DOCTYPE, name):
		frappe.throw(_("Audience {0} not found.").format(name))
	return frappe.get_doc(AUDIENCE_DOCTYPE, name)


def _check_plan(channels: list[str]) -> None:
	"""Gate once, up front, before any document is written.

	Every requested channel must have bulk on its own product — a launch
	that would half-fail is refused whole. Each blast's own `before_submit`
	hook still runs its size check.
	"""
	from msuite_core.services.plans import plan_enforcer

	blocked = [c for c in channels if not plan_enforcer.is_bulk_enabled(c)]
	if blocked:
		frappe.throw(
			_("Bulk Messaging is not available on your current plan for: {0}.").format(
				", ".join(materializer.CHANNEL_LABEL[c] for c in blocked)
			)
		)


def _resolve_campaign(payload: dict) -> str:
	"""Return an existing Marketing Campaign or create one for a nameless launch.

	When `marketing_campaign` is omitted, derives a per-user payload dedupe key,
	acquires a short token-owned Redis lock keyed by the dedupe key, and reuses
	an existing `Preparing`, just-created, or `Launched` campaign with the same
	key. Newly created campaigns are committed before releasing the lock so
	concurrent callers see the committed row.

	Args:
		payload: Launch payload dictionary.

	Returns:
		str: Resolved Marketing Campaign document name.
	"""
	existing = payload.get("marketing_campaign")
	if existing:
		if not frappe.db.exists("Marketing Campaign", existing):
			frappe.throw(_("Marketing Campaign {0} not found.").format(existing))
		return existing

	cache_key = _nameless_launch_cache_key(payload)
	lock_key = frappe.cache.make_key(f"{cache_key}:lock")
	lock_token = secrets.token_hex(16)
	deadline = time.monotonic() + LAUNCH_DEDUPE_LOCK_SECONDS
	acquired = False
	while time.monotonic() < deadline:
		if frappe.cache.set(lock_key, lock_token, ex=LAUNCH_DEDUPE_LOCK_SECONDS, nx=True):
			acquired = True
			break
		time.sleep(0.05)

	if not acquired:
		frappe.throw(_("A campaign launch with these details is already in progress. Please try again."))

	try:
		cached_campaign = frappe.cache.get_value(cache_key)
		if cached_campaign:
			row = frappe.db.get_value(
				"Marketing Campaign",
				cached_campaign,
				["name", "launch_status"],
				as_dict=True,
			)
			if row and (row.get("launch_status") or "") in (
				"",
				LAUNCH_STATUS_PREPARING,
				LAUNCH_STATUS_LAUNCHED,
			):
				return row["name"]

		from msuite_campaigns.campaign.doctype.marketing_campaign.marketing_campaign import (
			make_unique_campaign_name,
		)

		doc = frappe.new_doc("Marketing Campaign")
		doc.campaign_name = make_unique_campaign_name(payload.get("campaign_name") or f"Campaign {frappe.utils.now()}")
		start = payload.get("start_date") or frappe.utils.now_datetime()
		if payload.get("start_date") and frappe.utils.get_datetime(payload["start_date"]) > frappe.utils.now_datetime():
			doc.status = "Scheduled"
		else:
			doc.status = "In Progress"
		doc.audience = payload.get("audience")
		# Marketing Campaign requires start AND end, with end strictly after start.
		# A launch with no explicit schedule starts now — the campaign is being
		# fired, not planned — and gets a nominal window so the umbrella stays
		# In Progress while its blasts drain. The marketer can shorten it afterwards.
		doc.start_date = start
		doc.end_date = payload.get("end_date") or frappe.utils.add_to_date(start, days=DEFAULT_WINDOW_DAYS)
		# perm: authorised in _authorize
		doc.flags.ignore_permissions = True
		doc.insert()
		frappe.db.commit()
		frappe.cache.set_value(cache_key, doc.name, expires_in_sec=_launch_dedupe_ttl_seconds())
		return doc.name
	finally:
		_release_dedupe_lock(lock_key, lock_token)


def _link_blasts(campaign: str, results: dict) -> None:
	"""Write each blast onto its Marketing Campaign link field."""
	values = {}
	for channel, result in results.items():
		field = materializer.CAMPAIGN_LINK_FIELD.get(channel)
		if field and result.get("name"):
			values[field] = result["name"]
	if values:
		frappe.db.set_value("Marketing Campaign", campaign, values, update_modified=False)


# ── Cross-channel lifecycle — thin fan-out over the existing adapters ──


def _adapters():
	from msuite_campaigns.campaign.services import relationships

	return relationships.get_adapters()


def fan_out(campaign: str, action: str) -> dict:
	"""Run `action` across every registered channel adapter.

	`pause` / `resume` / `stop` already exist per channel; this calls
	them and updates the umbrella Marketing Campaign status accordingly.
	"""
	if action not in ("pause", "resume", "stop", "retry"):
		frappe.throw(_("Unsupported action: {0}").format(action))

	if action == "retry":
		return retry_campaign(campaign)

	out = {}
	for key, adapter in _adapters().items():
		fn = adapter.get(action)
		if not fn:
			continue
		try:
			out[key] = fn(campaign)
		except Exception as e:
			frappe.log_error(title=f"Dispatch fan-out {action} failed for {key}", message=frappe.get_traceback())
			out[key] = [{"outcome": "failed", "message": str(e)[:200]}]

	# Update umbrella campaign status
	if frappe.db.exists("Marketing Campaign", campaign):
		if action == "pause":
			frappe.db.set_value("Marketing Campaign", campaign, "status", "Paused", update_modified=False)
			frappe.db.commit()
		elif action == "resume":
			mc = frappe.get_doc("Marketing Campaign", campaign)
			new_status = "Scheduled" if mc.start_date and frappe.utils.get_datetime(mc.start_date) > frappe.utils.now_datetime() else "In Progress"
			frappe.db.set_value("Marketing Campaign", campaign, "status", new_status, update_modified=False)
			frappe.db.commit()
		elif action == "stop":
			frappe.db.set_value("Marketing Campaign", campaign, "status", "Cancelled", update_modified=False)
			frappe.db.commit()

	return out


def retry_campaign(campaign: str) -> dict:
	"""Recover and re-trigger a failed or partially failed campaign and all child blasts.

	Acquires `_claim_launch(campaign)` first so concurrent retries or retries
	during an active `Preparing` launch return `{"campaign": campaign, "status": "already_running"}`
	without touching any blasts. Settles `launch_status` when finished.

	Args:
		campaign: Marketing Campaign document name.

	Returns:
		dict: `{"campaign": str, "channels": dict}` or `{"campaign": str, "status": "already_running"}`.
	"""
	if not frappe.db.exists("Marketing Campaign", campaign):
		frappe.throw(_("Marketing Campaign {0} not found.").format(campaign))

	if not _claim_launch(campaign):
		return {"campaign": campaign, "status": "already_running"}

	frappe.db.set_value(
		"Marketing Campaign",
		campaign,
		{"status": "In Progress"},
		update_modified=False,
	)
	frappe.db.commit()

	out = {}
	settled = False
	try:
		mc = frappe.get_doc("Marketing Campaign", campaign)

		linked = [
			("whatsapp", mc.whatsapp_blast, "Bulk WhatsApp Message"),
			("email", mc.email_blast, "Bulk Email Message"),
			("sms", mc.sms_blast, "Bulk SMS Message"),
			("ai_call", mc.get("ai_call_blast"), materializer.CHANNEL_DOCTYPE["ai_call"]),
		]

		for ch_key, blast_name, doctype in linked:
			if not blast_name or not frappe.db.exists("DocType", doctype) or not frappe.db.exists(doctype, blast_name):
				continue
			if ch_key in materializer.ADAPTER_BUILT:
				# Never submitted, so the docstatus branches below do not apply: the adapter's
				# run starts it if it is not already running and skips it otherwise.
				try:
					res = materializer.channel_adapter(ch_key)["run"](blast_name)
				except Exception as e:
					frappe.log_error(title=f"Retry failed for {ch_key} ({blast_name})", message=frappe.get_traceback())
					res = {"outcome": "failed", "message": str(e)[:300]}
				out[ch_key] = {"outcome": res.get("outcome"), "error": res.get("message") if res.get("outcome") == "failed" else None,
							   "status": frappe.db.get_value(doctype, blast_name, "status")}
				continue
			try:
				doc = frappe.get_doc(doctype, blast_name)
				if doc.docstatus == 0:
					doc.flags.ignore_permissions = True
					doc.submit()
					out[ch_key] = {"outcome": "fired", "status": doc.status}
				elif doc.docstatus == 1:
					if doc.get("delivery_engine") == "AWS":
						# "Queued" is this engine's PERMANENT resting status, even on
						# total success (aws_pipeline/rollup.py: AWS-routed sends
						# never write per-recipient status back). Treating it, or
						# "Failed"/"Partially Failed"/"Draft", as retry-eligible means
						# export_and_enqueue(doc) with no `rows` re-derives the FULL
						# sendable set every time and resends to 100% of the original
						# recipients on every retry click. Only a genuine, durably
						# recorded dispatch failure is safe to retry.
						if doc.get("status") != "AWS Dispatch Failed":
							out[ch_key] = {"outcome": "skipped", "status": doc.status}
							continue
						from msuite_campaigns.aws_pipeline import dispatch as aws_dispatch
						try:
							aws_dispatch.export_and_enqueue(doc)
						except Exception:
							doc.db_set("status", "AWS Dispatch Failed", update_modified=False)
							raise
						doc.db_set("status", "Queued", update_modified=False)
						out[ch_key] = {"outcome": "fired", "status": "Queued"}
					elif hasattr(doc, "retry_failed"):
						doc.retry_failed()
						out[ch_key] = {"outcome": "retried", "status": doc.status}
					elif hasattr(doc, "queue_messages"):
						doc.db_set("status", "Queued", update_modified=False)
						doc.queue_messages()
						out[ch_key] = {"outcome": "fired", "status": "Queued"}
			except Exception as e:
				frappe.log_error(title=f"Retry failed for {ch_key} ({blast_name})", message=frappe.get_traceback())
				out[ch_key] = {"outcome": "failed", "error": str(e)[:300]}

		# Settle status based on results
		has_errors = any(r.get("outcome") == "failed" for r in out.values())
		if has_errors:
			errors = [f"{ch}: {r.get('error')}" for ch, r in out.items() if r.get("error")]
			frappe.db.set_value(
				"Marketing Campaign", campaign,
				{"launch_error": "; ".join(errors)[:LAUNCH_ERROR_MAX_LENGTH], "launch_status": LAUNCH_STATUS_PARTIALLY_FAILED, "status": "Partially Failed"},
				update_modified=False,
			)
		else:
			frappe.db.set_value(
				"Marketing Campaign", campaign,
				{"launch_error": "", "launch_status": LAUNCH_STATUS_LAUNCHED, "status": "In Progress"},
				update_modified=False,
			)
		frappe.db.commit()
		settled = True
	except Exception as e:
		frappe.db.rollback()
		frappe.db.set_value(
			"Marketing Campaign",
			campaign,
			{
				"launch_error": str(e)[:LAUNCH_ERROR_MAX_LENGTH],
				"launch_status": LAUNCH_STATUS_FAILED,
				"status": "Failed",
			},
			update_modified=False,
		)
		frappe.db.commit()
		settled = True
		raise
	finally:
		if not settled:
			frappe.db.rollback()
			if frappe.db.get_value("Marketing Campaign", campaign, "launch_status") == LAUNCH_STATUS_PREPARING:
				frappe.db.set_value(
					"Marketing Campaign",
					campaign,
					{
						"launch_error": "Retry interrupted unexpectedly",
						"launch_status": LAUNCH_STATUS_FAILED,
						"status": "Failed",
					},
					update_modified=False,
				)
				frappe.db.commit()

	return {"campaign": campaign, "channels": out}


def unified_progress(campaign: str) -> dict:
	"""Merged rollup across every channel under one campaign."""
	out = {}
	for key, adapter in _adapters().items():
		fn = adapter.get("rollup")
		if not fn:
			continue
		try:
			out[key] = fn(campaign, 30)
		except Exception:
			frappe.log_error(title=f"Dispatch rollup failed for {key}", message=frappe.get_traceback())
			out[key] = {}
	return {"campaign": campaign, "channels": out}

