import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  NAMES_FACES_DECK,
  SKILL_LABELS,
  computeDayOfWeek,
  evaluateSprintGate,
  generateBlitzProblem,
  generateBossDeck,
  generateFlashAnzanStream,
  generateSpeedCards,
  generateSpeedNumbers,
  generateSpeedWords,
  generateSprintDeck,
  generateTargetedDeck,
  generateTierProblem,
  getMajorHint,
  getPalaceReviewStatus,
} from "../src/lib/mentalismForge.js";
import {
  computeRetrievability,
  getDueLociQueue,
  getRoomRetrievabilitySummary,
  reviewLocusFSRS,
} from "../src/lib/mentalismFSRS.js";
import {
  ACHIEVEMENT_SEALS,
  BOSS_ENCOUNTERS,
  MENTALISM_SEALS,
  SALON_SEALS,
  applyGameAction,
  evaluateUnlockedSeals,
  getComboMultiplier,
  getRankProgress,
} from "../src/lib/mentalismGame.js";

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

    const combinedMd = `${p1.mentalModel?.proseMarkdown || ""}\n${p1.granularMechanics?.causalChainsMarkdown || ""}`;
    const l2Inline = new Set([...combinedMd.matchAll(/\[L2-HOOK:([^\]]+)\]/g)].map((m) => m[1]));
    const l2Keys = new Set(Object.keys(p2.calibrationLabs || {}));
    for (const h of l2Inline) {
      if (!l2Keys.has(h)) errors.push(`${modId}: Unresolved inline L2 hook ${h}`);
    }

    const l3Keys = new Set(Object.keys(p2.epistemicDrawers || {}));
    for (const claim of p1.epistemicAudit?.gradedClaims || []) {
      if ((claim.tier === "T2" || claim.tier === "T3") && !claim.linkedL3HookId) {
        errors.push(`${modId}: ${claim.tier} claim ${claim.id} missing linkedL3HookId`);
      }
      if (claim.linkedL3HookId && !l3Keys.has(claim.linkedL3HookId)) {
        errors.push(`${modId}: Missing L3 drawer ${claim.linkedL3HookId}`);
      }
    }

    const refs = new Set([
      ...(p1.canonicalTermIds || []),
      ...(p1.dependencies?.forwardLinks || []).map((f) => f.termId),
      ...(p1.appSeed?.fieldCalibrationDrill?.targetSkillTermIds || []),
      ...(p1.crossTextReconciliation?.synonymResolutions || []).map((s) => s.canonicalTermId),
    ]);
    for (const r of refs) {
      if (!glossaryIds.has(r)) errors.push(`${modId}: Missing glossary slug '${r}'`);
    }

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
      assert.ok(VALID_ENTITY_TYPES.has(entry.entityType));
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

  it("has all 13 custom stage backgrounds on disk and zero beneath-the-mask references across Wing 3 & prompt guide", () => {
    for (let i = 0; i <= 12; i++) {
      const id = `CM${String(i).padStart(2, "0")}`;
      const imgPath = path.join(REPO_ROOT, "public/assets/mentalism-stages", `${id}_bg.jpg`);
      assert.ok(fs.existsSync(imgPath), `Missing stage background: ${imgPath}`);
      const fd = fs.openSync(imgPath, "r");
      try {
        const buf = Buffer.alloc(3);
        fs.readSync(fd, buf, 0, 3, 0);
        assert.deepEqual([...buf], [0xff, 0xd8, 0xff], `Not JPEG: ${imgPath}`);
      } finally {
        fs.closeSync(fd);
      }
      const expected = `/assets/mentalism-stages/${id}_bg.jpg`;
      assert.equal(mentalism.modules[id].stageAssets?.bg, expected);
      assert.equal(mentalism.modules[id].stageAssets?.fg, undefined);
      assert.equal(mentalism.modules[id].stageBg, expected);
    }

    const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg/i;
    assert.equal(forbidden.test(JSON.stringify(mentalism)), false);

    const compDir = path.join(REPO_ROOT, "src/components/mentalism");
    for (const file of fs.readdirSync(compDir)) {
      const text = fs.readFileSync(path.join(compDir, file), "utf8");
      assert.equal(forbidden.test(text), false, `Forbidden ref in ${file}`);
    }

    for (const rel of [
      "src/lib/mentalismForge.js",
      "src/lib/mentalismFSRS.js",
      "src/lib/mentalismGame.js",
      "src/lib/forgeAudio.js",
      "docs/GEMINI_ART_AUDIO_PROMPT_GUIDE.md",
    ]) {
      const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
      assert.equal(forbidden.test(text), false, `Forbidden ref in ${rel}`);
    }
  });

  it("has all 3 boss JPEGs, 12 seal PNGs, and 24 portrait JPEGs on disk with valid format headers", () => {
    const readHead = (relWebPath) => {
      const fullPath = path.join(REPO_ROOT, "public", relWebPath.replace(/^\//, ""));
      assert.ok(fs.existsSync(fullPath), `Missing asset: ${fullPath}`);
      const fd = fs.openSync(fullPath, "r");
      try {
        const buf = Buffer.alloc(8);
        fs.readSync(fd, buf, 0, 8, 0);
        return buf;
      } finally {
        fs.closeSync(fd);
      }
    };

    assert.equal(BOSS_ENCOUNTERS.length, 3);
    for (const boss of BOSS_ENCOUNTERS) {
      const head = readHead(boss.backdropPath);
      assert.deepEqual([...head.subarray(0, 3)], [0xff, 0xd8, 0xff], `Not JPEG: ${boss.backdropPath}`);
    }

    assert.equal(MENTALISM_SEALS.length, 12);
    for (const seal of MENTALISM_SEALS) {
      const head = readHead(seal.imagePath);
      assert.deepEqual([...head.subarray(0, 4)], [0x89, 0x50, 0x4e, 0x47], `Not PNG: ${seal.imagePath}`);
    }

    assert.equal(NAMES_FACES_DECK.length, 24);
    for (const card of NAMES_FACES_DECK) {
      const head = readHead(card.portraitPath);
      assert.deepEqual([...head.subarray(0, 3)], [0xff, 0xd8, 0xff], `Not JPEG: ${card.portraitPath}`);
    }
  });

  it("contains zero raw LaTeX delimiters or commands in mentalism.json", () => {
    const serialized = JSON.stringify(mentalism);
    const rawLatexTokens = [
      "$$",
      "\\text{",
      "\\quad",
      "\\rightarrow",
      "\\times",
      "\\approx",
      "\\%",
    ];
    for (const tok of rawLatexTokens) {
      assert.equal(
        serialized.includes(tok),
        false,
        `Found raw LaTeX token "${tok}" in src/data/mentalism.json`
      );
    }
    const mathDollarRx = /\$[^$\n"]*(?:\\\\|\^)[^$\n"]*\$/;
    assert.equal(
      mathDollarRx.test(serialized),
      false,
      "Found raw LaTeX math $...$ expression in src/data/mentalism.json"
    );
  });
});

describe("Wing 3 FSRS spaced-retrieval engine", () => {
  it("computes retrievability decay, rating transitions, and due queue ordering", () => {
    const t0 = Date.parse("2026-12-01T12:00:00Z");
    const firstInstant = reviewLocusFSRS(null, 4, t0);
    assert.equal(firstInstant.stabilityDays, 6);
    assert.equal(firstInstant.reps, 1);
    assert.equal(computeRetrievability(firstInstant, t0), 1);

    const later = t0 + 6 * 24 * 60 * 60 * 1000;
    const rAfter6d = computeRetrievability(firstInstant, later);
    assert.ok(rAfter6d > 0.85 && rAfter6d < 0.95);

    const lapsed = reviewLocusFSRS(firstInstant, 1, later);
    assert.equal(lapsed.stabilityDays, 0.5);
    assert.equal(lapsed.lapses, 1);

    const secondSolid = reviewLocusFSRS(firstInstant, 3, later);
    assert.ok(secondSolid.stabilityDays > firstInstant.stabilityDays);

    const loci = [{ id: "CM00-L1" }, { id: "CM00-L2" }, { id: "CM00-L3" }];
    const map = { "CM00-L1": lapsed, "CM00-L2": secondSolid };
    const due = getDueLociQueue(loci, map, later + 1000 * 60 * 60 * 24);
    assert.equal(due.overdueCount, 1);
    assert.equal(due.unreviewedCount, 1);
    assert.equal(due.queue[0].id, "CM00-L1");

    const sum = getRoomRetrievabilitySummary(loci, map, later + 1000 * 60 * 60 * 24);
    assert.equal(sum.reviewedCount, 2);
    assert.equal(sum.status, "overdue");
  });
});

describe("Wing 3 Game-Engine progression & seals", () => {
  it("computes ranks, combos, daily quest bonuses, and streak shield consumption", () => {
    assert.equal(getRankProgress(0).rank.level, 1);
    assert.equal(getRankProgress(10500).rank.level, 8);
    assert.equal(getComboMultiplier(0), 1);
    assert.equal(getComboMultiplier(3), 1.5);
    assert.equal(getComboMultiplier(6), 2);
    assert.equal(getComboMultiplier(10), 3);
    assert.equal(getComboMultiplier(15), 5);

    const d1 = new Date("2026-12-18T12:00:00Z");
    let res = applyGameAction(null, { xpGain: 50, questId: "palace", now: d1 });
    assert.equal(res.nextGame.dailyStreak, 1);
    assert.equal(res.nextGame.xp, 170); // 50 + 120 quest reward

    res = applyGameAction(res.nextGame, { questId: "math", now: d1 });
    res = applyGameAction(res.nextGame, { questId: "transfer", now: d1 });
    assert.equal(res.bonusTriggered, true);
    assert.equal(res.nextGame.streakShields, 2); // started with 1 + 1 bonus

    // Skip 1 full day (gap === 2) -> streak shield protects streak
    const d3 = new Date("2026-12-20T12:00:00Z");
    const afterGap = applyGameAction(res.nextGame, { xpGain: 25, now: d3 });
    assert.equal(afterGap.nextGame.dailyStreak, 2);
    assert.equal(afterGap.nextGame.streakShields, 1);
  });

  it("evaluates all 25 Mastery Seal predicates cleanly (12 Mentalism + 13 Salon)", () => {
    assert.equal(MENTALISM_SEALS.length, 12);
    assert.equal(SALON_SEALS.length, 13);
    assert.equal(ACHIEVEMENT_SEALS.length, 25);
    const empty = evaluateUnlockedSeals({});
    assert.deepEqual(empty, []);

    const salonClearedRooms = Object.fromEntries(
      [
        "pd03-siren",
        "pd04-rake",
        "pd05-ideal-lover",
        "wing1-hearth-mixer",
        "pd06-dandy",
        "pd07-coquette",
        "pd08-star",
        "wing2-gallery-mixer",
        "pd09-natural",
        "pd10-charmer",
        "pd11-charismatic",
        "wing3-courtyard-mixer",
      ].map((id) => [id, { standard: true }])
    );
    salonClearedRooms["pd12-gala"] = { standard: true, sovereign: true };

    const full = evaluateUnlockedSeals({
      mathForge: { bestByTier: { 1: { gatePassed: true }, 2: { gatePassed: true }, 4: { gatePassed: true }, 5: { gatePassed: true } } },
      flashAnzanBests: [{ digits: 2, count: 6, correct: true }],
      paoTable: Object.fromEntries(Array.from({ length: 50 }, (_, i) => [String(i).padStart(2, "0"), { person: "P" }])),
      recalledLoci: Object.fromEntries(Array.from({ length: 13 }, (_, i) => [`CM${String(i).padStart(2, "0")}-L1`, true])),
      speedDrills: { names: { bestScore: 10 } },
      paoBridgeBest: { maxDigits: 6, perfectRuns: 1 },
      personalPalaces: [{ id: "p1", loci: [{}, {}, {}, {}, {}] }],
      bossClears: { clockmaker: { bestHearts: 2 } },
      salon: { clearedRooms: salonClearedRooms },
    });
    assert.equal(full.length, 25);
    assert.ok(full.includes("salon-siren-seal"));
    assert.ok(full.includes("salon-courtyard-wing-seal"));
    assert.ok(full.includes("salon-sovereign-seal"));
  });
});

describe("Wing 3 Cognitive Forge v2 math & memory helpers", () => {
  it("computes historical Doomsday day-of-week accurately", () => {
    assert.equal(computeDayOfWeek(1969, 7, 20), "Sunday");
    assert.equal(computeDayOfWeek(2000, 1, 1), "Saturday");
    assert.equal(computeDayOfWeek(2026, 12, 18), "Friday");
    assert.equal(computeDayOfWeek(1900, 1, 1), "Monday");
    assert.equal(computeDayOfWeek(2024, 2, 29), "Thursday");
  });

  it("includes skillTag and guided steps on Tiers 1–4 and supports targeted decks", () => {
    for (const tier of [1, 2, 3, 4]) {
      const p = generateTierProblem(tier);
      assert.ok(SKILL_LABELS[p.skillTag], `Missing SKILL_LABELS for ${p.skillTag}`);
      assert.ok(Array.isArray(p.steps) && p.steps.length >= 2);
    }
    const targeted = generateTargetedDeck(["sub-3d", "square-2d"], 10);
    assert.equal(targeted.length, 10);
    assert.ok(targeted.every((p) => p.isReview));
  });

  it("generates exact Flash Anzan streams and accurate Blitz modes (including Cube Roots)", () => {
    const stream = generateFlashAnzanStream({ digits: 2, count: 7, allowSubtract: true });
    const recomputed = stream.numbers.reduce((a, b) => a + b, 0);
    assert.equal(stream.answer, String(recomputed));
    assert.equal(stream.steps.length, 7);

    for (const mode of ["complements", "percentages", "calendar", "cuberoot"]) {
      const bp = generateBlitzProblem(mode);
      assert.ok(bp.prompt && bp.answer);
      if (mode === "cuberoot") {
        const root = Number(bp.answer);
        const cube = Number(bp.prompt.replace(/[^\d]/g, ""));
        assert.equal(root * root * root, cube);
      }
    }
  });

  it("provides Major System hints, 24 Names cards, Speed drills, and 3 Boss Gauntlet decks", () => {
    assert.equal(getMajorHint("42"), "R · N");
    assert.equal(NAMES_FACES_DECK.length, 24);
    assert.ok(NAMES_FACES_DECK.every((c) => c.portraitPath.startsWith("/assets/mentalism/portraits/nf-")));
    assert.equal(generateSpeedNumbers(20).length, 20);
    assert.equal(generateSpeedWords(15).length, 15);
    assert.equal(generateSpeedCards(15).length, 15);

    for (const bossId of ["clockmaker", "oracle", "grand-mentalist"]) {
      const deck = generateBossDeck(bossId);
      assert.equal(deck.length, 9);
    }
  });

  it("generates exact 75/25 frontier/anti-decay decks, gates, and Rule-of-Five status", () => {
    for (const tier of [2, 3, 4, 5]) {
      const deck = generateSprintDeck(tier, 20);
      assert.equal(deck.filter((p) => p.isReview).length, 5);
      assert.equal(deck.filter((p) => !p.isReview).length, 15);
    }
    assert.equal(evaluateSprintGate(1, 95, 3200).passed, true);
    assert.equal(evaluateSprintGate(1, 95, 3600).passed, false);

    const now = Date.parse("2026-12-18T12:00:00Z");
    assert.equal(getPalaceReviewStatus({ reviews: [false, false, false, false, false] }, now).due, true);
    assert.equal(
      getPalaceReviewStatus({ reviews: [true, false, false, false, false], lastReviewedAt: "2026-12-18T06:00:00Z" }, now).due,
      false
    );
  });
});
