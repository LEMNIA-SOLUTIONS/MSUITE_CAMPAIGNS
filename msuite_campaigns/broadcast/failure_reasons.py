# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""
Plain-language labels for broadcast delivery failures.

A recipient's `failure_reason` keeps the raw text the channel gave back (an
SMTP reply, a relay error, an exception message), because that is what
someone debugging a send needs. People reading a report need to know what
went wrong in their terms, so the report shows `failure_label(...)` and
keeps the raw text as the details.

Rules are checked in order; the first match wins. SMTP reply codes and the
enhanced status codes (RFC 3463, such as 5.1.1) are matched as well as the
usual wording, since servers word the same reply differently.

A WhatsApp failure is recognised by Meta's error code, before the email rules.
Meta's list: https://developers.facebook.com/docs/whatsapp/cloud-api/support/error-codes/
"""

from __future__ import annotations

import re

from frappe import _

from msuite_campaigns.broadcast.constants import (
	AWS_HOLD_EXPIRED_ERROR_CODE,
	AWS_INVALID_NUMBER_ERROR_CODE,
	AWS_OPTED_OUT_ERROR_CODE,
	AWS_PAUSED_ERROR_CODE,
	STALLED_AWS_ERROR_CODE,
	STALLED_ERROR_CODE,
)

# Error codes set by the channel adapters or by AWS before anything is sent.
_CODE_LABELS: dict[str, str] = {
	"INVALID_ADDRESS": "Invalid email address",
	"OPTED_OUT": "Unsubscribed",
	"EMPTY_VARIABLE": "Not sent: a template variable has no value for this person. Fill it under Template variables.",
	AWS_PAUSED_ERROR_CODE: "Meta's marketing limit: paused for now, try again later",
	AWS_OPTED_OUT_ERROR_CODE: "Opted out of marketing messages",
	AWS_INVALID_NUMBER_ERROR_CODE: "Number cannot get WhatsApp messages",
	AWS_HOLD_EXPIRED_ERROR_CODE: "Not sent: the WhatsApp account was blocked for too long",
	STALLED_ERROR_CODE: "Not sent: sending stopped before it reached this person. Retry to send it.",
	STALLED_AWS_ERROR_CODE: "No delivery report came back, so it may have been sent. Check before you retry.",
}

# What went wrong and what to do, by Meta error code. A waiting time only where Meta gives one
# (for 131049 "at least 24 hours"; a retry can still be refused, so up to 48 is said).
_META_LABELS: dict[str, str] = {
	"131049": "Meta limit: too many marketing messages, try again in 24 to 48 hours",
	"131050": "This person stopped marketing messages from your business on WhatsApp. Do not send again.",
	"130472": "WhatsApp did not deliver this because the person is in a Meta marketing experiment.",
	"131026": "WhatsApp could not deliver this. The number may not be on WhatsApp, or the app may need an update.",
	"131047": "More than 24 hours since this person last replied. Send a template message instead.",
	"131048": "WhatsApp limited this sender because people blocked or reported it. Check its quality in WhatsApp Manager.",
	"131056": "Too many messages to this person in a short time. Wait a while, then try again.",
	"130429": "Too many messages sent at once. Try again later.",
	"80007": "The WhatsApp account reached its sending limit. Try again later.",
	"131042": "Payment problem on the WhatsApp account. Check its billing in Meta.",
	"131031": "The WhatsApp account is restricted or disabled. Check it in WhatsApp Manager.",
	"368": "The WhatsApp account is restricted for breaking a policy. Check it in WhatsApp Manager.",
	"190": "The WhatsApp account's connection has expired. Connect it again.",
	"131045": "The sending number is not registered on WhatsApp. Register it, then try again.",
	"133010": "The sending number is not registered on WhatsApp. Register it, then try again.",
	"131021": "The sender and the recipient are the same number.",
	"131053": "The template's picture, video or file could not be uploaded. Check its type.",
	"131000": "Something went wrong at WhatsApp. Try again.",
	"131016": "WhatsApp is not available right now. Try again later.",
	"131057": "The WhatsApp account is under maintenance. Try again later.",
	"131009": "WhatsApp did not accept a value in this message. Check the template's variables, buttons and links.",
	"131008": "The message is missing a value that WhatsApp needs. Check the template's variables, buttons and links.",
	"100": "WhatsApp did not accept a value in this message. Check the template's variables, buttons and links.",
	"131051": "WhatsApp does not accept this type of message.",
	"131052": "The picture, video or file could not be downloaded. Check it in the template.",
	"132000": "The number of template variables does not match the template. Check Template variables.",
	"132001": "The template does not exist in this language or is not approved.",
	"132005": "The message is too long once the template variables are filled.",
	"132007": "The template breaks a WhatsApp content policy. Edit it.",
	"132012": "A template variable has the wrong format. Check Template variables.",
	"132015": "WhatsApp paused this template for low quality. Edit it and wait for approval.",
	"132016": "WhatsApp disabled this template for low quality. Create a new one.",
	"132068": "WhatsApp blocked the form (Flow) of this template. Check it in WhatsApp Manager.",
	"132069": "WhatsApp limits how often the form (Flow) of this template is sent. Try again later.",
	"133004": "WhatsApp is not available right now. Try again later.",
}

# Codes that do not say which value is wrong: Meta's details do, so they are added to the reason.
_CODES_WITH_DETAILS = frozenset({"100", "131008", "131009", "132000", "132012"})
# Meta's titles of these codes, which say no more than our reason
_META_TITLES = re.compile(
	r"^(?:(?:parameter value is not valid|required parameter is missing|invalid parameter"
	r"|number of parameters does not match the expected number of params"
	r"|template parameter format mismatch|parameter format does not match format in the created template)[\s.:]*)+",
	re.IGNORECASE,
)

# `[131049] Title: details`, as the WhatsApp app stores Meta's answer; `(#131026) ...` from a refused request.
_META_ERROR = re.compile(r"^\s*(?:\[(\d+)\]|\(#(\d+)\))\s*(.*)$", re.DOTALL)
# The same after a text of the WhatsApp app: `Invalid Value — ... ((#131009) ...)`
_WRAPPED_META_ERROR = re.compile(r"\((\(#\d+\).*)\)\s*$", re.DOTALL)

# (label, pattern) pairs, checked against the lowercased raw text.
_RULES: tuple[tuple[str, str], ...] = (
	(
		"Email account could not log in to the mail server",
		r"\b535\b|\b534\b|\b530\b|5\.7\.8|5\.7\.9|5\.7\.57|5\.7\.139|smtpauthenticationerror"
		r"|authentication (failed|unsuccessful|required)|not authenticated"
		r"|username and password not accepted|invalid credentials|login failed|auth.*fail",
	),
	(
		"Email account is not connected",
		r"not connected on provider|mailbox .* not connected|no active msuite app row|reconnect",
	),
	(
		"Invalid email address",
		r"5\.1\.3|not a valid rfc|invalid (recipient|email|address|mailbox)|bad recipient address syntax"
		r"|\b553\b|\b501\b|not a valid email|malformed",
	),
	(
		"Mailbox does not exist",
		r"5\.1\.1|5\.1\.10|user unknown|no such user|does not exist|unknown user|recipient not found"
		r"|mailbox unavailable|address rejected|recipient address rejected",
	),
	(
		"Recipient's mailbox is full",
		r"5\.2\.2|4\.2\.2|mailbox (is )?full|over quota|quota exceeded|insufficient storage",
	),
	(
		"Blocked as spam by the recipient's mail server",
		r"5\.7\.1|\bspam\b|blocked|blacklist|blocklist|policy rejection|message rejected",
	),
	(
		"Mail server is limiting sends, try again later",
		r"\b421\b|\b450\b|\b451\b|\b452\b|4\.7\.0|too many|rate limit|throttl|daily sending quota|try again later",
	),
	(
		"Could not reach the mail server",
		r"timed out|timeout|connection (refused|reset|unexpectedly closed)|smtpserverdisconnected"
		r"|smtpconnecterror|name or service not known|nodename nor servname|network is unreachable"
		r"|temporary failure in name resolution|\bssl\b|certificate verify",
	),
)

_COMPILED = tuple((label, re.compile(pattern)) for label, pattern in _RULES)

# Text with these marks is a raw technical message, not something to show as is.
_TECHNICAL = re.compile(r"[{}()\[\]]|b'|b\"|traceback|exception|error:|\b[245]\d\d\b|\bhttp \d{3}\b", re.IGNORECASE)


def _meta_label(raw: str, error_code: str | None) -> str:
	"""The reason of a WhatsApp failure; empty when it is not one."""
	wrapped = _WRAPPED_META_ERROR.search(raw)
	match = _META_ERROR.match(wrapped[1] if wrapped else raw)
	code = (match[1] or match[2]) if match else str(error_code or "").strip()
	if code in _META_LABELS:
		label = _(_META_LABELS[code])
		details = _META_TITLES.sub("", _META_ERROR.sub(r"\3", match[3]).strip()).strip() if match else ""
		return f"{label} {_('WhatsApp says: {0}').format(details)}" if details and code in _CODES_WITH_DETAILS else label
	if not match:
		return ""
	# A code not listed: Meta's own words, once ("Title: Title." repeats itself)
	title, _sep, details = match[3].strip().partition(": ")
	words = title.strip().rstrip(":")
	if details and not details.strip(" .").lower().startswith(words.strip(" .").lower()):
		words = f"{words}: {details.strip()}"
	return words or _("WhatsApp gave no reason.")


def failure_label(failure_reason: str | None, error_code: str | None = None) -> str:
	"""Return a short, plain-language reason for a failed delivery.

	Args:
		failure_reason: Raw failure text stored on the recipient row.
		error_code: Adapter error code stored on the recipient row, if any.

	Returns:
		str: A translated label; empty when there is no failure text or code.
	"""
	raw = (failure_reason or "").strip()
	if error_code in _CODE_LABELS:
		return _(_CODE_LABELS[error_code])
	if meta := _meta_label(raw, error_code):
		return meta
	if not raw:
		return ""

	text = raw.lower()
	for label, pattern in _COMPILED:
		if pattern.search(text):
			return _(label)

	# Already plain words from our own code: show them as they are.
	if len(raw) <= 80 and not _TECHNICAL.search(raw):
		return raw
	return _("Could not be sent")
