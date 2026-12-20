"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const PROFILES = Object.freeze({
  cs: { timings: null },
  workplace: {
    timings: ["Ticket", "Warm-up", "Concepts", "Live demonstration", "Break", "Guided practice", "Independent assignment", "Verification and handoff"],
    instruction: 110, break: 10,
  },
});
const SECTIONS = ["Objectives", "Job context", "Ticket", "Warm-up", "Concepts", "Live demonstration", "Step-by-step guide", "Activity 1", "Activity 2", "Assignment", "Deliverables", "Grading and feedback", "Project progression", "Recording"];

// Restricted authoring grammar: ATX headings and ordinary Markdown links.
// Mask examples in fenced code and HTML comments, retaining line positions.
function visibleLines(text) {
  let fence = null, comment = false;
  return String(text).split(/\r?\n/).map(line => {
    if (fence) {
      const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      return "";
    }
    let out = "", rest = line;
    while (rest.length) {
      if (comment) {
        const end = rest.indexOf("-->");
        if (end < 0) return out;
        comment = false; rest = rest.slice(end + 3);
      } else {
        const start = rest.indexOf("<!--");
        if (start < 0) { out += rest; break; }
        out += rest.slice(0, start); rest = rest.slice(start + 4); comment = true;
      }
    }
    const open = out.match(/^ {0,3}(`{3,}|~{3,})/);
    if (open) { fence = open[1]; return ""; }
    return out;
  });
}
function heading(line) {
  const m = line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
  return m && { level: m[1].length, title: m[2] };
}
function section(lines, title) {
  const start = lines.findIndex(line => heading(line)?.level === 2 && heading(line)?.title === title);
  if (start < 0) return null;
  let end = start + 1;
  while (end < lines.length && !(heading(lines[end])?.level <= 2)) end++;
  return { line: start + 1, body: lines.slice(start + 1, end).join("\n").trim() };
}
function targets(text, definitionsText = text) {
  const clean = value => visibleLines(value).map(line=>line.replace(/(`+).*?\1/g,""));
  const refs = new Map(), body = [];
  const normalizeLabel = label => label.trim().replace(/\s+/g," ").toLowerCase();
  const definition = line => line.match(/^ {0,3}\[([^\]]+)\]:\s*<?([^\s>]+)>?/);
  for (const line of clean(definitionsText)) {
    const def = definition(line);
    if (def && !refs.has(normalizeLabel(def[1]))) refs.set(normalizeLabel(def[1]),def[2]);
  }
  for (const line of clean(text)) if (!definition(line)) body.push(line);
  const found = [];
  for (const line of body) {
    const inline = /(?<!!)\[([^\]\n]+)\]\(\s*<?([^>\s)]+)>?(?:\s+["'][^"']*["'])?\s*\)/g;
    for (const m of line.matchAll(inline)) found.push(m[2]);
    const remainder = line.replace(inline,"");
    for (const m of remainder.matchAll(/(?<!!)\[([^\]\n]+)\](?:\[([^\]\n]*)\])?/g)) {
      const key = normalizeLabel(m[2] || m[1]);
      if (refs.has(key)) found.push(refs.get(key));
    }
  }
  return found;
}
function scopePath(target, prefix = "") {
  const clean = target.replace(/^#(?=\/)/,"").split(/[?#]/)[0];
  let decoded = clean;
  try { decoded = decodeURIComponent(clean); } catch {}
  const normalized = path.posix.normalize(decoded);
  if (!normalized.startsWith("/")) return normalized;
  const rooted = normalized.slice(1);
  if (!prefix) return rooted;
  return rooted.startsWith(`${prefix}/`) ? rooted.slice(prefix.length + 1) : `../${rooted}`;
}
function lessonTargets(text, prefix = "") {
  const local = targets(text).filter(t=>! /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(t) && !/^#(?!\/)/.test(t)).map(t => scopePath(t,prefix)).map(t => /\.[a-z0-9]+$/i.test(t) ? t : `${t}.md`);
  return [...new Set(local.filter(t=>t.startsWith("lessons/") && /\.md$/i.test(t) && t !== "lessons/README.md"))];
}
function isHttps(value) {
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}
function validateLesson({ lesson, sidebar, spec, profile, rubric, delivered = false, prefix = "" }) {
  if (!Object.hasOwn(PROFILES, profile)) throw Error(`Unknown lesson profile: ${profile}`);
  const policy = PROFILES[profile];
  const lines = visibleLines(lesson), text = lines.join("\n"), checks = [];
  const add = (id, pass, evidence, fix) => checks.push({ id, pass: Boolean(pass), evidence, fix });
  const h1s = lines.filter(l => heading(l)?.level === 1);
  const title = heading(h1s[0] || "")?.title || "";
  add("h1", h1s.length === 1 && !/CS-\d|LESSON_TITLE/.test(title), title, "Use one real topic title.");
  const goal = lines.find(l => /\bGOAL:\*{0,2}\s*\S/.test(l));
  add("goal", goal, goal || null, "State what a learner will do.");
  const agendaLine = lines.findIndex(l => heading(l)?.level === 2 && /\bAgenda\b/.test(heading(l).title));
  add("agenda", agendaLine >= 0, agendaLine + 1, "Add an Agenda section.");
  const ask = lines.findIndex(l => /ASK AUDIENCE:/.test(l));
  const paired = ask >= 0 && /^\s*<details>\s*<summary>Answer<\/summary>\s*[^<\s][\s\S]*?<\/details>/.test(lines.slice(ask + 1).join("\n"));
  add("ask", paired, ask + 1, "Pair an audience question with a nonempty answer in details.");
  const activity = lines.find(l => heading(l)?.level === 2 && /\bActivity 1\b/.test(heading(l).title));
  add("activity", activity && (profile !== "cs" || !/Hands-on|Lab I\b/.test(text)), activity || null, "Use the Activity 1 heading and the profile's naming convention.");
  const resources = section(lines, "Additional Resources");
  add("resources", resources?.body, resources?.line || null, "Add topic resources.");
  const author = lines.findIndex(l => l === "## For Curriculum Authors");
  const before = lines.slice(0, author).join("\n");
  const after = lines.slice(author + 1).join("\n");
  const open = before.lastIndexOf("<details>");
  add("authors", Boolean(resources) && author + 1 > resources.line && open > before.lastIndexOf("</details>") && open > text.indexOf("## Additional Resources") && /<\/details>\s*$/.test(after), author + 1, "Keep author notes in the final details block after resources.");
  if (profile === "cs") {
    const banned = ["ADHD", "jobsim", "JOBSIM", "i-have-adhd", "cs-lesson"].filter(w => text.includes(w));
    add("cs-language", banned.length === 0, banned, "Apply the existing CS terminology policy.");
  }
  const placeholders = String(lesson).match(/\b(?:LESSON_TITLE|CONCEPT_\d+|TODO|TBD|RECORDINGS_URL|COURSE_[A-Z_]+|ACTIVITY_AI_ALLOWED|EXIT_PROMPT|EXIT_SUBMISSION_PLACE|BEFORE_NEXT_SESSION|SUBMISSION_PLACE|FIRST_STUCK_STEP)\b/g) || [];
  add("placeholders", placeholders.length === 0, placeholders, "Replace authoring tokens; recording may be explicitly planned.");
  add("sidebar", lessonTargets(sidebar,prefix).includes(spec.path), spec.path, "Link the exact lesson path in the scope sidebar.");
  const approved = spec.officialSources;
  const found = targets(resources?.body || "", lesson);
  add("official", Array.isArray(approved) && approved.length > 0 && approved.every(url => isHttps(url) && found.includes(url)), found, "Declare topic-specific authoritative HTTPS URLs and link them under Additional Resources.");
  if (profile === "workplace") {
    const agenda = agendaLine < 0 ? "" : section(lines, heading(lines[agendaLine]).title)?.body || "";
    const rows = agenda.split("\n").filter(l => /^\|/.test(l)).map(l => l.split("|").slice(1,-1).map(x => x.trim()));
    const data = rows.slice(2);
    const validRows = rows[0]?.join("|") === "Stage|Minutes" && rows[1]?.every(cell => /^:?-{3,}:?$/.test(cell)) && data.length === policy.timings.length && data.every((r,i) => r.length === 2 && r[0] === policy.timings[i] && /^[1-9]\d*$/.test(r[1]));
    const instruction = data.reduce((n,r) => n + (r[0] === "Break" ? 0 : Number(r[1])), 0);
    const pause = Number(data.find(r => r[0] === "Break")?.[1]);
    add("duration", validRows && instruction === policy.instruction && pause === policy.break, { instruction, break: pause }, "Use the eight agenda rows: 110 instruction + 10 break.");
    for (const name of SECTIONS) {
      const s = section(lines, name);
      add(`section:${name}`, s?.body, s?.line || null, `Write a nonempty ${name} section.`);
    }
    const assignment = section(lines, "Assignment")?.body || "";
    for (const tier of ["Beginner", "Core", "Advanced"]) {
      add(`tier:${tier}`, new RegExp(`^### ${tier}\\s*\\n\\s*\\S`, "m").test(assignment), tier, "Give this tier a concrete task and shared done bar.");
    }
    const objectives = section(lines, "Objectives")?.body || "";
    const objectiveIds = [...objectives.matchAll(/^[-*] (O\d+):\s+\S.+$/gm)].map(m => m[1]);
    const mappings = Array.isArray(spec.objectives) ? spec.objectives : [];
    const criteria = Array.isArray(rubric?.criteria) ? rubric.criteria : [];
    const ids = criteria.map(c => c.id);
    const mapIds = mappings.map(o => o.id);
    const checkIds = mappings.flatMap(o => Array.isArray(o.checks) ? o.checks : []);
    const sameSet = (a,b) => a.length === b.length && new Set(a).size === a.length && a.every(x => b.includes(x));
    add("objective-traceability", objectiveIds.length > 0 && sameSet(objectiveIds,mapIds) && mappings.every(o => Array.isArray(o.checks) && o.checks.length > 0) && sameSet(checkIds,ids), { objectives: objectiveIds, checks: ids }, "Map every objective to unique rubric check IDs, and cover every core check.");
    add("rubric", criteria.length > 0 && new Set(ids).size === ids.length && criteria.every(c => typeof c.id === "string" && c.id && Number.isInteger(c.points) && c.points > 0 && typeof c.feedback === "string" && c.feedback.trim()) && criteria.reduce((n,c)=>n+c.points,0) === 100, ids, "Define unique checks totaling 100 with actionable feedback.");
    const recording = section(lines, "Recording")?.body || "";
    const recorded = spec.recording?.status === "available" && isHttps(spec.recording.url) && targets(recording, lesson).includes(spec.recording.url);
    add("recording", recorded || (!delivered && spec.recording?.status === "planned" && /recording will be posted/i.test(recording)), spec.recording?.status, "Declare planned recording before class; link the actual recording after delivery.");
  }
  return { profile, path: spec.path, pass: checks.every(c => c.pass), checks };
}

function resolveInside(root, relative) {
  if (typeof relative !== "string" || !relative || path.isAbsolute(relative)) throw Error(`Expected relative path: ${relative}`);
  const full = path.resolve(root, relative);
  const rel = path.relative(root,full);
  if (rel === ".." || rel.startsWith(`..${path.sep}`)) throw Error(`Path escapes scope: ${relative}`);
  // Existing files may not traverse a symlink out of the scope.
  const realRoot = fs.realpathSync(root), real = fs.realpathSync(full);
  const realRel = path.relative(realRoot, real);
  if (realRel === ".." || realRel.startsWith(`..${path.sep}`)) throw Error(`Symlink escapes scope: ${relative}`);
  return full;
}
function run(root = ROOT, { delivered = false, verifyGraders = false } = {}) {
  const manifest = JSON.parse(fs.readFileSync(path.join(root,"lesson-quality-gate.json"),"utf8"));
  if (manifest.version !== 1 || !Array.isArray(manifest.scopes) || !manifest.scopes.length) throw Error("Invalid lesson-quality manifest");
  const results = [], errors = [], seenRoots = new Set();
  for (const scope of manifest.scopes) {
    const dir = resolveInside(root,scope.root);
    if (seenRoots.has(fs.realpathSync(dir))) throw Error(`Duplicate scope: ${scope.root}`);
    seenRoots.add(fs.realpathSync(dir));
    if (!Object.hasOwn(PROFILES,scope.profile) || !Array.isArray(scope.lessons) || !Array.isArray(scope.legacy)) throw Error(`Invalid scope: ${scope.root}`);
    if (scope.profile !== "cs" && scope.legacy.length) throw Error("Legacy exceptions are CS-only");
    const sidebar = fs.readFileSync(resolveInside(dir,"_sidebar.md"),"utf8");
    const syllabus = fs.readFileSync(resolveInside(dir,"README.md"),"utf8");
    const prefix = path.relative(root,dir).split(path.sep).join("/");
    const linked = new Set([...lessonTargets(sidebar,prefix), ...lessonTargets(syllabus,prefix)]);
    const registered = new Set();
    for (const item of [...scope.lessons,...scope.legacy]) {
      if (!/^lessons\/[a-zA-Z0-9_-]+\.md$/.test(item.path) || registered.has(item.path)) throw Error(`Invalid or duplicate lesson: ${item.path}`);
      registered.add(item.path);
      resolveInside(dir,item.path);
    }
    for (const item of scope.legacy) {
      if (typeof item.reason !== "string" || !item.reason.trim() || !linked.has(item.path)) errors.push(`${scope.root}: invalid legacy exception ${item.path}`);
    }
    for (const p of linked) if (!registered.has(p)) errors.push(`${scope.root}: published lesson not registered: ${p}`);
    for (const spec of scope.lessons) {
      const lesson = fs.readFileSync(resolveInside(dir,spec.path),"utf8");
      let rubric, graderTest;
      if (scope.profile === "workplace") {
        const gradeFile = resolveInside(dir,spec.grader);
        if (!fs.statSync(gradeFile).isFile()) throw Error(`Grader is not a file: ${spec.grader}`);
        rubric = JSON.parse(fs.readFileSync(resolveInside(dir,spec.rubric),"utf8"));
        graderTest = resolveInside(dir,spec.graderTest);
        if (!fs.statSync(graderTest).isFile() || !/\.test\.(?:c?js|mjs)$/.test(graderTest)) throw Error(`Invalid grader test: ${spec.graderTest}`);
      }
      const result = validateLesson({ lesson, sidebar, spec, profile: scope.profile, rubric, delivered, prefix });
      const scheduled = lessonTargets(syllabus,prefix).includes(spec.path);
      result.checks.push({ id: "syllabus", pass: scheduled, evidence: spec.path, fix: "Link the lesson from the syllabus." });
      result.pass = result.pass && scheduled;
      if (scope.profile === "workplace") {
        const gradingLinks = targets(section(visibleLines(lesson),"Grading and feedback")?.body || "", lesson).map(t => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(t) ? t : t.startsWith("/") || t.startsWith("#/") ? scopePath(t,prefix) : path.posix.normalize(path.posix.join(path.posix.dirname(spec.path),scopePath(t))));
        const expectedLinks = [spec.grader,spec.rubric];
        const linksOK = expectedLinks.every(p => gradingLinks.includes(p));
        result.checks.push({ id: "grading-links", pass: linksOK, evidence: expectedLinks, fix: "Link the declared grader and rubric from the grading section." });
        result.pass = result.pass && linksOK;
        if (verifyGraders && result.pass) {
          // Run instructor-authored smoke tests only, never a student submission.
          const env = { ...process.env };
          // A nested node:test run must not inherit the parent runner IPC context.
          delete env.NODE_TEST_CONTEXT;
          const test = spawnSync(process.execPath,["--test",graderTest],{ cwd:dir, env, encoding:"utf8", timeout:30000, maxBuffer:1024*1024 });
          const pass = test.status === 0 && !test.error;
          result.checks.push({ id: "grader-smoke-test", pass, evidence: { test:spec.graderTest, status:test.status, output:(test.stdout || "").slice(-2000), error:test.error?.message || test.stderr || null }, fix: "Fix the authored grader or its smoke tests." });
          result.pass = result.pass && pass;
        }
      }
      results.push({ scope: scope.root, ...result });
    }
  }
  if (!seenRoots.has(fs.realpathSync(root))) errors.push("Manifest must declare the repository root scope");
  return { pass: !errors.length && results.every(r => r.pass), errors, results };
}
if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    if (args.some(arg=>!["--delivered","--verify-graders"].includes(arg))) throw Error("Usage: node scripts/lesson-quality.js [--delivered] [--verify-graders]");
    const report = run(ROOT,{ delivered: args.includes("--delivered"), verifyGraders: args.includes("--verify-graders") });
    console.log(JSON.stringify(report,null,2));
    if (!report.pass) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { validateLesson, run, visibleLines, lessonTargets };
