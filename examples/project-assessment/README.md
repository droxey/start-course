# Grade one project across several objectives: a grocery list

Before going to the grocery store, compare a recipe with what you already have. If you need three onions and have one, buy two. If you have enough rice, leave rice off the list. Build a program that does this for every ingredient. The [generic assessment template](assessment-template.md) is independent of Python and of this example.

## What your program must do

Run `python3 shopping.py ingredients.json`. The file is a JSON array of records with `name` (a unique, nonempty string without colons or line breaks), `needed` and `have` (nonnegative whole numbers in the same unit for that ingredient). Assume valid input. Read the file named on the command line. For each ingredient, subtract `have` from `needed`. Print only positive shortages as `name: quantity`, one per line in input order, with a final newline. If nothing is missing, print nothing. No extra headings or prompts. An empty array is valid.

## Written guide and live demonstration

1. Open [ingredients.json](ingredients.json). Before writing code, predict which items will be on your list and in what order. Calculate the missing quantities on paper if helpful.
2. Create `shopping.py`. Import `json`, `sys` and `Path` from `pathlib`. Read `Path(sys.argv[1]).read_text(encoding="utf-8")` and pass the text to `json.loads`. You now have a list of ingredient records. The [reference implementation](shopping.py) is the instructor's demo.
3. Use a `for` loop over that list. For each record, calculate `missing = item["needed"] - item["have"]`. Check `if missing > 0` before printing the ingredient name and shortage with an f-string. Follow the reference if you need help with indentation or quoting.
4. Run `python3 shopping.py ingredients.json`. Expect `onions: 2` and `eggs: 2` on separate lines in that order. Rice is already stocked. Change the amount of rice you have to one in a copy of the file; predict what happens before running the program again on that copy.
5. Run `python3 -B -m unittest -v test_shopping`. Read the objective IDs and failure messages. Fix the relevant behavior and rerun. The instructor demonstrates a deliberately wrong condition (`>= 0`) and its correction.

## Your assignment

Use the guide and demo to create your own `shopping.py` and submit it with `verification.md`. Your program must handle any valid input, not just the example. The required criteria are identical for everyone. A guided learner can make a small table with needed, have, and missing columns, then follow steps 2–5. An experienced learner can implement directly from the contract and add a regression test for a real mistake as an optional extension.

For `verification.md`, choose an ingredient file different from the demo. Show the original input and change exactly one `have` quantity. Include the changed input or a readable diff, your predicted changed output before running, an explanation of the subtraction and inclusion rule, the exact command you ran, and the observed output. If the result differs, describe your correction and show the rerun. See the instructor's [sample evidence](verification-example.md) for format; use different data. This is a transfer check, not proof of authorship or of when a prediction was made.

## Instructor grading map

| Objective and subject | Tutorial checkpoint | Evidence from the same submission | Decision and feedback |
| --- | --- | --- | --- |
| O1: Read a structured input file and calculate shortages (JSON, CLI, arithmetic) | Steps 1–3 | `test_o1_uses_input_file_and_current_quantities`: same new ingredient with changing quantities | Pass: each shortage is correct. Otherwise check file argument, field names and subtraction. |
| O2: Filter ingredients (conditions, iteration, boundaries) | Steps 3–5 | `test_o2_omits_stocked_items`, `test_o2_empty_and_fully_stocked`: mixed, equal, surplus and empty cases | Both must pass. Otherwise revisit positive-only condition and empty output. |
| O3: Produce a usable list (formatting, order) | Steps 3–5 | `test_o3_exact_format_and_input_order`: unsorted names, spaces in names, mixed and all-missing cases | Exact stdout must match. Otherwise check order, colon, space, and extra output. |
| O4: Predict, explain and verify a change (debugging and transfer) | Steps 1, 4–5 | `verification.md` and replay of the learner's changed case | Demonstrated when a fresh case and single change are identifiable, prediction and explanation follow the rule, and observed final output agrees with replay. Revise incorrect or inconsistent evidence; mark missing evidence when required parts are absent. |

Record each objective as demonstrated, revise, or missing evidence. All four are required; do not average away an unmet objective. A command/runtime failure blocks behavior evidence until repaired. O1–O3 use automated tests; O4 uses a reviewer plus a reproducible execution. A correct program alone is evidence of behavior, not proof that the learner independently understands every underlying subject. Ask for a fresh explanation or demonstration if needed.

## Run the grader

For trusted local programs, run `python3 -B -m unittest -v test_shopping` here. To verify the test suite itself, run `python3 -B verify_grader.py` (trusted synthetic code only). For other trusted submissions set `SHOPPING_SUBMISSION=/absolute/path/to/shopping.py` before invoking unittest.

For an isolated Docker pilot, mount only this grading folder and the submitted program's folder, not credentials or a whole home directory. From this folder, set `SUBMISSION_DIR` to the absolute path of the submission directory. Use a dedicated unprivileged grading host for untrusted student code; this example is not a hardened multi-tenant sandbox. Pre-pull the Python image and verify the following command in the target environment before adopting it:

```sh
docker run --rm --network none --read-only --cap-drop ALL \
  --security-opt no-new-privileges --user 65534:65534 \
  --pids-limit 32 --memory 256m --cpus 1 --tmpfs /tmp:rw,size=32m \
  -v "$PWD:/grader:ro" -v "$SUBMISSION_DIR:/submission:ro" \
  -e SHOPPING_SUBMISSION=/submission/shopping.py -w /grader \
  python:3.12-slim python -B -m unittest -v test_shopping
```

Ensure both mounted directories are readable by the container user. Keep grader and submission versions with the results. Do not give the learner program access to a Jev API key. Review objective-level outcomes, give specific feedback, and allow a retry. Add private fresh fixtures before high-stakes use; public examples are a learning aid, not a defense against gaming.

## Design reference

The Tweet Generator tutorial builds a single application in stages; separate tests exercise behaviors of the resulting components, and its performance work requires additional explanation. This example carries that tutorial-to-evidence approach into an original everyday project.

[Tweet Generator tutorial](https://tech-at-du.github.io/Tweet-Generator/) · [Test suite](https://github.com/Tech-at-DU/Tweet-Generator-Tests) · [Historical grading runner](https://github.com/Tech-at-DU/Tweet-Generator-Autograder)
