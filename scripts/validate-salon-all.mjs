#!/usr/bin/env node
// Automated end-to-end Phase 3 integrity audit across ALL 14 Salon rooms,
// 36 unique non-CM FSRS loci, 8 Adaptive Return Visits, 13 SALON_SEALS,
// multi-party Observatory Gala Act I -> Act II -> Sovereign Seal smoke test,
// and Sanctuary S1.4 ungraded boundary verification.

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  applyCrossRoomFlags,
  createDefaultSalonState,
  createSalonSession,
  evaluateGalaOutcome,
  extractSalonLoci,
  isSovereignWindowUnlocked,
  salonReducer,
} from "../src/lib/salonEngine.js";
import {
  SEAL_VERB_DEFS,
  applySealVerb,
  commitSalonEncounterWithVerbs,
  isRoomUnlocked,
  validateSalonPhase2Bundle,
} from "../src/lib/salonPhase2.js";
import {
  getDueLociQueue,
  getRoomRetrievabilitySummary,
  reviewLocusFSRS,
} from "../src/lib/mentalismFSRS.js";
import {
  ACHIEVEMENT_SEALS,
  SALON_SEALS,
  evaluateUnlockedSeals,
} from "../src/lib/mentalismGame.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(REPO_ROOT, relPath), "utf8"));
}

const ROOM_FILES = [
  "atrium.json",
  "pd03-siren.json",
  "pd04-rake.json",
  "pd05-ideal-lover.json",
  "wing1-hearth-mixer.json",
  "pd06-dandy.json",
  "pd07-coquette.json",
  "pd08-star.json",
  "wing2-gallery-mixer.json",
  "pd09-natural.json",
  "pd10-charmer.json",
  "pd11-charismatic.json",
  "wing3-courtyard-mixer.json",
  "pd12-gala.json",
];

function main() {
  const worldBible = readJson("src/data/salon/world-bible.json");
  const adaptiveReturns = readJson("src/data/salon/adaptive-returns.json");
  const rooms = ROOM_FILES.map((f) => readJson(`src/data/salon/rooms/${f}`));
  const byId = Object.fromEntries(rooms.map((r) => [r.roomId, r]));

  // 1. Validate all 14 rooms, 36 unique non-CM loci, cycle-free DAG, and 13 SALON_SEALS
  assert.equal(SALON_SEALS.length, 13, `Expected 13 SALON_SEALS, got ${SALON_SEALS.length}`);
  assert.equal(
    ACHIEVEMENT_SEALS.length,
    25,
    `Expected 25 ACHIEVEMENT_SEALS, got ${ACHIEVEMENT_SEALS.length}`
  );

  const validation = validateSalonPhase2Bundle({
    worldBible,
    rooms,
    salonSeals: SALON_SEALS,
  });
  assert.equal(
    validation.valid,
    true,
    `Phase 3 validation errors:\n- ${validation.errors.join("\n- ")}`
  );
  assert.equal(validation.roomCount, 14, `Expected 14 rooms, got ${validation.roomCount}`);
  assert.equal(validation.locusCount, 36, `Expected 36 loci, got ${validation.locusCount}`);

  // Confirm Sanctuary S1.4 remains strictly ungraded
  assert.equal(
    byId.atrium.hubZones?.sanctuaryExitDoor?.graded,
    false,
    "Atrium S1.4 Oak Exit Door must remain graded: false"
  );

  // 2. Validate all 8 Adaptive Return Visits
  const allLoci = extractSalonLoci(rooms);
  assert.equal(allLoci.length, 36);
  const guestIds = new Set((worldBible.guests || []).map((g) => g.guestId));
  const visits = adaptiveReturns.visits || [];
  assert.equal(visits.length, 8, `Expected 8 Adaptive Return Visits, got ${visits.length}`);
  assert.equal(adaptiveReturns.triggerThreshold, 0.85);

  const seenVisits = new Set();
  for (const v of visits) {
    assert.ok(v.visitId && !seenVisits.has(v.visitId), `Duplicate/missing visitId: ${v.visitId}`);
    seenVisits.add(v.visitId);
    assert.ok(guestIds.has(v.guestId), `${v.visitId}: unknown guestId "${v.guestId}"`);
    assert.ok(
      allLoci.some((l) => l.locusId.startsWith(v.locusPrefix)),
      `${v.visitId}: locusPrefix "${v.locusPrefix}" matches no Salon locus`
    );
    if (v.secondaryLocusPrefix) {
      assert.ok(
        allLoci.some((l) => l.locusId.startsWith(v.secondaryLocusPrefix)),
        `${v.visitId}: secondaryLocusPrefix "${v.secondaryLocusPrefix}" matches no Salon locus`
      );
    }
    assert.ok(v.prompt && v.cue?.cueId && v.cue?.text && v.cue?.distortedAlert);
    assert.equal(v.choices?.length, 2, `${v.visitId}: expected 2 choices`);
    for (const c of v.choices) {
      assert.ok(c.id && c.label && c.bark, `${v.visitId}: incomplete choice`);
      assert.ok(
        c.fsrsRating >= 1 && c.fsrsRating <= 4,
        `${v.visitId}/${c.id}: invalid fsrsRating ${c.fsrsRating}`
      );
    }
  }

  // Verify Adaptive Return FSRS update works cleanly with untouched mentalismFSRS.js
  const t0 = Date.parse("2026-12-21T12:00:00Z");
  const updatedReturnMem = reviewLocusFSRS(null, visits[0].choices[0].fsrsRating, t0);
  assert.equal(updatedReturnMem.reps, 1);

  // 3. Verify all 9 Seal Verbs
  const verbIds = Object.keys(SEAL_VERB_DEFS);
  assert.equal(verbIds.length, 9);
  const verbSeed = createSalonSession({ room: byId.atrium, worldBible });
  for (const verbId of verbIds) {
    const after = applySealVerb(verbSeed, verbId);
    assert.ok((after.usedSealVerbs || []).includes(verbId));
  }

  // 4. Full progression smoke test: Atrium -> 3 Wings (12 rooms) -> Observatory Gala unlocked
  let salon = createDefaultSalonState();
  const phase2Order = [
    "atrium",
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
  ];

  // Confirm Gala starts locked
  assert.equal(isRoomUnlocked(byId["pd12-gala"], salon.clearedRooms), false);

  for (const rid of phase2Order) {
    const room = byId[rid];
    assert.equal(isRoomUnlocked(room, salon.clearedRooms), true, `${rid} should be unlocked`);
    const targetEnc =
      room.encounters.find((e) => e.type === "crucible_boss") || room.encounters[0];
    let sess = createSalonSession({
      room,
      encounterId: targetEnc.encounterId,
      worldBible,
      persistentSalon: salon,
    });
    let guard = 0;
    while (!sess.finished && guard < 10) {
      guard += 1;
      const curTurn = sess.encounter.turns.find((t) => t.turnId === sess.currentTurnId);
      const preferred =
        curTurn.moves.find((m) => (m.tags || []).includes("BRIGHT")) || curTurn.moves[0];
      sess = salonReducer(sess, { type: "CHOOSE_MOVE", moveId: preferred.moveId });
    }
    assert.equal(sess.finished, true, `${rid} did not finish`);
    salon = commitSalonEncounterWithVerbs(salon, sess, {
      hook: room.keystoneLock?.hookOptions?.[0] || "hook",
      flinch: "audit",
      reversible: "yes",
      hookCorrect: true,
    });
  }

  // Confirm Gala is now unlocked after all 3 Wing Mixers cleared
  const galaRoom = byId["pd12-gala"];
  assert.equal(isRoomUnlocked(galaRoom, salon.clearedRooms), true);

  // Verify cross-room flags apply cleanly in Act I
  const flagCheck = applyCrossRoomFlags(
    galaRoom.encounters[0].startingEconomy,
    galaRoom.flagModifiers,
    { ...salon.flags, camila_baited_pd03: true, sora_passed_dandy_test: true }
  );
  assert.ok(flagCheck.appliedModifiers.length >= 2);

  // 5. Play Gala Act I (Brokerage) -> does NOT clear pd12-gala yet
  let act1 = createSalonSession({
    room: galaRoom,
    encounterId: "pd12-act1-brokerage",
    worldBible,
    persistentSalon: salon,
  });
  let g1 = 0;
  while (!act1.finished && g1 < 10) {
    g1 += 1;
    const curTurn = act1.encounter.turns.find((t) => t.turnId === act1.currentTurnId);
    const preferred =
      curTurn.moves.find((m) => (m.tags || []).includes("BRIGHT")) || curTurn.moves[0];
    if (preferred.expectedStance) {
      act1 = salonReducer(act1, { type: "SET_STANCE", ...preferred.expectedStance });
    }
    act1 = salonReducer(act1, { type: "CHOOSE_MOVE", moveId: preferred.moveId });
  }
  assert.equal(act1.finished, true);
  salon = commitSalonEncounterWithVerbs(salon, act1);
  assert.equal(
    Boolean(salon.clearedRooms["pd12-gala"]?.standard),
    false,
    "Act I alone should not clear pd12-gala"
  );

  // 6. Play Gala Act II (8-Guest Crucible) -> Bk3-detriangle -> Sovereign Window -> 13/13 seals
  let act2 = createSalonSession({
    room: galaRoom,
    encounterId: "pd12-act2-crucible",
    worldBible,
    persistentSalon: salon,
  });
  assert.equal(act2.roomDynamics?.realDeciderId, "guest-henrik");
  assert.ok(act2.roomDynamics?.activeTriangle, "Act II should start with activeTriangle");

  act2 = salonReducer(act2, { type: "INSPECT_CUE", cueId: "pd12-a2-c1" });
  act2 = salonReducer(act2, { type: "SET_STANCE", status: "high", temp: "cool" });
  act2 = salonReducer(act2, { type: "CHOOSE_MOVE", moveId: "pd12-a2-m1-detriangle" });
  assert.equal(act2.roomDynamics?.activeTriangle, null, "Bk3-detriangle must clear activeTriangle");
  assert.equal(act2.roomDynamics?.roomTemperature, "aligned");

  act2 = salonReducer(act2, { type: "INSPECT_CUE", cueId: "pd12-a2-c3" });
  assert.equal(isSovereignWindowUnlocked(act2), true, "Act II Sovereign Window should unlock");
  act2 = salonReducer(act2, { type: "CHOOSE_MOVE", moveId: "pd12-a2-56-grand-mentalist" });
  assert.equal(act2.finished, true);

  const galaOutcome = evaluateGalaOutcome(act2);
  assert.equal(galaOutcome.standardClear, true);
  assert.equal(galaOutcome.sovereignClear, true, `Expected sovereignClear, got economy=${JSON.stringify(act2.economy)}`);

  salon = commitSalonEncounterWithVerbs(salon, act2, {
    hook: galaRoom.keystoneLock.hookOptions[0],
    flinch: "Wanted to take the chair",
    reversible: "Yes",
    hookCorrect: true,
  });
  assert.equal(salon.clearedRooms["pd12-gala"]?.standard, true);
  assert.equal(salon.clearedRooms["pd12-gala"]?.sovereign, true);

  const unlockedSeals = evaluateUnlockedSeals({ salon });
  assert.equal(
    unlockedSeals.length,
    13,
    `Expected 13 unlocked Salon seals, got ${unlockedSeals.length}: ${unlockedSeals.join(", ")}`
  );
  assert.ok(unlockedSeals.includes("salon-sovereign-seal"));

  // 7. FSRS scheduling across all 36 Salon loci
  const fsrsMap = {};
  for (const locus of allLoci) {
    fsrsMap[locus.id] = reviewLocusFSRS(null, 3, t0);
  }
  const due = getDueLociQueue(allLoci, fsrsMap, t0);
  assert.equal(due.reviewedCount, 36);
  const galaSummary = getRoomRetrievabilitySummary(
    allLoci.filter((l) => l.roomId === "pd12-gala"),
    fsrsMap,
    t0
  );
  assert.equal(galaSummary.status, "strong");

  console.log("=== Phase 3 Complete 14-Room Salon Integrity Audit PASSED ===");
  console.log(`Rooms validated:  ${validation.roomCount}/14 (DAG cycle-free)`);
  console.log(`Salon FSRS loci:  ${validation.locusCount}/36 (0 CM collisions)`);
  console.log(`Adaptive returns: ${visits.length}/8 validated (threshold ${adaptiveReturns.triggerThreshold})`);
  console.log(`Salon seals:      ${unlockedSeals.length}/13 unlocked (including salon-sovereign-seal)`);
  console.log(`Gala Act II:      vitality=${act2.economy.mutual_vitality} friction=${act2.economy.dynamic_friction} cracks=${act2.weakGateDelta.maskCracks}`);
  console.log(`Sanctuary S1.4:   graded=${byId.atrium.hubZones.sanctuaryExitDoor.graded}`);
}

main();
