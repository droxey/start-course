const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, statSync } = require("node:fs");
const { scoreLesson, OFFICIAL } = require("./lesson-bars");

const good = `# Environment variables

**GOAL:** Print a shell variable and explain an empty missing one.

## Agenda

- 10m warm-up

## Talk

> **ASK AUDIENCE:** What prints when the variable is unset?

<details>
<summary>Answer</summary>

An empty value.

</details>

## Activity 1

Print HOME.

## Additional Resources

1. [Shell parameters](${OFFICIAL})

<details>
<summary>For Curriculum Authors</summary>

## For Curriculum Authors

### In Class

- Open a terminal first.

</details>
`;

test("a complete env-vars lesson scores 10", () => {
  const result = scoreLesson({
    lesson: good,
    sidebar: "- [Environment variables](lessons/env-vars.md)",
  });
  assert.equal(result.total, 10);
  assert.equal(
    result.checks.filter((check) => check.pass).length,
    10,
  );
});

test("hands-on, early author notes, and banned words drop points", () => {
  const lesson = good
    .replace("Activity 1", "Hands-on")
    .replace("## Additional Resources", "## For Curriculum Authors\n\n## Additional Resources")
    .concat("\nADHD\n");
  const result = scoreLesson({ lesson, sidebar: "" });
  const byId = Object.fromEntries(result.checks.map((check) => [check.id, check.pass]));
  assert.equal(byId.activity, false);
  assert.equal(byId.authors, false);
  assert.equal(byId.banned, false);
  assert.equal(byId.sidebar, false);
  assert.ok(result.total < 10);
});

test("author heading outside an open details block fails the authors check", () => {
  const lesson = good.replace(
    "<details>\n<summary>For Curriculum Authors</summary>\n\n## For Curriculum Authors",
    "## For Curriculum Authors\n\n<details>\n<summary>For Curriculum Authors</summary>",
  );
  const result = scoreLesson({
    lesson,
    sidebar: "- [Environment variables](lessons/env-vars.md)",
  });
  const byId = Object.fromEntries(result.checks.map((check) => [check.id, check.pass]));
  assert.equal(byId.authors, false);
});

test("condition snapshots keep the pre-registered byte sizes", () => {
  assert.equal(statSync("audit/poteto-2026-12-06/conditions/B.md").size, 1685);
  assert.equal(statSync("audit/poteto-2026-12-06/conditions/C.md").size, 197);
  const rule = readFileSync("audit/poteto-2026-12-06/PRUNE.md", "utf8");
  assert.match(rule, /at least 2 points/);
  assert.match(rule, /40427/);
});
