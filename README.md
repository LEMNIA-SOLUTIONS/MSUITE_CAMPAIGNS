### MSuite Campaigns

MSuite Campaigns for the MSuite platform.

The Campaign module provides multi-channel marketing campaign orchestration and aggregated analytics across Ads, Social Posts, and WhatsApp channels.

#### Features & Architecture
- **Marketing Campaign Insight Compaction Model**: Prevents unbounded table growth with multi-tier storage:
  - `LIFETIME`: Single row per campaign using deterministic `insight_key` upserts.
  - `DAY`: Bounded 7-day refresh window for active campaign metrics.
  - `WEEK`: ISO Monday rollup compacting older daily rows beyond retention cutoff.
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
    - `SES`: Bulk Email Messages route via AWS SES pipeline if the sender `Email Account` uses `SMTP/IMAP`. If the sender `Email Account` uses OAuth (`Gmail OAuth` or `Outlook OAuth`), the engine automatically falls back to Relay with a warning logged (preventing domain verification failures in SES).
    - Unset / Legacy: Preserves document-level `delivery_engine` (`AWS` or `Standard`).
  - Recipient count threshold: `get_min_recipient_threshold()` delegates to `plan_enforcer.get_aws_min_recipient_threshold()`. When `count <= threshold` (where threshold > 0), the blast routes via Standard delivery and updates `delivery_engine` on the document to `Standard`. Blasts with `count > threshold` route via AWS when ready.
  - SMS and WhatsApp bulk message routing remains unaffected by email bulk engine settings.
  - Rollout note: default engine is `Relay`; set `SES` per client in provider plan data before deploying to high-volume clients.



#### Campaign Validation & Activity (UAT fixes)
- **Unique names**: a campaign name must be unique (case-insensitive). `make_unique_campaign_name` adds a numeric suffix on automatic paths (duplicate, recurring clone, dispatch hub, agent tools); a manual duplicate name is rejected.
- **Limits**: budget is `0` to `MAX_CAMPAIGN_BUDGET` (500,000), validated in `marketing_campaign.py` and mirrored in `frontend/src/shared/constants/limits.js`. Name and UTM lengths are capped; UTM values are slugged with `slugify_utm` (lowercase, underscores).
- **`get_campaign_activity(campaign)`** (`campaign/api/v1/composer.py`): latest `CAMPAIGN_ACTIVITY_LIMIT` (8) activity rows, including legacy `Campaign` references; returns `[]` for a campaign with no history.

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
