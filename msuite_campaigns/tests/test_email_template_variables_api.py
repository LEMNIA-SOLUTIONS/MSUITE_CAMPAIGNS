# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""`email_template_variables`: the variables the broadcast form offers to fill."""

from __future__ import annotations

import unittest
from unittest.mock import patch

import frappe

from msuite_campaigns.broadcast.api.v1.broadcast import email_template_variables

_USED = "msuite_campaigns.broadcast.template_check.template_variables"
_REQUIRED = "msuite_campaigns.broadcast.template_check.required_variables"


class TestEmailTemplateVariables(unittest.TestCase):
	def test_lists_what_the_template_uses_without_the_built_in_ones(self):
		with patch(_USED, return_value={"event_name", "first_name", "event_date", "email_address"}), patch(
			_REQUIRED, return_value={"event_name", "first_name"}
		), patch.object(frappe, "has_permission", return_value=True):
			self.assertEqual(
				email_template_variables("Any"),
				{"variables": ["event_date", "event_name"], "required": ["event_name"]},
			)

	def test_no_template_has_no_variables(self):
		self.assertEqual(email_template_variables(""), {"variables": [], "required": []})
