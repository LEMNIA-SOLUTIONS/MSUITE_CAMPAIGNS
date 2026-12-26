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
"""

from __future__ import annotations

import re

from frappe import _

from msuite_campaigns.broadcast.constants import (
	AWS_HOLD_EXPIRED_ERROR_CODE,
	AWS_INVALID_NUMBER_ERROR_CODE,
	AWS_OPTED_OUT_ERROR_CODE,
	AWS_PAUSED_ERROR_CODE,
)

# Error codes set by the channel adapters or by AWS before anything is sent.
_CODE_LABELS: dict[str, str] = {
	"INVALID_ADDRESS": "Invalid email address",
	"OPTED_OUT": "Unsubscribed",
	AWS_PAUSED_ERROR_CODE: "Meta's marketing limit: paused for now, try again later",
	AWS_OPTED_OUT_ERROR_CODE: "Opted out of marketing messages",
	AWS_INVALID_NUMBER_ERROR_CODE: "Number cannot get WhatsApp messages",
	AWS_HOLD_EXPIRED_ERROR_CODE: "Not sent: the WhatsApp account was blocked for too long",
}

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
