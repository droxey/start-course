"""Regression tests for the local support-hours Git lab.

Run from the lesson directory: python3 -m unittest discover -s practice -p 'test_*.py' -v
The tests create isolated disposable repositories; no network or model is needed.
"""
import contextlib
import io
import tempfile
import unittest
from pathlib import Path

import git_lab


class GitLabTests(unittest.TestCase):
    def setUp(self):
        self.scratch = tempfile.TemporaryDirectory(prefix="guild-demo-check-")
        self.addCleanup(self.scratch.cleanup)
        self.repo = Path(self.scratch.name) / "help-center"
        git_lab.start(self.repo)

    def submit(self, lines=None, extra_commit=False, move_main=False):
        git_lab.git(self.repo, "switch", "--quiet", "-c", git_lab.BRANCH)
        if lines is None:
            lines = [git_lab.HOURS]
        with (self.repo / "help.txt").open("a", encoding="utf-8", newline="\n") as f:
            for line in lines:
                f.write(line + "\n")
        git_lab.git(self.repo, "add", "help.txt")
        git_lab.git(self.repo, "commit", "--quiet", "-m", "Add support hours")
        if extra_commit:
            (self.repo / "extra.txt").write_text("extra\n", encoding="utf-8")
            git_lab.git(self.repo, "add", "extra.txt")
            git_lab.git(self.repo, "commit", "--quiet", "-m", "Extra commit")
        sha = git_lab.git(self.repo, "rev-parse", "HEAD")
        if move_main:
            git_lab.git(self.repo, "branch", "-f", "main", sha)
        return sha

    def grade(self, sha):
        stream = io.StringIO()
        with contextlib.redirect_stdout(stream):
            passed = git_lab.check(self.repo, sha)
        return passed, stream.getvalue()

    def test_completed_demo(self):
        stream = io.StringIO()
        with contextlib.redirect_stdout(stream):
            self.assertTrue(git_lab.demo())
        self.assertEqual(stream.getvalue().count("PASS"), 4)

    def test_valid_submission(self):
        passed, output = self.grade(self.submit())
        self.assertTrue(passed)
        self.assertEqual(output.count("PASS"), 4)

    def test_abbreviated_sha_rejected_then_full_sha_accepted(self):
        full = self.submit()
        passed, output = self.grade(full[:8])
        self.assertFalse(passed)
        self.assertIn("FAIL  Submit the full SHA", output)
        self.assertTrue(self.grade(full)[0])

    def test_mismatched_sha_fails(self):
        self.submit()
        self.assertFalse(self.grade("0" * 40)[0])

    def test_missing_branch_fails(self):
        passed, output = self.grade(git_lab.git(self.repo, "rev-parse", "HEAD"))
        self.assertFalse(passed)
        self.assertIn("Branch docs/support-hours is missing", output)

    def test_wrong_line_fails(self):
        passed, output = self.grade(self.submit(lines=["Support hours: weekends only."]))
        self.assertFalse(passed)
        self.assertIn("Commit the exact support hours line", output)

    def test_extra_commit_fails(self):
        passed, output = self.grade(self.submit(extra_commit=True))
        self.assertFalse(passed)
        self.assertIn("Branch must add exactly one commit", output)

    def test_main_moved_fails(self):
        passed, output = self.grade(self.submit(move_main=True))
        self.assertFalse(passed)
        self.assertIn("main must point to lab-start", output)

    def test_extra_text_does_not_invalidate_presence_only_check(self):
        passed, output = self.grade(self.submit(lines=[git_lab.HOURS, "Other information"]))
        self.assertTrue(passed, output)

    def test_tag_missing_is_error_not_success(self):
        git_lab.git(self.repo, "tag", "-d", git_lab.BASE_TAG)
        with self.assertRaises(git_lab.LabError):
            self.grade("0" * 40)


if __name__ == "__main__":
    unittest.main()
