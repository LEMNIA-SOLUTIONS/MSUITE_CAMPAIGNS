import sys
from types import SimpleNamespace
from unittest.mock import Mock, patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns import crm_ext
from msuite_campaigns.setup import crm_list_scripts as scripts

LISTS = "msuite_campaigns.setup.crm_list_scripts.doctypes_with_crm_list"


class TestCrmListScripts(IntegrationTestCase):
	def setUp(self):
		if not frappe.db.exists("DocType", scripts.FORM_SCRIPT):
			self.skipTest("Frappe CRM is not installed")
		scripts.sync_crm_list_scripts()
		# also after a test that turned one off
		frappe.db.set_value(scripts.FORM_SCRIPT, {"dt": ["in", scripts.LIST_DOCTYPES], "view": "List"}, "enabled", 1)

	def test_adds_a_list_script_for_each_doctype(self):
		for doctype, class_name in (("Broadcast", "Broadcast"), ("Recipient List", "RecipientList"), ("Email Unsubscribe", "EmailUnsubscribe")):
			row = frappe.db.get_value(
				scripts.FORM_SCRIPT, scripts.script_name(doctype), ["dt", "view", "script", "is_standard"], as_dict=True
			)
			self.assertEqual((row.dt, row.view, row.is_standard), (doctype, "List", 1))
			self.assertIn(f"class {class_name} {{", row.script)

	def test_updates_the_code_and_keeps_a_script_turned_off(self):
		name = scripts.script_name("Broadcast")
		frappe.db.set_value(scripts.FORM_SCRIPT, name, {"script": "old", "enabled": 0})
		scripts.sync_crm_list_scripts()
		row = frappe.db.get_value(scripts.FORM_SCRIPT, name, ["script", "enabled"], as_dict=True)
		self.assertEqual((row.script, row.enabled), (scripts.script_source("Broadcast"), 0))

	def test_crm_list_needs_a_new_crm_and_the_script_on(self):
		with patch.dict(sys.modules, {"crm.fcrm.sidebar": None}):
			self.assertEqual(scripts.doctypes_with_crm_list(), [])
		with patch.dict(sys.modules, {"crm.fcrm.sidebar": SimpleNamespace(SIDEBAR="Frappe CRM")}):
			self.assertEqual(scripts.doctypes_with_crm_list(), ["Broadcast", "Recipient List", "Email Unsubscribe"])
			frappe.db.set_value(scripts.FORM_SCRIPT, scripts.script_name("Broadcast"), "enabled", 0)
			self.assertEqual(scripts.doctypes_with_crm_list(), ["Recipient List", "Email Unsubscribe"])

	def test_leaves_out_a_list_the_user_may_not_read(self):
		"""Only System Manager reads Email Unsubscribe; others keep our own Unsubscribes list."""
		may_read = lambda doctype, ptype="read", *args, **kwargs: doctype != "Email Unsubscribe"
		with (
			patch.dict(sys.modules, {"crm.fcrm.sidebar": SimpleNamespace(SIDEBAR="Frappe CRM")}),
			patch.object(frappe, "has_permission", side_effect=may_read),
		):
			self.assertEqual(scripts.doctypes_with_crm_list(), ["Broadcast", "Recipient List"])


class TestGetListView(IntegrationTestCase):
	"""CRM's Delete can take a broadcast's conversation messages along, so its lists do not offer it."""

	def view(self, doctype, lists):
		def crm_view(doctype, page_length=20):
			return {"permissions": {"delete": True, "write": True}, "page_length": page_length}

		module = SimpleNamespace(get_list_view=crm_view)
		with patch.dict(sys.modules, {"crm.api.list_view": module}), patch(LISTS, Mock(return_value=lists)):
			return crm_ext.get_list_view(doctype=doctype, page_length=50, cmd="ignored")

	def test_hides_crm_delete_on_our_lists_only(self):
		cases = (("Broadcast", ["Broadcast"], False), ("CRM Lead", ["Broadcast"], True), ("Broadcast", [], True))
		for doctype, lists, expected in cases:
			res = self.view(doctype, lists)
			self.assertEqual((res["permissions"]["delete"], res["permissions"]["write"]), (expected, True))
			self.assertEqual(res["page_length"], 50)
