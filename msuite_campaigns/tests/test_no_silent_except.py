# Copyright (c) 2026, MSuite and contributors
# For license information, please see license.txt

"""Guard test ensuring msuite_campaigns contains no uncommented silent `except: pass` handlers."""

from __future__ import annotations

import ast
from pathlib import Path

from frappe.tests import IntegrationTestCase

APP_ROOT = Path(__file__).resolve().parents[1]


def _find_silent_except_handlers(app_root: Path) -> list[str]:
	offenders: list[str] = []
	for path in sorted(app_root.rglob("*.py")):
		rel_parts = path.relative_to(app_root).parts
		if "tests" in rel_parts or "patches" in rel_parts or path.name.startswith("test_"):
			continue
		src = path.read_text(encoding="utf-8")
		lines = src.splitlines()
		tree = ast.parse(src, filename=str(path))
		for node in ast.walk(tree):
			if (
				isinstance(node, ast.ExceptHandler)
				and len(node.body) == 1
				and isinstance(node.body[0], ast.Pass)
			):
				if "#" in lines[node.body[0].lineno - 1] or "#" in lines[node.lineno - 1]:
					continue
				offenders.append(f"{path.relative_to(app_root.parent)}:{node.lineno}")
	return offenders


class TestNoSilentExcept(IntegrationTestCase):
	"""Fail if any non-test Python module has a bare `except ...: pass` without a reason comment."""

	def test_no_uncommented_silent_except_pass(self):
		offenders = _find_silent_except_handlers(APP_ROOT)
		self.assertEqual(
			offenders,
			[],
			"Uncommented silent except:pass handlers found:\n" + "\n".join(offenders),
		)
