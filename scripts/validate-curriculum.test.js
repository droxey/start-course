const test = require("node:test");
const assert = require("node:assert/strict");
const { validateCurriculum } = require("./validate-curriculum");
const sample = require("../examples/transfotech/curriculum-plan.json");
const fresh = () => structuredClone(sample);
test("illustrative 24-week plan has complete coverage and a practice budget", () => {
  const r = validateCurriculum(sample);
  assert.equal(r.pass, true); assert.equal(r.weeks, 24);
  assert.equal(r.practiceHours, 216); assert.deepEqual(r.warnings, []);
});
test("missing week, phase overlap and absent lab evidence fail", () => {
  for (const mutate of [p => p.weeks.pop(), p => p.phases[1].start--, p => p.weeks[0].done = ""]) {
    const p = fresh(); mutate(p); assert.equal(validateCurriculum(p).pass, false);
  }
});
test("project reuse cannot point forward; project rubric required", () => {
  const p = fresh(); p.phases[1].project.reuses = [p.phases[2].project.id];
  p.phases[0].project.rubric = []; assert.equal(validateCurriculum(p).pass, false);
});
test("job-specific proposed requirements produce warnings, not hard failures", () => {
  const p = fresh(); p.weeks[0].tags = []; p.phases[0].checkpoint = "";
  p.weeks[0].practice.labMinutes = 0; p.advisory.practiceHours = [300, 400];
  const r = validateCurriculum(p); assert.equal(r.pass, true); assert.equal(r.warnings.length, 3);
});
test("a different course need not adopt Transfotech policies", () => {
  const plan = {version:1,weekCount:1,phases:[{id:"intro",start:1,end:1,project:{id:"p",deliverable:"CLI",rubric:["Runs"],reuses:[]}}],weeks:[{week:1,phase:"intro",lab:"Build CLI",done:"Print expected output",practice:{labMinutes:60,projectMinutes:30},tags:[]}]};
  const r = validateCurriculum(plan); assert.equal(r.pass, true); assert.deepEqual(r.warnings, []);
});
