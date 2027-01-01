# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""An email that was checked in one Recipient List is not checked again in another."""

from __future__ import annotations

from unittest.mock import patch

import frappe
from frappe.tests import IntegrationTestCase

from msuite_campaigns.audience.api.v1 import recipient_list as api
from msuite_core.services.validation import cache

RELAY = "msuite_core.services.validation.email._call_relay"


class TestEmailVerdicts(IntegrationTestCase):
	def setUp(self):
		super().setUp()
		self.key = frappe.generate_hash(length=10)

	def address(self, person: str) -> str:
		return f"{person}.{self.key}@example.com"

	def new_list(self, *people: str):
		"""Insert a list with these people, as the form sends them."""
		return frappe.get_doc(
			{
				"doctype": "Recipient List",
				"list_name": f"{self.key} {frappe.generate_hash(length=6)}",
				"source": "Manual",
				"contacts": [
					{"full_name": p, "raw_email": self.address(p), "email_status": "Pending"} for p in people
				],
			}
		).insert()

	def validate(self, doc, **results: str) -> list[str]:
		"""Validate a list with these results from the service. Return the addresses it was asked for."""
		asked = []

		def relay(_endpoint, payload):
			asked.extend(payload["emails"])
			by_address = {self.address(person): {"result": result} for person, result in results.items()}
			return {"results": by_address}

		with patch(RELAY, side_effect=relay):
			doc.validate_contacts()
		return sorted(asked)

	def statuses(self, doc) -> dict[str, str]:
		return {c.full_name: c.email_status for c in frappe.get_doc(doc.doctype, doc.name).contacts}

	def test_another_list_shows_the_result_at_once_and_does_not_check_again(self):
		first = self.new_list("ann", "bob")
		self.assertEqual(self.statuses(first), {"ann": "Pending", "bob": "Pending"})
		self.validate(first, ann="ok", bob="invalid")

		second = self.new_list("ann", "bob", "cat")
		self.assertEqual(self.statuses(second), {"ann": "ok", "bob": "invalid", "cat": "Pending"})
		self.assertEqual(second.valid_email_count, len(second.contacts_for("Email")))
		self.assertIn("Not a valid email address", second.contacts[1].validation_error)
		self.assertEqual(self.validate(second, cat="ok"), [self.address("cat")])
		self.assertEqual(self.statuses(second), {"ann": "ok", "bob": "invalid", "cat": "ok"})

	def test_the_import_preview_shows_the_result_before_a_save(self):
		self.validate(self.new_list("ann"), ann="catch_all")
		form = frappe.get_doc({"doctype": "Recipient List", "source": "Manual", "contacts": []})
		form.add_contacts([{"raw_email": self.address("ann").upper()}, {"raw_email": self.address("bob")}])
		self.assertEqual([c.email_status for c in form.contacts], ["catch_all", "Pending"])

	def test_a_result_that_only_a_list_has_is_not_paid_for_again(self):
		self.validate(self.new_list("ann"), ann="ok")
		frappe.db.delete(cache.DOCTYPE, {"identifier": self.address("ann")})
		second = self.new_list("ann")
		self.assertEqual(self.statuses(second), {"ann": "ok"})
		self.assertEqual(self.validate(second), [])
		self.assertEqual(self.statuses(second), {"ann": "ok"})

	def test_editing_a_contact_uses_the_result_of_a_list(self):
		self.validate(self.new_list("ann"), ann="disposable")
		frappe.db.delete(cache.DOCTYPE, {"identifier": self.address("ann")})
		second = self.new_list("bob")
		with patch(RELAY) as relay:
			contact = api.update_contact(second.contacts[0].name, raw_email=self.address("ann"))
		relay.assert_not_called()
		self.assertEqual(contact["email_status"], "disposable")

	def test_a_check_without_an_answer_is_not_reused(self):
		first = self.new_list("ann")
		with patch(RELAY, side_effect=ValueError("down")):
			first.validate_contacts()
		self.assertEqual(self.statuses(first), {"ann": "error"})
		self.assertEqual(self.statuses(self.new_list("ann")), {"ann": "Pending"})

		# checked in another list later: the failed one gets the result on its next save
		self.assertEqual(self.validate_forced(self.new_list("ann"), ann="ok"), [self.address("ann")])
		first.reload()
		first.save()
		self.assertEqual(self.statuses(first), {"ann": "ok"})
		self.assertFalse(first.contacts[0].validation_error)

	def validate_forced(self, doc, **results: str) -> list[str]:
		"""As `validate`, after the failed check of today has expired."""
		frappe.db.delete(cache.DOCTYPE, {"identifier": ["like", f"%{self.key}%"], "status": "error"})
		return self.validate(doc, **results)
