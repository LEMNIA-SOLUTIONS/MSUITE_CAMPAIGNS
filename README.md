### MSuite Campaigns

MSuite Campaigns for the MSuite platform.

The Campaign module provides multi-channel marketing campaign orchestration and aggregated analytics across Ads, Social Posts, and WhatsApp channels.

#### Desk Workspace (Backend-only installs)
- Ships the `MSuite Campaigns` Desk Workspace (`campaign/workspace/msuite_campaigns/msuite_campaigns.json`) so backend-only installs without `msuite_frontend` can navigate directly in Frappe Desk.
- Links `Marketing Campaign`, `Campaign Calendar Event`, `Marketing Campaign Insight`, `Broadcast`, `Recipient List`, and `Performance Labels`.
- Visible to `System Manager`, `MSuite Admin`, `Campaign Manager`, and `Campaign User` (matching `msuite_core.services.permissions.roles`). No custom reports are shipped.

#### Features & Architecture
- **Marketing Campaign Insight Compaction Model**: Prevents unbounded table growth with multi-tier storage:
  - `LIFETIME`: Single row per campaign using deterministic `insight_key` upserts.
  - `DAY`: Bounded 7-day refresh window for active campaign metrics.
  - `WEEK`: ISO Monday rollup compacting older daily rows beyond retention cutoff.
- **Indexed name lookup**: `campaign_name` has a search index and `campaign_name_exists` compares the bare column (case and trailing-space insensitivity come from the `utf8mb4_unicode_ci` collation, which also ignores accents). The `trim_campaign_names` patch trims legacy padded names and skips, and logs via `frappe.log_error`, any row whose trimmed name would collide.
- **Deduplication Patch**: `campaign_compact_insight_rows` backfills deterministic `insight_key` and cleans up duplicate legacy rows.
- **Metric Catalog & Performance**: Canonical metric catalog definitions and readers without double-counting.
- **Cross-Campaign Overview & Dashboard**:
  - `get_campaigns_overview` supports flexible periods (`7d`, `mtd` / `month`, `90d` / `qtr`) with previous-period comparison totals.
  - Cross-campaign rollup for `reach`, `engagement`, `conversions`, and `paused_campaigns` count.
  - Code-defined `lead_goal` Int custom field on `Marketing Campaign`, auto-synced via `after_migrate`.
- **Plan Limits & Gating (`msuite_plan_gates`)**:
  - `Marketing Campaign`: Gated by `campaigns_per_month` (product `CAMPAIGNS`, `period="month"`), limiting new campaigns created per calendar month.
  - `Audience`: Gated by multi-channel feature gate (`bulk_messaging`) and `campaigns_audiences` (product `CAMPAIGNS`, `period="total"`), limiting total active audience lists. Audience member capacity is gated directly on the parent `Audience` by `campaigns_audience_size` (product `CAMPAIGNS`, `period="total"`), counting `members` rows held in document memory to enforce maximum contacts per audience (allowing edits to existing over-cap audiences unless member rows are added).
  - All gates support 80% proactive warnings on prospective writes, fail-open resiliency, and transitional unenforced bypass when features are not in the active plan payload.
- **AWS Pipeline Engine Routing (`msuite_campaigns.aws_pipeline.dispatch`)**:
  - Bulk Email routing honours the provider-pushed `email_bulk_engine` in `plan_data`:
    - `Relay`: Bulk Email Messages route via Standard delivery (connected mailbox relay), overriding document-level `delivery_engine`.
    - `SES`: Bulk Email Messages route via the AWS pipeline. An `SMTP/IMAP` sender (either basic-auth `smtp_password` or Frappe Connected App `client_oauth`) goes to AWS. A `Gmail OAuth` or `Outlook OAuth` (`msuite_oauth`) sender goes to AWS (sent through the mailbox) only when the provider's `email_ses_domain_verified` box is explicitly unchecked; when it is checked, or the key is absent (older provider), the sender stays on Relay and a warning is logged.
    - **Unsupported mailbox fallback**: When the registered `msuite_mailbox_auth_classifiers` hook classifies an `Email Account` as `unsupported` (for example, empty SMTP password, missing `connected_app`/`connected_user`, `needs_reauth = 1`, or missing/unknown provider), `email_routes_to_standard` returns `True` (so `should_use_aws` returns `False`), logs the reason to `frappe.logger("aws_pipeline")`, and adds an `Info` Comment on the `Broadcast` when one is in scope (no-op on the legacy `Bulk Email Message` path).
  - The same guard, `email_routes_to_standard`, is applied by `broadcast.aws.should_use_aws` to `Email` channel rows, so the Broadcast path honours the pushed `Relay` engine, the `msuite_oauth` rule, and the `unsupported` fallback too. SMS and WhatsApp rows, and sites with no pushed engine, are unchanged (aside from `unsupported` Email Accounts routing Standard). The client no longer picks the engine: a blank `delivery_engine` on a Broadcast channel row is decided by the server at send time (`hub.resolve_delivery_engine`, which calls `should_use_aws`) and stored once. A pushed `SES` engine therefore sends a new Broadcast through AWS with no setting on the client. A row that already holds `AWS` or `Standard` keeps it, so a retry stays on the first engine.
    - Unset / Legacy: Preserves document-level `delivery_engine` (`AWS` or `Standard`).
  - Recipient count threshold: `get_min_recipient_threshold()` delegates to `plan_enforcer.get_aws_min_recipient_threshold()`. When `count <= threshold` (where threshold > 0), the blast routes via Standard delivery and updates `delivery_engine` on the document to `Standard`. Blasts with `count > threshold` route via AWS when ready.
  - SMS and WhatsApp bulk message routing remains unaffected by email bulk engine settings.
  - Rollout note: default engine is `Relay`; set `SES` per client in provider plan data before deploying to high-volume clients.



- **Audience File Import (`validation_import_adapter`, `audience/api/v1/recipient_list.py`)**:
  - Imports audience members from Excel (`.xlsx`/`.xls`) and CSV files via `msuite_core.utils.files`.
  - `preview_file` and `parse_file_rows` enforce document-level `File` read permission via `require_file_read` before reading private files.
  - Rejects files exceeding `AUDIENCE_IMPORT_MAX_BYTES` (default 10 MB, `site_config` key `audience_import_max_bytes`) and stops parsing at `AUDIENCE_IMPORT_MAX_ROWS` (default 50,000, `site_config` key `audience_import_max_rows`), both read via `msuite_core.utils.config.get_int_conf`.
  - Formatted Excel date cells (e.g. `dd-mmm-yy`) are preserved as text strings (e.g. `13-Nov-26`) in member `recipient_data` instead of turning into `2026-11-13 00:00:00`.
  - CSV midnight timestamps (`YYYY-MM-DD 00:00:00`) are normalized to date-only strings (`YYYY-MM-DD`).

- **Campaign Calendar Event Sync (`campaign/doctype/campaign_calendar_event/campaign_calendar_event.py`)**:
  - Uses `autoname: "hash"` instead of the shared `CCE-.YYYY.-.#####` `tabSeries` counter so concurrent saves do not contend on a single series row; existing `CCE-` events are still updated in place.
  - Indexed on `(event_type, source_name)` via `on_doctype_update()`, registers `on_source_save` on `on_update` only (so inserts sync once), reuses the in-memory `doc`, and skips writing when serialised fields are unchanged.
  - `on_source_save`, `on_source_delete`, and `backfill_all` re-raise `frappe.QueryDeadlockError` so callers and background job retries do not continue on a rolled-back transaction; non-conflict errors are still logged to `Error Log`.
- **Unified Broadcast & Legacy Coexistence**:
  - `campaign_bridge` (`broadcast/campaign_bridge.py`): Shared bridge helper for channel adapters (WhatsApp, Email, SMS) providing `has_broadcast_rows` and `unmigrated(legacy_doctype, names)` (R16' legacy coexistence filtering), `rows_for`, `preview_rows` (gating on recipients > 0), `run` (checking Broadcast write permission and channel roles, skipping when 0 queued), `pause`, `resume`, and `stop` backed by `broadcast.hub` lifecycle operations with write permission checks.
  - `list_channels(campaign)` (`campaign/api/v1/composer.py`): reads `Social Post`, `Ad Campaign`, `Broadcast`, and legacy `Bulk WhatsApp Message` rows via `frappe.get_list` gated on `frappe.has_permission(..., "read")` (returning `[]` for channels the caller cannot read), reads `Social Post Destination` child rows only for permitted posts, reads `Social Account` labels via `frappe.get_list` falling back to the account ID when the caller cannot read the account, normalizes `is_paused = (channel status == "Paused")` and status directly from child channel rows across both candidate and resolved legacy broadcasts, and deduplicates against migrated `Bulk WhatsApp Message` records via `broadcast.legacy.resolve`.
  - `list_whatsapp_blasts(campaign="", search="", limit=50)` (`campaign/api/v1/composer.py`): checks `Marketing Campaign` read when `campaign` is supplied, requires `Bulk WhatsApp Message` read when `campaign` is omitted, queries via `frappe.get_list`, and clamps `limit` with `clamp_page_length` (default `50`, max `api_list_max_page_length`).
  - Campaign rollups in `analytics.py` (`sync_marketing_campaign_insights`, `_sync_campaign_day`, `_sync_campaign_lifetime`): aggregate `Channel Message` rows where `reference_doctype IN ('Broadcast', 'Bulk WhatsApp Message')` and sum recipient counts without double-counting migrated blasts.

#### Campaign Validation & Activity (UAT fixes)
- **End date means the whole day** (ADM3-010, ADM3-011): `marketing_campaign.py` saves an end date picked as a day (midnight) as 23:59:59 of that day (`msuite_core.utils.dates.normalize_end_of_day`). The patch `normalize_campaign_end_dates` fixes stored campaigns once (idempotent, logs the count). Child ads may end at or before the campaign end; a legacy midnight campaign end counts as the end of that day.
- **Campaigns complete on their own** (ADM3-016): `complete_due_marketing_campaigns` (`campaign/services/lifecycle.py`) runs in the 5-minute scheduler and completes every Active or Paused campaign whose end date has passed through the normal `complete_campaign` path. A failure on one campaign is logged and does not stop the others; a second run finds nothing to do.
- **Retired objectives** (ADM3-023): a new Marketing Campaign cannot use `Traffic` or `Sales` (`NEW_CAMPAIGN_HIDDEN_OBJECTIVES`, same as the ad composer). Campaigns that already hold one keep it and can be edited; `duplicate_campaign` keeps the objective of its source (`flags.keep_legacy_objective`). This app does not import `msuite_ads`, so the list is repeated here.
- **Unique names**: a campaign name must be unique (case-insensitive). `make_unique_campaign_name` adds a numeric suffix on automatic paths (duplicate, recurring clone, dispatch hub, agent tools); a manual duplicate name is rejected with `CampaignNameExistsError` (HTTP 409; clients match the status because the site's response sanitizer removes `exc_type`).
- **Limits**: budget is `0` to `MAX_CAMPAIGN_BUDGET` (500,000), validated in `marketing_campaign.py` and mirrored in `frontend/src/shared/constants/limits.js`. Name and UTM lengths are capped; UTM values are slugged with `slugify_utm` (lowercase, underscores).
- **`get_campaign_activity(campaign)`** (`campaign/api/v1/composer.py`): latest `CAMPAIGN_ACTIVITY_LIMIT` (8) activity rows, including legacy `Campaign` references; returns `[]` for a campaign with no history.
- **`check_campaign_name(name, exclude="")`** (`campaign/api/v1/composer.py`): returns `{"exists": bool}` for a campaign name using the same trimmed, case-insensitive rule as the save-time check (`campaign_name_exists`). `exclude` is the campaign id being renamed. Empty or blank names return `exists: false`. Needs read permission on Marketing Campaign. The Create campaign drawer calls it while the user types; `save_campaign` stays the final guard.
- **Action Permission Checks**:
  - `reschedule_event` (`campaign/api/v1/calendar.py`) requires `Event` write permission before modifying `Meeting` events.
  - `launch_ai_call_broadcast` (`broadcast/api/v1/broadcast.py`) requires AI Calling role access (`_can_use_ai_calling()`), `Recipient List` read, and `Marketing Campaign` write (when a campaign is linked).
  - `duplicate_campaign` / `bulk_duplicate_campaigns` and `delete_campaign` / `bulk_delete_campaigns` (`campaign/api/v1/composer.py`) check read/create or delete permissions on every target campaign and all linked children (`Social Post`, `Ad Campaign`, `Ad Set`, `Ad`, `Bulk WhatsApp Message`, `Email Campaign`, `Broadcast`) up front, refusing the whole request if any check fails.
  - `bulk_delete_broadcasts` and `bulk_delete_audiences` (`audience/api/v1/audience.py`) reject batches exceeding `bulk_delete_max_items` (default `100`) with `frappe.ValidationError` before deleting anything. `bulk_delete_broadcasts` wraps each campaign's cascade deletion (children + parent) in a database savepoint; any child or parent deletion failure rolls back that campaign and reports it in `failed` (`[{"name": ..., "reason": ...}]`).
  - `import_csv_to_campaign` (`campaign/api/bulk_import.py`) requires `Social Post` create permission before creating the Social Post.
  - `dispatch.hub._authorize` (`dispatch/hub.py`) requires `Marketing Campaign` create permission when `marketing_campaign` is omitted.
  - `list_audiences` (`audience/api/v1/audience.py`) checks read permission (`Audience`, or `Recipient List` when `Audience` DocType is absent) before returning `[]`, and clamps `limit` (default `100`, max `api_list_max_page_length`, default `200`).
  - `list_marketing_campaigns` and `count_marketing_campaigns` (`campaign/api/v1/composer.py`) query via `frappe.get_list` so User Permissions are enforced, clamp `limit` via `clamp_page_length` (default `100`, max `api_list_max_page_length`), and refuse caller-chosen `fields` or `filters` that reference fields the caller cannot read (`frappe.PermissionError`). `save_campaign` and `bulk_update_campaign_status` check per-record permissions and save without `ignore_permissions=True`.
- **POST-only mutating endpoints**: All 65 mutating/action whitelisted endpoints require `POST` (`methods=["POST"]`), guarded by `msuite_campaigns/tests/test_post_only_msuite_campaigns.py`.
- `msuite_campaigns.broadcast.api.v1.unsubscribes.save_unsubscribe` accepts `POST` only; `GET` requests are refused.

### Recipient Lists and Broadcasts

The Recipient Lists and Broadcasts system unifies list management and multi-channel message delivery across WhatsApp, Email, and SMS.

#### DocTypes

The architecture consists of six doctypes:
- `Recipient List`: Parent document that manages recipient lists. It uses `autoname: field:list_name`. It replaces `Audience`, `WhatsApp Recipient List`, and `Email Recipient List`.
  - **Phone region** (`default_region`) is a two-letter country code, such as `IN` or `US`. It is used only for a number without a country code. A new list without one takes the default region of MSuite Settings. A code that is not a country is refused.
  - **Contacts of a new list**: a phone that is not valid marks only its contact, and the list is saved. A row is a duplicate when an earlier row has the same phone and the same email. Two people with one email address both stay.
  - **Valid Phones** and **Valid Emails** count each address once, also when two contacts share it.
  - **Valid Emails** (`valid_email_count`) is the number of people an email broadcast goes to (`contacts_for`). It leaves out `invalid` and `disposable` addresses and who unsubscribed. It includes addresses that are not verified, for example `Pending` or `catch_all`.
  - **Planned recipients** (`planned_recipient_count`) of a Draft or Scheduled broadcast is the number of people that a launch would reach now. `count_reachable` counts them per list and channel with the rules of `contacts_for`: change both together. People added by hand are counted with the rules of the launch preview. The number is 0 when the user cannot read the list. It can still include someone who unsubscribed on their Contact and is not marked on the list. The launch preview leaves this person out.
- `Recipient Contact`: Child table of `Recipient List`. It stores individual contact details, channel opt-out flags, and custom JSON payload data. Both `phone_e164` and `raw_phone` carry `search_index: 1` for fast SMS consent lookups.
- `Broadcast`: Central campaign broadcast document. It uses `autoname: BC-.YYYY.-.#####`. It is not submittable. It replaces `Bulk WhatsApp Message`, `Bulk Email Message`, and `Bulk SMS Message`.
- `Broadcast Channel`: Child table of `Broadcast`. It holds channel configuration and delivery metrics for one channel. Each broadcast allows at most one row per channel type.
- `Broadcast Product`: Child table of `Broadcast`. It references product items for WhatsApp catalog and product messages.
- A person in a broadcast has no DocType here. The record is one `Channel Message` (see "One Channel Message per person").

##### Broadcast Fields

| Fieldname | Label | Type | Description |
|---|---|---|---|
| `title` | Title | Data | Title of the broadcast. |
| `status` | Status | Select | Derived lifecycle status. |
| `campaign` | Marketing Campaign | Link | Linked Marketing Campaign. |
| `recipient_source` | Recipient Source | Select | Recipient List or Individual. |
| `recipient_list` | Recipient List | Link | Linked Recipient List document. |
| `schedule_mode` | Schedule Mode | Select | `Same for all channels` (default) or `Per channel`. |
| `scheduled_time` | Scheduled Time | Datetime | Optional future dispatch time. In `Same for all channels` mode every channel uses it. In `Per channel` mode it is derived as the earliest channel time (read from the rows). |
| `launched_at` | Launched At | Datetime | Timestamp when launch started. |
| `total_recipients` | Total Recipients | Int | Total recipients across channels. |
| `launch_error` | Launch Error | Small Text | Error message if launch fails. |
| `description` | Description | Small Text | Description of the broadcast. |
| `channels` | Channels | Table | Child table of Broadcast Channel rows. |
| `products` | Products | Table | Child table of Broadcast Product rows. |
| `legacy_doctype` | Legacy DocType | Data | Source legacy doctype name. |
| `legacy_name` | Legacy Name | Data | Source legacy document name. |

##### Broadcast Channel Fields

| Fieldname | Label | Type | Description |
|---|---|---|---|
| `channel` | Channel | Select | WhatsApp, Email, or SMS. |
| `status` | Status | Select | Status of the channel execution. |
| `scheduled_time` | Scheduled Time | Datetime | Dispatch time for this channel. Only allowed when the Broadcast's `schedule_mode` is `Per channel`; empty means send at launch. |
| `delivery_engine` | Delivery Engine | Select | Read-only. Blank until the server decides it at send time: AWS or Standard. |
| `use_batched_enqueue` | Use Batched Enqueue | Check | Enables batched background enqueue. |
| `template_variables` | Template Variables | Code | JSON mapping of template variables. |
| `recipient_count` | Recipient Count | Int | Total recipients for this channel. |
| `sent_count` | Sent Count | Int | Count of sent messages. |
| `delivered_count` | Delivered Count | Int | Count of delivered messages. |
| `read_count` | Read Count | Int | Count of read messages. |
| `failed_count` | Failed Count | Int | Count of failed messages. |
| `bounced_count` | Bounced Count | Int | Count of bounced email messages. |
| `opened_count` | Opened Count | Int | Count of opened email messages. |
| `clicked_count` | Clicked Count | Int | Count of clicked email links. |
| `unsubscribed_count` | Unsubscribed Count | Int | Count of unsubscribed recipients. |
| `retry_count` | Retry Count | Int | Count of delivery retry attempts. |
| `launch_error` | Launch Error | Small Text | Error text recorded during launch. |
| `whatsapp_account` | WhatsApp Account | Link | Linked WhatsApp Account document. |
| `whatsapp_template` | WhatsApp Template | Link | Linked WhatsApp Templates document. |
| `variable_type` | Variable Type | Select | Common or Unique template variables. |
| `from_number` | From WhatsApp Number | Data | WhatsApp sender phone number. |
| `attach` | Attach | Attach | Media file attachment for WhatsApp. |
| `is_mpm` | Enable MPM | Check | Multi-Product Message flag. |
| `mpm_header` | MPM Header | Data | Header text for Multi-Product Message. |
| `thumbnail_product_retailer_id` | Thumbnail Product Retailer ID | Data | Retailer ID for product thumbnail. |
| `is_carousel_template` | Is Carousel Template | Check | Carousel template flag. |
| `carousel_catalog` | Carousel Catalog | Link | Linked Meta Product Catalog. |
| `offer_expires_at` | Offer Expires At | Datetime | Expiration timestamp for offer. |
| `coupon_code` | Coupon Code | Data | Offer coupon code string. |
| `tap_target_url` | Tap Link URL | Data | Destination URL for tap link. |
| `tap_target_title` | Tap Link Title | Data | Display title for tap link. |
| `is_lead_automation_broadcast` | Is Lead Automation Broadcast | Check | Lead automation flag. |
| `lead_automation_rule` | Lead Automation Rule | Link | Linked Messaging Automation document. |
| `email_account` | Sender Email Account | Link | Linked Email Account document. |
| `email_template` | Email Template | Link | Linked Email Template document. |
| `subject_override` | Subject Override | Data | Subject line override for email. |
| `from_name` | From Name | Data | Sender display name for email. |
| `sms_account` | SMS Account | Link | Linked SMS Account document. |
| `sms_template` | SMS Template | Link | Linked SMS Template document. |
| `estimated_credits` | Estimated Credits | Float | Pre-send estimated SMS credit cost. |
| `actual_credits` | Actual Credits | Float | Total billed SMS credit usage. |

#### Scheduling

- `Broadcast.schedule_mode` decides how channels are timed. Existing Broadcasts are set to `Same for all channels` by patch `set_broadcast_schedule_mode`.
- Validation (`Broadcast.validate`): in `Same for all channels` mode no row may carry a time; in `Per channel` mode a Draft or Scheduled row's time cannot be in the past (the error names the channel); a launched row's time cannot change and a launched row cannot be removed; at least one channel row stays.
- Switching mode on a saved Broadcast: Per channel to Same clears row times; Same to Per channel seeds empty row times from the parent time.
- `clone_broadcast` keeps `schedule_mode` and copies times only while they are still in the future.
- `save_broadcast` on an existing Broadcast edits rows in place, matched by channel: Draft and Scheduled rows take the new values and keep their status; a launched row is kept exactly as stored (payload values for it are ignored) and cannot be omitted; channels not yet on the Broadcast are added as Draft; omitted Draft or Scheduled rows are removed.
- Schedule times given with a time zone offset (for example `...T10:00:00+05:30` or `...Z`) are converted to the site time zone before any comparison (`broadcast/schedule_time.py::to_site_datetime`).

#### Lifecycle and Transitions

Broadcasts and channels use nine statuses: `Draft`, `Scheduled`, `Queued`, `In Progress`, `Paused`, `Completed`, `Partially Failed`, `Failed`, and `Cancelled`.

##### Allowed Transitions

| From Status | Allowed Target Statuses |
|---|---|
| `Draft` | `Scheduled`, `Queued`, `Cancelled` |
| `Scheduled` | `Draft`, `Queued`, `Cancelled` |
| `Queued` | `In Progress`, `Paused`, `Cancelled`, `Failed` |
| `In Progress` | `Paused`, `Completed`, `Partially Failed`, `Failed`, `Cancelled` |
| `Paused` | `Queued`, `In Progress`, `Cancelled` |
| `Partially Failed` | `Queued` |
| `Failed` | `Queued` |
| `Completed` | None (terminal) |
| `Cancelled` | None (terminal) |

##### Status Rollup Rules

The parent `Broadcast.status` is derived from child `Broadcast Channel` rows using fixed precedence:
1. If no channel rows exist or all rows are `Draft`, status is `Draft`.
2. If all channel rows are `Cancelled`, status is `Cancelled`.
3. If any channel row is `In Progress`, status is `In Progress`.
4. If any channel row is `Queued`, status is `Queued`.
5. If any channel row is `Paused`, status is `Paused`.
6. If any channel row is `Scheduled`, status is `Scheduled`.
7. If any channel row is `Draft` while others finished, status is `Draft`.
8. When all rows are terminal (`Completed`, `Cancelled`, `Failed`, `Partially Failed`):
   - If all channel rows are `Failed`, status is `Failed`.
   - If any channel row is `Failed` or `Partially Failed`, status is `Partially Failed`.
   - Otherwise, status is `Completed`.

#### Send Flow

Message delivery executes in seven stages:
1. **Save / Launch Request**: The user saves a `Broadcast` in `Draft` or `Scheduled` status via `api.v1.broadcast.save_broadcast`, or launches it via `api.v1.broadcast.launch_broadcast`. These whitelisted API methods enforce permission checks (`write` permission on `Broadcast`). When launching, execution delegates to `hub.launch`.
2. **Materialize**: Inside `hub.launch`, each channel executes with savepoint isolation. The hub validates the channel using the adapter's optional `validate_channel` function. It calls `materializer.materialize(broadcast, channel)` to load recipient contacts, normalize phone numbers and emails, exclude opted-out contacts, and add one `Channel Message` per person in batches of 1000, with status `Queued` and no conversation. Then the hub puts these messages in the Inbox of the sender account. It creates that Inbox when the channel has none.
3. **Launch**: `hub.launch` calls `lifecycle.launch(broadcast, channel)`, which also runs `plan_enforcer.check_broadcast_launch` to enforce plan limits and channel monthly quotas. Each channel uses its effective time (`Broadcast.effective_time(row)`: the parent `scheduled_time` in `Same for all channels` mode, the row's own `scheduled_time` in `Per channel` mode). If it is in the future, the channel transitions to `Scheduled`. Otherwise (empty or past), the channel transitions to `Queued` and updates the parent status.
4. **Start Channel**: When a channel transitions to `Queued`, `hub.launch` calls `hub.start_channel(broadcast, channel)`. `hub.start_channel` advances channel status from `Queued` to `In Progress` via `lifecycle.transition_channel`. It routes delivery based on whether AWS delivery is enabled: it calls `aws.export_and_enqueue_channel` if AWS is configured and eligible, or `enqueue.enqueue_broadcast_channel` for the Standard engine.
   - **Delivery Engine Selection Rule**: The server decides this, not the client (the field is read-only and not in `WRITABLE_CHANNEL_FIELDS`). A blank row is decided once and stored. AWS execution plane is used **only** when all four conditions are met:
     1. **Provider Master Switch**: The provider's `MSuite AWS Settings` has `enabled = 1` (pushed in the client's plan payload as `aws_enabled == True`).
     2. **Plan Bulk Feature**: The client's plan enables bulk messaging for the channel (`plan_enforcer.is_bulk_enabled(channel)`).
     3. **Recipient Threshold**: The channel recipient count exceeds the threshold (`recipient_count > threshold` when `aws_min_recipient_threshold > 0`). Blasts with `recipient_count <= threshold` route via Frappe Standard engine.
     4. **Provider Connection**: Client workspace has `provider_url` and `api_key` configured in `MSuite Settings`.
     Otherwise, execution automatically routes to the **Frappe Standard** queue (`enqueue.enqueue_broadcast_channel`).
5. **Standard Enqueue or AWS Hand-off**:
   - For `Standard`: `enqueue.enqueue_broadcast_channel` splits recipients into chunks of 500 and queues background jobs that run `enqueue.run_chunk`. For each recipient, the chunk locks the message, checks that the channel is still active, calls the adapter's `send_one`, saves the result, and commits. An exception in `send_one` marks only that recipient `Failed`.
   - For `AWS`: `aws.export_and_enqueue_channel` builds one manifest line per queued recipient with the adapter's `manifest_header` and `manifest_row`. It requests an upload URL from the provider and uploads the manifest. It then calls the adapter's `sync_secret`, asks the provider to trigger the AWS campaign (`aws_pipeline.client.trigger_campaign`), and queues the job `aws.record_outbound`. The job calls the adapter's `record_outbound` for each recipient, which puts the message in its Inbox conversation. One job does 1,000 recipients and queues the next job. The status of each person comes from the email send results and SES events, and from the WhatsApp webhooks. AWS reports no result per person for SMS, so those recipients stay `Queued`. Counters come from DynamoDB through `rollup.channel_metrics`.
6. **Webhooks**: Gateways deliver status webhooks for sent, delivered, read, bounced, and failed events. The webhook finds the recipient by `provider_message_id` with `recipients.get_recipient` and calls `recipients.apply_result`. A status never moves backwards.
7. **Counters**: Webhook and worker events call `counters.request_counter_refresh(broadcast, channel)`. This queues a debounced refresh job. The job executes one grouped SQL query to update channel counter columns. When all recipients reach terminal statuses, the job transitions the channel to `Completed`, `Partially Failed`, or `Failed`.
8. **Completion and failure**: `enqueue.run_chunk` requests a counter refresh when it ends, so a Standard channel completes even when the gateway sends no status webhooks. If the hand-off in `hub.start_channel` raises an error, the channel moves from `In Progress` to `Failed` and `launch_error` holds the message. Background jobs start after the database commit (`enqueue_after_commit`). When AWS cannot send a file, it calls `aws_results.receive_rejected_file`. The channel becomes `Failed` (or `Partially Failed` after a Retry), the people who wait become `Failed` and can be retried, and `launch_error` holds the reason. If AWS may have queued some people, only `launch_error` is saved, because a Retry could send a message twice. A second report of the same file keeps the first reason. The CRM report page shows the `launch_error` of each channel that is not `Completed`. A Retry clears it for the channels it sends again. After a retry of one WhatsApp message, reports about the earlier AWS file are ignored.

#### Channel Adapter Contract

External channel apps integrate by registering dotted paths in `hooks.py`:
```python
broadcast_channel_adapters = ["<app_module>.broadcast_channel.ADAPTER"]
```

The adapter dictionary must contain the following keys:
- `channel`: Channel name string (`WhatsApp`, `Email`, or `SMS`).
- `send_one`: Function `(broadcast_doc, channel_row, recipient: dict) -> dict`. Sends one message. Returns `{"status": "Sent" | "Failed", "provider_message_id": str | None, "error_code": str | None, "failure_reason": str | None, "is_retryable": bool}`. As soon as the provider accepts the message, `send_one` must call `recipients.save_sent`, because a message that is not saved as sent is sent again. Work after that (the Inbox, CRM records, counters) goes through `recipients.run_bookkeeping`, which logs an error and does not raise it. `send_one` does not save any other status.
- `manifest_header`: Function `(broadcast_doc, channel_row) -> dict`. Returns AWS manifest header dictionary with `bulk_doctype: "Broadcast"` and `bulk_doc_name: broadcast_doc.name`. The Email adapter also adds `mailbox`, `mailbox_provider`, and `mailbox_auth`, which `trigger_campaign` forwards to the provider for the mailbox daily-cap check and token routing. `aws_pipeline.manifest.header_line` refuses a header larger than 256 KB, for a Broadcast and for the bulk DocTypes, because the AWS senders read only that part of the file.
- `manifest_row`: Function `(broadcast_doc, channel_row, recipient: dict) -> dict`. Formats one recipient dictionary for AWS workers.
- `sync_secret`: Optional function `(broadcast_doc, channel_row) -> None`. Synchronizes credentials to AWS Secrets Manager. For Email, `smtp_password` accounts push `{host, port, security, username, password}`, `client_oauth` accounts push `{host, port, security, username, "auth": "oauth"}` (no password), and `msuite_oauth` accounts push nothing (provider holds their tokens).
- `record_outbound`: Optional function `(broadcast_doc, channel_row, recipient: dict) -> None`. Puts the message that AWS sends to one person in its Inbox conversation. It does not change the status. It raises its errors, and the job `aws.record_outbound` logs them.
- `validate_channel`: Optional function `(broadcast_doc, channel_row) -> None`. Validates account connections and template status. Raises `frappe.ValidationError` if invalid.

#### Permissions and Plan Gates

##### Permission Rules (P1)
- **Create, edit and launch**: A user needs `System Manager`, `MSuite Admin`, `Campaign Manager`, or the manager role of every channel on the broadcast (`WhatsApp Manager` for WhatsApp, `Email Manager` for Email, `SMS Manager` for SMS). `Campaign User` and the plain channel user roles (`WhatsApp User`, `Email User`, `SMS User`) are read-only and cannot create, edit, launch, or delete.
- **Delete**: A user needs an administrator role (`System Manager`, `MSuite Admin`, `Campaign Manager`) or the manager role of every channel on the broadcast (`WhatsApp Manager`, `Email Manager`, `SMS Manager`). `Campaign User` and the plain channel user roles cannot delete.
- **Read and Inspect**: Viewing a broadcast requires `System Manager`, `MSuite Admin`, `Campaign Manager`, `MSuite Viewer`, `Campaign User` (all channels), or at least one matching channel role (`WhatsApp User`/`WhatsApp Manager`, `Email User`/`Email Manager`, `SMS User`/`SMS Manager`). Users with partial roles only see channel rows and recipients that match their permissions. The system applies SQL filters via `permission_query_conditions`. `get_broadcast_recipients` checks the Broadcast and its channels, not `Channel Message`. The Campaign, Email, WhatsApp and SMS roles have no access to `Channel Message`, because that access also opens the Inbox chats.
- **Template Variable Record Sources (`record_fields`)**:
  - Allowed `reference_doctype` values for field-mapped template variables are restricted to `RECORD_FILL_DOCTYPES`: `CRM Lead`, `CRM Deal`, `Contact`, and `CRM Organization`.
  - Saving a `Broadcast` with field-mapped template variables checks `check_record_doctype` when the mapping or `reference_doctype` changes or the broadcast is still a draft, and checks `check_mapped_fields_readable` (DocType read plus `frappe.model.get_permitted_fields`) when the mapping or `reference_doctype` changes.
  - `preview_email` and `Broadcast.check_variables_filled` (used by `launch_warnings` and launch) call `fill_from_records` and `fill_names` with `check_permissions=True` (using `frappe.get_list` and permitted fields, skipping unreadable records/doctypes/fields); `materializer.py` stays `check_permissions=False` (`frappe.get_all`) so actual sends fill every recipient, and records each filled source (`doctype`, `record_name`, `fields`) in `Channel Message.filled_from` (`"{}"` when nothing was filled; `NULL` on legacy rows).
  - **Hiding unreadable filled values (server-side)**: `Channel Message.recipient_name`, `recipient_data`, and `filled_from` are at `permlevel` 1 (readable and writable only by `System Manager` and `MSuite Admin`). All hiding runs on the server via `record_fields.hide_unreadable_values`:
    - For users with `permlevel` 1 read access, nothing is hidden; for all other users, `get_broadcast_recipients` (page, export, and search) and `get_broadcast_skipped` ("Already unsubscribed" rows) blank `recipient_name` and remove `recipient_data` keys whose source record (including deleted records) or field the session user cannot read, while keeping list-supplied and typed values visible. Searching by `recipient_name` without `permlevel` 1 read matches only unhidden names. Every matching name is checked, in batches of `RECIPIENT_READ_BATCH`.
    - `record_fields.without_filled_values` returns a recipient without the values filled from records. The Email and WhatsApp apps use it for the text they store in the Inbox.
    - Only *read* permission counts: a role with just *select* (link pickers) sees values only from records shared with the user. The preview and launch warnings use the same rule.
    - Legacy rows (`filled_from` `NULL`, blank, or malformed) fail closed: Email `recipient_name` is hidden if any `CRM Lead` (`email`) or `Contact` (`email_id`) has that address and the user cannot read the record or its name fields; mapped `recipient_data` keys are removed if any matching `reference_doctype` record (also one no longer in `RECORD_FILL_DOCTYPES`) has that address and the user cannot read the record or the mapped field, or if that DocType no longer exists.
    - `clone_broadcast` (`_people_added_by_hand`) never copies a record-filled name (or legacy Email name matching a `CRM Lead` or `Contact`) into `individual_recipients` for any user including `Administrator`, keeping only typed names.
    - **Sent email behaviour**: `get_sent_email` also requires `"Email"` in `permitted_channels()`, runs `hide_unreadable_values` on a copy of the row, and when anything is hidden does not call the email adapter and returns `hidden: True` with empty `subject`, `html`, `from_email`, `from_name`, `rebuilt: False`, and the `to` address plus delivery status fields; the UI dialog (`EmailPreviewDialog` / `BroadcastReport`) shows the delivery steps, `To`, and an access notice instead of `From`, `Subject`, and the iframe.
    - **Desk**: Only `System Manager` and `MSuite Admin` see a recipient without a conversation in the `Channel Message` list. Other roles use the report API.
    - **Customised permissions note**: A site with customised `Channel Message` permissions (`Custom DocPerm`) must add the `permlevel` 1 read+write rows for `System Manager` and `MSuite Admin` itself.
  - **Behaviour change**: Desk drafts using another record type can no longer be saved or launched; already-launched broadcasts with an older `reference_doctype` can still be saved for status updates when `reference_doctype` and mapped fields are unchanged.

##### Plan Gates
- `check_broadcast`: Validates that the subscription plan includes the `bulk_messaging` feature before saving a broadcast.
- `check_broadcast_launch`: Checks the plan limit before a channel starts. For WhatsApp and SMS, it adds the recipients of this launch to the messages sent in the current month. For Email, it compares the recipients with the limit per send. Over the limit, it raises `frappe.ValidationError`.
- The plan gate on `Channel Message` checks the monthly WhatsApp limit again for each message at send. A message over the limit is not sent and becomes `Failed`.

#### Whitelisted API

##### `msuite_campaigns.broadcast.api.v1.broadcast`

| Method | Arguments | Returns |
|---|---|---|
| `list_broadcasts` | `filters="", search="", status="", template="", date_range="", date_from="", date_to="", start=0, limit=20, channel=""` | `{"rows": list[dict], "total": int}`. `channel` takes a channel name in any letter case, and an unknown one matches nothing. Supports `date_range` presets (`today`, `7days`, `30days`, `month`, `quarter`, `custom`). Rows and channels carry `planned_recipient_count` with row-level draft fallback for `recipient_count`. |
| `get_broadcast_metrics` | `date_range="", date_from="", date_to="", channel=""` | `{"total": int, "draft": int, "scheduled": int, "inProgress": int, "paused": int, "completed": int, "failed": int, "cancelled": int}` |
| `get_broadcast` | `name` | `dict` (Broadcast document with child rows. Each channel row that the user may see carries `channel_metrics`, `planned_recipient_count`, and live `retrying_count`. Top level includes `planned_recipient_count`.) |
| `save_broadcast` | `doc, launch=0, individual_rows="[]", name=""` | `{"name": str, "status": str, "results": dict}`. Only user-editable fields are accepted. Status, counters and timestamps are set by the system. A new broadcast always starts as `Draft`. |
| `launch_broadcast` | `name, individual_rows="[]"` | `dict[str, str]` (per-channel status) |
| `pause_broadcast` | `name, channel=""` | `dict[str, str]` (per-channel status via `hub.pause`). It commits. A channel that uses the AWS engine cannot be paused after the hand-off to AWS. |
| `resume_broadcast` | `name, channel=""` | `dict[str, str]` (per-channel status via `hub.resume`). A resumed Standard channel sends the recipients that are still `Queued` or `Retrying`. |
| `cancel_broadcast` | `name, channel=""` | `dict[str, str]` (per-channel status via `hub.cancel`). It commits. The recipients that still wait become `Skipped`. |
| `retry_failed_broadcast` | `name, channel=""` | `dict[str, str]` (per-channel status via `hub.retry`). Flips retryable Failed recipients to `Retrying`, clears old failure reason and error code, and begins delivery via `start_channel`. On AWS it skips the messages that AWS sends again by itself (see Known Limits). It raises an error when nobody is left to send to. It leaves out WhatsApp with a marketing template. |
| `retry_broadcast_recipient` | `name, recipient` | `dict[str, str]` (the channel and its new status). Sends one failed message again. On AWS it refuses a message that AWS sends again by itself. It refuses every WhatsApp marketing message. One WhatsApp message is sent directly from the site, also when AWS sent the broadcast. |
| `get_retry_result` | `name, recipient` | `dict` (`status`, `failure_label`, `failure_reason`, `error_code`, `is_retryable`). The report asks this after a retry of one message. A WhatsApp message that was not sent within `RETRY_WAIT_SECONDS` (5) goes back to `Failed`, and is never sent later. |
| `aws_results.receive_rejected_file` | JSON body, signed by the provider route key | `{"status": "ok"}` or `{"status": "ignored"}`. AWS calls it when it did not send a file. See Send Flow, step 8. |
| `aws_results.receive_send_failures` | JSON body `{"results": [...]}`, at most 1000, signed by the provider route key | `{"status": "ok", "applied": n, "skipped": m}` or `{"status": "ignored"}`. AWS calls it for WhatsApp and SMS people it gave up on without a provider webhook. |
| `delete_broadcasts` | `names` (JSON list string) | `{"deleted": list[str], "failed": list[dict]}` |
| `get_broadcast_progress` | `name` | `dict[str, dict]` (channel progress, percentages, and live `retrying_count`) |
| `get_broadcast_recipients` | `name, channel="", status="", search="", start=0, length=50, export=0` | `{"rows": list[dict], "total": int, "truncated": bool}`. The `status` `Opened` and `Clicked` match the people with an open or click time. |
| `get_broadcast_draft_recipients` | `name, search="", start=0, page_length=20` | `{"rows": list[dict], "total": int}` (preview contacts from linked Recipient List for Draft/Scheduled broadcasts). |
| `clone_broadcast` | `name` | `dict` (new Draft Broadcast document). The user needs create access to every channel on the source broadcast. |
| `get_available_channels` | None | `{"channels": list[str]}` (the channels a new broadcast can use, see "Which channels can send"). |
| `sending_email_accounts` | the arguments of a Frappe link query | `list[list[str]]` (name and address of each email account that can send, for "Send from"). |

##### `msuite_campaigns.audience.api.v1.recipient_list`

| Method | Arguments | Returns |
|---|---|---|
| `list_recipient_lists` | `search="", limit=100, start=0` | `list[dict]` (recipient list summaries) |
| `get_recipient_list` | `name` | `dict` (full Recipient List document) |
| `save_recipient_list` | `doc` | `{"name": str, "duplicates": int}`. `duplicates` is the number of rows left out. |
| `validate_phone` | `raw_phone, default_region=None` | `{"status", "e164", "country", "number_type", "reason", "raw"}`. Checks one phone with the rules of a list, and saves nothing. |
| `delete_recipient_list` | `name` | `{"success": bool, "name": str}` |
| `bulk_delete_recipient_lists` | `names` | `{"deleted": list[str], "failed": list[dict]}` |
| `get_contacts` | `recipient_list, search="", start=0, page_length=50, status=""` | `{"rows": list[dict], "total": int}` |
| `update_contact` | `contact_name, full_name=None, raw_phone=None, raw_email=None` | `dict` (updated contact) |
| `delete_contact` | `contact_name` | `{"success": bool, "name": str}` |
| `add_contacts_manual` | `recipient_list, contacts` | `{"added": int, "skipped": int, "summary": dict}`: `skipped` counts rows dropped as empty or already in the list; `summary` is the validation summary for the whole list |
| `preview_file` | `file_url` | `{"columns": list[str], "sample_rows": list[dict], "total_rows": int}` |
| `parse_file_rows` | `file_url, phone_column="", email_column="", name_column="", data_columns=None` | `{"rows": list[dict], "total": int}` |
| `fetch_doctype_contacts` | `doctype_to_import, phone_field, email_field="", name_field="", filters=None, limit=0, message_activity=None` | `{"rows": list[dict], "truncated": bool}` (`0`/invalid/`>1000` clamped to `MAX_LIST_LIMIT` `1000`). `message_activity` is the filter described in "Message activity filter". |
| `fetch_doctype_members` | the same as `fetch_doctype_contacts` | `{"rows": list[dict], "truncated": bool}` |
| `count_doctype_import` | `doc` (the form state of a list, saved or not) | `int` (the records that an import finds now, after all filters) |
| `get_message_activity_channels` | None | `list[dict]` (what a form needs to draw the filter: each channel with its Show choices and the filters of its pickers) |
| `import_contacts` | `recipient_list, file_url, phone_column="", email_column="", name_column="", data_columns=None, validate_now=1` | `{"imported": int, "total_contacts": int, "validation": dict}` |
| `import_from_doctype` | `recipient_list, doctype_to_import, phone_field, email_field="", name_field=""` | `{"imported": int, "total_contacts": int}` |
| `validate_recipient_list` | `recipient_list, force=0` | `dict` (validation summary) |
| `get_validation_summary` | `recipient_list` | `dict` (validation summary breakdown) |
| `search_doctypes` | `query=""` | `list[dict]` (search results) |
| `get_doctype_fields` | `doctype` | `{"phone_fields": list, "email_fields": list, "name_fields": list, "data_fields": list}` |
| `get_reachable_contacts` | `recipient_list, channel` | `{"reachable": int, "dropped": int, "reasons": dict}` |

#### Central Scheduler

The broadcast scheduler initiates scheduled dispatches:
- Function: `msuite_campaigns.broadcast.scheduler.start_due_channels() -> int`.
- Schedule: Runs every five minutes via `scheduler_events["cron"]["*/5 * * * *"]` in `hooks.py`.
- Operation:
  1. Finds channel rows with status `Scheduled` whose effective time is `<= now` (the row's `scheduled_time` in `Per channel` mode, the parent's otherwise).
  2. Verifies that the linked campaign is active via `is_campaign_active(campaign)`.
  3. Transitions each due channel row to `Queued`.
  4. Starts delivery via `hub.start_channel(broadcast, channel)`.
  5. Catches individual row errors, logs to `tabError Log`, and continues remaining broadcasts.

#### Data Migration

The migration module ports historical data into unified models:
- Module: `msuite_campaigns.broadcast.migration` and `msuite_campaigns.broadcast.legacy`.
- Coexistence rule: while the legacy record of a migrated `Broadcast` still exists, campaign analytics and the campaign calendar skip that `Broadcast`. The old code still counts and shows the legacy record. The check uses `legacy_doctype` and `legacy_name` at run time. After the legacy record is deleted, the `Broadcast` counts and shows on its own.
- In-flight rule: In-progress or paused legacy bulk messages migrate with status `Paused`. This prevents unexpected background delivery after migration.
- `migration.run(dry_run=True, batch_size=1000)`: Migrates lists and bulk messages in transactional batches. When `dry_run=True`, it performs validation without writing changes.
- `migration.run` writes the people to `Channel Message`, so the site needs `msuite_inbox`. If the message of a person is already in the Inbox, it becomes the record of that person.
- `migration.verify() -> dict`: Compares source counts against target counts across all six legacy doctypes.
- `legacy.resolve(legacy_doctype, legacy_name) -> str | None`: Maps legacy document names to unified `Broadcast` or `Recipient List` names.
- `legacy.repoint_legacy_references(dry_run=False) -> dict`: Updates foreign key references on `Channel Message`, `Marketing Campaign`, and `Msuite Email Unsubscribe`.
- Site execution commands:
  ```bash
  bench --site lemnia.localhost execute msuite_campaigns.broadcast.migration.run --args "(True, 1000)"
  bench --site lemnia.localhost execute msuite_campaigns.broadcast.migration.run --args "(False, 1000)"
  bench --site lemnia.localhost execute msuite_campaigns.broadcast.migration.verify
  bench --site lemnia.localhost execute msuite_campaigns.broadcast.legacy.repoint_legacy_references --args "(False,)"
  ```

#### Staged Deletion

Legacy models will be removed in a later release after frontend cutover:
- Patch: `msuite_campaigns/patches/delete_legacy_bulk_doctypes.py`.
- State: Disabled and omitted from `patches.txt`.
- Guard conditions: The patch aborts unless three conditions are met:
  1. `migration.verify()` reports zero mismatches.
  2. `migration.run(dry_run=False)` produces zero new records.
  3. `confirm_delete=1` argument is passed.
- Order of deletion: `Bulk WhatsApp Message Product` -> `WhatsApp Recipient` -> `Email Recipient` -> `SMS Recipient` -> `Bulk WhatsApp Message` -> `Bulk Email Message` -> `Bulk SMS Message` -> `WhatsApp Recipient List` -> `Email Recipient List` -> `Audience Member` -> `Audience`.
- Checklist reference: See `/Users/abhishek/Frappe/docs/superpowers/plans/legacy-removal-checklist.md`.

#### Configuration

The unified broadcast system provides one configuration flag:
- Key: `msuite_broadcast_enabled` in `site_config.json` (defaults to `False`).
- Behaviour: When `False`, automation actions and lead updates route through legacy bulk messaging doctypes. When `True`, actions route through unified `Broadcast` and `Recipient List` models.

#### Known Limits

- Memory capacity: The materializer loads recipient lists into memory during chunking. Lists up to 50,000 contacts operate within standard limits. Lists over 100,000 contacts require increased worker memory.
- Inbox records of an AWS send: `aws.record_outbound` fills in one message at a time and commits each one. A chat can show the message of a large broadcast some time after AWS sent it.
- Cancel on the AWS engine: AWS still sends the messages that it already has. Their recipients are shown as `Skipped`, and later results for them are ignored.
- WhatsApp list-type blast migration: Historical WhatsApp list blasts without `Channel Message` rows migrate delivery counters only. Individual recipient logs cannot be reconstructed without message rows.
- Broadcast completion and counter refresh: `refresh_counters` advances channels in `Queued` or `In Progress` to terminal completion (`Completed`, `Partially Failed`, `Failed`) once all recipients reach final delivery status, stepping through `In Progress` where direct lifecycle transition is not allowed. Computes live `retrying_count` for active retry rows without storing an unbacked DB column.
- Retry execution and status clearing: `requeue_failed_recipients` flips retryable `Failed` recipient rows to `Retrying`, clears `failure_reason` and `error_code`, and increments `retry_count`. It also removes the provider ID of the failed try, so a late result of that try does not count for the new one. API endpoints (`retry_failed_broadcast`, `resume_broadcast`, `pause_broadcast`, `cancel_broadcast`) delegate to `broadcast.hub` to ensure delivery jobs are queued.
- Retry on AWS: `aws.py` remembers each launch for 24 hours, so that a repeated job does not send twice. `hub.retry` and `hub.retry_recipient` clear that marker. Each row then carries `send_try` (the `retry_count` of the person), and AWS sends each try once. A retry of one WhatsApp message does not go to AWS, but it counts as a try. Update AWS before this app: an older AWS stack skips the retried people.
- Marketing sent shortly before: `launch_warnings` also returns `recent_marketing`, for a WhatsApp template of category Marketing. `marketing_limit.py` finds the people who got one in the 24 hours before the send time, from a broadcast, a chat or an automation. It only warns: Meta decides, and also counts messages of other businesses.
- People AWS gave up on: `aws_results.receive_send_failures` changes only a person who still waits (`Queued` or `Retrying`) and whose `retry_count` equals the `send_try` of the report. The person becomes `Failed` with a reason, and the last one finishes the channel. When a WhatsApp message arrives after all, because only the answer to AWS timed out, its webhook replaces the failure. A person whom AWS paused because of Meta's marketing limit (`SUPPRESSED_COOLDOWN`) is always retried through AWS, which knows when the pause ends. An invalid address, an opt-out and an invalid number (`NEVER_RETRY_ERROR_CODES`) are never sent again.
- Meta marketing limit on AWS: AWS sends a message that failed with `131049` again by itself, 24 hours or more later. For `AWS_META_LIMIT_RETRY_HOURS` (72) after the failure, a Retry leaves that person to AWS.
- Stale Queued channel resolution: `fail_stale_queued_channels()` marks Queued channels with zero recipients modified older than `STALE_QUEUED_MINUTES` (30 min) as `Failed` with launch error "No recipients were queued".

#### Tests

```bash
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.broadcast.tests.test_broadcast_retry
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.broadcast.tests.test_aws_retry
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.broadcast.tests.test_broadcast_completion
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_constants
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_recipient_list
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_doctype
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_recipients
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_permissions
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_lifecycle
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_materializer
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_adapters
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_counters
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_enqueue
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_scheduler
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_api
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_recipient_list_api
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_campaign_integration
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_legacy
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_broadcast_migration
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_delete_legacy_guard
```

Note: `test_dispatch_hub` and `test_aws_pipeline` are existing modules; they fail on a dev site where the AWS provider relay is disabled (pre-existing):
```bash
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_aws_pipeline
bench --site lemnia.localhost run-tests --app msuite_campaigns --module msuite_campaigns.tests.test_dispatch_hub
```

#### Dispatch Hub Launch Idempotency

- **Launch states (`Marketing Campaign.launch_status`)**: `Preparing`, `Launched`, `Partially Failed`, and `Failed`.
- **Atomic claim**: `dispatch.hub.prepare` (and `dispatch.hub.launch`) acquires a `FOR UPDATE` row lock on `Marketing Campaign` via `_claim_launch`. Repeat requests while `Preparing` (within the stale window) or `Launched` are refused; `dispatch.api.v1.campaign.launch` returns `{"campaign", "audience", "status": "already_running"}` without enqueueing a duplicate job.
- **Nameless launch deduplication**: When `marketing_campaign` is omitted, `dispatch.hub._resolve_campaign` derives a per-user SHA-256 cache key from the user, audience, `campaign_name`, schedule (`start_date`, `end_date`), channel/template payload, and `risk_policy` (`_nameless_launch_cache_key`), acquires a short token-owned Redis lock (`LAUNCH_DEDUPE_LOCK_SECONDS = 10`, released via compare-and-delete `_release_dedupe_lock`) around the cache lookup, campaign insert/commit, and cache write, and reuses an existing `Preparing`, just-created, or `Launched` campaign within `LAUNCH_DEDUPE_TTL_SECONDS` (`300` seconds by default; override via `site_config.json` key `msuite_launch_dedupe_ttl_seconds`).
- **Retry claim**: `dispatch.hub.retry_campaign` calls `_claim_launch` before touching any child blasts, returning `{"campaign", "status": "already_running"}` if a launch or retry is already in progress or completed, settles `launch_status` when done, and guards with a `finally` block so unexpected interruptions (`BaseException`) never leave `launch_status` stuck in `Preparing`.
- **Claim ownership check**: `dispatch.hub.prepare` returns `claim_time` (the `modified` timestamp of the acquired claim), which `dispatch.api.v1.campaign.launch` forwards to `dispatch.hub.launch_async`. Before fanning out, right before the final status write (with `for_update=True`), and in its `except`/`finally` cleanup, `launch_async` verifies via `_has_claim_ownership` that the `Preparing` claim and `claim_time` have not been superseded by a stale-window takeover; a displaced worker rolls back and exits without calling any adapter or overwriting the newer claim.
- **Job deduplication**: `dispatch.api.v1.campaign.launch` enqueues `dispatch.hub.launch_async` with `job_id="campaign_launch_<campaign>"` and `deduplicate=True` (timeout `LAUNCH_JOB_TIMEOUT_SECONDS = 600`).
- **Crash recovery & stale lock window**: `dispatch.hub.launch_async` marks `launch_status = "Failed"` (with `launch_error`) on error or unexpected exit so failed runs can be re-launched. If a worker dies without settling the row, a `Preparing` claim older than `LAUNCH_CLAIM_STALE_SECONDS` (`900` seconds by default) can be reclaimed. Override via `site_config.json` key `msuite_launch_claim_stale_seconds`.

### Installation

You can install this app using the [bench](https://github.com/frappe/bench) CLI:

```bash
cd $PATH_TO_YOUR_BENCH
bench get-app $URL_OF_THIS_REPO --branch dev
bench install-app msuite_campaigns
```

### Contributing

This app uses `pre-commit` for code formatting and linting. Please [install pre-commit](https://pre-commit.com/#installation) and enable it for this repository:

```bash
cd apps/msuite_campaigns
pre-commit install
```

Pre-commit is configured to use the following tools for checking and formatting your code:

- ruff
- eslint
- prettier
- pyupgrade

### License

mit

### Exception Handling
- Exception handlers never swallow errors silently; every unexpected failure is logged at debug or warning level.
- Any bare `except ...: pass` for an expected exception requires an inline reason comment (`# ...`), enforced by `msuite_campaigns/tests/test_no_silent_except.py`.

### Delivery engine is decided by the server (2026-12-21)
- `Broadcast Channel.delivery_engine` has no default and is read-only. Clients cannot set it through the API.
- `broadcast.hub.resolve_delivery_engine(doc, row)` decides a blank row from the provider setup and stores `AWS` or `Standard`. If the provider check fails, the row goes Standard and nothing is stored, so the next send decides again.
- Patch `blank_unsent_broadcast_engine` blanks the old `Standard` default on Draft and Scheduled rows. Sent rows and `AWS` rows are not touched.
- A blank engine reads as `standard` in `broadcast.rollup`, never as AWS.
- Backend-only install: the same rule applies to a Broadcast created from Desk or the API. The frontend only has to stop sending `delivery_engine`.
- Tests: `bench --site <site> run-tests --module msuite_campaigns.tests.test_broadcast_engine_resolution` and `msuite_campaigns.tests.test_broadcast_engine_undecided`.
- `clone_broadcast` clears the engine on the copy, and `pause` and `resume` read the stored engine only. They never decide it, so a running broadcast cannot change engine.
- Known limit: the engine is read-only in the UI and `save_broadcast` ignores it, but a user with write access to `Broadcast` can still set it through the generic `/api/resource` endpoints. The value then skips the threshold and mailbox guards at send time. Fixing it needs a field permission level, which was not verified for a non-admin user.
- The CRM Broadcast form (`crm_ext/src/components/BroadcastForm.vue`) no longer sends `delivery_engine` on new channel rows.

### Fixed text for the variables of a WhatsApp template (2026-12-25)

- A variable can have one text for everyone, instead of a field. The broadcast form starts such a variable as "Fixed text".
- `msuite_disabled` ("Disabled") on `WhatsApp Templates`: a broadcast is not offered a disabled template, and a launch with it is refused. The status stays Meta's, and nothing changes on Meta. The CRM Templates page sets it (`broadcast/whatsapp_template_switch.py`).
- The texts are kept in one place: the custom field `msuite_fixed_values` (JSON) of `WhatsApp Templates`. The CRM Templates page saves it.
- Desk shows them as the column **Fixed Text** (`msuite_fixed_text`) of the variables table. `broadcast/template_fixed_values.py` keeps both sides equal on each save. Only a row that was changed counts, so a save by a web editor does not lose a text.
- Both fields are made after each migrate, only when `msuite_whatsapp` is installed.
- Backend-only install: the CRM Templates page has its own WhatsApp template form when `msuite_frontend` is not installed. See `crm_ext/README.md`.
- Tests: `bench --site <site> run-tests --module msuite_campaigns.tests.test_template_fixed_values`.

### Columns of a recipient list for template variables (2026-12-29)

- "Fill with" on the broadcast form offers the columns of the chosen Recipient List: every column of an uploaded file, or the "Extra data to keep" of a list built from records. The people need no lead.
- It also offers Name and First name, for a list and for people added by hand.
- Such a row has `fill_type` "List column" and the column in `field`. It needs no Reference Doctype, and it compiles to the same `{"type": "field"}` entry as a field, so all channels and AWS send it without a change.
- `audience.api.v1.recipient_list.get_list_columns` returns the columns. The caller must be able to read the list.
- A person with an empty column is counted in the launch warning about empty variables.
- Run `bench migrate` after the update: it adds the "List column" option.
- Tests: `bench --site <site> run-tests --module msuite_campaigns.tests.test_list_column_variables`.

### One Channel Message per person (2026-12-23)

A recipient of a broadcast is one `Channel Message`, from the launch to the report. The send and the delivery results update the same row.

#### Fields and indexes
- `msuite_campaigns` adds the `broadcast` field to `Channel Message`, and two indexes, when `msuite_inbox` is installed (`broadcast/channel_message_broadcast.py`, on each `bench migrate`).
- The unique index (`broadcast`, `channel_type`, `recipient_address`) allows one message per person, broadcast and channel. Messages without a `recipient_address`, such as replies, are not limited.
- The index (`broadcast`, `channel_type`, `status`) is for broadcast reports.
- Without `msuite_inbox`, nothing is added and the migration continues. A launch then stops with the error "Install the MSuite Inbox app to send a broadcast."

#### Use the recipients in code
- Read and write recipients only with `broadcast/recipients.py`. Its functions use the recipient names of the report API: `channel`, `address`, `provider_message_id`, `opened_at`, and statuses such as `Queued`.
- `get_recipients`, `get_recipient` and `count_recipients` do not check permissions. The caller checks the Broadcast and its channel.
- A webhook calls `apply_result`. It commits the work so far, locks the row, updates it, and queues a refresh of the counts. Do not call it inside a savepoint.
- `opened_at` is the `read_at` of an Email message.
- MariaDB can stop a job because another job changed the same row. `run_again_on_clash` then runs the step again. `run_bookkeeping` does the same for the work after a send, and it logs an error instead of raising it.

#### Send
- A job handles one recipient at a time: it locks the row, sends the message, saves the result, and commits. A second job for the same recipient waits, and then skips the message.
- An adapter calls `save_sent` directly after the provider accepts a message. An error after that does not make the message `Failed`, because a retry would send it a second time.
- If a job is killed after the provider accepts a message and before the result is saved, that one message is sent again.
- A sent message has a conversation. A message that is not sent has none, and the Inbox does not show it.
- Cancel first saves the status of the channel. Then it marks the recipients that wait as `Skipped`. It does not wait for a message that a job is sending. The job saves the result of that message, and stops at the next recipient.
- Pause and Cancel commit. If they clash with a running send, they try again.

#### Delete
- When a chat or one of its broadcast messages is deleted, the person stays in the report. The text and the attachments are deleted.
- When a Broadcast is deleted, its recipients without a conversation are deleted. Sent messages stay in the Inbox.

#### Old broadcasts
- Before, a recipient was a `Broadcast Recipient`. That DocType is gone (2026-12-25). Its permission rules and its link in the workspace are gone too.
- The patch `copy_recipients_to_channel_message` copies the old recipients from the table of that DocType. It leaves out the people of a deleted broadcast. It finds the message of each person by the provider ID, and then by the ID of the AWS copy. If there is no message, it adds one without a conversation. It is safe to run it again.
- The patch then compares the counts per broadcast, channel and status. If a count differs, the migration stops and nothing is copied. The old table does not change.
- If the installed `msuite_inbox` is too old, the migration stops with the error "Update the MSuite Inbox app, then migrate again."
- If `msuite_inbox` is installed later, the copy runs at that time (`after_app_install`).
- At the end of a migrate, `drop_old_table` drops the old table. It does this only when each person in the table has a `Channel Message`. The people of a deleted broadcast do not count. You cannot undo this step.
- If someone has no `Channel Message`, the table stays. The output of the migrate shows how many people are missing, and the command that copies them. Run the command, and then migrate again.
- Without `msuite_inbox`, the table stays. The first migrate after the copy drops it.

To update a site:
1. Wait until no broadcast is running.
2. Make a backup.
3. Update `msuite_core`, `msuite_campaigns`, `msuite_inbox`, `msuite_email`, `msuite_whatsapp` and `msuite_sms` together.
4. Run `bench --site <site> migrate`.
5. Restart the workers.

#### Tests
```bash
bench --site <site> run-tests --module msuite_campaigns.tests.test_broadcast_messages
bench --site <site> run-tests --module msuite_campaigns.tests.test_broadcast_recipients
bench --site <site> run-tests --module msuite_campaigns.tests.test_channel_message_broadcast
bench --site <site> run-tests --module msuite_campaigns.tests.test_copy_recipients_to_channel_message
```

`msuite_campaigns/tests/recipient_rows.py` has the functions that tests use to add and read recipients. `old_recipients.py` makes the old table for a test, because a new site does not have it.

### Message activity filter on a Recipient List (2026-12-24)

A Recipient List that imports its people from a DocType can filter them by what they did with your broadcasts. For example, it can leave out the people who opened an email, or add only the people who read a WhatsApp message. The filter is on the CRM page and on the Desk form, below the record filters. The API has it too, so it works without a frontend.

#### Rules
| Show | Email | WhatsApp | SMS |
|---|---|---|---|
| `remove_opened` (default) | Remove people who opened it | Remove people who read it | Remove people it was delivered to |
| `sent_not_opened` | Sent but not opened | Sent but not read | Sent but not delivered |
| `only_opened` | Only people who opened it | Only people who read it | Only people it was delivered to |
| `remove_clicked`, `sent_not_clicked`, `only_clicked` | The same three choices for a click on a link | No | No |

- With a "Remove" choice, people who never got a message stay in the import.
- The template, the broadcasts and the two dates are optional. Each one that you set must match. If you set none, every broadcast of the channel counts.
- You can pick several broadcasts. A person counts when one of them matches: with "Only people who opened it", someone who opened any of them stays.
- One open or one click is enough.
- A date is the day the message was sent, not the day it was opened. Both days are included.
- Queued, failed, bounced and skipped messages do not count as sent.
- Only broadcasts count. One-to-one chats and emails do not. A broadcast that you may not read does not count.
- The filter runs when you add people. A later open does not change a saved list.
- The import limit counts the people who stay. The search stops when the limit is reached.

#### Which channels can send
`broadcast/accounts.py` has one rule for the filter, the broadcast forms and the "Send from" list of a broadcast. A channel can send when its app is installed, the plan includes it with bulk sending, and it has an account that can send:

| Channel | An account can send when |
|---|---|
| WhatsApp | the `WhatsApp Account` is `Active` and does not need a new login (`needs_reauth`) |
| Email | a mailbox that was connected through MSuite is `Active`, or another `Email Account` has outgoing email turned on |
| SMS | the `SMS Account` is `Active` |

- The filter offers a channel only to a user who may see its broadcasts.
- If no channel can send, the forms hide the filter. Without the Inbox app the filter offers no channel, because the messages are in `Channel Message`.
- A new broadcast offers only the channels that can send. A saved broadcast keeps its channel, and the launch checks its account.

#### Errors
The server checks the filter at each import. An import with a filter that cannot be followed stops with an error, because the list would then get everyone. This happens when:
- the channel is not in the plan, has no account that can send, or the user may not see its broadcasts,
- the list has no email field for Email, or no phone field for WhatsApp or SMS,
- the template or one of the broadcasts was deleted, or a broadcast did not use that channel or template (each one is named, because a list that quietly missed it would look right),
- a date or another value is not valid,
- the Inbox app is not installed.

#### Use it in code
The field `message_activity` of a Recipient List has the filter as JSON. An empty field means no filter. Only `channel` is necessary:

```json
{"channel": "Email", "show": "only_opened", "template": "Diwali offer", "broadcasts": ["BC-2026-00002", "BC-2026-00005"], "sent_from": "2026-03-01", "sent_to": "2026-03-31"}
```

- The field has the names of a template and of the broadcasts as text. A Link field would stop you from deleting a broadcast that an old list mentions.
- `broadcasts` is a list of names. Lists saved before several could be picked have one name in `broadcast`; it still works and counts as one more in `broadcasts`. The forms write only `broadcasts`.
- `audience/services/message_activity.py` checks the setting and finds the people in `Channel Message`. `RecipientList.fetch_linked_rows()` calls it, so the CRM page, Desk and the API find the same people.
- `count_doctype_import` returns the number that the forms show, and `fetch_doctype_contacts` takes the same JSON in `message_activity`.
- Run `bench --site <site> migrate` to add the field.

#### Known limits
- Email opens are not exact. Blocked images hide an open, and some mail apps load the images before the person reads the email. WhatsApp users can turn off read receipts.
- An SMS that was sent through AWS has no result per person, so it never counts as sent or delivered.
- When a broadcast is deleted, its messages no longer count.
- The filter reads all records that match the record filters. With 100,000 leads and 100,000 messages this took up to 3 seconds for Email and up to 7 seconds for WhatsApp on a developer machine. WhatsApp and SMS take longer, because each phone number is first put in one form, and then searched with and without its plus sign.

#### Tests
```bash
bench --site <site> run-tests --module msuite_campaigns.broadcast.tests.test_sending_accounts
bench --site <site> run-tests --module msuite_campaigns.broadcast.tests.test_available_channels_api
bench --site <site> run-tests --module msuite_campaigns.audience.tests.test_message_activity
bench --site <site> run-tests --module msuite_campaigns.audience.tests.test_message_activity_import
```
