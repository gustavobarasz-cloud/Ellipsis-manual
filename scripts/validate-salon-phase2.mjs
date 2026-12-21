#!/usr/bin/env node
// Automated Phase 2 integrity audit across all 13 Salon room JSON files,
// world-bible.json, SALON_SEALS, masks/fx assets, progression DAG, 9 Seal Verbs,
// and FSRS scheduling across all 33 Salon loci.

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  createDefaultSalonState,
  createSalonSession,
  extractSalonLoci,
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
import { SALON_SEALS, evaluateUnlockedSeals } from "../src/lib/mentalismGame.js";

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
];

function main() {
  const worldBible = readJson("src/data/salon/world-bible.json");
  const rooms = ROOM_FILES.map((f) => readJson(`src/data/salon/rooms/${f}`));

  // 1. Schema, references, DAG cycle check, 33 unique non-CM loci, seals
  const validation = validateSalonPhase2Bundle({
    worldBible,
    rooms,
    salonSeals: SALON_SEALS,
  });
  assert.equal(
    validation.valid,
    true,
    `Phase 2 validation errors:\n- ${validation.errors.join("\n- ")}`
  );
  assert.equal(validation.roomCount, 13, `Expected 13 rooms, got ${validation.roomCount}`);
  assert.equal(validation.locusCount, 33, `Expected 33 loci, got ${validation.locusCount}`);

  // 2. Verify every mask in maskRegistry has a matching .webp in public/assets/salon/masks/
  const maskDir = path.join(REPO_ROOT, "public/assets/salon/masks");
  const maskFiles = fs.readdirSync(maskDir);
  for (const maskId of Object.keys(worldBible.maskRegistry || {})) {
    const match = maskFiles.find((f) => f.startsWith(`${maskId}_`) && f.endsWith(".webp"));
    assert.ok(match, `Missing .webp mask asset for ${maskId} in public/assets/salon/masks/`);
    const buf = fs.readFileSync(path.join(maskDir, match));
    assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF", `${match} missing RIFF header`);
    assert.equal(buf.subarray(8, 12).toString("ascii"), "WEBP", `${match} missing WEBP signature`);
  }

  // Verify FX shatter overlays exist in public/assets/salon/fx/
  for (const fxFile of ["mask_shatter_plate.png", "shattered_mask_shards.png"]) {
    const fxPath = path.join(REPO_ROOT, "public/assets/salon/fx", fxFile);
    assert.ok(fs.existsSync(fxPath), `Missing FX overlay: ${fxPath}`);
  }

  // 3. Test all 9 Seal Verbs cleanly via applySealVerb
  const atrium = rooms.find((r) => r.roomId === "atrium");
  const testVerbSession = {
    ...createSalonSession({ room: atrium, worldBible }),
    economy: {
      ...createSalonSession({ room: atrium, worldBible }).economy,
      unitive_ground: 60,
      mask_bleed: 65,
      mask_upkeep_mult: 2.0,
      dynamic_friction: 50,
      frictionRatePerTurn: 12,
      mutual_vitality: 50,
      primedTurnsRemaining: 0,
    },
  };
  const verbIds = Object.keys(SEAL_VERB_DEFS);
  assert.equal(verbIds.length, 9);
  for (const verbId of verbIds) {
    const after = applySealVerb(testVerbSession, verbId);
    assert.ok((after.usedSealVerbs || []).includes(verbId), `${verbId} did not record in usedSealVerbs`);
    // Idempotence: second call must not double-spend
    const afterAgain = applySealVerb(after, verbId);
    assert.equal(afterAgain.usedSealVerbs.length, 1, `${verbId} should be single-use per encounter`);
    if (verbId === "deflate_room") {
      assert.ok(after.economy.mask_bleed < 55, "deflate_room should clear opticalDistortion");
    }
    if (verbId === "still_frame") {
      assert.ok(
        (after.discoveredLackTags["guest-tomas"] || []).includes("STIFLED_BY_DUTY"),
        "still_frame should reveal speaker dominantLackTag"
      );
    }
    if (verbId === "anchor_room") {
      assert.equal(after.lureImmune, true);
      assert.equal(after.economy.frictionRatePerTurn, 0);
    }
  }

  // 4. End-to-end progression smoke test across all 13 rooms & 3 Wing Mixers
  let salon = createDefaultSalonState();
  const order = [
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
  const byId = Object.fromEntries(rooms.map((r) => [r.roomId, r]));

  for (const rid of order) {
    const room = byId[rid];
    assert.equal(
      isRoomUnlocked(room, salon.clearedRooms),
      true,
      `Expected ${rid} to be unlocked given cleared rooms: ${Object.keys(salon.clearedRooms).join(", ")}`
    );

    // Pick crucible_boss for archetype rooms, else first encounter
    const targetEnc =
      room.encounters.find((e) => e.type === "crucible_boss") ||
      room.encounters[0];
    let sess = createSalonSession({
      room,
      encounterId: targetEnc.encounterId,
      worldBible,
      persistentSalon: salon,
    });

    // Play through to END_ENCOUNTER cleanly (max 10 turns guard)
    let guard = 0;
    while (!sess.finished && guard < 10) {
      guard += 1;
      const curTurn = sess.encounter.turns.find((t) => t.turnId === sess.currentTurnId);
      const preferred =
        curTurn.moves.find((m) => (m.tags || []).includes("BRIGHT")) ||
        curTurn.moves[0];
      sess = salonReducer(sess, { type: "CHOOSE_MOVE", moveId: preferred.moveId });
    }
    assert.equal(sess.finished, true, `${rid}/${targetEnc.encounterId} did not reach END_ENCOUNTER`);

    salon = commitSalonEncounterWithVerbs(salon, sess, {
      hook: room.keystoneLock?.hookOptions?.[0] || "hook",
      flinch: "audit flinch",
      reversible: "yes",
      hookCorrect: true,
    });
    assert.equal(
      salon.clearedRooms[rid]?.standard,
      true,
      `${rid} did not mark standard cleared after commit`
    );
  }

  // Confirm all 12 SALON_SEALS unlocked and all 9 verb sealCharges populated
  const unlockedSeals = evaluateUnlockedSeals({ salon });
  assert.equal(unlockedSeals.length, 12, `Expected 12 unlocked Salon seals, got ${unlockedSeals.length}: ${unlockedSeals.join(", ")}`);
  for (const verbId of verbIds) {
    assert.ok((salon.sealCharges[verbId] || 0) >= 1, `Missing seal charge for verb ${verbId}`);
  }

  // 5. FSRS integration across all 33 loci (mentalismFSRS.js untouched)
  const allLoci = extractSalonLoci(rooms);
  assert.equal(allLoci.length, 33);
  const t0 = Date.parse("2026-12-21T12:00:00Z");
  const fsrsMap = {};
  for (const locus of allLoci) {
    fsrsMap[locus.id] = reviewLocusFSRS(null, 3, t0);
  }
  const dueNow = getDueLociQueue(allLoci, fsrsMap, t0);
  assert.equal(dueNow.reviewedCount, 33);
  assert.equal(dueNow.dueTodayCount, 0);

  const sirenSummary = getRoomRetrievabilitySummary(
    allLoci.filter((l) => l.roomId === "pd03-siren"),
    fsrsMap,
    t0
  );
  assert.equal(sirenSummary.status, "strong");

  console.log("=== Phase 2 Unified Nine-Room Salon Integrity Audit PASSED ===");
  console.log(`Rooms validated: ${validation.roomCount} (DAG cycle-free)`);
  console.log(`Salon FSRS loci: ${validation.locusCount} (0 collisions with CM00–CM12)`);
  console.log(`Masks verified:  ${Object.keys(worldBible.maskRegistry).length} WEBP + 2 FX overlays`);
  console.log(`Salon seals:     ${unlockedSeals.length}/12 unlocked, ${verbIds.length}/9 verbs tested`);
  console.log(`Flags recorded:  ${Object.keys(salon.flags).length} (${Object.keys(salon.flags).join(", ") || "none"})`);
}

main();
