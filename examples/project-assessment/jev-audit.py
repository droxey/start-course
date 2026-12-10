"""Build a reproducible Jev request; submit only with explicit --run and a key."""
import argparse
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
RUBRICS = {
    "familiarity": ("How readily can a beginner understand the everyday purpose without learning a separate business domain?", ["No concrete purpose", "Unfamiliar domain dominates", "Purpose requires substantial explanation", "Familiar purpose with minor new context", "Familiar task with a concrete immediately understandable example"]),
    "alignment": ("How completely do the tutorial checkpoints teach the stated required objectives?", ["No mapping", "Most required objectives are untaught", "Several required objectives are untaught", "One minor checkpoint gap", "Every required objective has a relevant taught checkpoint"]),
    "traceability": ("How directly does each objective map to an observable grading decision?", ["No evidence rules", "Only a completion claim", "Some objectives have checks", "Nearly all objectives have actionable checks", "Every objective has named evidence and a decision rule"]),
    "feedback": ("How actionable are the feedback and retry directions for incorrect submissions?", ["None", "Only pass/fail", "Generic advice", "Most criteria have a specific repair cue", "Every criterion has a specific repair or missing-evidence cue and a retry route"]),
    "differentiation": ("How well do the guided and experienced routes converge on equivalent required evidence?", ["No routes", "Different completion standards", "Routes are vague", "Equivalent evidence but limited guidance", "Concrete guided and stretch routes share the same required evidence"]),
    "grader_coverage": ("How well do the named tests and synthetic counterexamples exercise the stated valid-input behavior?", ["No tests", "Only demo output", "Several important boundaries missing", "Most contract behaviors covered", "Fresh, mixed, boundary, order, format, and hardcoding counterexamples covered"]),
    "transfer": ("Does the verification assignment elicit meaningful transfer evidence without claiming it proves independent authorship?", ["No transfer evidence", "Only a completion claim", "Prediction or replay absent", "Prediction and replay but incomplete review criteria", "Fresh case, prediction, explanation, replay, and explicit limits on inference"]),
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--run", action="store_true")
    args = parser.parse_args()
    files = ["README.md", "assessment-template.md", "shopping.py", "ingredients.json", "test_shopping.py", "verify_grader.py", "verification-example.md"]
    state = {name: (ROOT / name).read_text(encoding="utf-8") for name in files}
    questions = {key: {"type": "score", "instructions": instruction, "criteria": levels} for key, (instruction, levels) in RUBRICS.items()}
    questions["critical_mismatch"] = {"type": "noul", "instructions": "Is there a material contradiction between a required learner behavior, tutorial, test expectation, and grading rule?"}
    payload = {"model": "jev-latest", "state": state, "questions": questions}
    if not args.run:
        print(json.dumps(payload, indent=2))
        return
    key = os.environ.get("TYPESAFE_API_KEY")
    if not key:
        parser.error("TYPESAFE_API_KEY is unavailable; no evaluation was sent.")
    request = Request("https://api.typesafe.ai/v1/systemone", data=json.dumps(payload).encode(), headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"}, method="POST")
    with urlopen(request, timeout=60) as response:
        print(json.dumps(json.load(response), indent=2))


if __name__ == "__main__":
    main()
