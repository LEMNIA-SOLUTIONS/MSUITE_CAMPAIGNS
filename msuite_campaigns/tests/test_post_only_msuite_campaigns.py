# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Guard test ensuring mutating msuite_campaigns endpoints accept POST only."""

from __future__ import annotations

import frappe
from frappe.tests import IntegrationTestCase

POST_ONLY_ENDPOINTS: tuple[str, ...] = (
	"msuite_campaigns.audience.api.v1.audience.save_audience",
	"msuite_campaigns.audience.api.v1.audience.delete_audience",
	"msuite_campaigns.audience.api.v1.audience.bulk_delete_audiences",
	"msuite_campaigns.audience.api.v1.audience.bulk_delete_broadcasts",
	"msuite_campaigns.audience.api.v1.audience.pause_broadcast",
	"msuite_campaigns.audience.api.v1.audience.resume_broadcast",
	"msuite_campaigns.audience.api.v1.audience.retry_broadcast",
	"msuite_campaigns.audience.api.v1.audience.update_member",
	"msuite_campaigns.audience.api.v1.audience.delete_member",
	"msuite_campaigns.audience.api.v1.audience.import_members",
	"msuite_campaigns.audience.api.v1.audience.import_from_doctype",
	"msuite_campaigns.audience.api.v1.audience.add_members_manual",
	"msuite_campaigns.audience.api.v1.audience.validate_audience",
	"msuite_campaigns.audience.api.v1.audience.get_broadcast_detail",
	"msuite_campaigns.audience.api.v1.recipient_list.save_recipient_list",
	"msuite_campaigns.audience.api.v1.recipient_list.delete_recipient_list",
	"msuite_campaigns.audience.api.v1.recipient_list.bulk_delete_recipient_lists",
	"msuite_campaigns.audience.api.v1.recipient_list.update_contact",
	"msuite_campaigns.audience.api.v1.recipient_list.delete_contact",
	"msuite_campaigns.audience.api.v1.recipient_list.add_contacts_manual",
	"msuite_campaigns.audience.api.v1.recipient_list.import_contacts",
	"msuite_campaigns.audience.api.v1.recipient_list.import_from_doctype",
	"msuite_campaigns.audience.api.v1.recipient_list.validate_recipient_list",
	"msuite_campaigns.audience.doctype.recipient_list.recipient_list.RecipientList.validate_contacts",
	"msuite_campaigns.audience.doctype.recipient_list.recipient_list.RecipientList.import_from_linked_doctype",
	"msuite_campaigns.broadcast.api.v1.broadcast.save_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.cancel_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts",
	"msuite_campaigns.broadcast.api.v1.broadcast.clone_broadcast",
	"msuite_campaigns.campaign.api.bulk_import.import_csv_to_campaign",
	"msuite_campaigns.campaign.api.v1.calendar.reschedule_event",
	"msuite_campaigns.campaign.api.v1.composer.save_campaign",
	"msuite_campaigns.campaign.api.v1.composer.link_broadcast",
	"msuite_campaigns.campaign.api.v1.composer.unlink_broadcast",
	"msuite_campaigns.campaign.api.v1.composer.link_whatsapp_blast",
	"msuite_campaigns.campaign.api.v1.composer.unlink_whatsapp_blast",
	"msuite_campaigns.campaign.api.v1.composer.duplicate_campaign",
	"msuite_campaigns.campaign.api.v1.composer.delete_campaign",
	"msuite_campaigns.campaign.api.v1.composer.update_campaign_status",
	"msuite_campaigns.campaign.api.v1.composer.bulk_delete_campaigns",
	"msuite_campaigns.campaign.api.v1.composer.bulk_update_campaign_status",
	"msuite_campaigns.campaign.api.v1.composer.bulk_duplicate_campaigns",
	"msuite_campaigns.campaign.api.v1.links.link_social_post",
	"msuite_campaigns.campaign.api.v1.links.unlink_social_post",
	"msuite_campaigns.campaign.api.v1.links.link_ad_campaign",
	"msuite_campaigns.campaign.api.v1.links.unlink_ad_campaign",
	"msuite_campaigns.dispatch.api.v1.campaign.launch",
	# D3b: action endpoints missed by first sweep
	"msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.pause_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.resume_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.retry_failed_broadcast",
	"msuite_campaigns.broadcast.api.v1.broadcast.launch_ai_call_broadcast",
	"msuite_campaigns.campaign.api.runner.run_campaign",
	"msuite_campaigns.campaign.api.runner.pause_campaign",
	"msuite_campaigns.campaign.api.runner.resume_campaign",
	"msuite_campaigns.campaign.api.runner.stop_campaign",
	"msuite_campaigns.campaign.api.runner.complete_campaign",
	"msuite_campaigns.campaign.api.runner.archive_campaign",
	"msuite_campaigns.campaign.api.v1.composer.bulk_pause_campaigns",
	"msuite_campaigns.campaign.api.v1.composer.bulk_resume_campaigns",
	"msuite_campaigns.campaign.rollup.refresh_campaign_insights",
	"msuite_campaigns.dispatch.api.v1.campaign.pause_all",
	"msuite_campaigns.dispatch.api.v1.campaign.resume_all",
	"msuite_campaigns.dispatch.api.v1.campaign.stop_all",
	"msuite_campaigns.dispatch.api.v1.campaign.retry_all",
)


def _resolve_attr(path: str):
	parts = path.split(".")
	for split_at in range(len(parts) - 1, 0, -1):
		mod_name = ".".join(parts[:split_at])
		try:
			obj = frappe.get_module(mod_name)
		except ImportError:
			continue
		for attr in parts[split_at:]:
			obj = getattr(obj, attr)
		return obj
	return frappe.get_attr(path)


class TestPostOnlyMsuiteCampaigns(IntegrationTestCase):
	"""Verify every mutating msuite_campaigns whitelisted endpoint allows POST only."""

	def test_mutating_endpoints_are_post_only(self):
		for path in POST_ONLY_ENDPOINTS:
			with self.subTest(endpoint=path):
				fn = _resolve_attr(path)
				self.assertIn(fn, frappe.whitelisted, f"{path} is not whitelisted")
				allowed = frappe.allowed_http_methods_for_whitelisted_func.get(fn)
				self.assertEqual(
					# a list, or a tuple from Frappe 16.69
					list(allowed or []),
					["POST"],
					f"{path} allows {allowed}, expected ['POST']",
				)
