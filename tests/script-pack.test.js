#!/usr/bin/env node
// Test harness for the ReBoop script pack (feature/script-pack).
// Loads each script the way Boop does (top-level code + main(state)),
// with a mock ScriptExecution, and asserts sample input -> output.
//
// Usage: node tests/script-pack.test.js
// Exit code 0 = all pass.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repoRoot = path.join(__dirname, "..");
const scriptsDir = path.join(repoRoot, "Boop", "Boop", "scripts");
const iconsDir = path.join(
  repoRoot, "Boop", "Boop", "Assets.xcassets", "Icons"
);

let failures = 0;
let checks = 0;

function fail(msg) {
  failures++;
  console.error("FAIL: " + msg);
}

function parseMetadata(file, source) {
  const m = source.match(/\/\*\*([\s\S]*?)\*\*\//);
  if (!m) {
    fail(file + ": missing /** ... **/ metadata header");
    return null;
  }
  try {
    return JSON.parse(m[1]);
  } catch (e) {
    fail(file + ": metadata header is not valid JSON: " + e.message);
    return null;
  }
}

function runScript(file, input) {
  const source = fs.readFileSync(path.join(scriptsDir, file), "utf8");
  const errors = [];
  const state = {
    text: input,
    fullText: input,
    selection: input,
    postError: (msg) => errors.push(String(msg)),
    postInfo: () => {},
    insert: () => {},
  };
  const sandbox = { console };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: file });
  if (typeof sandbox.main !== "function") {
    throw new Error("no top-level main() function");
  }
  sandbox.main(state);
  return { text: state.text, errors };
}

// ---- collect cases -------------------------------------------------------
const caseFiles = fs
  .readdirSync(__dirname)
  .filter((f) => /^cases-.*\.json$/.test(f))
  .sort();
if (caseFiles.length === 0) {
  console.error("No cases-*.json files found in tests/");
  process.exit(1);
}

let cases = [];
for (const cf of caseFiles) {
  cases = cases.concat(JSON.parse(fs.readFileSync(path.join(__dirname, cf), "utf8")));
}

// ---- metadata / icon / name-uniqueness checks ----------------------------
const packFiles = [...new Set(cases.map((c) => c.file))].sort();
const existingNames = new Map();
for (const f of fs.readdirSync(scriptsDir).filter((f) => f.endsWith(".js"))) {
  const src = fs.readFileSync(path.join(scriptsDir, f), "utf8");
  // Existing bundled scripts are only scanned for name collisions; a few
  // legacy headers are not strict JSON, so don't fail on those.
  let meta = null;
  try {
    const m = src.match(/\/\*\*([\s\S]*?)\*\*\//);
    if (m) meta = JSON.parse(m[1]);
  } catch (e) { /* legacy header, ignore */ }
  if (meta && meta.name) {
    if (existingNames.has(meta.name) &&
        (packFiles.includes(f) || packFiles.includes(existingNames.get(meta.name)))) {
      fail(f + ': duplicate script name "' + meta.name + '" also in ' + existingNames.get(meta.name));
    }
    if (!existingNames.has(meta.name)) existingNames.set(meta.name, f);
  }
}

if (!fs.existsSync(iconsDir)) {
  console.error("Icons dir not found: " + iconsDir);
  process.exit(1);
}
const iconNames = new Set(
  fs.readdirSync(iconsDir)
        .filter((d) => d.endsWith(".imageset"))
        .map((d) => d.replace(/^icons8-/, "").replace(/\.imageset$/, ""))
);

for (const file of packFiles) {
  checks++;
  const full = path.join(scriptsDir, file);
  if (!fs.existsSync(full)) {
    fail(file + ": file does not exist");
    continue;
  }
  const meta = parseMetadata(file, fs.readFileSync(full, "utf8"));
  if (!meta) continue;
  for (const field of ["api", "name", "description", "author", "icon", "tags"]) {
    if (meta[field] === undefined || meta[field] === "") {
      fail(file + ": metadata missing field " + field);
    }
  }
  if (meta.icon && !iconNames.has(meta.icon)) {
    fail(file + ': icon "' + meta.icon + '" not in Assets.xcassets/Icons');
  }
}

// ---- behavior checks -----------------------------------------------------
for (const c of cases) {
  checks++;
  let result;
  try {
    result = runScript(c.file, c.input);
  } catch (e) {
    fail(c.file + " threw on input " + JSON.stringify(c.input) + ": " + e.message);
    continue;
  }
  if (c.error) {
    if (!result.errors.length) {
      fail(c.file + " expected postError on input " + JSON.stringify(c.input) +
           ", got output " + JSON.stringify(result.text));
    } else if (result.text !== c.input) {
      fail(c.file + " changed text despite postError on input " + JSON.stringify(c.input) +
           " -> " + JSON.stringify(result.text));
    }
  } else if (result.errors.length) {
    fail(c.file + " postError on input " + JSON.stringify(c.input) + ": " + result.errors.join("; "));
  } else if (result.text !== c.expected) {
    fail(
      c.file + " input " + JSON.stringify(c.input) +
      "\n  expected " + JSON.stringify(c.expected) +
      "\n  got      " + JSON.stringify(result.text)
    );
  }
}

console.log(
  packFiles.length + " scripts, " + cases.length + " cases, " +
  checks + " checks, " + failures + " failures"
);
process.exit(failures ? 1 : 0);
