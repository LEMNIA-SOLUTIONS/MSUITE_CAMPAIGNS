# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Test helpers for the table that kept the people of a broadcast before Channel Message did.

Its DocType is gone, so a new site does not have the table. An older site has it until
everybody in it is copied.
"""

from __future__ import annotations

from typing import Any

import frappe
from frappe.utils import now_datetime

OLD_DOCTYPE = "Broadcast Recipient"

# As the last version of the DocType made it, without the columns nobody reads
_CREATE = f"""
	CREATE TABLE IF NOT EXISTS `tab{OLD_DOCTYPE}` (
		`name` varchar(140) NOT NULL PRIMARY KEY,
		`creation` datetime(6), `modified` datetime(6), `modified_by` varchar(140), `owner` varchar(140),
		`broadcast` varchar(140), `channel` varchar(140), `status` varchar(140) DEFAULT 'Queued',
		`address` varchar(140), `recipient_name` varchar(140), `provider_message_id` varchar(500),
		`sent_at` datetime(6), `delivered_at` datetime(6), `read_at` datetime(6),
		`opened_at` datetime(6), `clicked_at` datetime(6),
		`error_code` varchar(140), `failure_reason` text,
		`is_retryable` tinyint NOT NULL DEFAULT 0, `retry_count` int NOT NULL DEFAULT 0,
		`segments` varchar(140), `credits` decimal(21,9) NOT NULL DEFAULT 0,
		`source_contact` varchar(140), `recipient_data` json, `filled_from` json,
		UNIQUE (`broadcast`, `channel`, `address`)
	) ENGINE=InnoDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
"""


def add_table(test_class: type) -> bool:
	"""Create the table for the tests of a class, and drop it after them.

	Args:
		test_class: The class, from its setUpClass.

	Returns:
		bool: Whether it was created. A site that still has its own table keeps it.

	Side effects:
		Commits, as every change of a table does.
	"""
	if frappe.db.table_exists(OLD_DOCTYPE, cached=False):
		return False
	frappe.db.sql_ddl(_CREATE)
	test_class.addClassCleanup(_drop_table)
	return True


def _drop_table() -> None:
	"""Drop the table, with a rollback first, because the DROP commits."""
	frappe.db.rollback()
	frappe.db.sql_ddl(f"DROP TABLE IF EXISTS `tab{OLD_DOCTYPE}`")


def insert(**values: Any) -> frappe._dict:
	"""Add one person to the table, and return the row as it is stored."""
	name, now = values.pop("name", None) or frappe.generate_hash(length=10), now_datetime()
	row = {
		"name": name,
		"owner": "Administrator",
		"creation": now,
		"modified": now,
		"modified_by": "Administrator",
		"channel": "Email",
		"address": f"{name}@example.com",
		"status": "Sent",
		**values,
	}
	frappe.db.bulk_insert(OLD_DOCTYPE, list(row), [tuple(row.values())])
	return get(name)


def get(name: str) -> frappe._dict:
	"""Return one person as the table has them."""
	return frappe.db.sql(f"SELECT * FROM `tab{OLD_DOCTYPE}` WHERE name = %s", name, as_dict=True)[0]
