"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const rubric = require("./rubric.json");
const checks = {
  trim(fn) {
    assert.deepEqual(fn({ title: "  Reset VPN  ", priority: " medium " }), { title: "Reset VPN", priority: "medium" });
    assert.deepEqual(fn({ title: "\tPrinter\n", priority: "low" }), { title: "Printer", priority: "low" });
  },
  normalize(fn) {
    for (const priority of ["LOW", "Medium", " HiGh "]) {
      const input = { title: "  Queue ticket  ", priority, other: "ignored" };
      const snapshot = structuredClone(input);
      const result = fn(input);
      assert.deepEqual(input, snapshot, "Do not mutate the input");
      assert.deepEqual(result, { title: "Queue ticket", priority: priority.trim().toLowerCase() });
      assert.notEqual(result, input);
    }
  },
  blank(fn) {
    for (const input of [{title:"",priority:"low"},{title:" \t",priority:"high"},{title:"Ticket",priority:" "},{title:"Ticket",priority:""}]) assert.equal(fn(input),null);
  },
  invalid(fn) {
    for (const priority of ["urgent","normal","high priority","constructor","1"]) assert.equal(fn({title:"Ticket",priority}),null);
  },
  types(fn) {
    for (const input of [null, undefined, [], "ticket", {}, {title:"Ticket"}, {priority:"low"}, {title:7,priority:"high"}, {title:"Ticket",priority:7}, {title:null,priority:"low"}, {title:"Ticket",priority:false}]) assert.equal(fn(input),null);
  },
};
const describe = e => String(e instanceof Error ? e.message : e).slice(0, 500);
function grade(candidate, { stretch = false } = {}) {
  assert.deepEqual(Object.keys(checks).sort(), rubric.criteria.map(c=>c.id).sort(), "Rubric and executable checks must agree");
  const results = rubric.criteria.map(c => {
    try {
      assert.equal(typeof candidate?.normalizeTicket,"function","Export normalizeTicket");
      checks[c.id](candidate.normalizeTicket);
      return { id:c.id,pass:true,points:c.points,feedback:"Passed." };
    } catch (e) {
      return { id:c.id,pass:false,points:0,feedback:c.feedback,detail:describe(e) };
    }
  });
  const report = { score:results.reduce((sum,c)=>sum+c.points,0),maxScore:100,pass:results.every(c=>c.pass),checks:results };
  if (stretch) {
    try {
      assert.deepEqual(candidate.normalizeBatch([{title:" A ",priority:"HIGH"},null,{title:" B ",priority:"low"}]),{accepted:[{title:"A",priority:"high"},{title:"B",priority:"low"}],rejected:[1]});
      report.stretch = {pass:true,feedback:"Batch ordering and rejection indexes passed."};
    } catch (e) {
      report.stretch = {pass:false,feedback:"Return accepted tickets in order and rejected zero-based indexes.",detail:describe(e)};
    }
  }
  return report;
}
if (require.main === module) {
  try {
    const [, , submission, ...flags] = process.argv;
    if (!submission || flags.some(flag=>flag!=="--stretch")) throw Error("Usage: node grade.cjs submission.cjs [--stretch]");
    const report = grade(require(path.resolve(submission)),{stretch:flags.includes("--stretch")});
    console.log(JSON.stringify(report,null,2));
    if (!report.pass) process.exitCode = 1;
  } catch(e) { console.log(JSON.stringify({pass:false,error:describe(e)})); process.exitCode=1; }
}
module.exports = { grade };
