# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""The report's tiles as recipient filters: each filter lists the rows its tile counts."""

from __future__ import annotations

import unittest

from msuite_campaigns.broadcast.api.v1.broadcast import _recipient_status_filters


class TestRecipientStatusFilters(unittest.TestCase):
	def test_unsubscribed_lists_only_those_who_were_sent_it(self):
		# An address skipped before sending (already opted out) has no sent_at
		self.assertEqual(
			_recipient_status_filters("Unsubscribed"),
			[["status", "=", "Unsubscribed"], ["sent_at", "is", "set"]],
		)

	def test_other_statuses_match_the_status(self):
		self.assertEqual(_recipient_status_filters("Failed"), [["status", "=", "Failed"]])
