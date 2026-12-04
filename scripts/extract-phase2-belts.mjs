#!/usr/bin/env node
/**
 * Losslessly extracts Phase 2 Dojo Belts into canonical JSON files:
 * 1. public/dojo/blue-belt.html (v4.4) -> src/data/dojo/blueBelt.json (162 rungs)
 * 2. public/dojo/brown-belt.html (v4.3) -> src/data/dojo/brownBelt.json (162 rungs)
 * 3. public/dojo/black-belt.html (v3) + docs/phase2-sources/black_belt_manual_v4_3.html (v4.3)
 *    -> src/data/dojo/blackBelt.json (162 rungs + 20 Codex + 7 Seams + 5 Drop-the-Rope)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "src/data/dojo");

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`Phase 2 extraction assertion failed: ${msg}`);
  }
}

function sanitizeJsNewlines(code) {
  let out = "";
  let inStr = false;
  let q = "";
  let esc = false;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (inStr) {
      if (esc) {
        out += ch;
        esc = false;
      } else if (ch === "\\") {
        out += ch;
        esc = true;
      } else if (ch === q) {
        out += ch;
        inStr = false;
      } else if (ch === "\n") {
        out += "\\n";
      } else if (ch === "\r") {
        // strip CR inside strings
      } else {
        out += ch;
      }
    } else {
      if (ch === '"' || ch === "'") {
        inStr = true;
        q = ch;
      }
      out += ch;
    }
  }
  return out;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

// ============================================================================
// 1. BLUE BELT (v4.4)
// ============================================================================
console.log("Extracting Blue Belt (v4.4)...");
const blueHtml = fs.readFileSync(
  path.join(ROOT, "public/dojo/blue-belt.html"),
  "utf8"
);
const blueMatch = blueHtml.match(
  /<script[^>]*id=["']dojo-data["'][^>]*>([\s\S]*?)<\/script>/
);
assert(blueMatch, "Missing <script id='dojo-data'> in blue-belt.html");
const blueRaw = JSON.parse(blueMatch[1]);

const blueBeltData = {
  version: "4.4",
  extractedAt: new Date().toISOString(),
  meta: blueRaw.meta || null,
  beltMeta: blueRaw.beltMeta || null,
  blueIntro: blueRaw.blueIntro || null,
  capstone: blueRaw.capstone || null,
  dialects: blueRaw.dialects || {},
  drills: blueRaw.drills || {},
  hiddenNeeds: blueRaw.hiddenNeeds || [],
  hooksTool: blueRaw.hooksTool || null,
  gridCols: blueRaw.gridCols || [],
  gridUse: blueRaw.gridUse || "",
  gridFooter: blueRaw.gridFooter || "",
  gridStages: blueRaw.gridStages || [],
  labs: blueRaw.labs || {},
  weeks: blueRaw.weeks || [],
};

assert(blueBeltData.weeks.length === 6, `Blue weeks expected 6, got ${blueBeltData.weeks.length}`);
let blueParts = 0;
let blueRungs = 0;
for (const wk of blueBeltData.weeks) {
  const deepenedParts = wk.orig?.deepened?.parts || [];
  assert(
    deepenedParts.length === 3,
    `Blue ${wk.id} expected 3 deepened parts, got ${deepenedParts.length}`
  );
  blueParts += deepenedParts.length;
  for (const dp of deepenedParts) {
    const steps = (dp.prompts || []).find((b) => b.t === "steps");
    const items = steps?.items || [];
    assert(items.length === 9, `Blue ${wk.id} part ${dp.n} expected 9 rungs, got ${items.length}`);
    for (const r of items) {
      assert(r.name && r.md, `Empty rung in Blue ${wk.id} part ${dp.n}`);
    }
    blueRungs += items.length;
  }
}
assert(blueParts === 18, `Blue expected 18 parts, got ${blueParts}`);
assert(blueRungs === 162, `Blue expected 162 rungs, got ${blueRungs}`);

fs.writeFileSync(
  path.join(OUT_DIR, "blueBelt.json"),
  JSON.stringify(blueBeltData, null, 2)
);
console.log(`✓ blueBelt.json written (${blueBeltData.weeks.length} weeks, ${blueParts} parts, ${blueRungs} rungs)`);

// ============================================================================
// 2. BROWN BELT (v4.3)
// ============================================================================
console.log("Extracting Brown Belt (v4.3)...");
const brownHtml = fs.readFileSync(
  path.join(ROOT, "public/dojo/brown-belt.html"),
  "utf8"
);
const brownScripts = [...brownHtml.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g)].map(
  (m) => m[1]
);
assert(brownScripts.length >= 2, `Expected >= 2 scripts in brown-belt.html, got ${brownScripts.length}`);

const s0 = brownScripts[0];
const s0Start = s0.indexOf("const STORAGE_KEY");
const s0End = s0.indexOf("function defaultState");
assert(s0Start !== -1 && s0End > s0Start, "Failed to slice brown Script 0");
const s0Code = s0
  .slice(s0Start, s0End)
  .replace(/^(const|let)\s+/gm, "var ");
const brCtx0 = {};
vm.runInNewContext(s0Code, brCtx0);

const s1 = brownScripts[1];
const deepStart = s1.indexOf("window.DOJO_BROWN_DEEP");
const deepEnd = s1.indexOf("const RUNG_STORAGE_KEY");
const canonStart = s1.indexOf("window.DOJO_BROWN_CANON");
const canonEnd = s1.indexOf("function uEsc");
assert(deepStart !== -1 && deepEnd > deepStart, "Failed to slice DOJO_BROWN_DEEP");
assert(canonStart !== -1 && canonEnd > canonStart, "Failed to slice DOJO_BROWN_CANON");

const brCtx1 = { window: {} };
vm.runInNewContext(
  s1.slice(deepStart, deepEnd) + "\n" + s1.slice(canonStart, canonEnd),
  brCtx1
);

const DAY_META = [
  { key: "Monday", shortDay: "Mon", label: "Part 1 · Mon" },
  { key: "Tuesday", shortDay: "Tue", label: "Part 2 · Tue" },
  { key: "Wednesday", shortDay: "Wed", label: "Part 3 · Wed" },
];

const brownWeeks = (brCtx0.WEEKS || []).map((wk) => {
  const canon = brCtx1.window.DOJO_BROWN_CANON?.[wk.id] || {};
  const parts = DAY_META.map((dm, idx) => {
    const cPart = canon.parts?.[dm.key] || {};
    const deep = brCtx1.window.DOJO_BROWN_DEEP?.[`${wk.id}_${dm.key}`] || null;
    return {
      day: dm.key,
      shortDay: dm.shortDay,
      dayLabel: dm.label,
      partNumber: idx + 1,
      ...cPart,
      deep,
    };
  });

  return {
    ...wk,
    name: canon.name || wk.title,
    lead: canon.lead || wk.q,
    teaching: canon.teaching || [],
    drill: canon.drill || "",
    office: canon.office || "",
    personal: canon.personal || "",
    deliverable: canon.deliverable || null,
    connect: canon.connect || null,
    research: canon.research || null,
    parts,
  };
});

const brownBeltData = {
  version: "4.3",
  extractedAt: new Date().toISOString(),
  dialects: brCtx0.DIALECTS || [],
  dialectExamples: {
    Br1: brCtx0.DIALECT_BR1 || {},
    Br2: brCtx0.DIALECT_BR2 || {},
    Br5: brCtx0.DIALECT_BR5 || {},
    Br6: brCtx0.DIALECT_BR6 || {},
  },
  labs: {
    br2Scenarios: brCtx0.BR2_SCENARIOS || [],
    br3Words: brCtx0.BR3_WORDS || [],
    br5QDrill: brCtx0.BR5_QDRILL || [],
    br6RenoSim: brCtx0.BR6_RENO_SIM || [],
  },
  weeks: brownWeeks,
};

assert(brownBeltData.weeks.length === 6, `Brown weeks expected 6, got ${brownBeltData.weeks.length}`);
let brownParts = 0;
let brownRungs = 0;
for (const wk of brownBeltData.weeks) {
  assert(wk.parts.length === 3, `Brown ${wk.id} expected 3 parts`);
  brownParts += wk.parts.length;
  for (const p of wk.parts) {
    assert(p.deep, `Missing DOJO_BROWN_DEEP for ${wk.id} ${p.day}`);
    const rungs = p.rungs || [];
    assert(rungs.length === 9, `Brown ${wk.id} ${p.day} expected 9 rungs, got ${rungs.length}`);
    for (const r of rungs) {
      assert(r.name && r.md, `Empty rung in Brown ${wk.id} ${p.day}`);
    }
    brownRungs += rungs.length;
  }
}
assert(brownParts === 18, `Brown expected 18 parts, got ${brownParts}`);
assert(brownRungs === 162, `Brown expected 162 rungs, got ${brownRungs}`);

fs.writeFileSync(
  path.join(OUT_DIR, "brownBelt.json"),
  JSON.stringify(brownBeltData, null, 2)
);
console.log(`✓ brownBelt.json written (${brownBeltData.weeks.length} weeks, ${brownParts} parts, ${brownRungs} rungs)`);

// ============================================================================
// 3. BLACK BELT (v3 + v4.3 Merge)
// ============================================================================
console.log("Extracting Black Belt (v3 + v4.3 merge)...");
const bk3Html = fs.readFileSync(
  path.join(ROOT, "public/dojo/black-belt.html"),
  "utf8"
);
const bk3Match = bk3Html.match(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/);
assert(bk3Match, "Missing <script> in black-belt.html");
const bk3Script = bk3Match[1];
const bk3Start = bk3Script.indexOf("const STORAGE_KEY");
const bk3End = bk3Script.indexOf("let state =");
assert(bk3Start !== -1 && bk3End > bk3Start, "Failed to locate Black v3 slice");

const bk3Runnable = sanitizeJsNewlines(bk3Script.slice(bk3Start, bk3End)).replace(
  /^(const|let)\s+/gm,
  "var "
);
const bk3Ctx = {};
vm.runInNewContext(bk3Runnable, bk3Ctx);

const bk4Html = fs.readFileSync(
  path.join(ROOT, "docs/phase2-sources/black_belt_manual_v4_3.html"),
  "utf8"
);
const bk4Match = bk4Html.match(
  /<script[^>]*id=["']black-data["'][^>]*>([\s\S]*?)<\/script>/
);
assert(bk4Match, "Missing <script id='black-data'> in black_belt_manual_v4_3.html");
const bk4Raw = JSON.parse(bk4Match[1]);

const blackBeltData = {
  version: "3+4.3-merged",
  extractedAt: new Date().toISOString(),
  beltMeta: bk3Ctx.BELT_META || null,
  evidenceCols: bk3Ctx.EVIDENCE_COLS || [],
  dialectGuides: bk3Ctx.DIALECT_GUIDES || {},
  orientation: bk3Ctx.BELT_ORIENTATION || null,
  capstone: bk3Ctx.CAPSTONE_SPEC || null,
  sanctuaryL4Pairing: bk3Ctx.SANCTUARY_L4_PAIRING || null,
  weeks: bk3Ctx.WEEKS || [],
  initialCodex: bk3Ctx.INITIAL_CODEX || [],
  steeringScenarios: bk3Ctx.STEERING_SCENARIOS || [],
  gauntletCriteria: bk3Ctx.GAUNTLET_CRITERIA || [],
  seams: bk4Raw.seams || [],
  dropRope: bk4Raw.dropRope || [],
  gridStages: bk4Raw.gridStages || [],
  dialectsV4: bk4Raw.dialects || {},
};

assert(blackBeltData.weeks.length === 6, `Black weeks expected 6, got ${blackBeltData.weeks.length}`);
let blackParts = 0;
let blackRungs = 0;
for (const wk of blackBeltData.weeks) {
  assert(wk.parts?.length === 3, `Black ${wk.id} expected 3 parts`);
  blackParts += wk.parts.length;
  for (const p of wk.parts) {
    const rungs = p.rungs || [];
    assert(rungs.length === 9, `Black ${wk.id} part ${p.n} expected 9 rungs, got ${rungs.length}`);
    for (const r of rungs) {
      assert(typeof r === "string" && r.trim().length > 0, `Empty rung in Black ${wk.id}`);
    }
    blackRungs += rungs.length;
  }
}
assert(blackParts === 18, `Black expected 18 parts, got ${blackParts}`);
assert(blackRungs === 162, `Black expected 162 rungs, got ${blackRungs}`);
assert(blackBeltData.initialCodex.length === 20, `Expected 20 initialCodex, got ${blackBeltData.initialCodex.length}`);
assert(blackBeltData.steeringScenarios.length === 4, `Expected 4 steeringScenarios, got ${blackBeltData.steeringScenarios.length}`);
assert(blackBeltData.seams.length === 7, `Expected 7 seams, got ${blackBeltData.seams.length}`);
assert(blackBeltData.dropRope.length === 5, `Expected 5 dropRope, got ${blackBeltData.dropRope.length}`);

fs.writeFileSync(
  path.join(OUT_DIR, "blackBelt.json"),
  JSON.stringify(blackBeltData, null, 2)
);
console.log(
  `✓ blackBelt.json written (${blackBeltData.weeks.length} weeks, ${blackParts} parts, ${blackRungs} rungs, ${blackBeltData.initialCodex.length} Codex, ${blackBeltData.seams.length} Seams, ${blackBeltData.dropRope.length} Drop-Rope)`
);
