"""
The AWS delivery engine's control-plane half.

Nothing here talks to AWS, and — the point of this design — **neither does the
code under test**. The client has no AWS credentials, no bucket name and no
queue URL. It asks the provider for a presigned URL, PUTs to it, and asks the
provider to enqueue. All three calls are patched.

What is being guarded:

  1. the manifest carries exactly the rows the RQ path would have sent, in the
     RQ path's own shape — same dedupe, same suppression, same variables
  2. nothing secret, and no *reference* to anything secret, is in a manifest
  3. choosing `delivery_engine = AWS` does not touch the Standard path, and
     leaving it Standard does not touch the AWS path

Rendering, the gateway ports and the retry engine are checked on the Lambda
side, where they happen — in the `aws-bulk-messaging` repo (outside the
bench): `tests/test_render.py`, `tests/test_sms_providers.py`,
`tests/test_whatsapp_error_map.py`.
"""

from __future__ import annotations

import json
from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.aws_pipeline import dispatch as aws_dispatch
from msuite_campaigns.aws_pipeline import manifest
from msuite_campaigns.aws_pipeline import rollup as aws_rollup
from msuite_campaigns.campaign.services import analytics

PREFIX = "ZZAws"

# aws_dispatch.AWS_MIN_RECIPIENT_THRESHOLD is 50 — a blast at or under that
# count always routes via Standard regardless of delivery_engine, so any test
# that means to exercise the AWS broker calls needs more recipients than this.
_MANY = 60


# Doctypes this module creates fixtures in.
_FIXTURE_DOCTYPES = (
	"Bulk SMS Message",
	"Bulk Email Message",
	"Bulk WhatsApp Message",
	"SMS Template",
	"Email Template",
	"SMS Account",
	"WhatsApp Account",
)


def _purge_fixtures() -> None:
	"""Delete this module's fixtures with raw SQL.

	`frappe.db.rollback()` is not enough: the code under test commits, so
	anything created survives the rollback and pollutes the next run.
	`test_sms_engine`'s shared `T-MSG91` account is what that looks like when
	it goes unnoticed — a committed `sender_id = ""` from one assertion
	silently broke nine other tests on every subsequent run.

	Raw DELETE rather than `frappe.delete_doc` because a submitted doc needs
	cancelling first and link validation would fight the teardown.
	"""
	# Children first, addressed by EXACT parent name rather than a
	# `parent LIKE 'ZZAws%'` scan. `tabSMS Recipient` is a table
	# `test_bulk_batching` fills with 20k rows, and this method commits, so a
	# LIKE scan here takes far wider locks than the handful of rows warrant.
	parents = {}
	for doctype in _FIXTURE_DOCTYPES:
		if not frappe.db.exists("DocType", doctype):
			continue
		# Both cases: `WhatsApp Templates` autonames from `template_name`,
		# which this module sets lowercase.
		names = []
		for prefix in (PREFIX, PREFIX.lower()):
			names += frappe.get_all(doctype, filters={"name": ["like", f"{prefix}%"]}, pluck="name")
		parents[doctype] = sorted(set(names))

	for child, parent_doctype in (
		("SMS Recipient", "Bulk SMS Message"),
		("Email Recipient", "Bulk Email Message"),
		("WhatsApp Recipient", "Bulk WhatsApp Message"),
	):
		names = parents.get(parent_doctype) or []
		if not names:
			continue
		frappe.db.sql(
			f"DELETE FROM `tab{child}` WHERE parenttype = %(parenttype)s AND parent IN %(names)s",
			{"parenttype": parent_doctype, "names": tuple(names)},
		)

	for doctype, names in parents.items():
		if names:
			frappe.db.sql(f"DELETE FROM `tab{doctype}` WHERE name IN %(names)s", {"names": tuple(names)})
	frappe.db.commit()



class TestAWSPipelineWhatsApp(IntegrationTestCase):
	def tearDown(self):
		frappe.db.rollback()
		_purge_fixtures()

	def test_recipient_list_rows_are_read_from_the_list_not_the_blast(self):
		"""WhatsApp does not snapshot a Recipient List into the blast the way
		email does. Reading the blast would give an empty manifest silently."""
		doc = frappe._dict(
			doctype="Bulk WhatsApp Message",
			name="ZZAws-wa-1",
			recipient_type="Recipient List",
			recipient_list="ZZAws-list-1",
			get=lambda k, d=None: {"recipient_type": "Recipient List", "recipient_list": "ZZAws-list-1"}.get(k, d),
		)
		self.assertEqual(manifest.row_parent(doc), ("ZZAws-list-1", "WhatsApp Recipient List"))

		inline = frappe._dict(
			doctype="Bulk WhatsApp Message",
			name="ZZAws-wa-2",
			recipient_type="Individual",
			get=lambda k, d=None: {"recipient_type": "Individual"}.get(k, d),
		)
		self.assertEqual(manifest.row_parent(inline), ("ZZAws-wa-2", "Bulk WhatsApp Message"))


# ── The client holds nothing ─────────────────────────────────────────────


class TestNoAWSCredentialsOnClient(IntegrationTestCase):
	"""Standing guard on the property the whole redesign exists for.

	There is one AWS account behind every client workspace, so an AWS key is a
	cross-tenant credential — a client holding one could read another client's
	manifests or drain the shared queue. Same class as a Meta app secret,
	which this architecture already keeps provider-side.
	"""

	def test_the_credential_doctype_is_gone(self):
		self.assertFalse(frappe.db.exists("DocType", "AWS Messaging Account"))

	def test_no_account_doctype_names_a_secret(self):
		for doctype in ("SMS Account", "WhatsApp Account"):
			self.assertIsNone(
				frappe.get_meta(doctype).get_field("aws_secret_id"),
				f"{doctype} still names a Secrets Manager entry",
			)

	def test_the_client_does_not_import_boto3(self):
		"""No AWS SDK anywhere in the app. A presigned PUT is an ordinary PUT."""
		import subprocess
		from pathlib import Path

		from msuite_core.services.permissions.sync import MSUITE_APPS

		hits = subprocess.run(
			[
				"grep", "-rn", "--include=*.py",
				# This file names the string it is looking for; excluding the
				# suite keeps the assertion about the app, not about itself.
				"--exclude-dir=tests",
				"-w", "import boto3", *[frappe.get_app_path(app) for app in MSUITE_APPS],
			],
			capture_output=True,
			text=True,
		).stdout.strip()
		self.assertEqual(hits, "", f"boto3 imported in the client app:\n{hits}")

	def test_dispatch_only_reaches_aws_through_the_provider(self):
		"""Every outbound AWS operation is a provider call."""
		from msuite_campaigns.aws_pipeline import client

		for fn in ("request_upload_url", "upload_manifest", "trigger_campaign"):
			self.assertTrue(hasattr(client, fn), f"{fn} missing from the broker client")
		self.assertFalse(hasattr(client, "session"), "client must not build an AWS session")
		self.assertFalse(hasattr(client, "put_manifest"), "client must not write to S3 directly")
		self.assertFalse(hasattr(client, "enqueue_manifest"), "client must not write to SQS directly")


# ── Phase 4: dashboard rollup ────────────────────────────────────────────


COUNTERS = {
	"sent_count": 90,
	"delivered_count": 80,
	"read_count": 10,
	"failed_count": 10,
	"retried_count": 3,
}


class TestAWSRollup(IntegrationTestCase):
	"""Numbers for AWS-routed blasts come from DynamoDB via the provider.

	The adapters can't supply them: an AWS-routed send never writes
	per-recipient status back to MariaDB, so `rollup()` would report a campaign
	of permanently-Queued recipients.
	"""

	def tearDown(self):
		frappe.db.rollback()
		_purge_fixtures()
		frappe.db.sql("DELETE FROM `tabMarketing Campaign` WHERE name LIKE %s", (f"{PREFIX}%",))
		frappe.db.commit()

	def _campaign(self) -> str:
		name = f"{PREFIX} Campaign"
		if frappe.db.exists("Marketing Campaign", name):
			return name
		doc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": name,
				"status": "Active",
				"start_date": frappe.utils.now_datetime(),
				"end_date": frappe.utils.add_to_date(frappe.utils.now_datetime(), days=30),
			}
		)
		doc.flags.ignore_permissions = True
		doc.insert()
		return doc.name

	def test_no_aws_blast_means_no_override(self):
		"""A Standard-only campaign must not be touched at all."""
		campaign = self._campaign()
		self.assertIsNone(aws_rollup.rollup(campaign, "sms"))

		modules = {"sms": {"channel": "sms", "metrics": {"sent": 5}}}
		self.assertEqual(aws_rollup.merge(dict(modules), campaign), modules)

	def test_the_dashboard_survives_a_broken_rollup(self):
		campaign = self._campaign()
		with patch.object(aws_rollup, "merge", side_effect=RuntimeError("boom")):
			dash = analytics.get_campaign_dashboard(campaign, 30)
		self.assertEqual(dash["campaign"], campaign)
		self.assertIn("modules", dash)

	def test_the_client_never_calls_the_analytics_api_directly(self):
		"""It has neither the URL nor the key — the provider brokers the read."""
		import inspect

		src = inspect.getsource(aws_rollup)
		self.assertIn("msuite.api.v1.bulk_relay.campaign_analytics", src)
		self.assertNotIn("execute-api", src)
		self.assertNotIn("x-api-key", src)


# ── AWS is the default, Standard is the fallback ─────────────────────────


class TestAWSIsTheDefault(IntegrationTestCase):
	"""`delivery_engine` defaults to AWS on all three bulk doctypes.

	That makes a misconfiguration far more expensive than it was when AWS was
	opt-in: it would break *every* blast rather than the ones that asked for
	it. So AWS is the PREFERRED engine and Standard is the fallback —
	`should_use_aws` returns False when the site cannot actually reach the
	provider, and the blast goes out the old way with a warning logged.
	"""

	def setUp(self):
		super().setUp()
		fake_plan = {
			"aws_enabled": True,
			"aws_min_recipient_threshold": 50,
			"features": {"bulk_messaging": {"enabled": True}},
		}
		self._plan_patch = patch(
			"msuite_core.services.plans.plan_enforcer.get_plan_data", return_value=fake_plan
		)
		self._plan_patch.start()
		self.addCleanup(self._plan_patch.stop)

	def tearDown(self):
		frappe.flags.aws_pipeline_force_ready = False
		frappe.db.rollback()
		_purge_fixtures()

	def test_a_null_engine_is_treated_as_aws(self):
		"""Rows created before the field existed carry NULL. The intent for
		those is the current default, not Standard."""
		frappe.flags.aws_pipeline_force_ready = True
		doc = frappe._dict(doctype="Bulk Email Message", name="x", delivery_engine=None)
		# Over AWS_MIN_RECIPIENT_THRESHOLD, or the count-based Standard
		# fallback masks the engine-defaulting behaviour under test here.
		rows = [frappe._dict(name=f"r{i}") for i in range(_MANY)]
		with patch.object(aws_dispatch, "email_routes_to_standard", return_value=False):
			self.assertTrue(aws_dispatch.should_use_aws(doc, rows))

	def test_explicit_standard_is_honoured_even_when_aws_is_ready(self):
		"""The escape hatch. Setting a blast to Standard must still work —
		that is the rollback path if AWS misbehaves."""
		frappe.flags.aws_pipeline_force_ready = True
		doc = frappe._dict(doctype="Bulk Email Message", name="x", delivery_engine="Standard")
		self.assertFalse(aws_dispatch.should_use_aws(doc))

	def test_an_unconfigured_site_falls_back_instead_of_failing(self):
		"""The whole point. Without this, a site that has not wired up AWS
		would fail every bulk send rather than quietly using RQ."""
		frappe.flags.aws_pipeline_force_ready = False   # is_ready() -> False under test
		doc = frappe._dict(doctype="Bulk Email Message", name="x", delivery_engine="AWS")
		rows = [frappe._dict(name=f"r{i}") for i in range(_MANY)]
		self.assertFalse(aws_dispatch.should_use_aws(doc, rows))

	def test_small_blast_uses_standard_even_when_aws_is_ready(self):
		"""AWS_MIN_RECIPIENT_THRESHOLD: three network round trips are not worth
		it for a handful of recipients — RQ is cheaper below the threshold."""
		frappe.flags.aws_pipeline_force_ready = True
		doc = frappe._dict(doctype="Bulk Email Message", name="x", delivery_engine="AWS")
		small = [frappe._dict(name=f"r{i}") for i in range(aws_dispatch.AWS_MIN_RECIPIENT_THRESHOLD)]
		with patch.object(aws_dispatch, "email_routes_to_standard", return_value=False):
			self.assertFalse(aws_dispatch.should_use_aws(doc, small))

		big = [frappe._dict(name=f"r{i}") for i in range(aws_dispatch.AWS_MIN_RECIPIENT_THRESHOLD + 1)]
		with patch.object(aws_dispatch, "email_routes_to_standard", return_value=False):
			self.assertTrue(aws_dispatch.should_use_aws(doc, big))

	def test_readiness_needs_a_provider_and_the_plan_feature(self):
		"""`is_ready` is local and cheap — no network. A check that needed the
		provider to be up in order to decide whether the provider is up would
		be self-defeating."""
		import inspect

		src = inspect.getsource(aws_dispatch.is_ready)
		self.assertIn("provider_url", src)
		self.assertIn("bulk_messaging", src)
		for networky in ("requests", "_call_provider", "http"):
			self.assertNotIn(networky, src, "is_ready must not do network I/O")
