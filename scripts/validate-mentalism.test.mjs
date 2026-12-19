import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  computeDayOfWeek,
  evaluateSprintGate,
  generateSprintDeck,
  getPalaceReviewStatus,
} from "../src/lib/mentalismForge.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const VALID_ENTITY_TYPES = new Set([
  "Signal/Indicator",
  "Internal State/Driver",
  "Cognitive Mechanism",
  "Tactical Lever",
  "Failure Mode",
]);

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(REPO_ROOT, relPath), "utf8"));
}

function validateFourInvariants(modulesMap, glossaryMap) {
  const errors = [];
  const glossaryIds = new Set(Object.keys(glossaryMap || {}));

  for (const [modId, mod] of Object.entries(modulesMap || {})) {
    const p1 = mod.pass1;
    const p2 = mod.pass2;
    if (!p1 || !p2) {
      errors.push(`${modId}: Missing pass1 or pass2 payload.`);
      continue;
    }

    // 1. L2 Hook Resolution
    const combinedMd = `${p1.mentalModel?.proseMarkdown || ""}\n${p1.granularMechanics?.causalChainsMarkdown || ""}`;
    const l2Inline = new Set([...combinedMd.matchAll(/\[L2-HOOK:([^\]]+)\]/g)].map((m) => m[1]));
    const l2Keys = new Set(Object.keys(p2.calibrationLabs || {}));
    for (const h of l2Inline) {
      if (!l2Keys.has(h)) errors.push(`${modId}: Unresolved inline L2 hook ${h}`);
    }

    // 2. L3 Epistemic Guardrail
    const l3Keys = new Set(Object.keys(p2.epistemicDrawers || {}));
    for (const claim of p1.epistemicAudit?.gradedClaims || []) {
      if ((claim.tier === "T2" || claim.tier === "T3") && !claim.linkedL3HookId) {
        errors.push(`${modId}: ${claim.tier} claim ${claim.id} missing linkedL3HookId`);
      }
      if (claim.linkedL3HookId && !l3Keys.has(claim.linkedL3HookId)) {
        errors.push(`${modId}: Missing L3 drawer ${claim.linkedL3HookId}`);
      }
    }

    // 3. Glossary Integrity
    const refs = new Set([
      ...(p1.canonicalTermIds || []),
      ...(p1.dependencies?.forwardLinks || []).map((f) => f.termId),
      ...(p1.appSeed?.fieldCalibrationDrill?.targetSkillTermIds || []),
      ...(p1.crossTextReconciliation?.synonymResolutions || []).map((s) => s.canonicalTermId),
    ]);
    for (const r of refs) {
      if (!glossaryIds.has(r)) errors.push(`${modId}: Missing glossary slug '${r}'`);
    }

    // 4. Layer 1 Patch Merge Verification
    for (const patch of p2.layer1Audit?.causalGapPatches || []) {
      if (patch.status !== "merged") {
        errors.push(`${modId}: Unmerged Layer 1 patch ${patch.id}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

describe("Wing 3 Cognitive Mentalism & Linguistics", () => {
  const mentalism = readJson("src/data/mentalism.json");
  const tiers = [1, 2, 3, 4, 5, 6].map((n) => readJson(`src/data/tier${n}.json`));

  it("passes all 4 curriculum invariants across M01–M12 and CM00–CM12 combined", () => {
    const mergedGlossary = {};
    const mergedModules = {};
    for (const b of [...tiers, mentalism]) {
      Object.assign(mergedGlossary, b.masterGlossary || {});
      Object.assign(mergedModules, b.modules || {});
    }
    const result = validateFourInvariants(mergedModules, mergedGlossary);
    assert.deepEqual(result.errors, []);
    assert.equal(result.valid, true);
    assert.equal(Object.keys(mentalism.modules).length, 13);
  });

  it("contains all 42 Wing 3 glossary terms mapped to valid ENTITY_STYLES types", () => {
    const entries = Object.values(mentalism.masterGlossary);
    assert.equal(entries.length, 42);
    for (const entry of entries) {
      assert.ok(
        VALID_ENTITY_TYPES.has(entry.entityType),
        `Invalid entityType "${entry.entityType}" on "${entry.id}"`
      );
      assert.ok(entry.canonicalTerm && entry.definition);
      assert.ok(entry.dojoRoute?.href && entry.dojoRoute?.label);
    }
  });

  it("includes surgical manifest patches (CM08, CM09, CM10) and Synthesis Gates (CM04, CM08, CM12)", () => {
    assert.match(mentalism.modules.CM08.pass1.mentalModel.proseMarkdown, /Ideomotor Telemetry/i);
    assert.ok(mentalism.modules.CM08.pass1.canonicalTermIds.includes("ideomotor-telemetry"));

    assert.match(mentalism.modules.CM09.pass1.mentalModel.proseMarkdown, /Sensory System Overlapping/i);
    assert.ok(mentalism.modules.CM09.pass1.canonicalTermIds.includes("sensory-system-overlapping"));

    assert.match(mentalism.modules.CM10.pass1.mentalModel.proseMarkdown, /The Quotes Pattern/i);
    assert.ok(mentalism.modules.CM10.pass1.canonicalTermIds.includes("quotes-pattern"));

    assert.ok(mentalism.modules.CM04.synthesisGate?.prompt);
    assert.ok(mentalism.modules.CM08.synthesisGate?.prompt);
    assert.ok(mentalism.modules.CM12.synthesisGate?.prompt);
  });

  it("has all 13 custom stage backgrounds on disk and zero beneath-the-mask references", () => {
    for (let i = 0; i <= 12; i++) {
      const id = `CM${String(i).padStart(2, "0")}`;
      const imgPath = path.join(REPO_ROOT, "public/assets/mentalism/stages", `${id}_bg.jpg`);
      assert.ok(fs.existsSync(imgPath), `Missing stage background: ${imgPath}`);
      assert.equal(mentalism.modules[id].stageBg, `/assets/mentalism/stages/${id}_bg.jpg`);
    }

    const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg/i;
    const rawJson = JSON.stringify(mentalism);
    assert.equal(forbidden.test(rawJson), false, "Found forbidden beneath-the-mask ref in mentalism.json");

    const compDir = path.join(REPO_ROOT, "src/components/mentalism");
    for (const file of fs.readdirSync(compDir)) {
      const text = fs.readFileSync(path.join(compDir, file), "utf8");
      assert.equal(
        forbidden.test(text),
        false,
        `Found forbidden beneath-the-mask ref in ${file}`
      );
    }
  });
});

describe("Wing 3 Cognitive Forge math & memory helpers", () => {
  it("computes historical Doomsday day-of-week accurately", () => {
    assert.equal(computeDayOfWeek(1969, 7, 20), "Sunday");
    assert.equal(computeDayOfWeek(2000, 1, 1), "Saturday");
    assert.equal(computeDayOfWeek(2026, 12, 18), "Friday");
    assert.equal(computeDayOfWeek(1900, 1, 1), "Monday");
    assert.equal(computeDayOfWeek(2024, 2, 29), "Thursday");
  });

  it("generates exact 75/25 frontier/anti-decay decks for Tiers 2–5", () => {
    for (const tier of [2, 3, 4, 5]) {
      const deck = generateSprintDeck(tier, 20);
      assert.equal(deck.length, 20);
      const reviewCount = deck.filter((p) => p.isReview).length;
      const frontierCount = deck.filter((p) => !p.isReview).length;
      assert.equal(reviewCount, 5);
      assert.equal(frontierCount, 15);
    }
    const t1 = generateSprintDeck(1, 20);
    assert.equal(t1.length, 20);
    assert.equal(t1.filter((p) => p.isReview).length, 0);
  });

  it("evaluates fluency gate thresholds accurately", () => {
    assert.equal(evaluateSprintGate(1, 95, 3200).passed, true);
    assert.equal(evaluateSprintGate(1, 90, 3200).passed, false);
    assert.equal(evaluateSprintGate(1, 95, 3600).passed, false);
    assert.equal(evaluateSprintGate(5, 85, 12000).passed, true);
    assert.equal(evaluateSprintGate(5, 80, 1000).passed, false);
  });

  it("computes Rule-of-Five spacing due status accurately", () => {
    const now = Date.parse("2026-12-18T12:00:00Z");
    const fresh = getPalaceReviewStatus({ reviews: [false, false, false, false, false] }, now);
    assert.equal(fresh.due, true);
    assert.equal(fresh.nextIndex, 0);

    const waiting = getPalaceReviewStatus(
      { reviews: [true, false, false, false, false], lastReviewedAt: "2026-12-18T06:00:00Z" },
      now
    );
    assert.equal(waiting.due, false);
    assert.equal(waiting.nextIndex, 1);

    const due24h = getPalaceReviewStatus(
      { reviews: [true, false, false, false, false], lastReviewedAt: "2026-12-17T06:00:00Z" },
      now
    );
    assert.equal(due24h.due, true);
    assert.equal(due24h.nextIndex, 1);

    const complete = getPalaceReviewStatus(
      { reviews: [true, true, true, true, true], lastReviewedAt: "2026-12-01T00:00:00Z" },
      now
    );
    assert.equal(complete.completedCount, 5);
    assert.equal(complete.due, false);
  });
});
