# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

from frappe.tests import UnitTestCase

from msuite_campaigns.crm_ext import MARKER, with_tags

CRM_PAGE = (
	'<html><head><meta charset="utf-8">'
	'<script type="module" crossorigin src="/assets/crm/frontend/assets/index.js"></script>'
	'<link rel="modulepreload" href="/assets/crm/frontend/assets/vue.js">'
	'<link rel="stylesheet" crossorigin href="/assets/crm/frontend/assets/index.css">'
	"</head><body><div id=\"app\"></div></body></html>"
)


class TestCrmExtTags(UnitTestCase):
	def test_stylesheet_loads_before_crms_own(self):
		html = with_tags(CRM_PAGE, "v1")
		ours = html.index(f"<link {MARKER}")
		self.assertLess(ours, html.index("/assets/crm/frontend/assets/index.css"))
		self.assertLess(html.index('<meta charset="utf-8">'), ours)

	def test_script_goes_at_the_end_of_the_body(self):
		html = with_tags(CRM_PAGE, "v1")
		self.assertTrue(html.endswith(f'<script {MARKER} type="module" src="/assets/msuite_campaigns/crm_ext/crm_ext.js?v=v1"></script></body></html>'))

	def test_page_without_a_stylesheet_gets_it_at_the_end_of_the_head(self):
		html = with_tags("<html><head><title>x</title></head><body></body></html>", "v1")
		self.assertIn('crm_ext.css?v=v1"></head>', html)
