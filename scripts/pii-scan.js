#!/usr/bin/env node
// PII and secret gate for this public repository.
//
// Modes:
//   --staged          scan files staged for commit (pre-commit hook)
//   --message <file>  scan a commit message (commit-msg hook)
//   --all             scan every tracked file (CI)
//   --range <a..b>    scan commit messages in a range (CI)
//   --history         report-only scan of every commit's added lines
//
// The company/person denylist is never stored in the repository. It comes
// from the PII_DENYLIST environment variable (a GitHub Actions secret in CI)
// and from the untracked, gitignored file .pii-denylist (local). Findings
// print a masked match only, so CI logs never echo a denylisted name.

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const IGNORE_FILE = ".pii-scan-ignore";
const DENYLIST_FILE = ".pii-denylist";

// Reserved domains (RFC 2606/6761) and addresses that are not personal data.
const ALLOWED_EMAIL = [
  /@example\.(com|org|net)$/i,
  /@[^@]*\.example$/i,
  /@[^@]*\.(invalid|test|localhost)$/i,
  /@users\.noreply\.github\.com$/i,
  /^no-?reply@/i,
  /^git@(github|gitlab|bitbucket)\.(com|org)$/i,
];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

const PHONES = [
  // North American numbers: area code in parens or followed by - . or space.
  /(?<![\w.-])(?:\+?1[\s.-]?)?(?:\([2-9]\d{2}\)\s?|[2-9]\d{2}[\s.-])\d{3}[\s.-]\d{4}(?![\w-])/g,
  // International numbers that start with a plus sign and a country code.
  /(?<![\w+])\+(?:[1-9]\d{0,2})[\s.-]?\d{1,4}(?:[\s.-]?\d{2,4}){2,4}(?![\w.-]*\d)/g,
];

const STREET_SUFFIX =
  "Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl|Terrace|Ter|Way|Parkway|Pkwy|Highway|Hwy|Circle|Cir|Square|Sq";
const ADDRESSES = [
  new RegExp(
    `\\b\\d{1,6}\\s+(?:[NSEW]\\.?\\s+)?(?:[A-Z][a-z]+\\s+){1,3}(?:${STREET_SUFFIX})\\b\\.?`,
    "g",
  ),
  /\bP\.?\s?O\.?\s+Box\s+\d+/gi,
];

const SECRETS = [
  /\bAKIA[0-9A-Z]{16}\b/g, // AWS access key id
  /\bgh[pousr]_[A-Za-z0-9]{30,}\b/g, // GitHub tokens
  /\bgithub_pat_[A-Za-z0-9_]{40,}\b/g,
  /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g, // Slack
  /\bsk-ant-[A-Za-z0-9_-]{20,}\b/g, // Anthropic
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/g, // OpenAI-style
  /\bAIza[0-9A-Za-z_-]{35}\b/g, // Google API key
  /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/g,
];

function mask(value) {
  const s = String(value);
  return s.length <= 1 ? "*" : s[0] + "*".repeat(s.length - 1);
}

function parseDenylist(raw) {
  return String(raw || "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("#"));
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// An entry that starts with "=" matches its exact case only, so a product
// name that is also a common lowercase word (like a CSS keyword) stays usable.
function denylistPattern(entry) {
  const exact = entry.startsWith("=");
  const term = exact ? entry.slice(1).trim() : entry;
  const body = term.split(/\s+/).map(escapeRegExp).join("[\\s_-]+");
  return new RegExp(`(?<![A-Za-z0-9])${body}(?![A-Za-z0-9])`, exact ? "g" : "gi");
}

function globToRegExp(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i += 1) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") {
      re += glob[i + 2] === "/" ? "(?:.*/)?" : ".*";
      i += glob[i + 2] === "/" ? 2 : 1;
    } else if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else re += escapeRegExp(c);
  }
  return new RegExp(`^${re}$`);
}

function isIgnored(file, globs) {
  return globs.some((g) => globToRegExp(g).test(file));
}

function scanText(text, { denylist = [], ignored = false } = {}) {
  const findings = [];
  const lines = String(text).split(/\r?\n/);
  const denyPatterns = denylist.map(denylistPattern);
  lines.forEach((line, i) => {
    const add = (kind, value) =>
      findings.push({ kind, line: i + 1, masked: mask(value) });
    for (const re of SECRETS) {
      for (const m of line.matchAll(re)) add("secret", m[0]);
    }
    if (ignored) return;
    for (const m of line.matchAll(EMAIL)) {
      if (!ALLOWED_EMAIL.some((ok) => ok.test(m[0]))) add("email", m[0]);
    }
    const phoneHits = new Set();
    for (const re of PHONES) {
      for (const m of line.matchAll(re)) {
        const digits = m[0].replace(/\D/g, "");
        if (!phoneHits.has(digits)) {
          phoneHits.add(digits);
          add("phone", m[0]);
        }
      }
    }
    for (const re of ADDRESSES) {
      for (const m of line.matchAll(re)) add("address", m[0]);
    }
    denyPatterns.forEach((re, n) => {
      for (const m of line.matchAll(re)) {
        findings.push({
          kind: "denylist",
          line: i + 1,
          masked: `denylist entry #${n + 1} (${m[0].length} chars)`,
        });
      }
    });
  });
  return findings;
}

function git(args, opts = {}) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
    ...opts,
  });
}

function gitBuffer(args) {
  return execFileSync("git", args, { maxBuffer: 256 * 1024 * 1024 });
}

function loadIgnoreGlobs(root) {
  const file = path.join(root, IGNORE_FILE);
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("#"));
}

function loadDenylist(root) {
  const terms = parseDenylist(process.env.PII_DENYLIST);
  const file = path.join(root, DENYLIST_FILE);
  if (fs.existsSync(file)) terms.push(...parseDenylist(fs.readFileSync(file, "utf8")));
  return [...new Set(terms)];
}

function isBinary(buf) {
  return buf.subarray(0, 8000).includes(0);
}

function scanFiles(files, readFile, ctx) {
  const results = [];
  for (const file of files) {
    if (file === DENYLIST_FILE) {
      results.push({ file, line: 0, kind: "denylist-file", masked: "must stay untracked" });
      continue;
    }
    const ignored = isIgnored(file, ctx.ignore);
    if (!ignored) {
      for (const f of scanText(file, ctx)) results.push({ ...f, file: `${file} (path)`, line: 0 });
    }
    const buf = readFile(file);
    if (!buf || isBinary(buf)) continue;
    for (const f of scanText(buf.toString("utf8"), { ...ctx, ignored })) {
      results.push({ ...f, file });
    }
  }
  return results;
}

function report(results, label) {
  for (const r of results) {
    process.stderr.write(`${r.file}:${r.line}: ${r.kind}: ${r.masked}\n`);
  }
  if (results.length) {
    process.stderr.write(
      `\n${label}: blocked ${results.length} finding(s). Remove the personal data, ` +
        "company names, or secrets above, then try again.\n" +
        "Vendored third-party files can be listed in .pii-scan-ignore (secrets are still checked).\n",
    );
  }
  return results.length ? 1 : 0;
}

function main(argv) {
  const root = git(["rev-parse", "--show-toplevel"]).trim();
  process.chdir(root);
  const ctx = { denylist: loadDenylist(root), ignore: loadIgnoreGlobs(root) };
  if (!ctx.denylist.length && process.env.CI) {
    process.stdout.write(
      "::warning::PII_DENYLIST is empty, so company and person names are not checked. Set the PII_DENYLIST repository secret.\n",
    );
  }
  const mode = argv[0];

  if (mode === "--staged") {
    const files = git(["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"])
      .split("\0")
      .filter(Boolean);
    const results = scanFiles(files, (f) => gitBuffer(["show", `:${f}`]), ctx);
    return report(results, "pii-scan (pre-commit)");
  }

  if (mode === "--message") {
    const text = fs
      .readFileSync(argv[1], "utf8")
      .split("\n")
      .map((l) => (l.startsWith("#") ? "" : l))
      .join("\n");
    const results = scanText(text, ctx).map((f) => ({ ...f, file: "commit message" }));
    return report(results, "pii-scan (commit-msg)");
  }

  if (mode === "--all") {
    const files = git(["ls-files", "-z"]).split("\0").filter(Boolean);
    const results = scanFiles(
      files,
      (f) => (fs.existsSync(f) && fs.statSync(f).isFile() ? fs.readFileSync(f) : null),
      ctx,
    );
    if (!results.length) process.stdout.write(`pii-scan: ${files.length} tracked files clean.\n`);
    return report(results, "pii-scan (all files)");
  }

  if (mode === "--range") {
    const shas = git(["rev-list", "--no-merges", argv[1]]).split("\n").filter(Boolean);
    const results = [];
    for (const sha of shas) {
      const msg = git(["log", "-1", "--format=%B", sha]);
      for (const f of scanText(msg, ctx)) results.push({ ...f, file: `commit ${sha.slice(0, 7)} message` });
    }
    if (!results.length) process.stdout.write(`pii-scan: ${shas.length} commit message(s) clean.\n`);
    return report(results, "pii-scan (commit messages)");
  }

  if (mode === "--history") {
    // Report-only audit. Counts by file and kind; never prints matches.
    const log = git(["log", "--all", "-p", "--no-color", "-U0", "--format=@@COMMIT %H%n%B@@END"]);
    const counts = new Map();
    let file = "";
    let inMsg = false;
    for (const line of log.split("\n")) {
      if (line.startsWith("@@COMMIT ")) { inMsg = true; file = "(commit messages)"; continue; }
      if (line === "@@END") { inMsg = false; continue; }
      if (line.startsWith("+++ b/")) { file = line.slice(6).replace(/\t$/, ""); continue; }
      if (!inMsg && (!line.startsWith("+") || line.startsWith("+++"))) continue;
      const text = inMsg ? line : line.slice(1);
      for (const f of scanText(text, { ...ctx, ignored: isIgnored(file, ctx.ignore) })) {
        const key = `${file}\t${f.kind}`;
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
    for (const [key, n] of [...counts].sort()) process.stdout.write(`${n}\t${key}\n`);
    return 0;
  }

  process.stderr.write("usage: pii-scan.js --staged | --message <file> | --all | --range <a..b> | --history\n");
  return 2;
}

module.exports = { scanText, parseDenylist, globToRegExp, isIgnored, mask };

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}
