"""Run only trusted synthetic programs, not actual student submissions."""
import os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
source = (ROOT / "shopping.py").read_text()
variants = [
    ("reference", source, None),
    ("ignores pantry", source.replace('item["needed"] - item["have"]', 'item["needed"]'), "test_o1_"),
    ("includes zero", source.replace("missing > 0", "missing >= 0"), "test_o2_"),
    ("includes negative", source.replace("missing > 0", "missing != 0"), "test_o2_"),
    ("sorts all", source.replace("in items:", 'in sorted(items, key=lambda x: x["name"]):'), "test_o3_"),
    ("sorts mixed only", source.replace("for item in items:", 'if any(x["needed"] <= x["have"] for x in items):\n        items.sort(key=lambda x: x["name"])\n    for item in items:'), "test_o3_"),
    ("extra heading", source.replace("for item in items:", 'print("Shopping list")\n    for item in items:'), "test_o3_"),
    ("hardcodes demo", 'print("onions: 2\\neggs: 2")\n', "test_o1_"),
    ("prints blank for empty", source.replace("for item in items:", 'if not items:\n        print()\n    for item in items:'), "test_o2_"),
    ("wrong delimiter", source.replace(': {missing}', ' = {missing}'), "test_o3_"),
    ("runtime error", 'raise RuntimeError("synthetic error")\n', "test_o1_"),
]


def check_variant(args):
    index, (name, code, expected), directory = args
    path = Path(directory) / f"variant_{index}.py"
    path.write_text(code, encoding="utf-8")
    result = subprocess.run(
        [sys.executable, "-B", "-m", "unittest", "-v", "test_shopping"],
        cwd=ROOT, env={**os.environ, "SHOPPING_SUBMISSION": str(path)},
        capture_output=True, text=True, timeout=60,
    )
    if expected is None:
        assert result.returncode == 0, result.stderr
        return f"PASS: {name} accepted"
    assert result.returncode == 1 and f"FAIL: {expected}" in result.stderr, result.stderr
    return f"PASS: {name} rejected by {expected.rstrip('_')}"


def main():
    with tempfile.TemporaryDirectory() as directory, ThreadPoolExecutor(max_workers=4) as pool:
        for result in pool.map(check_variant, [(i, v, directory) for i, v in enumerate(variants)]):
            print(result, flush=True)


if __name__ == "__main__":
    main()
