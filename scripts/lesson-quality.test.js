const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { validateLesson, run, lessonTargets } = require("./lesson-quality");
const root = path.resolve(__dirname,"..");
const scope = require("../lesson-quality-gate.json").scopes[1];
const spec = scope.lessons[0];
const base = path.join(root,scope.root);
const rubric = require("../examples/workplace-intake/labs/ticket-intake/rubric.json");
const lesson = fs.readFileSync(path.join(base,spec.path),"utf8");
const sidebar = fs.readFileSync(path.join(base,"_sidebar.md"),"utf8");
const trans = overrides => validateLesson({lesson,sidebar,spec,rubric,profile:"workplace",prefix:scope.root,...overrides});
const check = (r,id) => r.checks.find(c=>c.id===id).pass;
const bash = "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameters.html";
const docs = "https://git-scm.com/docs/git-status";
function cs(source,title) { return `# ${title}\n\n**GOAL:** Inspect the current state.\n\n## ⏱ Agenda\n\n- 10m warm-up\n\n## Talk\n\n> **ASK AUDIENCE:** What does this command print?\n\n<details>\n<summary>Answer</summary>\n\nThe current state.\n\n</details>\n\n## [**15m**] Activity 1: Inspect state\n\nRun the command.\n\n## Additional Resources\n\n[Official reference](${source})\n\n<details>\n<summary>For Curriculum Authors</summary>\n\n## For Curriculum Authors\n\n- Prepare a terminal.\n\n</details>\n`; }
const acsInput = {lesson:cs(docs,"Git status"),sidebar:"- [Git status](lessons/git-status.md)",spec:{path:"lessons/git-status.md",officialSources:[docs]},profile:"cs"};

test("non-Bash CS lessons pass without Workplace timing or sections",()=>{
  assert.equal(validateLesson(acsInput).pass,true);
  assert.equal(validateLesson({...acsInput,lesson:cs(bash,"Environment variables"),sidebar:"- [Env](lessons/env-vars.md)",spec:{path:"lessons/env-vars.md",officialSources:[bash]}}).pass,true);
});
test("a sidebar substring, wrong path or comment is not a link",()=>{
  for(const bad of ["lessons/git-status.md", "[Wrong](lessons/git-status.md.bak)", "<!-- [Hidden](lessons/git-status.md) -->", "```md\n[Code](lessons/git-status.md)\n```", "[Unused]: lessons/git-status.md", "`[Code](lessons/git-status.md)`", "![Image](lessons/git-status.md)"]){
    assert.equal(check(validateLesson({...acsInput,sidebar:bad}),"sidebar"),false);
  }
  assert.deepEqual(lessonTargets("[Correct](./lessons/git-status.md#activity-1)"),["lessons/git-status.md"]);
  assert.deepEqual(lessonTargets("[Correct][ref]\n\n[ref]: lessons/git-status.md"),["lessons/git-status.md"]);
  assert.deepEqual(lessonTargets("[Nested](lessons/nested/foo.md)"),["lessons/nested/foo.md"]);
});
test("source must appear as a link in Additional Resources, not merely in code or prose",()=>{
  for(const bad of [acsInput.lesson.replace(`[Official reference](${docs})`,docs),acsInput.lesson.replace(`[Official reference](${docs})`,`\`\`\`md\n[Official reference](${docs})\n\`\`\``),acsInput.lesson.replace(docs,bash)]){
    assert.equal(check(validateLesson({...acsInput,lesson:bad}),"official"),false);
  }
});
test("comments and fences cannot supply a required section",()=>{
  const bad=lesson.replace("## Project progression","<!-- ## Project progression -->");
  assert.equal(check(trans({lesson:bad}),"section:Project progression"),false);
});
test("CS terminology and author layout remain enforced",()=>{
  const bad=acsInput.lesson.replace("Activity 1","Hands-on").replace("## For Curriculum Authors","## For Curriculum Authors\n\nADHD").replace("</details>\n", "</details>\n");
  const result=validateLesson({...acsInput,lesson:bad});
  assert.equal(check(result,"activity"),false); assert.equal(check(result,"cs-language"),false);
  assert.equal(check(validateLesson({...acsInput,lesson:acsInput.lesson+"\n## Extra\nWrong order"}),"authors"),false);
});
test("paired audience answer and non-placeholder title are required",()=>{
  const result=trans({lesson:lesson.replace("# Normalize incoming support tickets","# LESSON_TITLE").replace("<summary>Answer</summary>","<summary>Question</summary>")});
  for (const id of ["h1","ask","placeholders"]) assert.equal(check(result,id),false);
});
test("evidence-pack lesson tokens count as placeholders",()=>{
  for (const token of ["ACTIVITY_AI_ALLOWED","EXIT_PROMPT","EXIT_SUBMISSION_PLACE","BEFORE_NEXT_SESSION","SUBMISSION_PLACE","FIRST_STUCK_STEP"])
    assert.equal(check(trans({lesson:lesson.replace("# Normalize incoming support tickets",`# Normalize incoming support tickets\n\n${token}`)}),"placeholders"),false,token);
});
test("example satisfies the draft structural gate",()=>{assert.equal(trans({}).pass,true);});
test("90-minute, overrun, wrong break, duplicate and nonnumeric agenda fail",()=>{
  for(const bad of [lesson.replace("| Live demonstration | 25 |","| Live demonstration | 5 |"),lesson.replace("| Ticket | 5 |","| Ticket | 6 |"),lesson.replace("| Break | 10 |","| Break | 5 |"),lesson.replace("| Warm-up | 10 |","| Ticket | 10 |"),lesson.replace("| Ticket | 5 |","| Ticket | 5.0 |")]) assert.equal(check(trans({lesson:bad}),"duration"),false);
});
test("missing differentiation fails",()=>{assert.equal(check(trans({lesson:lesson.replace("### Advanced","### Optional")}),"tier:Advanced"),false);});
test("unmapped objectives and invalid rubric fail",()=>{
  assert.equal(check(trans({spec:{...spec,objectives:[spec.objectives[0]]}}),"objective-traceability"),false);
  assert.equal(check(trans({rubric:{criteria:rubric.criteria.map(c=>({...c,points:10}))}}),"rubric"),false);
  assert.equal(check(trans({rubric:{criteria:rubric.criteria.map(c=>({...c,feedback:""}))}}),"rubric"),false);
});
test("planned recording allowed only at authoring stage",()=>{
  assert.equal(check(trans({delivered:true}),"recording"),false);
  const url="https://example.org/recording";
  assert.equal(check(trans({delivered:true,spec:{...spec,recording:{status:"available",url}},lesson:lesson.replace("The recording will be posted after delivery in the approved course recording location. This example has not been taught or recorded yet.",`[Session recording](${url})`)}),"recording"),true);
});
function tempRepo(t) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"lesson-quality-"));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  fs.mkdirSync(path.join(dir,"lessons"));
  fs.writeFileSync(path.join(dir,"_sidebar.md"),acsInput.sidebar);
  fs.writeFileSync(path.join(dir,"README.md"),acsInput.sidebar);
  fs.writeFileSync(path.join(dir,acsInput.spec.path),acsInput.lesson);
  return dir;
}
function manifest(dir,lessons=[],legacy=[]){fs.writeFileSync(path.join(dir,"lesson-quality-gate.json"),JSON.stringify({version:1,scopes:[{root:".",profile:"cs",lessons,legacy}]}));}
test("published lessons cannot silently bypass registration",t=>{
  const dir=tempRepo(t); manifest(dir); assert.equal(run(dir).pass,false);
  manifest(dir,[acsInput.spec]); assert.equal(run(dir).pass,true);
  fs.writeFileSync(path.join(dir,"README.md"),"# No scheduled link");
  assert.equal(run(dir).pass,false);
});
test("explicit CS legacy migration exception requires a reason",t=>{
  const dir=tempRepo(t); manifest(dir,[],[{path:acsInput.spec.path,reason:"Previously published; audit pending"}]); assert.equal(run(dir).pass,true);
  manifest(dir,[],[{path:acsInput.spec.path,reason:""}]); assert.equal(run(dir).pass,false);
});
test("invalid profile or escaping lesson path fails closed",t=>{
  const dir=tempRepo(t); manifest(dir,[{...acsInput.spec,path:"../outside.md"}]); assert.throws(()=>run(dir),/Invalid or duplicate/);
  fs.writeFileSync(path.join(dir,"lesson-quality-gate.json"),JSON.stringify({version:1,scopes:[{root:".",profile:"typo",lessons:[],legacy:[]}]})); assert.throws(()=>run(dir),/Invalid scope/);
});
test("reference definitions elsewhere in the lesson count for required sections",()=>{
  const moved = lesson.replace(/^\[([^\]]+)\]: (https:\/\/\S+)$/gm,"").replace("## Objectives",spec.officialSources.map((u,i)=>`[src${i}]: ${u}`).join("\n")+"\n\n## Objectives").replace(/\]\((https:\/\/developer\.mozilla[^)]*)\)/g,(m,u)=>`][src${spec.officialSources.indexOf(u)}]`);
  assert.equal(check(trans({lesson:moved}),"official"),true);
});
test("real manifest runs the separately scoped example",()=>{const report=run(root);assert.equal(report.pass,true);assert.ok(report.results.some(r=>r.scope===scope.root),"example scope must run");});
test("missing grader link and broken grader smoke test prevent approval",t=>{
  const dir=tempRepo(t);
  const scoped=path.join(dir,scope.root); fs.cpSync(base,scoped,{recursive:true});
  const localSpec={...spec};
  fs.writeFileSync(path.join(dir,"lesson-quality-gate.json"),JSON.stringify({version:1,scopes:[{root:".",profile:"cs",lessons:[acsInput.spec],legacy:[]},{root:scope.root,profile:"workplace",lessons:[localSpec],legacy:[]}]}));
  assert.equal(run(dir).pass,true);
  const file=path.join(scoped,spec.path);
  fs.writeFileSync(file,lesson.replace(/\[grader\]\([^)]*\)/,"grader"));
  const noLink=run(dir);
  assert.equal(noLink.pass,false); assert.equal(check(noLink.results.find(r=>r.scope===scope.root),"grading-links"),false);
  fs.writeFileSync(file,lesson);
  fs.writeFileSync(path.join(scoped,spec.graderTest),'throw Error("broken authored test");\n');
  const report=run(dir,{verifyGraders:true});
  assert.equal(report.pass,false); assert.equal(check(report.results.find(r=>r.scope===scope.root),"grader-smoke-test"),false);
});
