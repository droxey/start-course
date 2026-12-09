import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


class ShiftHandoffTests(unittest.TestCase):
    def run_report(self, tickets):
        reference = Path(__file__).with_name("handoff.py")
        submission = Path(os.environ.get("HANDOFF_SUBMISSION", reference)).resolve()
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "shift.json"
            source.write_text(json.dumps(tickets), encoding="utf-8")
            result = subprocess.run(
                [sys.executable, str(submission), str(source)],
                capture_output=True, text=True, timeout=5, cwd=directory,
            )
        self.assertEqual(result.returncode, 0, result.stderr)
        return result.stdout

    def test_o1_selects_only_open_records(self):
        report = self.run_report([
            {"id": "A5", "status": "closed"},
            {"id": "B8", "status": "open"},
            {"id": "D2", "status": "Open"},
            {"id": "C1", "status": "open"},
        ])
        self.assertCountEqual(report.splitlines(), ["B8", "C1"])

    def test_o1_prints_nothing_when_none_qualify(self):
        for tickets in ([], [{"id": "B8", "status": "closed"}]):
            with self.subTest(tickets=tickets):
                self.assertEqual(self.run_report(tickets), "")

    def test_o2_prints_one_id_per_line_in_input_order(self):
        tickets = [{"id": value, "status": "open"} for value in ["Z9", "A2", "K4"]]
        self.assertEqual(self.run_report(tickets), "Z9\nA2\nK4\n")
