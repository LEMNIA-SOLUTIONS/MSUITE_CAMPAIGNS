# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Mock-only tests verifying W-level swallowed exceptions log warnings without changing behaviour."""

from __future__ import annotations

from unittest.mock import MagicMock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1 import audience as audience_api
from msuite_campaigns.aws_pipeline import dispatch as aws_dispatch
from msuite_campaigns.campaign.api.v1 import calendar as calendar_api


class TestSilentExceptWarningsCampaigns(IntegrationTestCase):
	"""Every W site in msuite_campaigns logs a warning while preserving return values."""

	def test_get_broadcast_detail_logs_warning_when_aws_rollup_fails(self):
		"""Site #45: AWS rollup fetch failure logs warning and falls back to local counts."""
		blast_row = frappe._dict(
			{
				"name": "BWM-TEST-1",
				"status": "Completed",
				"recipient_count": 2,
				"sent_count": 2,
				"delivery_engine": "AWS",
				"template": "",
				"whatsapp_account": "WA-1",
				"campaign": "MC-1",
			}
		)
		blast_doc = frappe._dict(blast_row)
		mock_meta = frappe._dict({"fields": [frappe._dict({"fieldname": "name"}), frappe._dict({"fieldname": "delivery_engine"})]})

		with (
			patch.object(audience_api, "_broadcast_doctype", return_value="Bulk WhatsApp Message"),
			patch.object(audience_api, "_detect_broadcast_type", return_value=("Bulk WhatsApp Message", "WhatsApp", "WhatsApp Recipient")),
			patch.object(audience_api, "_get_template_details", return_value={}),
			patch("frappe.db.exists", return_value=True),
			patch("frappe.db.get_value", return_value="Campaign 1"),
			patch("frappe.db.sql", return_value=[frappe._dict({"status": "Sent", "count": 2})]),
			patch("frappe.db.count", return_value=0),
			patch("frappe.db.set_value"),
			patch("frappe.db.commit"),
			patch("frappe.has_permission", return_value=True),
			patch("frappe.get_doc", return_value=blast_doc),
			patch("frappe.get_meta", return_value=mock_meta),
			patch("frappe.get_all", side_effect=[[blast_row], []]),
			patch("msuite_campaigns.aws_pipeline.rollup.fetch", side_effect=RuntimeError("dynamo error")),
			patch("frappe.logger") as logger_mock,
		):
			result = audience_api.get_broadcast_detail("BWM-TEST-1")

		self.assertEqual(result["name"], "BWM-TEST-1")
		self.assertEqual(result["sent_count"], 2)
		logger_mock.return_value.warning.assert_called_once()
		args = logger_mock.return_value.warning.call_args[0]
		self.assertIn("BWM-TEST-1", " ".join(str(a) for a in args))

	def test_marketing_campaign_detail_logs_warning_when_aws_rollup_fails(self):
		"""Site #46: AWS rollup fetch failure in _get_marketing_campaign_detail logs warning."""
		mc = frappe._dict(
			{
				"name": "MC-TEST-1",
				"campaign_name": "Campaign 1",
				"whatsapp_blast": "BWM-MC-1",
				"email_blast": None,
				"sms_blast": None,
				"audience": "",
				"start_date": None,
				"status": "Completed",
				"launch_status": "Launched",
				"launch_error": "",
				"creation": None,
				"modified": None,
			}
		)
		blast_doc = frappe._dict(
			{
				"name": "BWM-MC-1",
				"status": "Completed",
				"recipient_count": 1,
				"sent_count": 1,
				"delivered_count": 1,
				"read_count": 0,
				"failed_count": 0,
				"delivery_engine": "AWS",
				"template": "",
				"whatsapp_account": "WA-1",
			}
		)
		mock_meta = frappe._dict({"fields": [frappe._dict({"fieldname": "name"})]})

		with (
			patch.object(audience_api, "_get_template_details", return_value={}),
			patch("frappe.db.exists", side_effect=lambda dt, name=None: dt == "Bulk WhatsApp Message"),
			patch("frappe.get_doc", return_value=blast_doc),
			patch("frappe.db.sql", return_value=[frappe._dict({"status": "Sent", "count": 1})]),
			patch("frappe.db.count", return_value=0),
			patch("frappe.db.set_value"),
			patch("frappe.db.commit"),
			patch("frappe.get_meta", return_value=mock_meta),
			patch("frappe.get_all", return_value=[]),
			patch("msuite_campaigns.aws_pipeline.rollup.fetch", side_effect=RuntimeError("dynamo error")),
			patch("frappe.logger") as logger_mock,
		):
			result = audience_api._get_marketing_campaign_detail(mc)

		self.assertEqual(result["name"], "MC-TEST-1")
		self.assertEqual(result["sent_count"], 1)
		logger_mock.return_value.warning.assert_called_once()
		args = logger_mock.return_value.warning.call_args[0]
		joined = " ".join(str(a) for a in args)
		self.assertIn("BWM-MC-1", joined)

	def test_should_use_aws_logs_warning_when_engine_downgrade_db_set_fails(self):
		"""Site #50: db_set failure when downgrading delivery_engine logs warning and returns False."""
		doc = MagicMock()
		doc.get.side_effect = lambda k, default=None: {
			"doctype": "Bulk WhatsApp Message",
			"name": "BWM-DOWNGRADE-1",
			"delivery_engine": "AWS",
		}.get(k, default)
		doc.db_set.side_effect = RuntimeError("db error")

		with (
			patch.object(aws_dispatch, "resolve_recipient_count", return_value=1),
			patch.object(aws_dispatch, "get_min_recipient_threshold", return_value=10),
			patch("frappe.logger") as logger_mock,
		):
			result = aws_dispatch.should_use_aws(doc)

		self.assertFalse(result)
		logger_mock.return_value.warning.assert_called_once()
		args = logger_mock.return_value.warning.call_args[0]
		self.assertIn("BWM-DOWNGRADE-1", " ".join(str(a) for a in args))

	def test_get_calendar_events_logs_warning_when_overlap_query_fails(self):
		"""Site #54: overlap query failure logs warning and returns primary events."""
		primary_row = {
			"name": "CCE-1",
			"event_type": "Campaign",
			"source_name": "MC-1",
			"title": "Launch",
			"status": "Active",
			"campaign": "MC-1",
			"start_date": "2026-12-01",
			"end_date": "2026-12-10",
			"platform": "",
			"color_hint": "",
			"extra_json": "{}",
		}

		with (
			patch("frappe.db.exists", return_value=True),
			patch("frappe.has_permission", return_value=True),
			patch("frappe.get_all", side_effect=[[primary_row], RuntimeError("db failure")]),
			patch("frappe.logger") as logger_mock,
		):
			rows = calendar_api.get_calendar_events(
				"2026-12-01",
				"2026-12-31",
				types='["Campaign"]',
				campaign="MC-1",
			)

		self.assertEqual(rows, [primary_row])
		logger_mock.return_value.warning.assert_called_once()
		args = logger_mock.return_value.warning.call_args[0]
		self.assertIn("MC-1", " ".join(str(a) for a in args))
