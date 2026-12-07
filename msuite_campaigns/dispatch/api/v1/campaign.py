# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
Whitelisted surface for the unified dispatch hub.

Thin — parses JSON, delegates to `dispatch.hub`, returns. Mirrors the shape of
`campaign/api/v1/composer.py` so the SPA's service layer stays consistent.
"""

from __future__ import annotations

import json

import frappe
from frappe import _

from msuite_campaigns.dispatch import hub

LAUNCH_JOB_TIMEOUT_SECONDS = 600
LAUNCH_JOB_ID_PREFIX = "campaign_launch_"


def _payload(raw) -> dict:
	if isinstance(raw, dict):
		return raw
	try:
		return json.loads(raw or "{}")
	except (json.JSONDecodeError, TypeError):
		frappe.throw(frappe._("Invalid payload — expected JSON."))


@frappe.whitelist()
def get_available_channels() -> dict:
	"""Kept for old callers; delegates to the Broadcast API, which reads the
	broadcast channel adapter registry instead of the removed legacy doctypes.
	Channels the dispatch materializer cannot build (ai_call) are dropped."""
	from msuite_campaigns.broadcast.api.v1.broadcast import get_available_channels as _channels
	from msuite_campaigns.dispatch import materializer

	return {"channels": [c for c in _channels()["channels"] if c in materializer.CHANNEL_DOCTYPE]}


@frappe.whitelist()
def preview(payload: str = "") -> dict:
	# perm: authorized via hub.preview/_authorize
	return hub.preview(_payload(payload))


@frappe.whitelist(methods=["POST"])
def launch(payload: str = "") -> dict:
	# perm: authorized via hub.prepare/_authorize
	"""Non-blocking launch: validate synchronously, atomically claim the launch
	slot, then enqueue the heavy materialisation + submit work as a
	deduplicated background job, enqueued only after the
	claim is committed so the worker always sees it.

	Args:
		payload: JSON string (or dict) with audience, channels, and optional
			`marketing_campaign` / `dry_run`.

	Returns:
		dict: `{"campaign": str, "audience": str | None, "status": "queued" | "already_running"}`
			or the dry-run preview dict.

	Side effects:
		Creates/locks Marketing Campaign via `hub.prepare` and enqueues
		`hub.launch_async` with `job_id` and `deduplicate=True` when claimed.
	"""
	parsed = _payload(payload)
	if parsed.get("dry_run"):
		return hub.preview(parsed)

	result = hub.prepare(parsed)
	campaign = result["campaign"]
	if result.get("already_running"):
		return {
			"campaign": campaign,
			"audience": result["audience"],
			"status": "already_running",
		}

	frappe.enqueue(
		"msuite_campaigns.dispatch.hub.launch_async",
		queue="long",
		timeout=LAUNCH_JOB_TIMEOUT_SECONDS,
		job_id=f"{LAUNCH_JOB_ID_PREFIX}{campaign}",
		deduplicate=True,
		enqueue_after_commit=True,
		payload=parsed,
		campaign=campaign,
		claim_time=result.get("claim_time"),
	)

	return {
		"campaign": campaign,
		"audience": result["audience"],
		"status": "queued",
	}


@frappe.whitelist()
def get_launch_status(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.get_launch_status(campaign)


@frappe.whitelist()
def get_unified_progress(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "read", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.unified_progress(campaign)


@frappe.whitelist(methods=["POST"])
def pause_all(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.fan_out(campaign, "pause")


@frappe.whitelist(methods=["POST"])
def resume_all(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.fan_out(campaign, "resume")


@frappe.whitelist(methods=["POST"])
def stop_all(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.fan_out(campaign, "stop")


@frappe.whitelist(methods=["POST"])
def retry_all(campaign: str) -> dict:
	if not frappe.has_permission("Marketing Campaign", "write", doc=campaign):
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return hub.retry_campaign(campaign)


