"use strict";
const fs = require("node:fs");
const text = v => typeof v === "string" && v.trim().length > 0;
const count = v => Number.isSafeInteger(v) && v >= 0;

// A plan is opt-in. Institution-specific targets are supplied by the plan,
// never baked into the generic validator. Warnings are planning advice.
function validateCurriculum(plan) {
  const errors = [], warnings = [];
  const require = (ok, message) => { if (!ok) errors.push(message); };
  if (!plan || plan.version !== 1 || !Array.isArray(plan.weeks) || !Array.isArray(plan.phases) || !count(plan.weekCount) || !plan.weekCount) {
    return { pass: false, errors: ["Expected version 1, weekCount, weeks and phases"], warnings };
  }
  const weeks = plan.weeks, phases = plan.phases;
  require(weeks.length === plan.weekCount && weeks.every((w, i) => w && w.week === i + 1), "Weeks must be consecutive and complete");
  let next = 1, practiceMinutes = 0;
  const projects = new Set();
  for (const p of phases) {
    if (!p || !count(p.start) || !count(p.end) || p.start !== next || p.end < p.start) { errors.push("Phases must cover consecutive nonoverlapping weeks"); continue; }
    next = p.end + 1;
    require(text(p.id) && !phases.some(q => q !== p && q?.id === p.id), `Invalid or duplicate phase: ${p.id}`);
    const project = p.project;
    require(project && text(project.id) && !projects.has(project.id) && text(project.deliverable) && Array.isArray(project.rubric) && project.rubric.length > 0 && project.rubric.every(text), `Missing or duplicate project/rubric: ${p.id}`);
    if (project) {
      require(Array.isArray(project.reuses) && project.reuses.every(id => projects.has(id)) && (!projects.size || project.reuses.length > 0), `Project progression must reference an earlier project: ${p.id}`);
      projects.add(project.id);
    }
  }
  require(next === plan.weekCount + 1, "Phases must cover the entire term");
  for (const w of weeks) {
    if (!w) { errors.push("Empty week"); continue; }
    const label = `Week ${w.week}`;
    require(phases.some(p => p && p.id === w.phase && w.week >= p.start && w.week <= p.end), `${label}: phase mismatch`);
    require(text(w.lab) && text(w.done), `${label}: lab and observable done bar required`);
    require(count(w.practice?.labMinutes) && count(w.practice?.projectMinutes), `${label}: separate lab/project practice estimates required`);
    if (count(w.practice?.labMinutes) && count(w.practice?.projectMinutes)) practiceMinutes += w.practice.labMinutes + w.practice.projectMinutes;
    require(Array.isArray(w.tags) && w.tags.every(text), `${label}: tags must be an array of nonempty strings`);
  }
  const policy = plan.advisory || {};
  const tag = (w, t) => w && Array.isArray(w.tags) && w.tags.includes(t);
  for (const p of phases) if (p && (policy.checkpointPhases || []).includes(p.id) && !text(p.checkpoint)) warnings.push(`Proposed checkpoint missing: ${p.id}`);
  for (const t of policy.weeklyTags || []) for (const w of weeks) if (!tag(w, t)) warnings.push(`Week ${w?.week}: proposed recurring topic missing: ${t}`);
  for (const m of policy.milestones || []) {
    if (!weeks.some(w => w && tag(w, m.tag) && w.week >= m.from && w.week <= m.through)) warnings.push(`Proposed milestone missing: ${m.tag} (weeks ${m.from}-${m.through})`);
  }
  for (const [a, b] of policy.distinctTags || []) if (weeks.some(w => tag(w, a) && tag(w, b))) warnings.push(`Proposed separate weeks overlap: ${a}, ${b}`);
  if (Array.isArray(policy.practiceHours) && (practiceMinutes < policy.practiceHours[0] * 60 || practiceMinutes > policy.practiceHours[1] * 60)) warnings.push("Outside-class practice estimate is outside the proposed range");
  return { pass: !errors.length, errors, warnings, weeks: weeks.length, practiceMinutes, practiceHours: practiceMinutes / 60 };
}
if (require.main === module) {
  try {
    if (!process.argv[2]) throw new Error("Usage: validate-curriculum.js PLAN.json");
    const report = validateCurriculum(JSON.parse(fs.readFileSync(process.argv[2], "utf8")));
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.pass ? 0 : 1;
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { validateCurriculum };
