# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
The AWS branch of `queue_messages`: export, hand off, return.

Three network calls per blast — presign, upload, trigger — regardless of
recipient count, and one bulk UPDATE per 1000 rows instead of one per row.
That O(1)-per-campaign write profile is the whole point of the AWS engine;
everything else here is bookkeeping.

Nothing in this module sends, and nothing in it touches AWS directly: the
provider brokers every AWS operation (see `client.py`). The Standard path is
untouched and stays the default — `dispatch/hub.py`,
`dispatch/materializer.py` and `dispatch/batched_enqueue.py` are not imported,
called or modified.
"""

from __future__ import annotations

import frappe
from frappe import _

from msuite_campaigns.aws_pipeline import client, manifest
from msuite_core.constants import EMAIL_OAUTH_PROVIDERS, EmailBulkEngine

# Rows flipped per UPDATE. Chunked only because MySQL's max_allowed_packet
# caps a single IN list, not for throughput — 100k rows is 100 statements.
_FLIP_CHUNK = 1000

# Legacy minimum recipient threshold constant (default 50).
AWS_MIN_RECIPIENT_THRESHOLD = 50

AWS_PIPELINE_LOGGER = "aws_pipeline"
MAILBOX_AUTH_UNSUPPORTED = "unsupported"
MAILBOX_AUTH_HOOK = "msuite_mailbox_auth_classifiers"


def export_and_enqueue(bulk_doc, rows: list | None = None) -> dict:
	"""Hand a whole blast to the execution plane.

	Ordering is deliberate: presign, upload, then trigger. A crash between the
	upload and the trigger leaves an orphan object that the bucket's 30-day
	lifecycle rule reaps and no send happens — recoverable. Triggering first
	would point a live queue message at a key that does not exist, which is
	why the provider also refuses to enqueue a key it cannot `head_object`.

	A crash *after* `trigger_campaign` succeeds but before `_mark_queued`
	commits is the mirror-image risk: a retry would recompute the same
	sendable set and trigger a second AWS campaign for the same recipients.
	`_mark_queued` failing here is logged and retried once before the
	exception is allowed to propagate, so a transient DB blip does not turn
	into a silent duplicate-send risk on the next retry.
	"""
	sp = manifest.spec(bulk_doc.doctype)
	channel = sp["channel"]
	_require_feature(channel)

	header, lines = manifest.build(bulk_doc, rows)
	lines_list = list(lines)
	body = "\n".join(lines_list)
	count = max(len(lines_list) - 1, 0)  # minus the header line

	slot = client.request_upload_url(channel, bulk_doc.doctype, bulk_doc.name)
	_check_size(body, slot.get("max_bytes"))

	client.upload_manifest(slot["url"], body)

	_ensure_channel_secret_synced(channel, bulk_doc)

	trigger_kwargs: dict = {
		"key": slot["key"],
		"channel": channel,
		"bulk_doctype": bulk_doc.doctype,
		"bulk_doc_name": bulk_doc.name,
		"campaign_id": header.get("campaign_id") or bulk_doc.name,
		"recipient_count": count,
	}
	if (channel or "").lower() == "email":
		trigger_kwargs["mailbox"] = header.get("mailbox") or ""
		trigger_kwargs["mailbox_provider"] = header.get("mailbox_provider") or ""
		trigger_kwargs["mailbox_auth"] = header.get("mailbox_auth") or ""

	result = client.trigger_campaign(**trigger_kwargs)

	flipped = 0
	if rows:
		names = [r.get("name") if isinstance(r, dict) else r.name for r in rows]
		try:
			flipped = _mark_queued(sp["row_doctype"], names)
		except Exception:
			# trigger_campaign already fired — a retry that recomputes the same
			# sendable set must not fire a second AWS campaign. Log loudly and
			# retry once before giving up; if this also fails, let it raise so
			# the caller (and whoever monitors log_error) knows the rows are
			# stuck un-flipped despite an already-triggered campaign.
			frappe.log_error(
				title=f"aws_pipeline: _mark_queued failed after trigger_campaign for {bulk_doc.name}",
				message=frappe.get_traceback(),
			)
			flipped = _mark_queued(sp["row_doctype"], names)

	# Synchronously record the outbound messages in the Inbox thread for each recipient
	# so agents immediately see what message/template was sent to the contact in their conversation.
	try:
		record_bulk_outbound_messages(bulk_doc.doctype, bulk_doc.name)
	except Exception as e:
		frappe.logger().warning(f"aws_pipeline: record_bulk_outbound_messages error for {bulk_doc.name}: {e}")

	frappe.logger().info(
		f"aws_pipeline: {bulk_doc.doctype} {bulk_doc.name} -> {slot['key']} "
		f"({count} recipients, sqs {result.get('message_id')})"
	)
	return {"s3_key": slot["key"], "message_id": result.get("message_id"), "queued": flipped or count}


def _ensure_channel_secret_synced(channel: str, bulk_doc) -> None:
	"""Pre-flight secret sync so AWS sender Lambdas find live credentials.

	A failure here must abort the send rather than merely warn: if the
	channel's credentials never make it to Secrets Manager, letting
	`trigger_campaign` proceed anyway means the execution plane sends against
	stale or missing credentials. There is no narrow, expected-failure case to
	swallow — any exception here means the sync did not happen, so it throws.
	"""
	from msuite_campaigns.campaign.services.relationships import get_adapters

	sync = (get_adapters().get(channel) or {}).get("sync_secret")
	try:
		if sync:
			sync(bulk_doc)
	except Exception as e:
		frappe.throw(
			_("Failed to sync {0} credentials for the AWS execution plane: {1}").format(channel, e)
		)


def is_ready(channel: str = "") -> bool:
	"""Can this site actually route a blast through the AWS engine?
	`channel` empty = bulk is on for any channel (bulk_messaging). Requires
	provider master switch (aws_enabled), provider_url, api_key, and plan feature.

	`delivery_engine` now defaults to `AWS`, which means an unconfigured site
	would otherwise fail **every** bulk send rather than just the opted-in
	ones. So AWS is the *preferred* engine and Standard is the fallback: when
	this returns False the caller keeps its existing RQ path and logs why.

	Deliberately local and cheap — no network, no provider round trip. It runs
	on every blast, and a readiness check that itself needs the provider to be
	up would be self-defeating.
	"""
	from msuite_core.services.plans import plan_enforcer

	# Submitting a blast must not make outbound HTTP as a side effect of a
	# test run. A test site's `provider_url` is usually a localhost that either
	# is not listening or is a *different* bench — neither is a real provider.
	# Suites that mean to exercise the AWS path set the flag; `plan_enforcer`
	# takes the same shape for the same reason.
	if frappe.flags.in_test and not frappe.flags.get("aws_pipeline_force_ready"):
		return False

	try:
		settings = frappe.get_cached_doc("MSuite Settings")
	except Exception:
		return False

	if not (settings.get("provider_url") and settings.get("api_key")):
		return False

	return plan_enforcer.is_aws_enabled() and plan_enforcer.is_bulk_enabled(channel)


def get_min_recipient_threshold() -> int:
	"""Return the threshold under which bulk campaigns route via Frappe Standard engine.

	Delegates to plan_enforcer.get_aws_min_recipient_threshold() which reads the
	provider-pushed aws_min_recipient_threshold in plan_data.
	Defaults to 0 (no minimum threshold).

	:return: Threshold integer (0 means no minimum threshold).
	:raises: None.
	:side effects: Logs warning on failure.
	"""
	try:
		from msuite_core.constants import AWS_MIN_RECIPIENT_THRESHOLD_PLAN_KEY
		from msuite_core.services.plans import plan_enforcer

		return plan_enforcer.get_aws_min_recipient_threshold()
	except Exception as exc:
		frappe.logger("aws_pipeline").warning(f"aws_pipeline: failed to get min recipient threshold: {exc}")
		return 0


def _get_email_account_provider(email_account: object) -> str | None:
	"""Look up the provider type for an Email Account.

	Handles string account name (via db / cache) as well as account document
	or dictionary objects in tests.

	:param email_account: Email Account name, doc, or dict.
	:return: Provider string (e.g., 'Gmail OAuth', 'Outlook OAuth', 'SMTP/IMAP') or None.
	:raises: None.
	:side effects: Logs warning on lookup failure.
	"""
	if not email_account:
		return None
	if hasattr(email_account, "provider"):
		return getattr(email_account, "provider", None)
	if isinstance(email_account, dict):
		return email_account.get("provider")
	if isinstance(email_account, str):
		try:
			return frappe.get_cached_value("Email Account", email_account, "provider") or frappe.db.get_value(
				"Email Account", email_account, "provider"
			)
		except Exception as exc:
			frappe.logger("aws_pipeline").warning(
				f"aws_pipeline: failed to get email account provider for '{email_account}': {exc}"
			)
			return None
	return None


def resolve_recipient_count(doc, rows: list | None = None) -> int:
	"""Determine the total sendable recipient count for a bulk message doc.

	:param doc: Bulk message document or dict.
	:param rows: Optional list of recipient rows or names.
	:return: Sendable recipient count (int).
	:raises: None.
	:side effects: Reads recipient count from DB if not present on doc.
	"""
	if rows is not None:
		return len(rows)

	doctype = doc.get("doctype") if hasattr(doc, "get") else getattr(doc, "doctype", None)
	doc_name = doc.get("name") if hasattr(doc, "get") else getattr(doc, "name", None)

	if doctype == "Bulk WhatsApp Message":
		parent, parenttype = manifest.row_parent(doc)
		return frappe.db.count("WhatsApp Recipient", {"parent": parent, "parenttype": parenttype})

	elif doctype == "Bulk Email Message":
		recipients = doc.get("recipients") if hasattr(doc, "get") else getattr(doc, "recipients", None)
		if recipients:
			return len(recipients)
		recipient_list = (
			doc.get("recipient_list") if hasattr(doc, "get") else getattr(doc, "recipient_list", None)
		)
		if recipient_list:
			count = frappe.db.count(
				"Email Recipient",
				{"parent": doc_name, "parenttype": doctype, "unsubscribed": 0},
			)
			if count:
				return count
		total = doc.get("total_recipients") if hasattr(doc, "get") else getattr(doc, "total_recipients", 0)
		return int(total or 0)

	elif doctype == "Bulk SMS Message":
		recipients = doc.get("recipients") if hasattr(doc, "get") else getattr(doc, "recipients", None)
		if recipients:
			return len(recipients)
		recipient_list = (
			doc.get("recipient_list") if hasattr(doc, "get") else getattr(doc, "recipient_list", None)
		)
		if recipient_list:
			return frappe.db.count(
				"SMS Recipient",
				{"parent": recipient_list, "parenttype": "SMS Recipient List"},
			)
		total = doc.get("total_recipients") if hasattr(doc, "get") else getattr(doc, "total_recipients", 0)
		return int(total or 0)

	return 0


def _get_pushed_email_engine() -> str | None:
	"""Return the provider-pushed email engine, or None when none was pushed.

	:return: ``"Relay"``, ``"SES"`` or None.
	:raises: None.
	:side effects: None.
	"""
	from msuite_core.services.plans import plan_enforcer

	return plan_enforcer.get_email_bulk_engine()


def _classify_email_account(email_account: object):
	"""Invoke the registered mailbox auth classifier hook, if available.

	Args:
		email_account: Email Account name, Document, or dict.

	Returns:
		Any: ``MailboxAuth(mode, reason)`` from the classifier, or None if unavailable.

	Raises:
		None.

	Side effects:
		Logs a warning if a registered hook fails to load.
	"""
	for dotted_path in frappe.get_hooks(MAILBOX_AUTH_HOOK) or []:
		try:
			classifier = frappe.get_attr(dotted_path)
		except Exception as exc:
			frappe.logger(AWS_PIPELINE_LOGGER).warning(
				f"aws_pipeline: failed to load mailbox auth classifier {dotted_path}: {exc}"
			)
			continue
		if callable(classifier):
			return classifier(email_account)

	try:
		from msuite_campaigns.broadcast.adapters import get_channel_adapter

		adapter = get_channel_adapter("Email") or {}
		classifier = adapter.get("classify_mailbox_auth")
		if callable(classifier):
			return classifier(email_account)
	except Exception as exc:
		frappe.logger(AWS_PIPELINE_LOGGER).warning(
			f"aws_pipeline: failed to load Email adapter mailbox classifier: {exc}"
		)
	return None


def _comment_unsupported_fallback(broadcast_doc: object, reason: str) -> None:
	"""Add an Info comment on a Broadcast when an unsupported mailbox falls back to Standard.

	Args:
		broadcast_doc: Broadcast Document or dict in scope, or None for legacy blasts.
		reason: Classifier reason string naming the account without credentials.

	Returns:
		None.

	Raises:
		None.

	Side effects:
		Inserts a Broadcast ``Info`` Comment when ``broadcast_doc`` is in scope and
		an identical comment is not already present.
	"""
	if broadcast_doc is None:
		return

	comment_text = _("Routing Email channel to Standard engine: {0}").format(reason)
	target_doc = broadcast_doc
	if not (hasattr(target_doc, "add_comment") and callable(target_doc.add_comment)):
		doc_name = (
			target_doc.get("name") if isinstance(target_doc, dict) else getattr(target_doc, "name", None)
		)
		if not (isinstance(doc_name, str) and doc_name and frappe.db.exists("Broadcast", doc_name)):
			return
		target_doc = frappe.get_doc("Broadcast", doc_name)

	doc_name = getattr(target_doc, "name", None)
	try:
		if (
			isinstance(doc_name, str)
			and doc_name
			and frappe.db.exists(
				"Comment",
				{
					"reference_doctype": "Broadcast",
					"reference_name": doc_name,
					"comment_type": "Info",
					"content": comment_text,
				},
			)
		):
			return
		target_doc.add_comment("Info", comment_text)
	except Exception as exc:
		frappe.logger(AWS_PIPELINE_LOGGER).warning(
			f"aws_pipeline: failed to add fallback comment on Broadcast {doc_name}: {exc}"
		)


def email_routes_to_standard(email_account: object, broadcast_doc: object = None) -> bool:
	"""Say whether the provider's pushed email settings or mailbox auth keep this blast off AWS.

	The one Email routing guard for both the legacy and the Broadcast path:
	  * pushed engine Relay -> True (never AWS);
	  * pushed engine SES -> True only for a Gmail/Outlook OAuth mailbox that must stay on
	    Relay (``plan_enforcer.email_oauth_requires_relay``);
	  * classifier mode ``unsupported`` -> True, logging the reason and adding an ``Info``
	    Comment on ``broadcast_doc`` when in scope;
	  * no pushed engine (older provider) -> False for supported accounts.

	:param email_account: Email Account name, doc, or dict of the sending mailbox.
	:param broadcast_doc: Optional Broadcast doc in scope for recording fallback comments.
	:return: True when the blast must take the Standard (Relay) engine.
	:raises: None.
	:side effects: Logs a warning on OAuth/unsupported fallbacks; adds Broadcast Comment when in scope.
	"""
	from msuite_core.services.plans import plan_enforcer

	pushed_engine = plan_enforcer.get_email_bulk_engine()
	if pushed_engine == EmailBulkEngine.RELAY:
		return True
	if pushed_engine == EmailBulkEngine.SES:
		provider = _get_email_account_provider(email_account)
		if provider in EMAIL_OAUTH_PROVIDERS and plan_enforcer.email_oauth_requires_relay():
			frappe.logger(AWS_PIPELINE_LOGGER).warning(
				f"aws_pipeline: sender Email Account uses {provider} and the SES domain is verified "
				"or unknown — keeping the blast on Relay"
			)
			return True

	auth = _classify_email_account(email_account)
	if auth is not None and getattr(auth, "mode", None) == MAILBOX_AUTH_UNSUPPORTED:
		reason = getattr(auth, "reason", "") or "unsupported Email Account"
		frappe.logger(AWS_PIPELINE_LOGGER).warning(
			f"aws_pipeline: routing Email blast to Standard engine ({reason})"
		)
		_comment_unsupported_fallback(broadcast_doc, reason)
		return True

	return False


def should_use_aws(doc, rows: list | None = None) -> bool:
	"""True when this blast should take the AWS path.

	One place for the decision, so the three engines cannot drift.
	For Bulk Email Message:
	  1. pushed engine Relay -> False
	  2. pushed engine SES -> continue to threshold and is_ready checks, but
	     return False (with warning logged) if sender Email Account uses Gmail/Outlook OAuth
	     and the provider's `email_ses_domain_verified` checkbox is checked.
	  3. no pushed engine -> existing behaviour based on doc delivery_engine.
	Other doctypes (Bulk WhatsApp Message, Bulk SMS Message) follow existing
	doc delivery_engine behaviour.

	If recipient count is <= provider threshold (when set > 0), it routes via
	Frappe Standard instead of AWS.

	:param doc: Bulk message document or dict (Bulk Email/SMS/WhatsApp Message).
	:param rows: Optional list of recipient rows or names.
	:return: True if blast should route to AWS execution plane, False for Standard.
	:raises: None.
	:side effects: May update doc delivery_engine to Standard if count <= threshold.
	"""
	doctype = doc.get("doctype") if hasattr(doc, "get") else getattr(doc, "doctype", None)
	doc_name = doc.get("name") if hasattr(doc, "get") else getattr(doc, "name", None)
	delivery_engine = (
		doc.get("delivery_engine") if hasattr(doc, "get") else getattr(doc, "delivery_engine", None)
	) or "AWS"

	if doctype == "Bulk Email Message":
		account = doc.get("email_account") if hasattr(doc, "get") else getattr(doc, "email_account", None)
		if email_routes_to_standard(account):
			return False
		if _get_pushed_email_engine() is None and delivery_engine != "AWS":
			return False
	else:
		if delivery_engine != "AWS":
			return False

	count = resolve_recipient_count(doc, rows)
	threshold = get_min_recipient_threshold()
	if threshold > 0 and count <= threshold:
		frappe.logger().info(
			f"aws_pipeline: {doctype} {doc_name} has {count} recipient(s) "
			f"(<= {threshold}) — routing via Frappe Standard engine"
		)
		if doc_name and hasattr(doc, "db_set") and delivery_engine == "AWS":
			try:
				doc.db_set("delivery_engine", "Standard", update_modified=False)
			except Exception:
				frappe.logger("aws_pipeline").warning(
					"Failed to downgrade delivery_engine to Standard for %s %s",
					doctype,
					doc_name,
					exc_info=True,
				)
		return False

	if is_ready(manifest.spec(doctype)["channel"]):
		return True

	frappe.logger().warning(
		f"aws_pipeline: {doctype} {doc_name} is set to AWS but this site is not "
		"configured for it (provider_url / api_key / aws_enabled / plan feature) — falling back to Standard"
	)
	return False


def _require_feature(channel: str) -> None:
	"""Local gate, for a clear early failure.

	This is a courtesy check, not the enforcement point. The provider
	re-validates the plan in `trigger_campaign` before it will enqueue
	anything — that is the check that matters, because it runs where the plan
	data and the AWS credentials both live, on infrastructure the customer
	does not control. This one just fails fast, before building a manifest
	that would be refused.

	Args:
		channel: Channel name ("whatsapp", "email", or "sms").

	Raises:
		frappe.ValidationError: If AWS delivery is disabled or bulk messaging is disabled on the plan.
	"""
	from msuite_core.services.plans import plan_enforcer

	if not plan_enforcer.is_aws_enabled():
		frappe.throw(_("AWS delivery is not enabled on your plan or account."))

	if not plan_enforcer.is_bulk_enabled(channel):
		frappe.throw(_("Bulk Messaging is not available on your current plan."))


def _check_size(body: str, max_bytes) -> None:
	"""Fail before a long upload that S3 will reject at the end of it.

	The presigned URL carries the provider's ceiling regardless; checking here
	turns a confusing mid-upload 403 into a clear message, and does not waste
	the bandwidth first.
	"""
	limit = int(max_bytes or 0)
	if not limit:
		return
	size = len(body.encode("utf-8"))
	if size > limit:
		frappe.throw(
			_("Manifest is {0} bytes, over the {1} byte limit. Split the blast or use the Standard engine.").format(
				size, limit
			)
		)


def _mark_queued(row_doctype: str, names: list[str]) -> int:
	"""Flip the exported rows to Queued in bulk.

	Exact row names rather than a status predicate: a duplicate address is
	dropped from the manifest but still matches `status = 'Failed'`, and
	flipping it to Queued would strand it there forever.

	`row_doctype` comes from `manifest._SPEC`, never from caller input — it is
	interpolated into the table name, which no placeholder can parameterise.
	"""
	names = [n for n in names if n]
	for start in range(0, len(names), _FLIP_CHUNK):
		chunk = names[start : start + _FLIP_CHUNK]
		frappe.db.sql(
			f"UPDATE `tab{row_doctype}` SET status = 'Queued' WHERE name IN %(names)s",
			{"names": tuple(chunk)},
		)
	return len(names)


def record_bulk_outbound_messages(bulk_doctype: str, bulk_name: str) -> None:
	"""Record outbound Channel Message and Conversation rows for each recipient in a bulk campaign.

	Ensures that when a unified broadcast or bulk message is dispatched via AWS execution plane,
	agents opening the Inbox conversation with any recipient can see the exact template,
	rendered text, and message details sent to that contact.
	"""
	if not frappe.db.exists(bulk_doctype, bulk_name):
		return

	from msuite_campaigns.campaign.services.relationships import get_bulk_adapter

	record = (get_bulk_adapter(bulk_doctype) or {}).get("record_outbound")
	if record:
		record(frappe.get_doc(bulk_doctype, bulk_name))
