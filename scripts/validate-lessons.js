"use strict";
const fs = require("node:fs");
const path = require("node:path");
const PROFILES = Object.freeze({ cs: null, workplace: { instruction: 110, break: 10 } });
const PLACEHOLDER = /\b(?:LESSON_TITLE|CONCEPT_\d+|COURSE_[A-Z0-9_]+|REPO_NAME|GITHUB_ORG|INSTRUCTOR_EMAIL|GRADESCOPE_URL|RECORDINGS_URL|PREREQUISITE_\d+(?:_URL)?|TUTORIAL_URL|DATE_[A-Z0-9_]+|HOLIDAY_NAME|TUTORIAL_NAME|CHALLENGE_NAME|ACTIVITY_AI_ALLOWED|EXIT_PROMPT|EXIT_SUBMISSION_PLACE|BEFORE_NEXT_SESSION|SUBMISSION_PLACE|FIRST_STUCK_STEP)\b/;
const BANNED = /ADHD|jobsim|job simulator|cs-lesson/i;
const LINK = /(?<!!)\[[^\]\n]+\]\(([^\s)]+)\)/g;
const targets = text => [...text.matchAll(LINK)].map(m => m[1]);
const lessonPath = p => typeof p === "string" && /^lessons\/[A-Za-z0-9][A-Za-z0-9_-]*\.md$/.test(p) && p !== "lessons/README.md";
const slug = s => s.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ +/g, "-");
const nonempty = s => typeof s === "string" && s.trim().length > 0;

// Deliberately supports the repo's canonical Markdown subset, not arbitrary HTML/MDX.
// Ignore fenced code and comments; track details nesting so hidden text cannot satisfy visible bars.
function scan(source) {
  const lines = [], headings = [], errors = [];
  let fence = null, comment = false, stack = [];
  for (const original of source.split(/\r?\n/)) {
    let line = original;
    if (fence) {
      if (new RegExp(`^ {0,3}${fence.char}{${fence.len},}\\s*$`).test(line)) fence = null;
      continue;
    }
    const start = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (!comment && start) { fence = { char: start[1][0], len: start[1].length }; continue; }
    let clean = "";
    while (line.length) {
      const marker = comment ? "-->" : "<!--";
      const at = line.indexOf(marker);
      if (at < 0) { if (!comment) clean += line; break; }
      if (!comment) clean += line.slice(0, at);
      line = line.slice(at + marker.length); comment = !comment;
    }
    // Four-space indented code is not visible evidence.
    const t = /^(?: {4}|\t)/.test(clean) ? "" : clean.trim();
    const i = lines.length;
    if (t === "</details>") {
      if (!stack.length) errors.push("Unmatched </details>");
      else stack.pop();
    }
    const entry = { t, i, depth: stack.length, parent: stack.at(-1) };
    lines.push(entry);
    const h = t.match(/^(#{1,6}) +(.+)$/);
    if (h) headings.push({ ...entry, level: h[1].length, title: h[2] });
    if (t === "<details>") stack.push(i);
  }
  if (fence || comment || stack.length) errors.push("Unclosed fence, comment or details block");
  return { lines, headings, errors };
}
function validateLesson({ lesson, sidebar, lessonFile, profile, config, rubric }) {
  if (!Object.hasOwn(PROFILES, profile)) throw new Error(`Unknown profile: ${profile}`);
  const checks = [];
  const add = (id, pass, evidence) => checks.push({ id, pass: Boolean(pass), evidence });
  const { lines, headings, errors } = scan(lesson);
  const visible = lines.filter(l => l.depth === 0);
  const hs = headings.filter(h => h.depth === 0);
  const section = (h) => {
    if (!h) return [];
    const end = headings.find(n => n.i > h.i && n.level <= h.level && n.depth === h.depth);
    return lines.filter(l => l.i > h.i && (!end || l.i < end.i));
  };
  const named = (title, level) => hs.filter(h => h.title === title && (!level || h.level === level));
  const body = (h) => section(h).filter(l => l.depth === 0 && l.t && !/^#|^<\/?details>|^<summary>/.test(l.t));
  const real = (title, level = 3) => { const matches = named(title, level); return matches.length === 1 && body(matches[0]).length > 0; };
  const h1 = hs.filter(h => h.level === 1);
  const agendas = hs.filter(h => h.level === 2 && /(?:^|\s)Agenda$/.test(h.title));
  const resources = named("Additional Resources", 2);
  const authors = headings.filter(h => h.level === 2 && h.title === "For Curriculum Authors");
  const author = authors[0];
  const end = author && lines.find(l => l.i > author.i && l.t === "</details>" && l.depth === 0);
  const ask = visible.some(l => {
    if (!/ASK AUDIENCE:/.test(l.t)) return false;
    const open = lines.slice(l.i + 1).find(n => n.t);
    const summary = open && lines.slice(open.i + 1).find(n => n.t);
    return open?.t === "<details>" && summary?.parent === open.i && summary.t === "<summary>Answer</summary>";
  });
  add("markdown", errors.length === 0, errors.join("; ") || "Balanced canonical Markdown blocks");
  add("h1", h1.length === 1 && !/CS-\d|LESSON_TITLE/.test(h1[0].title), "Exactly one topic H1");
  add("goal", visible.some(l => /^(?:[^\w*]{0,8})?(?:\*\*GOAL:\*\*|GOAL:)\s+[^*\s]/.test(l.t)), "Visible GOAL statement");
  add("agenda", agendas.length === 1 && body(agendas[0]).length > 0, "Visible agenda");
  add("ask", ask, "Audience question followed by its answer details");
  add("activity", hs.some(h => /\bActivity 1\b/.test(h.title)) && !/Hands-on|Lab I\b/.test(visible.map(l => l.t).join("\n")), "Activity 1 heading and CS naming");
  add("resources", resources.length === 1, "Exact Additional Resources heading");
  add("authors", authors.length === 1 && author.depth === 1 && resources.length === 1 && author.i > resources[0].i && lines[author.parent + 1]?.t === "<summary>For Curriculum Authors</summary>" && !!end && !lines.slice(end.i + 1).some(l => l.t), "Final author-only details block after resources");
  add("banned", !BANNED.test(lesson), "No prohibited lesson terms");
  add("placeholders", !PLACEHOLDER.test(lesson), "No unresolved standard template tokens");
  add("sidebar", targets(scan(sidebar).lines.filter(l => l.depth === 0 && !l.t.startsWith("!")).map(l => l.t).join("\n")).some(t => t.replace(/^\.\//, "") === lessonFile), lessonFile);
  const refs = resources.length === 1 ? targets(section(resources[0]).filter(l => l.depth === 0 && (!author || l.i < author.parent)).map(l => l.t).join("\n")) : [];
  add("official", Array.isArray(config.officialUrls) && config.officialUrls.length > 0 && config.officialUrls.every(u => typeof u === "string" && /^https:\/\/[^/\s]+/.test(u) && refs.includes(u)), "Declared topic-specific HTTPS references in resources; relevance is a human review");
  if (profile === "workplace") {
    const agendaLines = body(agendas[0]);
    const blocks = hs.filter(h => h.level === 2 && /^\d+m /.test(h.title));
    const items = agendaLines.map(l => l.t.match(/^- \[(\d+)m ([^\]]+)\]\(#([a-z0-9-]+)\)$/));
    const times = items.filter(Boolean).map(m => ({ minutes: Number(m[1]), label: m[2], anchor: m[3], title: `${m[1]}m ${m[2]}` }));
    const breaks = times.filter(t => t.label === "Break");
    const instruction = times.filter(t => t.label !== "Break").reduce((a, t) => a + t.minutes, 0);
    add("timing", items.length > 0 && items.every(Boolean) && times.every(t => Number.isSafeInteger(t.minutes) && t.minutes > 0) && instruction === PROFILES.workplace.instruction && breaks.length === 1 && breaks[0].minutes === PROFILES.workplace.break && blocks.length === times.length && new Set(times.map(t => t.anchor)).size === times.length && times.every((t, i) => t.title === blocks[i].title && t.anchor === slug(blocks[i].title)), `${instruction} instructional minutes; ${breaks.map(t => t.minutes).join(",") || 0} break minutes; agenda must match timed headings`);
    const objectives = named("Objectives", 2);
    const objectiveLines = body(objectives[0]);
    const ids = objectiveLines.map(l => l.t.match(/^- (O[1-9]\d*):\s+\S.*$/)?.[1]);
    const validIds = objectives.length === 1 && ids.length > 0 && ids.every(Boolean) && new Set(ids).size === ids.length;
    add("objectives", validIds, "Unique visible objective IDs; semantic measurability requires review");
    for (const [id, title] of [["job-context", "Job Context"], ["guide", "Step-by-Step Guide"], ["demo", "Live Demonstration"], ["assignment", "Assignment"], ["beginner", "Beginner"], ["intermediate", "Intermediate"], ["advanced", "Advanced"], ["submission", "Submission"], ["grading", "Automated Grading"], ["progression", "Project Progression"], ["practice", "Practice Workload"]]) {
      add(id, real(title), `Nonempty visible ${title} section`);
    }
    const placements = {
      "Job Context": "Warm Up", "Live Demonstration": "TT and Demo",
      "Step-by-Step Guide": "Activity 1 Guided Lab", "Assignment": "Activity 2 Independent Assignment",
      "Beginner": "Activity 2 Independent Assignment", "Intermediate": "Activity 2 Independent Assignment",
      "Advanced": "Activity 2 Independent Assignment", "Submission": "Activity 2 Independent Assignment",
      "Automated Grading": "Activity 2 Independent Assignment", "Practice Workload": "Wrap Up", "Project Progression": "Wrap Up"
    };
    add("section-placement", Object.entries(placements).every(([title, block]) => {
      const h = named(title, 3)[0];
      const parent = h && hs.filter(n => n.level === 2 && n.i < h.i).at(-1);
      return parent && parent.title.replace(/^\d+m /, "") === block;
    }), "Required teaching sections live under their intended timed blocks");
    const assignment = named("Assignment", 3)[0];
    const tracks = ["Beginner", "Intermediate", "Advanced"].map(title => named(title, 3)[0]);
    const submission = named("Submission", 3)[0];
    add("assignment-order", !!assignment && !!submission && tracks.every((h, i) => h && h.i > (i ? tracks[i-1].i : assignment.i) && h.i < submission.i), "Tracks follow assignment and precede submission");
    const practice = named("Practice Workload", 3)[0];
    add("practice-time", Number.isSafeInteger(config.practiceMinutes) && config.practiceMinutes >= 0 && body(practice).some(l => l.t === `- Independent practice: ${config.practiceMinutes}m`), "Declared outside-class time agrees with lesson");
    const criteria = rubric?.criteria;
    const validCriteria = rubric?.version === 1 && Array.isArray(criteria) && criteria.length > 0 && criteria.every(c => c && nonempty(c.id) && nonempty(c.feedback) && Number.isSafeInteger(c.points) && c.points > 0 && Array.isArray(c.objectives) && c.objectives.length > 0 && c.objectives.every(o => ids.includes(o))) && new Set(criteria.map(c => c.id)).size === criteria.length;
    const mapped = validCriteria && validIds && ids.every(id => criteria.some(c => c.objectives.includes(id))) && criteria.reduce((sum, c) => sum + c.points, 0) === 100;
    add("rubric-map", mapped, "Every objective mapped to a unique criterion set; 100 available points and corrective feedback");
    const gradingText = body(named("Automated Grading", 3)[0]).map(l => l.t).join("\n");
    add("grading-criteria", validCriteria && criteria.every(c => gradingText.includes(`\`${c.id}\``)), "Lesson exposes every rubric criterion ID");
  }
  return { pass: checks.every(c => c.pass), checks, manualReview: ["Confirm objective measurability and assessment alignment", "Confirm job relevance and achievable timing for beginners", "Verify source authority, guide/demo/assignment and grading behavior", "Confirm module and capstone progression"] };
}

function validateRoot(root, { ifConfigured = false } = {}) {
  const manifestPath = path.join(root, "lesson-quality.json");
  if (!fs.existsSync(manifestPath)) return { pass: ifConfigured, skipped: ifConfigured, errors: ifConfigured ? [] : ["Missing lesson-quality.json; explicitly opt in"], lessons: [] };
  const errors = [], lessons = [];
  try {
    const read = relative => {
      if (typeof relative !== "string" || path.isAbsolute(relative) || relative.split(/[\\/]/).includes("..")) throw new Error(`Invalid relative path: ${relative}`);
      const resolved = fs.realpathSync(path.join(root, relative));
      if (!resolved.startsWith(fs.realpathSync(root) + path.sep) || !fs.statSync(resolved).isFile()) throw new Error(`Not a regular file in course: ${relative}`);
      return fs.readFileSync(resolved, "utf8");
    };
    const cfg = JSON.parse(read("lesson-quality.json"));
    if (cfg.version !== 1 || !Object.hasOwn(PROFILES, cfg.profile) || !cfg.lessons || typeof cfg.lessons !== "object" || Array.isArray(cfg.lessons)) throw new Error("Expected version 1, known profile and lessons object");
    const sidebar = read("_sidebar.md");
    const listed = Object.keys(cfg.lessons);
    // All flat lesson pages must be registered; explicitly remove deprecated pointer pages in new course clones.
    const entries = fs.readdirSync(path.join(root, "lessons"), { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) errors.push(`Unsupported nested lesson directory: ${e.name}`);
      else if (e.name.endsWith(".md") && e.name !== "README.md" && !listed.includes(`lessons/${e.name}`)) errors.push(`Unregistered lesson: lessons/${e.name}`);
    }
    for (const t of targets(scan(sidebar).lines.filter(l => l.depth === 0).map(l => l.t).join("\n"))) {
      const p = t.replace(/^\.\//, "").split(/[?#]/)[0];
      if (p.startsWith("lessons/") && p.endsWith(".md") && p !== "lessons/README.md" && !listed.includes(p)) errors.push(`Unregistered sidebar lesson: ${p}`);
    }
    if (!listed.length) errors.push("No lessons registered");
    for (const p of listed) {
      try {
        if (!lessonPath(p)) throw new Error(`Invalid lesson path: ${p}`);
        const config = cfg.lessons[p];
        if (!config || typeof config !== "object" || Array.isArray(config)) throw new Error("Missing lesson configuration");
        let rubric;
        if (cfg.profile === "workplace") {
          rubric = JSON.parse(read(config.rubric));
          if (!read(config.grader).trim()) throw new Error("Empty grader");
        }
        lessons.push({ path: p, ...validateLesson({ lesson: read(p), sidebar, lessonFile: p, profile: cfg.profile, config, rubric }) });
      } catch (e) { errors.push(`${p}: ${e.message}`); }
    }
  } catch (e) { errors.push(e.message); }
  return { pass: !errors.length && lessons.length > 0 && lessons.every(l => l.pass), errors, lessons };
}
if (require.main === module) {
  const args = process.argv.slice(2);
  const rootAt = args.indexOf("--root");
  const root = rootAt < 0 ? path.resolve(__dirname, "..") : args[rootAt + 1];
  if (!root || args.some((a, i) => a !== "--if-configured" && a !== "--root" && i !== rootAt + 1)) {
    console.error("Usage: validate-lessons.js [--root DIR] [--if-configured]"); process.exitCode = 1;
  } else {
    const report = validateRoot(path.resolve(root), { ifConfigured: args.includes("--if-configured") });
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.pass ? 0 : 1;
  }
}
module.exports = { validateLesson, validateRoot };
