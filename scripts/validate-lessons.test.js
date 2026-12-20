const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { validateLesson, validateRoot } = require("./validate-lessons");
const root = path.resolve(__dirname, "../examples/workplace");
const cs = path.resolve(__dirname, "../examples/cs");
const manifest = require("../examples/workplace/lesson-quality.json");
const lessonFile = "lessons/support-triage.md";
const config = manifest.lessons[lessonFile];
const lesson = fs.readFileSync(path.join(root, lessonFile), "utf8");
const sidebar = fs.readFileSync(path.join(root, "_sidebar.md"), "utf8");
const rubric = require("../examples/workplace/assignments/triage/rubric.json");
const validate = (changes = {}) => validateLesson({ lesson, sidebar, lessonFile, profile: "workplace", config, rubric, ...changes });
function fails(id, changes) {
  const r = validate(changes);
  assert.equal(r.pass, false);
  assert.equal(r.checks.find(c => c.id === id)?.pass, false, `Expected ${id} to fail`);
}
function temp(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lesson-gate-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function copy(t) { const dir = temp(t); fs.cpSync(root, dir, { recursive: true }); return dir; }

test("real Workplace exemplar passes file-backed validation", () => assert.equal(validateRoot(root).pass, true));
test("CS non-Bash lesson passes without Workplace timing or rubric", () => assert.equal(validateRoot(cs).pass, true));
test("CS legacy clone without manifest remains opt-in", t => {
  const dir = temp(t);
  assert.equal(validateRoot(dir, { ifConfigured: true }).skipped, true);
  assert.equal(validateRoot(dir).pass, false);
});
test("unknown profile and empty inventory fail", t => {
  const dir = copy(t);
  for (const cfg of [{ ...manifest, profile: "typo" }, { ...manifest, lessons: {} }]) {
    fs.writeFileSync(path.join(dir, "lesson-quality.json"), JSON.stringify(cfg));
    assert.equal(validateRoot(dir, { ifConfigured: true }).pass, false);
  }
});
test("unregistered lesson cannot evade the gate by omitting sidebar link", t => {
  const dir = copy(t);
  fs.writeFileSync(path.join(dir, "lessons", "new-topic.md"), "# New topic");
  assert.match(validateRoot(dir).errors.join("\n"), /Unregistered lesson/);
});
test("missing lesson file or grader fails closed", t => {
  const dir = copy(t);
  fs.unlinkSync(path.join(dir, config.grader));
  assert.equal(validateRoot(dir).pass, false);
  fs.unlinkSync(path.join(dir, lessonFile));
  assert.equal(validateRoot(dir).pass, false);
});
test("path traversal is rejected", t => {
  const dir = copy(t);
  const cfg = structuredClone(manifest);
  cfg.lessons[lessonFile].grader = "../grader.js";
  fs.writeFileSync(path.join(dir, "lesson-quality.json"), JSON.stringify(cfg));
  assert.match(validateRoot(dir).errors.join("\n"), /Invalid relative path/);
});
test("sidebar needs an actual exact link, not a substring, comment, or image", () => {
  for (const side of [`${lessonFile}`, `- [Wrong](${lessonFile}.bak)`, `<!-- [Hidden](${lessonFile}) -->`, `- ![Image](${lessonFile})`]) fails("sidebar", { sidebar: side });
});
test("official reference must occur inside resources, not earlier in body", () => {
  const url = config.officialUrls[0];
  const changed = lesson.replace(url, "https://example.org/unrelated").replace("## Agenda", `[Reference](${url})\n\n## Agenda`);
  fails("official", { lesson: changed });
});
test("fenced fake heading and commented objective are not visible evidence", () => {
  fails("guide", { lesson: lesson.replace("### Step-by-Step Guide", "```md\n### Step-by-Step Guide\n```") });
  fails("objectives", { lesson: lesson.replace("## Objectives", "<!-- ## Objectives -->") });
});
test("unclosed details, early notes, duplicate resources, and placeholders fail", () => {
  fails("markdown", { lesson: lesson.replace("</details>", "") });
  fails("authors", { lesson: lesson.replace("## Agenda", "## For Curriculum Authors\n\n## Agenda") });
  fails("resources", { lesson: lesson.replace("## Additional Resources", "## Additional Resources\n\n## Additional Resources") });
  fails("placeholders", { lesson: lesson.replace("You are on the engineering", "CONCEPT_2 on the engineering") });
  for (const token of ["ACTIVITY_AI_ALLOWED", "EXIT_PROMPT", "EXIT_SUBMISSION_PLACE", "BEFORE_NEXT_SESSION", "SUBMISSION_PLACE", "FIRST_STUCK_STEP"]) {
    fails("placeholders", { lesson: lesson.replace("You are on the engineering", `${token} on the engineering`) });
  }
});
test("90 minutes, wrong break, mismatched agenda, and broken anchors fail", () => {
  fails("timing", { lesson: lesson.replaceAll("30m Activity 2", "10m Activity 2").replaceAll("#30m-activity-2", "#10m-activity-2") });
  fails("timing", { lesson: lesson.replaceAll("10m Break", "20m Break").replaceAll("#10m-break", "#20m-break") });
  fails("timing", { lesson: lesson.replace("## 25m Activity 1 Guided Lab", "## 20m Activity 1 Guided Lab") });
  fails("timing", { lesson: lesson.replace("#35m-tt-and-demo", "#wrong") });
});
test("missing track, grader criterion and objective mapping fail", () => {
  fails("beginner", { lesson: lesson.replace("### Beginner", "### Other") });
  fails("grading-criteria", { lesson: lesson.replace("`open-only`", "`unknown`") });
  fails("rubric-map", { rubric: { ...rubric, criteria: rubric.criteria.map(c => ({ ...c, objectives: ["O1"] })) } });
  fails("rubric-map", { rubric: { ...rubric, criteria: rubric.criteria.map(c => ({ ...c, points: 1 })) } });
});
test("wrong section placement and workload mismatch fail", () => {
  fails("section-placement", { lesson: lesson.replace("### Live Demonstration", "### Placeholder heading").replace("### Beginner", "### Live Demonstration") });
  fails("practice-time", { config: { ...config, practiceMinutes: 120 } });
});

test("no per-lesson recording section or status is required", () => assert.equal(validate().pass, true));
