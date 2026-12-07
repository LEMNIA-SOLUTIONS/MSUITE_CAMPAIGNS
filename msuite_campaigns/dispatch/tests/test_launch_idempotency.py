# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Idempotency, atomic claim, and stale-lock recovery tests for campaign launch."""

from __future__ import annotations

import json
from contextlib import ExitStack
from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.dispatch import hub
from msuite_campaigns.dispatch.api.v1 import campaign as campaign_api


class TestLaunchIdempotency(IntegrationTestCase):
	"""Verify atomic launch claiming, deduplicated enqueueing, and crash recovery."""

	def setUp(self):
		super().setUp()
		frappe.set_user("Administrator")
		self.audience = "AUD-IDEMPOTENCY-TEST"
		self.campaign = self._create_campaign("Idempotency Campaign")

	def _create_campaign(self, title: str, launch_status: str = "") -> str:
		mc = frappe.get_doc(
			{
				"doctype": "Marketing Campaign",
				"campaign_name": f"{title} {frappe.generate_hash(length=6)}",
				"status": "In Progress",
				"start_date": frappe.utils.today(),
				"end_date": frappe.utils.add_days(frappe.utils.today(), 7),
				"launch_status": launch_status,
			}
		).insert(ignore_permissions=True)
		return mc.name

	def _payload(self, campaign: str | None = None, **overrides) -> dict:
		data = {
			"audience": self.audience,
			"marketing_campaign": campaign or self.campaign,
			"channels": {"whatsapp": {"template": "T1"}},
		}
		data.update(overrides)
		return data

	def _mock_hub_deps(self, stack: ExitStack):
		fake_audience = frappe._dict(
			{
				"name": self.audience,
				"validate_members": MagicMock(),
				"reload": MagicMock(),
			}
		)
		stack.enter_context(
			patch.object(hub, "available_channels", return_value=["whatsapp", "sms", "email", "ai_call"])
		)
		stack.enter_context(patch.object(hub, "_authorize"))
		stack.enter_context(patch.object(hub, "_load_audience", return_value=fake_audience))
		stack.enter_context(
			patch("msuite_core.services.plans.plan_enforcer.is_bulk_enabled", return_value=True)
		)
		return fake_audience

	def test_second_launch_while_preparing_returns_already_running_and_enqueues_once(self):
		"""Two consecutive API launch calls on the same campaign enqueue only once."""
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			first = campaign_api.launch(payload)
			second = campaign_api.launch(payload)

		self.assertEqual(first["status"], "queued")
		self.assertEqual(first["campaign"], self.campaign)
		self.assertEqual(second["status"], "already_running")
		self.assertEqual(second["campaign"], self.campaign)
		mock_enqueue.assert_called_once()

	def test_launch_after_failed_run_is_allowed(self):
		"""A campaign whose previous launch failed can be re-launched."""
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			{"launch_status": "Failed", "launch_error": "Previous error"},
		)
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()
		self.assertEqual(
			frappe.db.get_value("Marketing Campaign", self.campaign, "launch_status"),
			"Preparing",
		)

	def test_launch_after_launched_is_rejected(self):
		"""A campaign already in Launched state must not enqueue or create duplicate blasts."""
		frappe.db.set_value("Marketing Campaign", self.campaign, "launch_status", "Launched")
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "already_running")
		mock_enqueue.assert_not_called()

	def test_stale_preparing_claim_is_reclaimable(self):
		"""A Preparing claim older than the stale window is reclaimable."""
		stale_seconds = hub.LAUNCH_CLAIM_STALE_SECONDS
		stale_time = frappe.utils.add_to_date(
			frappe.utils.now_datetime(), seconds=-(stale_seconds + 60)
		)
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			"launch_status",
			"Preparing",
			update_modified=False,
		)
		frappe.db.sql(
			"UPDATE `tabMarketing Campaign` SET modified = %s WHERE name = %s",
			(stale_time, self.campaign),
		)

		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_site_config_overrides_stale_window(self):
		"""Site config key `msuite_launch_claim_stale_seconds` overrides default stale window."""
		old_time = frappe.utils.add_to_date(frappe.utils.now_datetime(), seconds=-15)
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			"launch_status",
			"Preparing",
			update_modified=False,
		)
		frappe.db.sql(
			"UPDATE `tabMarketing Campaign` SET modified = %s WHERE name = %s",
			(old_time, self.campaign),
		)

		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			stack.enter_context(patch.dict(frappe.conf, {"msuite_launch_claim_stale_seconds": 5}))
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(payload)

		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_launch_async_failure_marks_failed_and_releases(self):
		"""If launch_async crashes, launch_status moves to Failed so the campaign is not locked."""
		payload = self._payload()
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			hub.prepare(payload)

		with (
			patch.object(hub, "available_channels", return_value=["whatsapp"]),
			patch.object(hub, "_load_audience", side_effect=RuntimeError("boom")),
			patch("frappe.db.rollback"),
			patch("frappe.db.commit"),
			patch("frappe.log_error"),
		):
			hub.launch_async(payload, self.campaign)

		row = frappe.db.get_value(
			"Marketing Campaign",
			self.campaign,
			["launch_status", "launch_error"],
			as_dict=True,
		)
		self.assertEqual(row.launch_status, "Failed")
		self.assertIn("boom", row.launch_error)

		# Can now re-launch
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			res = campaign_api.launch(json.dumps(payload))
		self.assertEqual(res["status"], "queued")
		mock_enqueue.assert_called_once()

	def test_enqueue_called_with_stable_job_id_and_deduplicate(self):
		"""frappe.enqueue uses stable job_id and deduplicate=True (no deprecated job_name)."""
		payload = json.dumps(self._payload())
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			campaign_api.launch(payload)

		mock_enqueue.assert_called_once()
		_, kwargs = mock_enqueue.call_args
		self.assertEqual(kwargs.get("job_id"), f"campaign_launch_{self.campaign}")
		self.assertTrue(kwargs.get("deduplicate"))
		self.assertTrue(kwargs.get("enqueue_after_commit"))
		self.assertNotIn("job_name", kwargs)

	def test_each_channel_materialized_once_under_double_submit(self):
		"""Calling hub.launch twice on the same campaign materializes each channel only once."""
		payload = self._payload(
			channels={
				"whatsapp": {"template": "T1"},
				"email": {"template": "E1", "account": "A1"},
			}
		)
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_launch_one = stack.enter_context(
				patch.object(
					hub,
					"_launch_one",
					return_value={"name": "BLAST-1", "queued": 1, "dropped": 0, "status": "Queued"},
				)
			)
			stack.enter_context(patch.object(hub, "_link_blasts"))
			first = hub.launch(payload)
			second = hub.launch(payload)

		self.assertEqual(mock_launch_one.call_count, 2)
		self.assertEqual(first["queued_total"], 2)
		self.assertEqual(second["status"], "already_running")

	def test_missing_campaign_raises(self):
		"""Launching against a non-existent marketing_campaign raises ValidationError."""
		payload = json.dumps(self._payload(campaign="NON-EXISTENT-CAMPAIGN-XYZ"))
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			with self.assertRaises(frappe.ValidationError):
				campaign_api.launch(payload)
		mock_enqueue.assert_not_called()

	def test_empty_channels_raises(self):
		"""Launching with empty channels raises ValidationError and does not claim or enqueue."""
		payload = json.dumps(self._payload(channels={}))
		with patch("frappe.enqueue") as mock_enqueue:
			with self.assertRaises(frappe.ValidationError):
				campaign_api.launch(payload)
		mock_enqueue.assert_not_called()

	def test_dry_run_path_untouched(self):
		"""dry_run delegates to preview without claiming or enqueueing."""
		payload = json.dumps(self._payload(dry_run=True))
		expected = {"audience": self.audience, "total_members": 1, "channels": {}}
		with (
			patch.object(hub, "preview", return_value=expected) as mock_preview,
			patch("frappe.enqueue") as mock_enqueue,
		):
			res = campaign_api.launch(payload)

		mock_preview.assert_called_once()
		mock_enqueue.assert_not_called()
		self.assertEqual(res, expected)
		self.assertFalse(
			frappe.db.get_value("Marketing Campaign", self.campaign, "launch_status")
		)

	def _create_real_user(self, suffix: str) -> str:
		email = f"h9-test-{suffix}-{frappe.generate_hash(length=6)}@example.com"
		if not frappe.db.exists("User", email):
			u = frappe.get_doc(
				{
					"doctype": "User",
					"email": email,
					"first_name": "H9",
					"last_name": suffix,
					"send_welcome_email": 0,
				}
			).insert(ignore_permissions=True)
			u.add_roles("Campaign User")
		return email

	def _nameless_payload(self, template: str = "T-UNIQ", **overrides) -> dict:
		data = {
			"audience": self.audience,
			"channels": {"whatsapp": {"template": template}},
		}
		data.update(overrides)
		return data

	def test_nameless_launch_dedupes_identical_payloads(self):
		"""Two quick launch calls with identical nameless payload create one campaign."""
		user = self._create_real_user("dedupe")
		frappe.set_user(user)
		unique_tpl = f"TPL-{frappe.generate_hash(length=8)}"
		payload = json.dumps(self._nameless_payload(template=unique_tpl))
		before_count = frappe.db.count("Marketing Campaign")

		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			first = campaign_api.launch(payload)
			second = campaign_api.launch(payload)

		after_count = frappe.db.count("Marketing Campaign")
		self.assertEqual(after_count - before_count, 1)
		self.assertEqual(first["status"], "queued")
		self.assertEqual(second["status"], "already_running")
		self.assertEqual(second["campaign"], first["campaign"])
		mock_enqueue.assert_called_once()

	def test_nameless_launch_different_payloads_create_two_campaigns(self):
		"""Two nameless launch calls with different payloads create two distinct campaigns."""
		user = self._create_real_user("diff")
		frappe.set_user(user)
		tpl_a = f"TPL-A-{frappe.generate_hash(length=8)}"
		tpl_b = f"TPL-B-{frappe.generate_hash(length=8)}"
		payload_a = json.dumps(self._nameless_payload(template=tpl_a))
		payload_b = json.dumps(self._nameless_payload(template=tpl_b))
		before_count = frappe.db.count("Marketing Campaign")

		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			first = campaign_api.launch(payload_a)
			second = campaign_api.launch(payload_b)

		after_count = frappe.db.count("Marketing Campaign")
		self.assertEqual(after_count - before_count, 2)
		self.assertEqual(first["status"], "queued")
		self.assertEqual(second["status"], "queued")
		self.assertNotEqual(first["campaign"], second["campaign"])
		self.assertEqual(mock_enqueue.call_count, 2)

	def test_nameless_launch_dedupes_per_user(self):
		"""Identical nameless payloads from two different users create two campaigns."""
		user_a = self._create_real_user("user-a")
		user_b = self._create_real_user("user-b")
		unique_tpl = f"TPL-USR-{frappe.generate_hash(length=8)}"
		payload = json.dumps(self._nameless_payload(template=unique_tpl))
		before_count = frappe.db.count("Marketing Campaign")

		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			frappe.set_user(user_a)
			first = campaign_api.launch(payload)
			frappe.set_user(user_b)
			second = campaign_api.launch(payload)

		after_count = frappe.db.count("Marketing Campaign")
		self.assertEqual(after_count - before_count, 2)
		self.assertNotEqual(first["campaign"], second["campaign"])
		self.assertEqual(mock_enqueue.call_count, 2)

	def test_retry_campaign_during_preparing_returns_already_running(self):
		"""retry_campaign while Preparing returns already_running and touches no blasts."""
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			{"launch_status": "Preparing", "whatsapp_blast": "BWA-FAKE-PREP"},
		)
		with (
			patch("msuite_campaigns.dispatch.materializer.channel_adapter") as mock_adapter,
			patch("frappe.get_doc") as mock_get_doc,
			patch("frappe.db.commit"),
		):
			res = hub.retry_campaign(self.campaign)

		self.assertEqual(res.get("status"), "already_running")
		mock_adapter.assert_not_called()
		mock_get_doc.assert_not_called()

	def test_retry_campaign_after_failed_claims_runs_once_and_ends_launched(self):
		"""retry_campaign after Failed claims the slot, runs once, and settles to Launched."""
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			{"launch_status": "Failed", "launch_error": "transient error"},
		)
		mc_doc = frappe.get_doc("Marketing Campaign", self.campaign)
		mc_doc.whatsapp_blast = "BWA-FAKE-RETRY"
		blast_doc = frappe._dict(
			{
				"doctype": "Bulk WhatsApp Message",
				"name": "BWA-FAKE-RETRY",
				"docstatus": 1,
				"delivery_engine": "Standard",
				"status": "Failed",
				"retry_failed": MagicMock(),
			}
		)

		def fake_exists(doctype, name=None):
			if doctype == "DocType":
				return True
			if doctype == "Marketing Campaign" and name == self.campaign:
				return True
			if doctype == "Bulk WhatsApp Message" and name == "BWA-FAKE-RETRY":
				return True
			return False

		def fake_get_doc(doctype, name=None):
			if doctype == "Marketing Campaign":
				return mc_doc
			if doctype == "Bulk WhatsApp Message":
				return blast_doc
			raise AssertionError(f"Unexpected get_doc({doctype}, {name})")

		with (
			patch("frappe.db.exists", side_effect=fake_exists),
			patch("frappe.get_doc", side_effect=fake_get_doc),
			patch("frappe.db.commit"),
		):
			first = hub.retry_campaign(self.campaign)
			second = hub.retry_campaign(self.campaign)

		self.assertEqual(first["channels"]["whatsapp"]["outcome"], "retried")
		blast_doc.retry_failed.assert_called_once()
		self.assertEqual(
			frappe.db.get_value("Marketing Campaign", self.campaign, "launch_status"),
			"Launched",
		)
		self.assertEqual(second.get("status"), "already_running")

	def test_launch_async_exits_without_adapter_when_claim_taken_over(self):
		"""A worker whose Preparing claim was taken over by a newer claimant exits and writes nothing."""
		payload = self._payload()
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			prepared = hub.prepare(payload)

		old_claim_time = prepared.get("claim_time")
		# Simulate stale-window takeover by a newer claimant updating modified
		newer_time = frappe.utils.add_to_date(frappe.utils.now_datetime(), seconds=10)
		frappe.db.sql(
			"UPDATE `tabMarketing Campaign` SET modified = %s, launch_status = 'Preparing' WHERE name = %s",
			(newer_time, self.campaign),
		)

		with (
			patch.object(hub, "available_channels", return_value=["whatsapp"]),
			patch.object(hub, "_launch_one") as mock_launch_one,
			patch("frappe.db.commit"),
			patch("frappe.db.rollback"),
		):
			hub.launch_async(payload, self.campaign, claim_time=old_claim_time)

		mock_launch_one.assert_not_called()
		row = frappe.db.get_value(
			"Marketing Campaign",
			self.campaign,
			["launch_status", "modified"],
			as_dict=True,
		)
		self.assertEqual(row.launch_status, "Preparing")
		self.assertEqual(
			frappe.utils.get_datetime(row.modified),
			frappe.utils.get_datetime(newer_time),
		)

	def test_release_dedupe_lock_only_deletes_matching_token(self):
		"""_release_dedupe_lock deletes the Redis lock only when the token matches."""
		lock_key = frappe.cache.make_key(f"test_dedupe_lock:{frappe.generate_hash(length=8)}")
		frappe.cache.set(lock_key, "owner-token", ex=30, nx=True)
		hub._release_dedupe_lock(lock_key, "wrong-token")
		self.assertEqual(frappe.cache.get(lock_key), b"owner-token")
		hub._release_dedupe_lock(lock_key, "owner-token")
		self.assertIsNone(frappe.cache.get(lock_key))

	def test_nameless_launch_concurrent_threads_create_one_campaign(self):
		"""Two concurrent threads resolving the same nameless payload create one campaign."""
		import threading

		user = self._create_real_user("concurrent")
		frappe.db.commit()
		unique_tpl = f"TPL-CONC-{frappe.generate_hash(length=8)}"
		payload = self._nameless_payload(template=unique_tpl)
		site = frappe.local.site
		barrier = threading.Barrier(2, timeout=10)
		results = []
		errors = []
		lock = threading.Lock()

		def worker():
			frappe.init(site=site)
			frappe.connect()
			try:
				frappe.set_user(user)
				barrier.wait()
				name = hub._resolve_campaign(payload)
				with lock:
					results.append(name)
			except BaseException as exc:
				with lock:
					errors.append(exc)
			finally:
				frappe.destroy()

		t1 = threading.Thread(target=worker)
		t2 = threading.Thread(target=worker)
		t1.start()
		t2.start()
		t1.join(timeout=15)
		t2.join(timeout=15)

		self.assertEqual(errors, [])
		self.assertEqual(len(results), 2)
		self.assertEqual(results[0], results[1])

	def test_nameless_launch_different_risk_policy_creates_two_campaigns(self):
		"""Two nameless launches differing only in risk_policy create two campaigns."""
		user = self._create_real_user("risk-policy")
		frappe.set_user(user)
		unique_tpl = f"TPL-RISK-{frappe.generate_hash(length=8)}"
		payload_a = json.dumps(
			self._nameless_payload(template=unique_tpl, risk_policy={"block_high_risk": True})
		)
		payload_b = json.dumps(
			self._nameless_payload(template=unique_tpl, risk_policy={"block_high_risk": False})
		)
		before_count = frappe.db.count("Marketing Campaign")

		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			mock_enqueue = stack.enter_context(patch("frappe.enqueue"))
			first = campaign_api.launch(payload_a)
			second = campaign_api.launch(payload_b)

		after_count = frappe.db.count("Marketing Campaign")
		self.assertEqual(after_count - before_count, 2)
		self.assertEqual(first["status"], "queued")
		self.assertEqual(second["status"], "queued")
		self.assertNotEqual(first["campaign"], second["campaign"])
		self.assertEqual(mock_enqueue.call_count, 2)

	def test_retry_campaign_finally_guard_marks_failed_on_base_exception(self):
		"""If retry_campaign is interrupted by a BaseException, finally marks it Failed."""
		frappe.db.set_value(
			"Marketing Campaign",
			self.campaign,
			{"launch_status": "Failed", "launch_error": "prior error"},
		)
		with (
			patch("frappe.get_doc", side_effect=KeyboardInterrupt("simulated timeout")),
			patch("frappe.db.commit"),
			patch("frappe.db.rollback"),
		):
			with self.assertRaises(KeyboardInterrupt):
				hub.retry_campaign(self.campaign)

		row = frappe.db.get_value(
			"Marketing Campaign",
			self.campaign,
			["launch_status", "status"],
			as_dict=True,
		)
		self.assertEqual(row.launch_status, "Failed")
		self.assertEqual(row.status, "Failed")

	def test_launch_async_rechecks_ownership_with_for_update_before_final_write(self):
		"""launch_async re-checks ownership with for_update=True before writing final status."""
		payload = self._payload()
		with ExitStack() as stack:
			self._mock_hub_deps(stack)
			prepared = hub.prepare(payload)

		old_claim_time = prepared.get("claim_time")
		newer_time = frappe.utils.add_to_date(frappe.utils.now_datetime(), seconds=10)
		ownership_calls = []
		real_has_claim_ownership = hub._has_claim_ownership

		def spy_ownership(campaign, claim_time=None, for_update=False):
			ownership_calls.append((campaign, claim_time, for_update))
			return real_has_claim_ownership(campaign, claim_time, for_update=for_update)

		def simulate_takeover(*args, **kwargs):
			frappe.db.sql(
				"UPDATE `tabMarketing Campaign` SET modified = %s, launch_status = 'Preparing' WHERE name = %s",
				(newer_time, self.campaign),
			)

		with (
			patch.object(hub, "available_channels", return_value=["whatsapp"]),
			patch.object(
				hub,
				"_load_audience",
				return_value=frappe._dict(
					{"name": self.audience, "validate_members": MagicMock(), "reload": MagicMock()}
				),
			),
			patch.object(
				hub,
				"_launch_one",
				return_value={"name": "BLAST-1", "queued": 1, "dropped": 0, "status": "Queued"},
			),
			patch.object(hub, "_link_blasts", side_effect=simulate_takeover),
			patch.object(hub, "_has_claim_ownership", side_effect=spy_ownership),
			patch("frappe.db.commit"),
			patch("frappe.db.rollback"),
		):
			hub.launch_async(payload, self.campaign, claim_time=old_claim_time)

		self.assertTrue(any(for_update for _, _, for_update in ownership_calls))
		row = frappe.db.get_value(
			"Marketing Campaign",
			self.campaign,
			["launch_status", "modified"],
			as_dict=True,
		)
		self.assertEqual(row.launch_status, "Preparing")
		self.assertEqual(
			frappe.utils.get_datetime(row.modified),
			frappe.utils.get_datetime(newer_time),
		)

	def test_release_dedupe_lock_only_deletes_matching_token(self):
		"""_release_dedupe_lock deletes the Redis lock only when the token matches."""
		lock_key = frappe.cache.make_key(f"test_dedupe_lock:{frappe.generate_hash(length=8)}")
		frappe.cache.set(lock_key, "owner-token", ex=30, nx=True)
		hub._release_dedupe_lock(lock_key, "wrong-token")
		self.assertEqual(frappe.cache.get(lock_key), b"owner-token")
		hub._release_dedupe_lock(lock_key, "owner-token")
		self.assertIsNone(frappe.cache.get(lock_key))
