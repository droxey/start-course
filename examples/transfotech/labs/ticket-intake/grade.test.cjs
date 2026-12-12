const test = require("node:test");
const assert = require("node:assert/strict");
const {spawnSync} = require("node:child_process");
const path = require("node:path");
const {grade} = require("./grade.cjs");
const reference = require("./reference.cjs");

test("reference earns full core score and stretch passes",()=>{
  const result=grade(reference,{stretch:true});
  assert.equal(result.score,100); assert.equal(result.pass,true); assert.equal(result.stretch.pass,true);
});
test("starter cannot pass simply by rejecting every ticket",()=>{
  const result=grade(require("./starter.cjs"));
  assert.equal(result.pass,false); assert.equal(result.score,60);
});
test("optional stretch does not affect core grading",()=>{
  const result=grade({normalizeTicket:reference.normalizeTicket},{stretch:true});
  assert.equal(result.score,100); assert.equal(result.pass,true); assert.equal(result.stretch.pass,false);
});
test("broken implementations receive actionable failure feedback",()=>{
  const result=grade({normalizeTicket:input=>({title:input.title,priority:input.priority})});
  assert.equal(result.pass,false); assert.ok(result.checks.every(c=>c.pass || c.feedback));
});
test("CLI exits nonzero and emits structured feedback for failing sample",()=>{
  const result=spawnSync(process.execPath,["grade.cjs","starter.cjs"],{cwd:__dirname,encoding:"utf8",timeout:5000});
  assert.equal(result.status,1); assert.equal(JSON.parse(result.stdout).pass,false);
});
