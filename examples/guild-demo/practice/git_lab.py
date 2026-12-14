"""Create, run, or grade the support-hours Git lab."""

import argparse
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory


BRANCH = "docs/support-hours"
BASE_TAG = "lab-start"
HOURS = "Support hours: Mon-Fri, 9 AM-5 PM ET."


class LabError(Exception):
    """A Git command needed by the exercise did not succeed."""


def git(repo, *args, required=True):
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        capture_output=True,
        text=True,
    )
    if result.returncode:
        if required:
            raise LabError(result.stderr.strip() or f"git {args[0]} failed.")
        return None
    return result.stdout.rstrip("\n")


def start(repo):
    repo.mkdir()
    git(repo, "init", "--quiet", "--initial-branch=main", "--template=")
    for key, value in {
        "user.name": "Git Lab",
        "user.email": "git-lab@example.invalid",
        "commit.gpgsign": "false",
        "tag.gpgsign": "false",
        "core.hooksPath": str(repo.resolve() / ".git" / "disabled-hooks"),
        "core.autocrlf": "false",
    }.items():
        git(repo, "config", "--local", key, value)
    (repo / "help.txt").write_bytes(b"Help center\n")
    git(repo, "add", "help.txt")
    git(repo, "commit", "--quiet", "-m", "Start help center")
    git(repo, "tag", BASE_TAG)


def check(repo, submitted_sha):
    base = git(repo, "rev-parse", "--verify", f"refs/tags/{BASE_TAG}^{{commit}}")
    main = git(repo, "rev-parse", "--verify", "refs/heads/main^{commit}")
    branch = git(repo, "rev-parse", "--verify", f"refs/heads/{BRANCH}^{{commit}}", required=False)
    if branch is None:
        print(f"FAIL  Branch {BRANCH} is missing")
        return False

    parents = git(repo, "rev-list", "--parents", "-n", "1", branch).split()
    contents = git(repo, "show", f"{branch}:help.txt", required=False) or ""
    results = [
        (submitted_sha.lower() == branch, f"Submitted SHA matches {BRANCH}", f"Submit the full SHA at the tip of {BRANCH}"),
        (parents == [branch, base], f"Branch adds one commit from {BASE_TAG}", f"Branch must add exactly one commit from {BASE_TAG}"),
        (HOURS in contents.splitlines(), "help.txt contains the support hours", "Commit the exact support hours line to help.txt"),
        (main == base, f"main still points to {BASE_TAG}", f"main must point to {BASE_TAG}"),
    ]
    for ok, success, fix in results:
        print(f"PASS  {success}" if ok else f"FAIL  {fix}")
    return all(ok for ok, _, _ in results)


def demo():
    with TemporaryDirectory(prefix="guild-demo-git-lab-") as temporary:
        repo = Path(temporary) / "help-center"
        start(repo)
        git(repo, "switch", "--quiet", "-c", BRANCH)
        with (repo / "help.txt").open("a", encoding="utf-8", newline="\n") as help_file:
            help_file.write(f"{HOURS}\n")
        git(repo, "add", "help.txt")
        git(repo, "commit", "--quiet", "-m", "Add support hours")
        return check(repo, git(repo, "rev-parse", "HEAD"))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    subcommands = parser.add_subparsers(dest="command", required=True)
    subcommands.add_parser("demo", help="run the completed exercise in a temporary repository")
    start_parser = subcommands.add_parser("start", help="create a new practice repository")
    start_parser.add_argument("directory", type=Path)
    check_parser = subcommands.add_parser("check", help="grade a submitted commit from a practice repository")
    check_parser.add_argument("directory", type=Path)
    check_parser.add_argument("sha", help="the learner's full commit SHA")
    args = parser.parse_args()
    try:
        if args.command == "start":
            start(args.directory)
            print(f"Practice repository created at {args.directory}")
            return 0
        if args.command == "check":
            return 0 if check(args.directory, args.sha) else 1
        return 0 if demo() else 1
    except (LabError, OSError) as error:
        parser.exit(2, f"Git lab failed. {error}\n")


if __name__ == "__main__":
    raise SystemExit(main())
