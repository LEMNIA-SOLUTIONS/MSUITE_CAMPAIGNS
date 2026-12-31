import frappe
from frappe.model.document import get_controller
from frappe.tests import IntegrationTestCase

from msuite_campaigns.broadcast.crm_unsubscribe_list import (
	BROADCAST_KEY,
	DOCTYPE,
	TIME_KEY,
	UnsubscribeListHooks,
	show_email_as_title,
)


class TestCrmUnsubscribeList(IntegrationTestCase):
	def test_the_controller_has_the_list_hooks(self):
		self.assertTrue(issubclass(get_controller(DOCTYPE), UnsubscribeListHooks))
		columns = get_controller(DOCTYPE).default_list_data()["columns"]
		self.assertEqual(columns[0]["key"], "email")

	def test_rows_get_a_time_and_the_broadcast_title(self):
		broadcast = frappe.get_doc({"doctype": "Broadcast", "title": "Unsub list title"}).insert(
			ignore_permissions=True, ignore_mandatory=True
		)
		doc = frappe.get_doc({"doctype": DOCTYPE, "email": "crm-unsub-list@example.com", "global_unsubscribe": 1})
		doc.insert(ignore_permissions=True)
		frappe.db.set_value(DOCTYPE, doc.name, {"source_broadcast": broadcast.name, "unsubscribed_at": None})
		row = UnsubscribeListHooks.get_additional_list_data([{"name": doc.name}])[doc.name]
		self.assertEqual(row[BROADCAST_KEY], "Unsub list title")
		self.assertEqual(row[TIME_KEY], frappe.db.get_value(DOCTYPE, doc.name, "creation"))

	def test_email_is_the_title_and_another_choice_is_kept(self):
		frappe.db.delete("Property Setter", {"doc_type": DOCTYPE, "property": "title_field"})
		show_email_as_title()
		setter = {"doc_type": DOCTYPE, "property": "title_field"}
		self.assertEqual(frappe.db.get_value("Property Setter", setter, "value"), "email")
		frappe.db.set_value("Property Setter", setter, "value", "reference_name")
		show_email_as_title()
		self.assertEqual(frappe.get_all("Property Setter", setter, pluck="value"), ["reference_name"])

	def test_email_is_a_quick_filter(self):
		show_email_as_title()
		self.assertEqual(frappe.get_meta(DOCTYPE).get_field("email").in_standard_filter, 1)
