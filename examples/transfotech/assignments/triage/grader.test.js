const test = require("node:test");
const assert = require("node:assert/strict");
const { grade } = require("./grader");
const good = tickets => tickets.filter(t => t.status === "open").sort((a, b) => a.priority - b.priority).map(t => t.id);
test("correct implementation earns all 100 points", () => assert.equal(grade(good).score, 100));
test("starter cannot earn completion or no-mutation credit by doing nothing", () => {
  const r = grade(require("./triage").triage);
  assert.equal(r.score, 20);
  assert.equal(r.checks.find(c => c.id === "no-mutation").pass, false);
});
test("reverse priority gives actionable feedback", () => {
  const r = grade(t => t.filter(x => x.status === "open").sort((a, b) => b.priority - a.priority).map(x => x.id));
  assert.equal(r.checks.find(c => c.id === "priority-order").pass, false);
  assert.match(r.checks.find(c => c.id === "priority-order").feedback, /ascending/);
});
test("mutation of source objects is detected", () => {
  const r = grade(t => { const result = good(t); if (t[0]) t[0].priority = 0; return result; });
  assert.equal(r.checks.find(c => c.id === "no-mutation").pass, false);
});
test("exceptions become corrective feedback rather than a fake pass", () => assert.equal(grade(() => { throw new Error("oops"); }).score, 0));
