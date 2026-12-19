"""Broadcast opt-outs for a channel come from the `msuite_opt_out_lookups` hook, never from an imported app.

Behaviour under test: `broadcast.materializer._get_opted_out_addresses`. msuite_sms registers
{"SMS": [...opted_out_sms_numbers]} in its own hooks.py. Existing neighbour: test_broadcast_materializer.py.
"""

import unittest
from unittest.mock import MagicMock, patch

from msuite_campaigns.broadcast import materializer

HOOK = "msuite_opt_out_lookups"


class TestOptOutHook(unittest.TestCase):
	def _lookup(self, channel, hooks, lookup=None, addresses=("+911", "+912")):
		with patch.object(materializer.frappe, "get_hooks", return_value=hooks), patch.object(
			materializer.frappe, "get_attr", return_value=lookup or MagicMock(return_value=set())
		), patch.object(materializer.frappe.db, "sql", return_value=[]):
			return materializer._get_opted_out_addresses(channel, list(addresses))

	def test_the_channels_lookup_result_is_included(self):
		lookup = MagicMock(return_value={"+911"})

		result = self._lookup("SMS", {"SMS": ["x.opted_out"]}, lookup)

		lookup.assert_called_once_with(["+911", "+912"])
		self.assertIn("+911", result)

	def test_every_registered_lookup_is_used_not_just_the_last(self):
		first, second = MagicMock(return_value={"+911"}), MagicMock(return_value={"+912"})
		with patch.object(materializer.frappe, "get_hooks", return_value={"SMS": ["a.first", "b.second"]}), patch.object(
			materializer.frappe, "get_attr", side_effect=[first, second]
		), patch.object(materializer.frappe.db, "sql", return_value=[]):
			result = materializer._get_opted_out_addresses("SMS", ["+911", "+912"])

		self.assertEqual({"+911", "+912"} & result, {"+911", "+912"})

	def test_a_channel_without_a_registered_lookup_calls_nothing(self):
		with patch.object(materializer.frappe, "get_attr") as get_attr:
			self._lookup("SMS", {})

		get_attr.assert_not_called()

	def test_other_channels_do_not_use_the_sms_lookup(self):
		lookup = MagicMock(return_value={"+911"})

		result = self._lookup("WhatsApp", {"SMS": ["x.opted_out"]}, lookup)

		lookup.assert_not_called()
		self.assertNotIn("+911", result)

	def test_the_hook_is_read_by_name(self):
		with patch.object(materializer.frappe, "get_hooks", return_value={}) as get_hooks, patch.object(
			materializer.frappe.db, "sql", return_value=[]
		):
			materializer._get_opted_out_addresses("SMS", ["+911"])

		get_hooks.assert_any_call(HOOK, default={})

	def test_no_addresses_means_no_lookup(self):
		with patch.object(materializer.frappe, "get_hooks") as get_hooks:
			self.assertEqual(materializer._get_opted_out_addresses("SMS", []), set())

		get_hooks.assert_not_called()

	def test_sms_registers_its_lookup(self):
		import frappe

		if "msuite_sms" in frappe.get_installed_apps():
			paths = frappe.get_hooks(HOOK, default={}).get("SMS")
			self.assertEqual(paths[-1], "msuite_sms.sms.services.consent.opted_out_sms_numbers")


if __name__ == "__main__":
	unittest.main()
