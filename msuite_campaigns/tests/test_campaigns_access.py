from unittest.mock import patch

from frappe.tests import IntegrationTestCase

from msuite_campaigns.crm_ext import get_campaigns_access

ENFORCER = "msuite_core.services.plans.plan_enforcer.is_product_enabled"


class TestCampaignsAccess(IntegrationTestCase):
	def test_locked_without_the_campaigns_product(self):
		with patch(ENFORCER, return_value=False) as enabled:
			self.assertEqual(get_campaigns_access(), {"allowed": False})
		enabled.assert_called_once_with("CAMPAIGNS")

	def test_open_with_the_campaigns_product(self):
		with patch(ENFORCER, return_value=True):
			self.assertEqual(get_campaigns_access(), {"allowed": True})
