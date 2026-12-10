import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


def item(name, needed, have):
    return {"name": name, "needed": needed, "have": have}


class ShoppingTests(unittest.TestCase):
    def run_list(self, items):
        reference = Path(__file__).with_name("shopping.py")
        submission = Path(os.environ.get("SHOPPING_SUBMISSION", reference)).resolve()
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "fresh-ingredients.json"
            source.write_text(json.dumps(items), encoding="utf-8")
            try:
                result = subprocess.run(
                    [sys.executable, str(submission), str(source)],
                    capture_output=True, text=True, timeout=5, cwd=directory,
                )
            except subprocess.TimeoutExpired:
                self.fail("The shopping-list command did not finish in five seconds.")
        self.assertEqual(result.returncode, 0, f"Command failed: {result.stderr}")
        return result.stdout

    def test_o1_uses_input_file_and_current_quantities(self):
        # Same ingredient in two fresh files: its result must change.
        for have, expected in [(0, 8), (5, 3), (7, 1)]:
            with self.subTest(have=have):
                self.assertEqual(self.run_list([item("carrots", 8, have)]).strip(),
                                 f"carrots: {expected}",
                                 "Read the supplied file and subtract have from needed.")

    def test_o2_omits_stocked_items(self):
        items = [item("beans", 1, 4), item("milk", 3, 1), item("tea", 2, 2)]
        self.assertCountEqual(self.run_list(items).splitlines(), ["milk: 2"],
                              "Include only ingredients whose shortage is positive.")

    def test_o2_empty_and_fully_stocked(self):
        for items in ([], [item("beans", 1, 4), item("tea", 2, 2)], [item("oil", 0, 0)]):
            with self.subTest(items=items):
                self.assertEqual(self.run_list(items), "", "Nothing to buy means no output.")

    def test_o3_exact_format_and_input_order(self):
        missing = [item("zucchini", 5, 1), item("red apples", 4, 2), item("kale", 3, 0)]
        mixed = [missing[0], item("bread", 1, 2), *missing[1:]]
        for items in (missing, mixed):
            with self.subTest(items=items):
                self.assertEqual(self.run_list(items), "zucchini: 4\nred apples: 2\nkale: 3\n",
                                 "Keep input order; print one name, colon, space and quantity per line.")
