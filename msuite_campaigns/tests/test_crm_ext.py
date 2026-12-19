# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Tests for adding the Campaigns pages' script and stylesheet to Frappe CRM's /crm page."""

from __future__ import annotations

from frappe.tests import IntegrationTestCase
from werkzeug.test import EnvironBuilder
from werkzeug.wrappers import Request, Response

from msuite_campaigns.crm_ext import MARKER, add_to_crm_page, asset_version

PAGE = "<html><head><title>Frappe CRM</title></head><body><div id='app'></div></body></html>"


def request(path, method="GET"):
	return Request(EnvironBuilder(path=path, method=method).get_environ())


def response(body=PAGE, status=200, mimetype="text/html"):
	return Response(body, status=status, mimetype=mimetype)


class TestCRMExt(IntegrationTestCase):
	def added(self, req, resp):
		add_to_crm_page(resp, req)
		return MARKER in resp.get_data(as_text=True)

	def test_tags_go_in_the_crm_page(self):
		resp = response()
		add_to_crm_page(resp, request("/crm/broadcasts/new"))
		html = resp.get_data(as_text=True)
		version = asset_version()
		self.assertIn(f'crm_ext.css?v={version}"></head>', html)
		self.assertIn(f'crm_ext.js?v={version}"></script></body>', html)
		self.assertEqual(html.count(MARKER), 2)

	def test_crm_root_and_trailing_slash(self):
		self.assertTrue(self.added(request("/crm"), response()))
		self.assertTrue(self.added(request("/crm/"), response()))

	def test_other_pages_and_calls_are_left_alone(self):
		self.assertFalse(self.added(request("/app/broadcast"), response()))
		self.assertFalse(self.added(request("/crmx"), response()))
		self.assertFalse(self.added(request("/api/method/ping"), response()))
		self.assertFalse(self.added(request("/crm", method="POST"), response()))
		self.assertFalse(self.added(request("/crm"), response(status=403)))
		self.assertFalse(self.added(request("/crm"), response(mimetype="application/json")))

	def test_added_once(self):
		resp = response()
		add_to_crm_page(resp, request("/crm"))
		add_to_crm_page(resp, request("/crm"))
		self.assertEqual(resp.get_data(as_text=True).count(MARKER), 2)

	def test_a_page_without_head_or_body_is_left_alone(self):
		self.assertFalse(self.added(request("/crm"), response(body="<div>partial</div>")))

	def test_version_follows_the_build(self):
		version = asset_version()
		self.assertEqual(len(version), 10)
		self.assertEqual(version, asset_version())


class TestTemplateHtmlFlag(IntegrationTestCase):
	"""An Email Template saved from CRM's New Template form keeps its Content Type."""

	def tearDown(self):
		import frappe

		frappe.db.rollback()
		super().tearDown()

	def _insert(self, **values):
		import frappe

		doc = frappe.get_doc(
			{
				"doctype": "Email Template",
				"name": f"ZZTestHF {frappe.generate_hash(length=6)}",
				"subject": "Hello",
				"response": "<p>Rich</p>",
				"response_html": "<p>Html</p>",
				**values,
			}
		)
		doc.insert(ignore_permissions=True)
		return frappe.db.get_value("Email Template", doc.name, "use_html")

	def test_html_content_type_sets_use_html(self):
		self.assertEqual(self._insert(content_type="HTML"), 1)

	def test_rich_text_content_type_clears_use_html(self):
		self.assertEqual(self._insert(content_type="Rich Text", use_html=1), 0)

	def test_without_content_type_use_html_is_kept(self):
		self.assertEqual(self._insert(use_html=1), 1)
