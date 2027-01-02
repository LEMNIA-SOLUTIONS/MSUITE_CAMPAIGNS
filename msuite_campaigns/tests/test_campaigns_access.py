import sys
from types import SimpleNamespace
from unittest.mock import Mock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.crm_ext import _crm_sidebar_doctypes, get_campaigns_access

ROWS = "msuite_campaigns.crm_ext._crm_sidebar_doctypes"
LISTS = "msuite_campaigns.setup.crm_list_scripts.doctypes_with_crm_list"
RECORDS = "msuite_campaigns.setup.crm_list_scripts.doctypes_with_crm_record"
ENFORCER = "msuite_core.services.plans.plan_enforcer.is_product_enabled"


class TestCampaignsAccess(IntegrationTestCase):
	def access(self):
		"""The answer without CRM's own part, which needs the site's real list of apps."""
		with patch(ROWS, return_value=[]), patch(LISTS, return_value=[]), patch(RECORDS, return_value=[]):
			return get_campaigns_access()

	def test_locked_without_the_campaigns_product(self):
		with patch(ENFORCER, return_value=False) as enabled:
			self.assertIs(get_campaigns_access()["allowed"], False)
		enabled.assert_called_once_with("CAMPAIGNS")

	def test_open_with_the_campaigns_product(self):
		with patch(ENFORCER, return_value=True):
			self.assertIs(get_campaigns_access()["allowed"], True)

	def test_tells_if_the_msuite_frontend_is_installed(self):
		"""Without it, the CRM shows its own form for WhatsApp templates."""
		for apps, expected in ((["frappe", "msuite_frontend"], True), (["frappe", "msuite_campaigns"], False)):
			with patch(ENFORCER, return_value=True), patch.object(frappe, "get_installed_apps", return_value=apps):
				self.assertIs(self.access()["has_msuite_frontend"], expected)

	def test_tells_if_the_user_may_open_whatsapp_flows(self):
		"""The sidebar row shows only with msuite_whatsapp and read access to its flows."""
		cases = ((["frappe", "msuite_whatsapp"], True, True), (["frappe", "msuite_whatsapp"], False, False), (["frappe"], True, False))
		for apps, may_read, expected in cases:
			with (
				patch(ENFORCER, return_value=True),
				patch.object(frappe, "get_installed_apps", return_value=apps),
				patch.object(frappe, "has_permission", return_value=may_read),
			):
				self.assertIs(self.access()["has_whatsapp_flows"], expected)

	def test_tells_which_doctypes_the_crm_sidebar_has(self):
		"""CRM before 16.11 has no such module; an error in it must not lock the pages."""
		found = Mock(return_value=["CRM Lead", "Broadcast"])
		cases = ((SimpleNamespace(get_site_doctypes=found), ["CRM Lead", "Broadcast"]), (None, []), (SimpleNamespace(get_site_doctypes=Mock(side_effect=TypeError)), []))
		for module, expected in cases:
			with patch.dict(sys.modules, {"crm.fcrm.sidebar": module}), patch.object(frappe, "log_error"):
				self.assertEqual(_crm_sidebar_doctypes(), expected)

	def test_tells_which_doctypes_show_in_crms_own_list(self):
		with patch(ENFORCER, return_value=True), patch(LISTS, return_value=["Broadcast"]):
			self.assertEqual(get_campaigns_access()["crm_lists"], ["Broadcast"])
