from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.crm_ext import get_campaigns_access

ENFORCER = "msuite_core.services.plans.plan_enforcer.is_product_enabled"


class TestCampaignsAccess(IntegrationTestCase):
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
				self.assertIs(get_campaigns_access()["has_msuite_frontend"], expected)
