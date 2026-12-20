const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync, spawnSync } = require("node:child_process");
const {
  scanText,
  parseDenylist,
  globToRegExp,
  isIgnored,
  mask,
} = require("./pii-scan");

// Test values are built at runtime so this file never holds a literal
// email, phone number, address, or secret. The gate scans this file too.
const at = "@";
const EMAIL = ["jane.doe", at, "acme-widgets", ".com"].join("");
const PHONE = ["415", "555", "0199"].join("-");
const PHONE_PARENS = "(" + "212" + ") " + "555" + "-" + "0100";
const PHONE_INTL = "+44 " + "20 7946 " + "0958";
const ADDRESS = ["1600", "Maple", "Avenue"].join(" ");
const PO_BOX = ["P.O.", "Box", "4417"].join(" ");
const GITHUB_TOKEN = "ghp" + "_" + "A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8";
const AWS_KEY = "AKIA" + "IOSFODNN7" + "EXAMPLE";
const PRIVATE_KEY = "-----BEGIN " + "RSA PRIVATE KEY-----";
const COMPANY = "Zorblax Industries";

function kinds(findings) {
  return findings.map((f) => f.kind).sort();
}

test("flags a real email address", () => {
  assert.deepEqual(kinds(scanText(`Contact ${EMAIL} today.`)), ["email"]);
});

test("allows reserved example domains", () => {
  const text = [
    "mailto:dani" + at + "example.com",
    "git-lab" + at + "example.invalid",
    "a" + at + "b.test",
    "1234+droxey" + at + "users.noreply.github.com",
    "git" + at + "github.com:droxey/start-course.git",
    "Co-Authored-By: Bot <noreply" + at + "anthropic.com>",
  ].join("\n");
  assert.deepEqual(scanText(text), []);
});

test("flags US and international phone numbers", () => {
  assert.deepEqual(kinds(scanText(`Call ${PHONE}.`)), ["phone"]);
  assert.deepEqual(kinds(scanText(`Call ${PHONE_PARENS}.`)), ["phone"]);
  assert.deepEqual(kinds(scanText(`Call ${PHONE_INTL}.`)), ["phone"]);
});

test("does not flag dates, versions, or ISO timestamps as phones", () => {
  const text = [
    "Saved 2026-12-17 at 09:05.",
    "reveal-6.0.2 and node 22.23.5",
    "2026-12-17T09:05:00Z",
    "Week 1 2 3 4",
  ].join("\n");
  assert.deepEqual(scanText(text), []);
});

test("flags street addresses and PO boxes", () => {
  assert.deepEqual(kinds(scanText(`Mail it to ${ADDRESS}, Springfield.`)), [
    "address",
  ]);
  assert.deepEqual(kinds(scanText(`Send to ${PO_BOX}.`)), ["address"]);
});

test("flags common secret formats", () => {
  assert.deepEqual(kinds(scanText(`token=${GITHUB_TOKEN}`)), ["secret"]);
  assert.deepEqual(kinds(scanText(`key ${AWS_KEY}`)), ["secret"]);
  assert.deepEqual(kinds(scanText(PRIVATE_KEY)), ["secret"]);
});

test("flags denylisted names case-insensitively, on word boundaries", () => {
  const denylist = parseDenylist(`${COMPANY}\n# a comment\n\nGlobex`);
  assert.deepEqual(
    kinds(scanText("We partnered with zorblax   industries.", { denylist })),
    ["denylist"],
  );
  assert.deepEqual(kinds(scanText("See globex.com", { denylist })), [
    "denylist",
  ]);
  assert.deepEqual(scanText("Globexian is a made-up word.", { denylist }), []);
});

test("an entry that starts with = matches its exact case only", () => {
  const denylist = parseDenylist("=Pointer");
  assert.deepEqual(kinds(scanText("Try Pointer today.", { denylist })), [
    "denylist",
  ]);
  assert.deepEqual(scanText("a { cursor: pointer; }", { denylist }), []);
  const [finding] = scanText("Pointer", { denylist });
  assert.match(finding.masked, /\(7 chars\)$/);
});

test("parseDenylist accepts newlines and commas, drops comments", () => {
  assert.deepEqual(parseDenylist("A Co, B Co\n# skip\n C Co \n"), [
    "A Co",
    "B Co",
    "C Co",
  ]);
});

test("findings never echo a denylisted term", () => {
  const denylist = parseDenylist(COMPANY);
  const [finding] = scanText(`About ${COMPANY}.`, { denylist });
  assert.equal(finding.kind, "denylist");
  assert.equal(finding.masked.includes("Zorblax"), false);
  assert.equal(finding.masked.includes("Industries"), false);
});

test("mask hides all but the first character", () => {
  assert.equal(mask("secret"), "s*****");
});

test("ignore globs match vendored paths only", () => {
  const re = globToRegExp("slides/lib/**");
  assert.equal(re.test("slides/lib/js/head.min.js"), true);
  assert.equal(re.test("slides/index.html"), false);
  assert.equal(isIgnored("a/b.min.js", ["**/*.min.js"]), true);
  assert.equal(isIgnored("lessons/x.md", ["**/*.min.js"]), false);
});

test("ignored paths still get secret checks", () => {
  const findings = scanText(`${EMAIL} ${GITHUB_TOKEN}`, { ignored: true });
  assert.deepEqual(kinds(findings), ["secret"]);
});

// End-to-end: a real git repo with the real hooks installed.
function makeRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pii-gate-"));
  const root = path.resolve(__dirname, "..");
  fs.mkdirSync(path.join(dir, "scripts"));
  fs.mkdirSync(path.join(dir, ".githooks"));
  fs.copyFileSync(
    path.join(root, "scripts", "pii-scan.js"),
    path.join(dir, "scripts", "pii-scan.js"),
  );
  for (const hook of ["pre-commit", "commit-msg"]) {
    const dest = path.join(dir, ".githooks", hook);
    fs.copyFileSync(path.join(root, ".githooks", hook), dest);
    fs.chmodSync(dest, 0o755);
  }
  const git = (...args) =>
    execFileSync("git", args, { cwd: dir, stdio: "pipe" }).toString();
  git("init", "-q");
  git("config", "user.name", "Test");
  git("config", "user.email", "test" + at + "example.com");
  git("config", "core.hooksPath", ".githooks");
  return { dir, git };
}

function commit(dir, message, env = {}) {
  // hooksPath goes on the command line as well as in the stored config set
  // by makeRepo: an environment that filters stored .git/config (managed
  // git wrappers do this) would otherwise run no hooks at all, and the
  // blocking tests below would silently test nothing.
  return spawnSync("git", ["-c", "core.hooksPath=.githooks", "commit", "-q", "-m", message], {
    cwd: dir,
    env: { ...process.env, PII_DENYLIST: "", GITLEAKS_SKIP: "1", ...env },
    encoding: "utf8",
  });
}

const planted = {
  email: `Reach me at ${EMAIL}.`,
  phone: `Call ${PHONE}.`,
  address: `Ship to ${ADDRESS}.`,
  secret: `GH=${GITHUB_TOKEN}`,
};

for (const [kind, line] of Object.entries(planted)) {
  test(`pre-commit blocks a planted ${kind}`, () => {
    const { dir, git } = makeRepo();
    fs.writeFileSync(path.join(dir, "notes.md"), `# Notes\n\n${line}\n`);
    git("add", "notes.md");
    const result = commit(dir, "docs: add notes");
    assert.notEqual(result.status, 0, result.stdout + result.stderr);
    assert.match(result.stderr, new RegExp(`notes\\.md:3: ${kind}`));
  });
}

test("pre-commit blocks a denylisted company name from the env", () => {
  const { dir, git } = makeRepo();
  fs.writeFileSync(path.join(dir, "notes.md"), `Built for ${COMPANY}.\n`);
  git("add", "notes.md");
  const result = commit(dir, "docs: add notes", { PII_DENYLIST: COMPANY });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /notes\.md:1: denylist/);
  assert.equal(result.stderr.includes("Zorblax"), false);
});

test("pre-commit reads the local untracked denylist file", () => {
  const { dir, git } = makeRepo();
  fs.writeFileSync(path.join(dir, ".pii-denylist"), `${COMPANY}\n`);
  fs.writeFileSync(path.join(dir, "notes.md"), `Built for ${COMPANY}.\n`);
  git("add", "notes.md");
  const result = commit(dir, "docs: add notes");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /notes\.md:1: denylist/);
});

test("commit-msg blocks PII in the commit message", () => {
  const { dir, git } = makeRepo();
  fs.writeFileSync(path.join(dir, "notes.md"), "# Notes\n");
  git("add", "notes.md");
  const result = commit(dir, `docs: notes from ${EMAIL}`);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /commit message:1: email/);
});

test("a clean commit passes", () => {
  const { dir, git } = makeRepo();
  fs.writeFileSync(
    path.join(dir, "notes.md"),
    "# Notes\n\nWrite to dani" + at + "example.com on 2026-12-17.\n",
  );
  git("add", "notes.md");
  const result = commit(dir, "docs: add clean notes", {
    PII_DENYLIST: COMPANY,
  });
  assert.equal(result.status, 0, result.stdout + result.stderr);
});
