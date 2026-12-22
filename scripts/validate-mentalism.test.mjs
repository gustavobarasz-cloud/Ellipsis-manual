import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  NAMES_FACES_DECK,
  SKILL_LABELS,
  MAGIC_SQUARE_BASE_34,
  computeDayOfWeek,
  evaluateSprintGate,
  generateBlitzProblem,
  generateBossDeck,
  generateCalendarAnchorProblem,
  generateDefensiveAuditProblem,
  generateFlashAnzanStream,
  generateMagicSquareChallenge,
  generatePao3DigitSquareProblem,
  generateProblemBySkill,
  generateSpeedCards,
  generateSpeedNumbers,
  generateSpeedWords,
  generateSprintDeck,
  generateStrategySelectorProblem,
  generateTargetedDeck,
  generateTierProblem,
  getMajorHint,
  getPalaceReviewStatus,
  verifyMagicSquare,
} from "../src/lib/mentalismForge.js";
import {
  MATH_CURRICULUM_MODULES,
  METHOD_CHEAT_CARDS,
  VISUAL_MODEL_IDS,
} from "../src/data/mathCurriculum.js";
import { cleanTextForSpeech } from "../src/lib/speech/textSanitizer.js";
import { formatMathForSpeech } from "../src/lib/forgeAudio.js";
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

describe("Wing 3 Mental Math Curriculum (MM00–MM08) & Practice Labs", () => {
  const digitalRoot = (n) => {
    const v = Math.abs(Math.trunc(n));
    return v === 0 ? 0 : 1 + ((v - 1) % 9);
  };

  it("contains 9 valid modules (MM00–MM08) with zero raw LaTeX and zero forbidden refs", () => {
    assert.equal(MATH_CURRICULUM_MODULES.length, 9);
    const expectedIds = Array.from({ length: 9 }, (_, i) => `MM0${i}`);
    assert.deepEqual(
      MATH_CURRICULUM_MODULES.map((m) => m.id),
      expectedIds
    );

    const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg/i;
    const rawLatexTokens = ["$$", "\\text{", "\\quad", "\\rightarrow", "\\times", "\\approx", "\\%"];
    const serialized = JSON.stringify(MATH_CURRICULUM_MODULES);
    assert.equal(forbidden.test(serialized), false);
    for (const tok of rawLatexTokens) {
      assert.equal(serialized.includes(tok), false, `Found raw LaTeX token "${tok}" in mathCurriculum.js`);
    }

    for (const mod of MATH_CURRICULUM_MODULES) {
      assert.ok(mod.title && mod.subtitle && mod.mveRule && mod.feynmanPrompt);
      assert.ok(Array.isArray(mod.mentalModel) && mod.mentalModel.length >= 2);
      assert.ok(Array.isArray(mod.sections) && mod.sections.length >= 3);
      assert.ok(Array.isArray(mod.practiceLinks) && mod.practiceLinks.length >= 2);
      assert.equal(mod.microChecks.length, 3, `${mod.id} should have 3 microChecks`);
      for (const q of mod.microChecks) {
        assert.ok(q.options.includes(q.answer), `${mod.id} ${q.id} answer not in options`);
      }
    }

    const promptGuide = fs.readFileSync(
      path.join(REPO_ROOT, "docs/MATH_FORGE_GEMINI_ART_PROMPT_GUIDE.md"),
      "utf8"
    );
    assert.equal(forbidden.test(promptGuide), false, "Forbidden legacy ref in MATH_FORGE_GEMINI_ART_PROMPT_GUIDE.md");
  });

  it("maps every skillTag, blitz mode, flash-anzan, and lab mode in METHOD_CHEAT_CARDS", () => {
    const validIds = new Set(MATH_CURRICULUM_MODULES.map((m) => m.id));
    const requiredKeys = [
      ...Object.keys(SKILL_LABELS),
      "complements",
      "percentages",
      "calendar",
      "cuberoot",
      "shortcuts",
      "divdec",
      "squareroot",
      "estimation",
      "flash-anzan",
      "strategy",
      "defensive",
      "calendar-anchors",
      "magic-square",
      "pao-3d-square",
    ];
    for (const key of requiredKeys) {
      const card = METHOD_CHEAT_CARDS[key];
      assert.ok(card, `Missing METHOD_CHEAT_CARDS entry for "${key}"`);
      assert.ok(validIds.has(card.moduleId), `Invalid moduleId "${card.moduleId}" for "${key}"`);
      assert.ok(card.rule && card.example && card.trap && card.steps.length >= 2);
    }
  });

  it("generates mathematically exact mul-2x2 and all 8 blitz modes across 35 iterations each", () => {
    for (let i = 0; i < 35; i++) {
      const p = generateProblemBySkill("mul-2x2");
      const [a, b] = p.prompt.split("×").map((s) => Number(s.trim()));
      assert.equal(Number(p.answer), a * b, `mul-2x2 mismatch: ${p.prompt} != ${p.answer}`);
      assert.ok(Array.isArray(p.steps) && p.steps.length >= 2);
    }

    const modes = [
      "complements",
      "percentages",
      "calendar",
      "cuberoot",
      "shortcuts",
      "divdec",
      "squareroot",
      "estimation",
    ];
    for (const mode of modes) {
      for (let i = 0; i < 35; i++) {
        const bp = generateBlitzProblem(mode);
        assert.ok(bp.prompt && bp.answer && bp.explanation);
        if (bp.kind === "choice") {
          assert.ok(bp.options.includes(bp.answer), `${mode}: answer missing from options`);
          assert.equal(new Set(bp.options).size, bp.options.length, `${mode}: duplicate options`);
        }
        if (mode === "squareroot") {
          const root = Number(bp.answer);
          const rad = Number(bp.prompt.replace(/[^\d]/g, ""));
          assert.equal(root * root, rad);
        }
        if (mode === "cuberoot") {
          const root = Number(bp.answer);
          const cube = Number(bp.prompt.replace(/[^\d]/g, ""));
          assert.equal(root * root * root, cube);
        }
        if (mode === "shortcuts") {
          const clean = bp.prompt.replace(/,/g, "");
          if (clean.includes("×")) {
            const [x, y] = clean.split("×").map((s) => Number(s.trim()));
            assert.equal(Number(bp.answer), x * y, `shortcuts mismatch: ${bp.prompt}`);
          } else if (clean.includes("÷")) {
            const [x, y] = clean.split("÷").map((s) => Number(s.trim()));
            assert.equal(Number(bp.answer), x / y, `shortcuts mismatch: ${bp.prompt}`);
          } else if (clean.endsWith("²")) {
            const x = Number(clean.replace("²", "").trim());
            assert.equal(Number(bp.answer), x * x, `shortcuts mismatch: ${bp.prompt}`);
          }
        }
      }
    }
  });

  it("verifies invariants for all 5 Practice Lab generators", () => {
    // 1. Strategy Selector
    for (let i = 0; i < 40; i++) {
      const p = generateStrategySelectorProblem();
      assert.equal(Number(p.answer), p.a * p.b);
      assert.ok(p.strategyOptions.includes(p.correctStrategy));
      assert.equal(new Set(p.strategyOptions).size, 4);
    }

    // 2. Defensive Audit (unambiguous single-gate failure or exact)
    const seenVerdicts = new Set();
    for (let i = 0; i < 80; i++) {
      const d = generateDefensiveAuditProblem();
      seenVerdicts.add(d.verdict);
      assert.ok(d.options.includes(d.verdict));
      if (d.verdict === "Plausible (Passes All Checks)") {
        assert.equal(d.shownAnswer, d.exactAnswer);
      } else if (d.verdict === "Fails Last Digit") {
        assert.notEqual(Math.abs(d.shownAnswer) % 10, Math.abs(d.exactAnswer) % 10);
      } else if (d.verdict === "Fails Mod-9 (Casting Out Nines)") {
        assert.equal(Math.abs(d.shownAnswer) % 10, Math.abs(d.exactAnswer) % 10);
        assert.notEqual(digitalRoot(d.shownAnswer), digitalRoot(d.exactAnswer));
      } else if (d.verdict === "Fails Magnitude") {
        assert.equal(Math.abs(d.shownAnswer) % 10, Math.abs(d.exactAnswer) % 10);
        assert.equal(digitalRoot(d.shownAnswer), digitalRoot(d.exactAnswer));
        assert.ok(Math.abs(d.shownAnswer - d.exactAnswer) >= 900);
      }
    }
    assert.equal(seenVerdicts.size, 4);

    // 3. Calendar Anchors
    for (let i = 0; i < 30; i++) {
      const m = generateCalendarAnchorProblem("month");
      assert.ok(m.options.includes(m.answer));
      const y = generateCalendarAnchorProblem("year");
      assert.ok(y.options.includes(y.answer));
      const yearNum = Number(y.prompt.match(/\d{4}/)[0]);
      assert.equal(y.answer, computeDayOfWeek(yearNum, 4, 4));
    }

    // 4. Magic Square (Base-34 + every target 34..99)
    assert.equal(verifyMagicSquare(MAGIC_SQUARE_BASE_34, 34).valid, true);
    for (let target = 34; target <= 99; target++) {
      const ch = generateMagicSquareChallenge(target);
      const res = verifyMagicSquare(ch.solution, target);
      assert.equal(res.valid, true, `Magic square invalid for target=${target}`);
      assert.equal(res.passedGroups, 16);
    }

    // 5. PAO 3-Digit Squaring
    for (let i = 0; i < 40; i++) {
      const p = generatePao3DigitSquareProblem();
      assert.equal(Number(p.answer), p.a * p.a);
      assert.equal(p.baseProduct + p.dSq, p.a * p.a);
      assert.equal(Number(p.parkDigits) * 100, p.baseProduct);
    }
  });

  it("has all 9 module banners and 5 lab banners on disk with valid JPEG headers", () => {
    const mathDir = path.join(REPO_ROOT, "public/assets/mentalism/math");
    const expectedFiles = [
      ...Array.from({ length: 9 }, (_, i) => `mm0${i}-banner.jpg`),
      "lab-strategy.jpg",
      "lab-defensive.jpg",
      "lab-calendar-anchors.jpg",
      "lab-magic-square.jpg",
      "lab-pao-3d-square.jpg",
    ];
    for (const file of expectedFiles) {
      const fullPath = path.join(mathDir, file);
      assert.ok(fs.existsSync(fullPath), `Missing Math Forge visual: ${fullPath}`);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 0, `Empty Math Forge visual: ${fullPath}`);
      const fd = fs.openSync(fullPath, "r");
      try {
        const buf = Buffer.alloc(3);
        fs.readSync(fd, buf, 0, 3, 0);
        assert.deepEqual([...buf], [0xff, 0xd8, 0xff], `Not JPEG: ${fullPath}`);
      } finally {
        fs.closeSync(fd);
      }
    }
  });

  it("covers all 10 interactive visual models, deep explanation word counts, and clean MathVisualModels.jsx", () => {
    assert.equal(VISUAL_MODEL_IDS.length, 10);
    const validVisualIds = new Set(VISUAL_MODEL_IDS);
    const usedVisualIds = new Set();

    const countWords = (text) =>
      String(text || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

    for (const mod of MATH_CURRICULUM_MODULES) {
      let modVisuals = 0;
      let wordTotal = 0;

      for (const p of mod.mentalModel || []) wordTotal += countWords(p);

      for (const sec of mod.sections || []) {
        if (sec.visualId) {
          assert.ok(validVisualIds.has(sec.visualId), `${mod.id} uses unknown visualId "${sec.visualId}"`);
          usedVisualIds.add(sec.visualId);
          modVisuals += 1;
        }
        const paras = Array.isArray(sec.paragraphs) && sec.paragraphs.length > 0 ? sec.paragraphs : [sec.prose];
        for (const p of paras) wordTotal += countWords(p);
        if (sec.visualizeCue) wordTotal += countWords(sec.visualizeCue);
        for (const ex of sec.workedExamples || []) {
          for (const st of ex.steps || []) wordTotal += countWords(st);
          if (ex.mentalScreenNote) wordTotal += countWords(ex.mentalScreenNote);
        }
      }

      assert.ok(modVisuals >= 1, `${mod.id} must link at least one interactive visualId`);
      assert.ok(wordTotal >= 650, `${mod.id} explanation depth too thin (${wordTotal} words < 650)`);
    }

    assert.equal(usedVisualIds.size, VISUAL_MODEL_IDS.length, "Not all VISUAL_MODEL_IDS are used in curriculum");
    for (const vid of VISUAL_MODEL_IDS) {
      assert.ok(usedVisualIds.has(vid), `Unused visualId: ${vid}`);
    }

    const visualFile = fs.readFileSync(
      path.join(REPO_ROOT, "src/components/mentalism/MathVisualModels.jsx"),
      "utf8"
    );
    const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg/i;
    const rawLatexTokens = ["$$", "\\text{", "\\quad", "\\rightarrow", "\\times", "\\approx", "\\%"];
    assert.equal(forbidden.test(visualFile), false, "Forbidden legacy ref in MathVisualModels.jsx");
    for (const tok of rawLatexTokens) {
      assert.equal(visualFile.includes(tok), false, `Found raw LaTeX token "${tok}" in MathVisualModels.jsx`);
    }
    for (const vid of VISUAL_MODEL_IDS) {
      assert.ok(visualFile.includes(`"${vid}"`), `Missing diagram key "${vid}" in MathVisualModels.jsx`);
    }
  });

  it("pronounces Unicode math cleanly for TTS and wires ReadAloudSection in MathCurriculumPanel", () => {
    const sample = "⌊yy/12⌋ + ∛314,432 ≈ √70 × 2² ÷ 3³ − 5 ± 1 ≤ 2 ≥ 0 ≠ 9 ≡ 4 · 20°C → 68°F";
    const cleaned = cleanTextForSpeech(sample);
    const formatted = formatMathForSpeech(`${sample} · 50% = half`);

    for (const out of [cleaned, formatted]) {
      assert.match(out, /floor of yy\/12/i);
      assert.match(out, /cube root of 314,432/i);
      assert.match(out, /approximately/i);
      assert.match(out, /square root of 70/i);
      assert.match(out, /times/i);
      assert.match(out, /squared/i);
      assert.match(out, /divided by/i);
      assert.match(out, /cubed/i);
      assert.match(out, /minus/i);
      assert.match(out, /plus or minus/i);
      assert.match(out, /less than or equal to/i);
      assert.match(out, /greater than or equal to/i);
      assert.match(out, /not equal to/i);
      assert.match(out, /equivalent to/i);
      assert.match(out, /degrees Celsius/i);
      assert.match(out, /degrees Fahrenheit/i);
      for (const glyph of ["×", "÷", "−", "²", "³", "√", "∛", "≈", "≤", "≥", "≠", "≡", "°C", "°F", "⌊", "⌋", "→"]) {
        assert.equal(out.includes(glyph), false, `Raw glyph "${glyph}" remained in: ${out}`);
      }
    }
    assert.match(formatted, /50 percent equals half/i);
    assert.equal(cleanTextForSpeech("left-to-right rule"), "left-to-right rule");

    const panelSrc = fs.readFileSync(
      path.join(REPO_ROOT, "src/components/mentalism/MathCurriculumPanel.jsx"),
      "utf8"
    );
    assert.match(panelSrc, /import\s*\{\s*ReadAloudSection\s*\}/);
    assert.match(panelSrc, /<ReadAloudSection\b/);
    assert.match(panelSrc, /data-read-aloud-ignore="true"/);

    const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg/i;
    for (const rel of [
      "src/lib/speech/textSanitizer.js",
      "src/lib/forgeAudio.js",
      "src/components/mentalism/MathCurriculumPanel.jsx",
      "src/components/mentalism/MathForgePanel.jsx",
      "src/components/mentalism/MathPracticeLabsPanel.jsx",
      "src/components/mentalism/MathMethodDrawer.jsx",
    ]) {
      const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
      assert.equal(forbidden.test(text), false, `Forbidden ref in ${rel}`);
    }
  });
});


