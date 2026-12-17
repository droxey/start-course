"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const rubric = require("./rubric.json");
const record = (id, status, priority) => ({ id, status, priority });

// This public grader is for local formative feedback. Running arbitrary student
// JS requires an external sandbox, separate trusted tests, and resource limits.
const probes = {
  "open-only": fn => {
    const input = [record("x", "closed", 1), record("p", "open", 2), record("q", "open", 1)];
    const got = fn(input);
    assert.ok(Array.isArray(got));
    assert.deepEqual([...got].sort(), ["p", "q"]);
  },
  "priority-order": fn => {
    const input = [record("z", "open", 3), record("b", "open", 1), record("a", "open", 1), record("d", "open", 2)];
    assert.deepEqual(fn(input), ["b", "a", "d", "z"]);
    assert.deepEqual(fn([record("m", "open", 2), record("n", "open", 1)]), ["n", "m"]);
  },
  "empty-queue": fn => {
    assert.deepEqual(fn([]), []);
    assert.deepEqual(fn([record("z", "closed", 2)]), []);
  },
  "no-mutation": fn => {
    const input = [record("late", "open", 3), record("early", "open", 1)];
    const before = structuredClone(input);
    // A no-op cannot receive preservation credit: it must also return the expected output.
    assert.deepEqual(fn(input), ["early", "late"]);
    assert.deepEqual(input, before);
  }
};
function grade(fn) {
  if (typeof fn !== "function") throw new TypeError("Export a triage function");
  assert.deepEqual(Object.keys(probes).sort(), rubric.criteria.map(c => c.id).sort());
  const checks = rubric.criteria.map(c => {
    try { probes[c.id](fn); return { id: c.id, pass: true, points: c.points }; }
    catch { return { id: c.id, pass: false, points: 0, feedback: c.feedback }; }
  });
  return { score: checks.reduce((sum, c) => sum + c.points, 0), available: rubric.criteria.reduce((sum, c) => sum + c.points, 0), checks };
}
if (require.main === module) {
  try {
    if (!process.argv[2]) throw new Error("Provide the path to your triage.js file");
    const report = grade(require(path.resolve(process.argv[2])).triage);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.score === report.available ? 0 : 1;
  } catch (err) { console.error(err.message); process.exitCode = 1; }
}
module.exports = { grade };
