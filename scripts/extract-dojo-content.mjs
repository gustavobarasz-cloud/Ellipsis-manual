#!/usr/bin/env node
/**
 * Losslessly extracts:
 * 1. White Belt v4.2 Gold Master (public/dojo/white-belt.html) -> src/data/dojo/whiteBelt.json
 * 2. Sanctuary v4.4 (from communication_dojo_complete_v4_4.zip) -> src/data/sanctuary.json
 * 3. Blue v4.4 & Brown v4.3 -> public/dojo/blue-belt.html & public/dojo/brown-belt.html
 * 4. Black v4.3 -> docs/phase2-sources/black_belt_manual_v4_3.html (preserving live Black v3)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const WHITE_HTML_PATH = path.join(ROOT, "public/dojo/white-belt.html");
const ZIP_PATH = path.join(ROOT, "communication_dojo_complete_v4_4.zip");

function readZipEntry(zipPath, entryName) {
  return execFileSync(
    "python3",
    [
      "-c",
      "import sys, zipfile; z=zipfile.ZipFile(sys.argv[1]); sys.stdout.buffer.write(z.read(sys.argv[2]))",
      zipPath,
      entryName,
    ],
    { maxBuffer: 20 * 1024 * 1024 }
  ).toString("utf8");
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`Extraction assertion failed: ${msg}`);
  }
}

// 1. Extract White Belt
console.log("Extracting White Belt from", WHITE_HTML_PATH);
const whiteHtml = fs.readFileSync(WHITE_HTML_PATH, "utf8");

const origMatch = whiteHtml.match(
  /<script[^>]*id=["']orig-white-data["'][^>]*>([\s\S]*?)<\/script>/
);
assert(origMatch, "Missing <script id='orig-white-data'> in white-belt.html");
const orig = JSON.parse(origMatch[1]);

const scriptBlocks = [...whiteHtml.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g)];
const mainScript = scriptBlocks[scriptBlocks.length - 1][1];

const startIdx = mainScript.indexOf("const WEEKS = {");
const endIdx = mainScript.indexOf("/* ================= RENDERING ================= */");
assert(startIdx !== -1 && endIdx !== -1 && endIdx > startIdx, "Failed to locate WEEKS..SPARRING_SCENARIOS slice");

const dataChunk = mainScript.slice(startIdx, endIdx);
const sandbox = {};
// Convert top-level const declarations to var inside vm so properties attach to sandbox
const runnable = dataChunk.replace(/^const\s+/gm, "var ") + "\n;({ WEEKS, W1_PUSHES, W1_FEELINGS, SIMON_CODEX, TRIAGE_DECK, DIALECT_SCRIPTS, SPARRING_SCENARIOS });";
const extractedVars = vm.runInNewContext(runnable, sandbox);

// Also extract White v4.4 Sanctuary pairing metadata if present
const white44Html = readZipEntry(ZIP_PATH, "white_belt_manual_v4_4.html");
const hasSanctuaryCrossLink = white44Html.includes("S1.1");

const whiteBeltData = {
  version: "4.2-gold-master+v4.4-links",
  extractedAt: new Date().toISOString(),
  hasSanctuaryCrossLink,
  orig,
  weeks: extractedVars.WEEKS,
  w1Pushes: extractedVars.W1_PUSHES,
  w1Feelings: extractedVars.W1_FEELINGS,
  simonCodex: extractedVars.SIMON_CODEX,
  triageDeck: extractedVars.TRIAGE_DECK,
  dialectScripts: extractedVars.DIALECT_SCRIPTS,
  sparringScenarios: extractedVars.SPARRING_SCENARIOS,
};

// Verify White Belt assertions
const weekKeys = Object.keys(whiteBeltData.weeks);
assert(weekKeys.length === 6 && weekKeys.join(",") === "W1,W2,W3,W4,W5,W6", `Expected W1..W6, got ${weekKeys.join(",")}`);
let totalParts = 0;
let totalRungs = 0;
for (const wk of weekKeys) {
  const parts = whiteBeltData.orig.modules?.[wk]?.deepened?.parts || [];
  totalParts += parts.length;
  for (const p of parts) {
    const stepsBlock = (p.prompts || []).find((b) => b.t === "steps");
    const items = stepsBlock?.items || [];
    assert(items.length === 9, `Expected 9 rungs in ${wk} part ${p.n}, got ${items.length}`);
    totalRungs += items.length;
  }
}
assert(totalParts === 18, `Expected 18 parts, got ${totalParts}`);
assert(totalRungs === 162, `Expected 162 rungs, got ${totalRungs}`);
assert(whiteBeltData.simonCodex.length > 0, "Expected simonCodex > 0");
assert(whiteBeltData.triageDeck.length > 0, "Expected triageDeck > 0");
assert(Object.keys(whiteBeltData.dialectScripts).length > 0, "Expected dialectScripts > 0");
assert(
  whiteBeltData.sparringScenarios.office?.pushes?.length === 3 &&
    whiteBeltData.sparringScenarios.personal?.pushes?.length === 3,
  "Expected 3 sparring pushes each for office and personal"
);

fs.mkdirSync(path.join(ROOT, "src/data/dojo"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "src/data/dojo/whiteBelt.json"),
  JSON.stringify(whiteBeltData, null, 2)
);
console.log(
  `✓ whiteBelt.json written (${weekKeys.length} weeks, ${totalParts} parts, ${totalRungs} rungs, ${whiteBeltData.simonCodex.length} Simon Codex, ${whiteBeltData.triageDeck.length} Triage items)`
);

// 2. Extract Sanctuary v4.4
console.log("Extracting Sanctuary v4.4 from zip...");
const sanctuaryHtml = readZipEntry(ZIP_PATH, "sanctuary_manual_v4_4.html");
const sancMatch = sanctuaryHtml.match(
  /<script[^>]*id=["']sanctuary-data["'][^>]*>([\s\S]*?)<\/script>/
);
assert(sancMatch, "Missing <script id='sanctuary-data'> in sanctuary_manual_v4_4.html");
const sanctuaryRaw = JSON.parse(sancMatch[1]);

const sanctuaryData = {
  version: "4.4",
  extractedAt: new Date().toISOString(),
  pocketQuestion: "Am I here, and are they?",
  meta: orig.sanctuaryMeta || null,
  layer1Orig: orig.sanctuaryLayer1 || null,
  cautions: sanctuaryRaw.cautions || [],
  layers: sanctuaryRaw.layers || [],
};

assert(sanctuaryData.cautions.length === 7, `Expected 7 cautions, got ${sanctuaryData.cautions.length}`);
assert(sanctuaryData.layers.length === 4, `Expected 4 layers, got ${sanctuaryData.layers.length}`);
const totalSancModules = sanctuaryData.layers.reduce((sum, l) => sum + (l.modules?.length || 0), 0);
assert(totalSancModules === 13, `Expected 13 sanctuary modules, got ${totalSancModules}`);

fs.writeFileSync(
  path.join(ROOT, "src/data/sanctuary.json"),
  JSON.stringify(sanctuaryData, null, 2)
);
console.log(
  `✓ sanctuary.json written (${sanctuaryData.cautions.length} cautions, ${sanctuaryData.layers.length} layers, ${totalSancModules} modules)`
);

// 3. Upgrade Blue & Brown in public/dojo/, preserve Black v3 + archive Black v4.3
console.log("Updating Blue v4.4, Brown v4.3, and archiving Black v4.3...");
const blue44 = readZipEntry(ZIP_PATH, "blue_belt_manual_v4_4.html");
const brown43 = readZipEntry(ZIP_PATH, "brown_belt_manual_v4_3.html");
const black43 = readZipEntry(ZIP_PATH, "black_belt_manual_v4_3.html");

fs.writeFileSync(path.join(ROOT, "public/dojo/blue-belt.html"), blue44, "utf8");
fs.writeFileSync(path.join(ROOT, "public/dojo/brown-belt.html"), brown43, "utf8");
fs.mkdirSync(path.join(ROOT, "docs/phase2-sources"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "docs/phase2-sources/black_belt_manual_v4_3.html"), black43, "utf8");

// Verify live Black v3 is still intact with rungs
const liveBlack = fs.readFileSync(path.join(ROOT, "public/dojo/black-belt.html"), "utf8");
assert(liveBlack.includes("Communication Dojo — Black Belt Field Manual v3"), "Black Belt v3 preservation check failed!");
console.log("✓ Blue v4.4 & Brown v4.3 upgraded; Black v3 preserved; Black v4.3 archived to docs/phase2-sources/");
