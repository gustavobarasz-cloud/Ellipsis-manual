import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  applyCrossRoomFlags,
  commitEncounterToSalonState,
  createDefaultSalonState,
  createSalonSession,
  deriveDiegeticState,
  evaluateGalaOutcome,
  extractSalonLoci,
  isSovereignWindowUnlocked,
  mergeSalonState,
  salonReducer,
  validateSalonBundle,
} from "../src/lib/salonEngine.js";
import { getDueLociQueue, reviewLocusFSRS } from "../src/lib/mentalismFSRS.js";
import { SALON_SEALS, evaluateUnlockedSeals } from "../src/lib/mentalismGame.js";
import { commitSalonEncounterWithVerbs } from "../src/lib/salonPhase2.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(REPO_ROOT, relPath), "utf8"));
}

const worldBible = readJson("src/data/salon/world-bible.json");
const atriumRoom = readJson("src/data/salon/rooms/atrium.json");
const pd03Room = readJson("src/data/salon/rooms/pd03-siren.json");
const pd12GalaRoom = readJson("src/data/salon/rooms/pd12-gala.json");

describe("Unified Nine-Room Salon — Schema & Data Integrity", () => {
  it("validates world-bible.json, atrium.json, and pd03-siren.json references and S1.4 boundary", () => {
    const res = validateSalonBundle(worldBible, [atriumRoom, pd03Room]);
    assert.equal(res.valid, true, `Validation errors: ${res.errors.join("; ")}`);
    assert.equal(atriumRoom.hubZones.sanctuaryExitDoor.graded, false);

    const loci = extractSalonLoci([atriumRoom, pd03Room]);
    assert.equal(loci.length, 6);
    assert.deepEqual(
      loci.map((l) => l.id),
      ["PD00-L1", "PD01-L2", "PD02-L3", "PD03-L1", "PD03-L2", "PD03-L3"]
    );
  });

  it("compiles all 13 Power Studio modules cleanly without leaking Source Provenance Registry", () => {
    const ps = readJson("src/data/power-studio.json");
    assert.equal(Object.keys(ps.modules).length, 13);
    assert.equal(ps.clusters.length, 5);
    assert.equal(/Source Provenance Registry/i.test(JSON.stringify(ps)), false);
    assert.ok(ps.singleOwnerBoundaries.length >= 10);
  });
});

describe("Unified Nine-Room Salon — Pure Headless Engine", () => {
  it("(a) SHADOW escalation doubles mask_bleed upkeep and spikes dynamic_friction by Turn 3", () => {
    let session = createSalonSession({
      room: pd03Room,
      encounterId: "pd03-beat-2",
      worldBible,
    });
    // Equip M04 and prime the moment so we test pure Shadow escalation without M01 mirror repulsion or Absence Rule
    session = salonReducer(session, { type: "EQUIP_MASK", maskId: "M04" });
    session = { ...session, economy: { ...session.economy, primedTurnsRemaining: 2 } };
    session = salonReducer(session, { type: "SET_STANCE", status: "high", temp: "heat" });
    const startFriction = session.economy.dynamic_friction;

    // Turn 1 SHADOW move (pd03-b2-m1-repulsion has friction: 20, frictionRate: 15, bleed: 30)
    session = salonReducer(session, { type: "CHOOSE_MOVE", moveId: "pd03-b2-m1-repulsion" });
    assert.equal(session.economy.mask_upkeep_mult, 2.0);
    assert.ok(session.economy.frictionRatePerTurn >= 15);
    assert.ok(session.economy.mask_bleed >= 60);

    // Turn 2 SHADOW move (pd03-b2-m2-23 adds persistent frictionRatePerTurn + 25 friction)
    session = salonReducer(session, { type: "CHOOSE_MOVE", moveId: "pd03-b2-m2-23" });
    assert.ok(session.economy.dynamic_friction > startFriction + 50);

    // Turn 3 resolves with persistent friction upkeep spiked high
    session = salonReducer(session, { type: "CHOOSE_MOVE", moveId: "pd03-b2-m3-push" });
    assert.ok(session.economy.dynamic_friction >= 85);
    assert.equal(session.finished, true);
    assert.equal(session.beat, "WITNESS");
  });

  it("(b) mask_bleed >= 55 flips opticalDistortion true and triggers Othello distortion on benign cues", () => {
    let session = createSalonSession({
      room: atriumRoom,
      encounterId: "atrium-runway-1",
      worldBible,
    });
    session = {
      ...session,
      economy: { ...session.economy, mask_bleed: 60 },
    };
    const diegetic = deriveDiegeticState(session);
    assert.equal(diegetic.opticalDistortion, true);
    assert.ok(diegetic.chromaticIntensity > 0);

    session = salonReducer(session, { type: "INSPECT_CUE", cueId: "atrium-c2" });
    assert.equal(session.weakGateDelta.othelloError, 1);
  });

  it("(c) voluntary M00 resets bleed & upkeep; involuntary mask_bleed >= 85 triggers named Mask Crack", () => {
    let session = createSalonSession({
      room: pd03Room,
      encounterId: "pd03-beat-1",
      worldBible,
    });
    session = salonReducer(session, { type: "EQUIP_MASK", maskId: "M01" });
    session = {
      ...session,
      economy: { ...session.economy, mask_bleed: 75, mask_upkeep_mult: 2.0 },
    };

    // Voluntary M00 Circuit Breaker
    const reset = salonReducer(session, { type: "EQUIP_MASK", maskId: "M00" });
    assert.equal(reset.economy.activeMaskId, "M00");
    assert.equal(reset.economy.mask_bleed, 0);
    assert.equal(reset.economy.mask_upkeep_mult, 1.0);
    assert.equal(reset.lureImmune, true);

    // Involuntary crack: push M01 bleed past 85 with a primed WITHDRAW move
    let cracked = salonReducer(session, { type: "EQUIP_MASK", maskId: "M01" });
    cracked = {
      ...cracked,
      economy: { ...cracked.economy, mask_bleed: 75, mask_upkeep_mult: 2.0, primedTurnsRemaining: 2 },
    };
    cracked = salonReducer(cracked, { type: "SET_STANCE", status: "high", temp: "heat" });
    cracked = salonReducer(cracked, { type: "CHOOSE_MOVE", moveId: "pd03-b1-m1-23" });
    assert.equal(cracked.economy.activeMaskId, "M00");
    assert.equal(cracked.lastCrack?.crackName, "The Vulgarian");
    assert.equal(cracked.weakGateDelta.maskCracks, 1);
  });

  it("(d) WITHDRAW without PRIME fails silently (Absence Rule)", () => {
    let session = createSalonSession({
      room: pd03Room,
      encounterId: "pd03-beat-1",
      worldBible,
    });
    assert.equal(session.economy.primedTurnsRemaining, 0);
    const after = salonReducer(session, { type: "CHOOSE_MOVE", moveId: "pd03-b1-m1-23" });
    assert.equal(after.turnLog[0].absenceFailed, true);
    assert.equal(after.economy.mask_upkeep_mult, 1.0); // never escalated because move fell flat
  });

  it("(e) stance incongruence halves vitality, adds +15 friction, and increments incongruence weak gate", () => {
    let session = createSalonSession({
      room: atriumRoom,
      encounterId: "atrium-runway-1",
      worldBible,
    });
    // atrium-m1-sovereign expects neutral/cool; keep stance at neutral/neutral
    session = salonReducer(session, { type: "CHOOSE_MOVE", moveId: "atrium-m1-sovereign" });
    assert.equal(session.turnLog[0].incongruent, true);
    assert.equal(session.weakGateDelta.incongruence, 1);
    assert.ok(session.economy.dynamic_friction >= 10);
  });

  it("(f) Lock-and-Key resonance boosts vitality and Mirror Repulsion backfires with +20 friction", () => {
    // Resonance
    let resSession = createSalonSession({
      room: atriumRoom,
      encounterId: "atrium-runway-1",
      worldBible,
    });
    resSession = salonReducer(resSession, { type: "INSPECT_CUE", cueId: "atrium-c1" });
    assert.ok(resSession.discoveredLackTags["guest-tomas"]?.includes("STIFLED_BY_DUTY"));
    resSession = salonReducer(resSession, { type: "SET_STANCE", status: "neutral", temp: "cool" });
    resSession = salonReducer(resSession, { type: "CHOOSE_MOVE", moveId: "atrium-m1-sovereign" });
    assert.equal(resSession.turnLog[0].resonant, true);
    assert.equal(resSession.economy.mutual_vitality, 80); // 50 + 15 base + 15 resonance

    // Mirror Repulsion (M01 vs Camila)
    let repSession = createSalonSession({
      room: pd03Room,
      encounterId: "pd03-beat-1",
      worldBible,
    });
    repSession = salonReducer(repSession, { type: "EQUIP_MASK", maskId: "M01" });
    repSession = salonReducer(repSession, { type: "SET_STANCE", status: "high", temp: "cool" });
    repSession = salonReducer(repSession, { type: "CHOOSE_MOVE", moveId: "pd03-b1-m1-sovereign" });
    assert.equal(repSession.turnLog[0].mirrorRepulsion, true);
    assert.ok(repSession.economy.dynamic_friction >= 10); // 0 + 20 repulsion - 10 move effect
  });

  it("(g) completes full Atrium -> Siren Crucible -> Witness Mirror -> unlocks salon-siren-seal & integrates with FSRS", () => {
    let salon = createDefaultSalonState();

    // Atrium runway
    let atrium = createSalonSession({ room: atriumRoom, worldBible, persistentSalon: salon });
    atrium = salonReducer(atrium, { type: "SET_STANCE", status: "neutral", temp: "cool" });
    atrium = salonReducer(atrium, { type: "CHOOSE_MOVE", moveId: "atrium-m1-sovereign" });
    atrium = salonReducer(atrium, { type: "INSPECT_CUE", cueId: "atrium-c3" });
    assert.equal(isSovereignWindowUnlocked(atrium), true);
    atrium = salonReducer(atrium, { type: "CHOOSE_MOVE", moveId: "atrium-m2-56" });
    assert.equal(atrium.finished, true);
    salon = commitEncounterToSalonState(salon, atrium, {
      hook: atriumRoom.keystoneLock.hookOptions[0],
      flinch: "Wanted to rush",
      reversible: "Left Tomás free",
      hookCorrect: true,
    });
    assert.equal(salon.clearedRooms.atrium.standard, true);

    // PD03 Crucible Boss
    let boss = createSalonSession({
      room: pd03Room,
      encounterId: "pd03-beat-2",
      worldBible,
      persistentSalon: salon,
    });
    boss = salonReducer(boss, { type: "SET_STANCE", status: "neutral", temp: "neutral" });
    boss = salonReducer(boss, { type: "CHOOSE_MOVE", moveId: "pd03-b2-m1-m00" });
    boss = salonReducer(boss, { type: "INSPECT_CUE", cueId: "pd03-b2-c2" });
    assert.equal(isSovereignWindowUnlocked(boss), true);
    boss = salonReducer(boss, { type: "CHOOSE_MOVE", moveId: "pd03-b2-56-dreamnail" });
    boss = salonReducer(boss, { type: "SET_STANCE", status: "neutral", temp: "cool" });
    boss = salonReducer(boss, { type: "CHOOSE_MOVE", moveId: "pd03-b2-m3-clean" });
    assert.equal(boss.finished, true);
    assert.equal(boss.sovereignSealEarned, true);

    salon = commitEncounterToSalonState(salon, boss, {
      hook: pd03Room.keystoneLock.hookOptions[0],
      flinch: "Wanted to chase the seat",
      reversible: "Yes",
      hookCorrect: true,
    });
    assert.equal(salon.clearedRooms["pd03-siren"].standard, true);
    assert.equal(salon.clearedRooms["pd03-siren"].sovereign, true);
    assert.equal(salon.sealCharges.tempo_slow, 1);

    const unlocked = evaluateUnlockedSeals({ salon });
    assert.ok(unlocked.includes(SALON_SEALS[0].id));

    // Migration safety check
    const merged = mergeSalonState({ activeLens: "blue", clearedRooms: { atrium: { standard: true } } });
    assert.equal(merged.activeLens, "blue");
    assert.equal(merged.powerCompass.steward, 0);

    // FSRS reuse check (without modifying mentalismFSRS.js)
    const salonLoci = extractSalonLoci([atriumRoom, pd03Room]);
    const t0 = Date.parse("2026-12-21T12:00:00Z");
    const fsrsMap = { "PD03-L1": reviewLocusFSRS(null, 4, t0) };
    const due = getDueLociQueue(salonLoci, fsrsMap, t0);
    assert.equal(due.reviewedCount, 1);
    assert.equal(due.unreviewedCount, 5);
  });
});

describe("Unified Nine-Room Salon — Phase 3 Multi-Party Extensions", () => {
  it("applies cross-room flags via flagModifiers without double-counting camila_baited_pd03", () => {
    const flags = {
      tomas_warm_dissent_earned: true,
      sora_passed_dandy_test: true,
      henrik_silence_held: true,
      camila_baited_pd03: true,
      elena_overpromised_pd05: true,
    };
    const direct = applyCrossRoomFlags(
      { unitive_ground: 85, mask_bleed: 15, dynamic_friction: 15, mutual_vitality: 60 },
      pd12GalaRoom.flagModifiers,
      flags
    );
    // friction: 15 - 10 (sora) + 15 (camila) = 20
    assert.equal(direct.economy.dynamic_friction, 20);
    assert.equal(direct.economy.unitive_ground, 90); // 85 + 5
    assert.equal(direct.economy.mutual_vitality, 70); // 60 + 10
    assert.equal(direct.economy.mask_bleed, 25); // 15 + 10
    assert.equal(direct.appliedModifiers.length, 5);

    const sess = createSalonSession({
      room: pd12GalaRoom,
      encounterId: "pd12-act2-crucible",
      worldBible,
      persistentSalon: { flags },
    });
    // Must match direct result exactly (camila_baited_pd03 NOT double-counted)
    assert.equal(sess.economy.dynamic_friction, 20);
    assert.equal(sess.appliedFlagModifiers.length, 5);
  });

  it("initializes roomDynamics and clears activeTriangle with extra -15 friction on Bk3-detriangle", () => {
    let sess = createSalonSession({
      room: pd12GalaRoom,
      encounterId: "pd12-act2-crucible",
      worldBible,
    });
    assert.equal(sess.roomDynamics?.realDeciderId, "guest-henrik");
    assert.equal(sess.roomDynamics?.activeTriangle?.instigatorId, "guest-marcus");
    assert.equal(sess.roomDynamics?.roomTemperature, "volatile");

    // Start friction at 50 so move (-20) + detriangle bonus (-15) cleanly yields 15
    sess = { ...sess, economy: { ...sess.economy, dynamic_friction: 50 } };
    sess = salonReducer(sess, { type: "SET_STANCE", status: "high", temp: "cool" });
    sess = salonReducer(sess, { type: "CHOOSE_MOVE", moveId: "pd12-a2-m1-detriangle" });

    assert.equal(sess.roomDynamics?.activeTriangle, null);
    assert.equal(sess.roomDynamics?.roomTemperature, "aligned");
    assert.equal(sess.turnLog[0].detriangled, true);
    assert.equal(sess.economy.dynamic_friction, 15);
  });

  it("evaluates Gala outcome criteria strictly for salon-sovereign-seal", () => {
    assert.deepEqual(
      evaluateGalaOutcome({
        finished: true,
        economy: { mutual_vitality: 80, dynamic_friction: 20 },
        weakGateDelta: { maskCracks: 0 },
      }),
      { standardClear: true, sovereignClear: true }
    );
    assert.deepEqual(
      evaluateGalaOutcome({
        finished: true,
        economy: { mutual_vitality: 74, dynamic_friction: 20 },
        weakGateDelta: { maskCracks: 0 },
      }),
      { standardClear: true, sovereignClear: false }
    );
    assert.deepEqual(
      evaluateGalaOutcome({
        finished: true,
        economy: { mutual_vitality: 85, dynamic_friction: 26 },
        weakGateDelta: { maskCracks: 0 },
      }),
      { standardClear: true, sovereignClear: false }
    );
    assert.deepEqual(
      evaluateGalaOutcome({
        finished: true,
        economy: { mutual_vitality: 85, dynamic_friction: 10 },
        weakGateDelta: { maskCracks: 1 },
      }),
      { standardClear: true, sovereignClear: false }
    );
    assert.deepEqual(
      evaluateGalaOutcome({
        finished: false,
        economy: { mutual_vitality: 90, dynamic_friction: 0 },
        weakGateDelta: { maskCracks: 0 },
      }),
      { standardClear: false, sovereignClear: false }
    );
  });
});

describe("Unified Nine-Room Salon — Phase 4 Kihon Buffs & Sandbox Guard", () => {
  it("applies EXHALE_ZERO cap + w1p1 buff, NAME_FEELING gate on w1p2, w1p3 -20% friction, per-turn cue counts, and sandboxMode non-destructive commits", () => {
    const synthRoom = {
      roomId: "synth-phase4",
      encounters: [
        {
          encounterId: "enc-1",
          type: "crucible_boss",
          startingEconomy: { unitive_ground: 60, mask_bleed: 40, dynamic_friction: 10, mutual_vitality: 50 },
          turns: [
            {
              turnId: "t1",
              speakerId: "guest-camila",
              line: "Test line",
              readCues: [{ cueId: "c1", isBenign: true }, { cueId: "c2", isBenign: false }],
              moves: [
                {
                  moveId: "hold-withdraw",
                  label: "Hold silence",
                  beatRole: "WITHDRAW",
                  tags: ["BRIGHT"],
                  effects: { friction: 20, ground: 0, bleed: 0, vitality: 5 },
                  nextTurnId: "END_ENCOUNTER",
                },
              ],
            },
          ],
        },
      ],
    };

    // (a) & (b) Without buffs: EXHALE gives +8 once, NAME_FEELING is a no-op
    let baseSess = createSalonSession({ room: synthRoom, worldBible });
    baseSess = salonReducer(baseSess, { type: "EXHALE_ZERO" });
    assert.equal(baseSess.economy.unitive_ground, 68);
    assert.equal(baseSess.economy.mask_bleed, 30);
    baseSess = salonReducer(baseSess, { type: "EXHALE_ZERO" }); // capped 1x/beat
    assert.equal(baseSess.economy.unitive_ground, 68);
    baseSess = salonReducer(baseSess, { type: "NAME_FEELING" }); // locked without w1p2
    assert.equal(baseSess.economy.mask_bleed, 30);

    // With w1p1 + w1p2 + w1p3 buffs
    let buffSess = createSalonSession({
      room: synthRoom,
      worldBible,
      kihonMastery: {
        "W1-P1": { mastered: true },
        "W1-P2": { mastered: true },
        "W1-P3": { mastered: true },
      },
      sandboxMode: true,
    });
    buffSess = salonReducer(buffSess, { type: "EXHALE_ZERO" });
    assert.equal(buffSess.economy.unitive_ground, 73); // +13
    assert.equal(buffSess.economy.mask_bleed, 30);
    buffSess = salonReducer(buffSess, { type: "NAME_FEELING" });
    assert.equal(buffSess.economy.mask_bleed, 20); // -10
    buffSess = salonReducer(buffSess, { type: "NAME_FEELING" }); // capped 1x/beat
    assert.equal(buffSess.economy.mask_bleed, 20);

    // (c) w1p3 reduces incoming friction spike on WITHDRAW (primed) by 20%: 20 -> 16
    baseSess = { ...baseSess, economy: { ...baseSess.economy, primedTurnsRemaining: 1 } };
    buffSess = { ...buffSess, economy: { ...buffSess.economy, primedTurnsRemaining: 1 } };
    baseSess = salonReducer(baseSess, { type: "CHOOSE_MOVE", moveId: "hold-withdraw" });
    buffSess = salonReducer(buffSess, { type: "CHOOSE_MOVE", moveId: "hold-withdraw" });
    assert.equal(baseSess.economy.dynamic_friction, 30); // 10 + 20
    assert.equal(buffSess.economy.dynamic_friction, 26); // 10 + 16
    assert.equal(buffSess.exhaledThisTurn, false);
    assert.equal(buffSess.namedFeelingThisTurn, false);
    assert.equal(buffSess.turnLog[0].inspectedCueCount, 0);
    assert.equal(buffSess.turnLog[0].availableCueCount, 2);

    // (d) sandboxMode commits leave persistent Salon state untouched
    const prevSalon = mergeSalonState({
      flags: { existing: true },
      clearedRooms: { atrium: { standard: true } },
      guestTrust: { "guest-camila": 10 },
    });
    const afterCore = commitEncounterToSalonState(prevSalon, buffSess, { hookCorrect: true });
    const afterPhase2 = commitSalonEncounterWithVerbs(prevSalon, buffSess, { hookCorrect: true });
    assert.deepEqual(afterCore, prevSalon);
    assert.deepEqual(afterPhase2, prevSalon);
  });
});

