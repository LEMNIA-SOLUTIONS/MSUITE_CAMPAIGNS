"""Shared constants and types for unified recipient broadcast.

Defines channel identifiers, broadcast and channel lifecycle statuses,
allowed status transitions, recipient statuses, and monotonic status ranks.
"""

from msuite_core.services.permissions.roles import (
	ADMIN,
	CAMPAIGN_MANAGER,
	CAMPAIGN_USER,
	EMAIL_MANAGER,
	EMAIL_USER,
	SMS_MANAGER,
	SMS_USER,
	SYSTEM_MANAGER,
	VIEWER,
	WA_MANAGER,
	WA_USER,
)

CHANNELS: tuple[str, ...] = ("WhatsApp", "Email", "SMS")

RECORD_FILL_DOCTYPES: tuple[str, ...] = ("CRM Lead", "CRM Deal", "Contact", "CRM Organization")

BROADCAST_STATUSES: tuple[str, ...] = (
	"Draft",
	"Scheduled",
	"Queued",
	"In Progress",
	"Paused",
	"Completed",
	"Partially Failed",
	"Failed",
	"Cancelled",
)

CHANNEL_STATUSES: tuple[str, ...] = (
	"Draft",
	"Scheduled",
	"Queued",
	"In Progress",
	"Paused",
	"Completed",
	"Partially Failed",
	"Failed",
	"Cancelled",
)

ALLOWED_TRANSITIONS: dict[str, set[str]] = {
	"Draft": {"Scheduled", "Queued", "Cancelled"},
	"Scheduled": {"Draft", "Queued", "Cancelled"},
	"Queued": {"In Progress", "Paused", "Cancelled", "Failed"},
	"In Progress": {"Paused", "Completed", "Partially Failed", "Failed", "Cancelled"},
	"Paused": {"Queued", "In Progress", "Cancelled"},
	"Partially Failed": {"Queued"},
	"Failed": {"Queued"},
	"Completed": set(),
	"Cancelled": set(),
}

RECIPIENT_STATUSES: tuple[str, ...] = (
	"Queued",
	"Sent",
	"Delivered",
	"Read",
	"Failed",
	"Bounced",
	"Retrying",
	"Skipped",
	"Unsubscribed",
)

RECIPIENT_STATUS_RANK: dict[str, int] = {
	"Queued": 0,
	"Retrying": 1,
	"Sent": 2,
	"Delivered": 3,
	"Read": 4,
	"Failed": 5,
	"Bounced": 5,
	"Skipped": 5,
	"Unsubscribed": 5,
}

RECIPIENT_INSERT_BATCH: int = 1000

# In hex characters. An insert ignores a name that exists already, and the person then gets no
# message. With Frappe's usual 10, that can happen on a site with many broadcast messages.
RECIPIENT_NAME_LENGTH: int = 20


CHANNEL_ROLES: dict[str, tuple[str, ...]] = {
	"WhatsApp": (WA_MANAGER, WA_USER),
	"Email": (EMAIL_MANAGER, EMAIL_USER),
	"SMS": (SMS_MANAGER, SMS_USER),
}

CHANNEL_MANAGER_ROLES: dict[str, str] = {
	"WhatsApp": WA_MANAGER,
	"Email": EMAIL_MANAGER,
	"SMS": SMS_MANAGER,
}

BROADCAST_ADMIN_ROLES: tuple[str, ...] = (SYSTEM_MANAGER, ADMIN, CAMPAIGN_MANAGER)

BROADCAST_READ_ALL_ROLES: tuple[str, ...] = BROADCAST_ADMIN_ROLES + (VIEWER,)

BROADCAST_ALL_CHANNEL_ROLES: tuple[str, ...] = (CAMPAIGN_USER,)

SEND_CHUNK_SIZE: int = 500
SEND_QUEUE: str = "long"
SEND_TIMEOUT: int = 4000
SENDABLE_RECIPIENT_STATUSES: tuple[str, ...] = ("Queued", "Retrying")

# How long a retry of one WhatsApp message may wait to be sent before it is Failed again
RETRY_WAIT_SECONDS: int = 5


CHANNEL_WHATSAPP: str = "WhatsApp"
CHANNEL_EMAIL: str = "Email"
CHANNEL_SMS: str = "SMS"

STATUS_SCHEDULED: str = "Scheduled"
STATUS_DRAFT: str = "Draft"
STATUS_QUEUED: str = "Queued"
STATUS_IN_PROGRESS: str = "In Progress"
STATUS_PAUSED: str = "Paused"
STATUS_COMPLETED: str = "Completed"
STATUS_PARTIALLY_FAILED: str = "Partially Failed"
STATUS_FAILED: str = "Failed"
STATUS_CANCELLED: str = "Cancelled"

RECIPIENT_STATUS_QUEUED: str = "Queued"
RECIPIENT_STATUS_SENT: str = "Sent"
RECIPIENT_STATUS_DELIVERED: str = "Delivered"
RECIPIENT_STATUS_READ: str = "Read"
RECIPIENT_STATUS_FAILED: str = "Failed"
RECIPIENT_STATUS_BOUNCED: str = "Bounced"
RECIPIENT_STATUS_RETRYING: str = "Retrying"
RECIPIENT_STATUS_SKIPPED: str = "Skipped"
RECIPIENT_STATUS_UNSUBSCRIBED: str = "Unsubscribed"

# DocType constants
BROADCAST_DOCTYPE: str = "Broadcast"
BROADCAST_CHANNEL_DOCTYPE: str = "Broadcast Channel"
RECIPIENT_LIST_DOCTYPE: str = "Recipient List"
BULK_WHATSAPP_MESSAGE_DOCTYPE: str = "Bulk WhatsApp Message"
BULK_EMAIL_MESSAGE_DOCTYPE: str = "Bulk Email Message"
BULK_SMS_MESSAGE_DOCTYPE: str = "Bulk SMS Message"
AUDIENCE_DOCTYPE: str = "Audience"
AUDIENCE_MEMBER_DOCTYPE: str = "Audience Member"

# Task 14: Data migration constants
MIGRATION_BATCH: int = 200
MIGRATION_VERIFY_CHUNK: int = 1000
LEGACY_LIST_DOCTYPES: tuple[str, ...] = (AUDIENCE_DOCTYPE, "WhatsApp Recipient List", "Email Recipient List")
LEGACY_BROADCAST_DOCTYPES: tuple[str, ...] = (BULK_WHATSAPP_MESSAGE_DOCTYPE, BULK_EMAIL_MESSAGE_DOCTYPE, BULK_SMS_MESSAGE_DOCTYPE)

# Schedule modes
SCHEDULE_SAME: str = "Same for all channels"
SCHEDULE_PER_CHANNEL: str = "Per channel"
SCHEDULE_MODES: tuple[str, ...] = (SCHEDULE_SAME, SCHEDULE_PER_CHANNEL)

# Scheduler constants
SCHEDULER_BATCH_LIMIT: int = 100

# Whitelists for save_broadcast to prevent mass-assignment vulnerabilities
WRITABLE_BROADCAST_FIELDS: tuple[str, ...] = (
	"title",
	"description",
	"campaign",
	"reference_doctype",
	"template_variable_map",
	"recipient_source",
	"recipient_list",
	"scheduled_time",
	"schedule_mode",
)

WRITABLE_CHANNEL_FIELDS: tuple[str, ...] = (
	"channel",
	"use_batched_enqueue",
	"template_variables",
	"scheduled_time",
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
	"is_lead_automation_broadcast",
	"lead_automation_rule",
	"email_account",
	"email_template",
	"subject_override",
	"from_name",
	"sms_account",
	"sms_template",
)

# Pagination limits for draft recipients preview
DEFAULT_DRAFT_PAGE_LENGTH: int = 20
MAX_DRAFT_PAGE_LENGTH: int = 100

# Date range presets for broadcast listing
DATE_RANGE_TODAY: str = "today"
DATE_RANGE_7DAYS: str = "7days"
DATE_RANGE_30DAYS: str = "30days"
DATE_RANGE_MONTH: str = "month"
DATE_RANGE_QUARTER: str = "quarter"
DATE_RANGE_CUSTOM: str = "custom"

# Stale queue limits and messages
STALE_QUEUED_MINUTES: int = 30
ERROR_NO_RECIPIENTS_QUEUED: str = "No recipients were queued"

# Nothing happened on a sending channel for this long: its job is gone, and the people left are failed.
# AWS holds messages back by itself for up to AWS_META_LIMIT_RETRY_HOURS, so it gets a day more than that.
STALLED_HOURS: int = 6
STALLED_AWS_HOURS: int = 96
STALLED_ERROR_CODE: str = "SEND_STALLED"
STALLED_AWS_ERROR_CODE: str = "NO_DELIVERY_REPORT"

# Meta did not deliver a marketing message because the person gets too many of them
META_LIMIT_ERROR_CODE: str = "131049"
# AWS sends such a message again by itself for this long (`window_h` in aws-bulk-messaging)
AWS_META_LIMIT_RETRY_HOURS: int = 72
# On the people of a file that AWS did not send
FILE_REJECTED_ERROR_CODE: str = "AWS_FILE_REJECTED"

# Why AWS skipped a person before it called Meta. A pause after META_LIMIT_ERROR_CODE ends by itself
AWS_PAUSED_ERROR_CODE: str = "SUPPRESSED_COOLDOWN"
AWS_OPTED_OUT_ERROR_CODE: str = "SUPPRESSED_OPT_OUT"
AWS_INVALID_NUMBER_ERROR_CODE: str = "SUPPRESSED_INVALID"
AWS_HOLD_EXPIRED_ERROR_CODE: str = "BREAKER_HOLD_EXPIRED"
# These people are never sent to again, also when someone picks them for a Retry
NEVER_RETRY_ERROR_CODES: tuple[str, ...] = (
	"INVALID_ADDRESS",
	AWS_OPTED_OUT_ERROR_CODE,
	AWS_INVALID_NUMBER_ERROR_CODE,
)
MAX_FAILURES_PER_REQUEST: int = 1000

# In-flight recipient statuses preventing completion
PENDING_RECIPIENT_STATUSES: tuple[str, ...] = ("Queued", "Retrying", "Sending")





