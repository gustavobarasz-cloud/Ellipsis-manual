// Pure headless engine for the Phase 1 Unified Nine-Room Salon.
// Zero React or DOM dependencies so Node tests can execute it directly.

import { classifyPressureBand } from "./witnessMirrorEngine.js";

export const SALON_BEATS = ["GROUND", "READ", "ACT", "WITNESS"];

export const VALID_LENSES = ["white", "blue", "brown", "power", "sovereign"];

export const INITIAL_SESSION_ECONOMY = {
  unitive_ground: 100,
  mask_bleed: 0,
  mask_upkeep_mult: 1.0,
  dynamic_friction: 0,
  frictionRatePerTurn: 0,
  mutual_vitality: 50,
  activeMaskId: "M00",
  primedTurnsRemaining: 0,
  turnsInCurrentStance: 0,
};

function clamp(value, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, Number.isFinite(value) ? value : lo));
}

export function createDefaultSalonState() {
  return {
    activeLens: "sovereign",
    currentRoomId: "atrium",
    flags: {},
    guestTrust: {},
    alignment: {
      ambition: 0,
      integration: 0,
    },
    powerCompass: {
      receptive: 0,
      autonomous: 0,
      competitive: 0,
      steward: 0,
    },
    clearedRooms: {},
    keystoneLedger: {},
    sealCharges: {},
    ecdWeakGates: {
      vitality: 0,
      reversibility: 0,
      recognition: 0,
      othelloError: 0,
      incongruence: 0,
      maskCracks: 0,
    },
  };
}

export function mergeSalonState(incoming) {
  const base = createDefaultSalonState();
  if (!incoming || typeof incoming !== "object") return base;
  return {
    ...base,
    ...incoming,
    activeLens: VALID_LENSES.includes(incoming.activeLens)
      ? incoming.activeLens
      : base.activeLens,
    currentRoomId:
      typeof incoming.currentRoomId === "string" && incoming.currentRoomId
        ? incoming.currentRoomId
        : base.currentRoomId,
    flags: { ...base.flags, ...(incoming.flags || {}) },
    guestTrust: { ...base.guestTrust, ...(incoming.guestTrust || {}) },
    alignment: {
      ...base.alignment,
      ...(incoming.alignment || {}),
    },
    powerCompass: {
      ...base.powerCompass,
      ...(incoming.powerCompass || {}),
    },
    clearedRooms: { ...base.clearedRooms, ...(incoming.clearedRooms || {}) },
    keystoneLedger: {
      ...base.keystoneLedger,
      ...(incoming.keystoneLedger || {}),
    },
    sealCharges: { ...base.sealCharges, ...(incoming.sealCharges || {}) },
    ecdWeakGates: {
      ...base.ecdWeakGates,
      ...(incoming.ecdWeakGates || {}),
    },
  };
}

export function extractSalonLoci(rooms = []) {
  const out = [];
  for (const room of rooms) {
    if (!room) continue;
    for (const locus of room.lociObjects || []) {
      out.push({
        id: locus.locusId,
        locusId: locus.locusId,
        roomId: room.roomId,
        roomTitle: room.title,
        role: locus.role,
        label: locus.label,
        coords: locus.coords,
        prompt: locus.prompt,
        anchorSummary: locus.anchorSummary,
        associatedGuestId: room.encounters?.[0]?.guestIds?.[0] || null,
      });
    }
  }
  return out;
}

export function validateSalonBundle(worldBible, rooms = []) {
  const errors = [];
  const guestIds = new Set((worldBible?.guests || []).map((g) => g.guestId));
  const maskIds = new Set(Object.keys(worldBible?.maskRegistry || {}));
  const lackTags = new Set(Object.keys(worldBible?.lackTagMatrix || {}));
  const seenLoci = new Set();

  for (const room of rooms) {
    if (!room?.roomId) {
      errors.push("Room missing roomId");
      continue;
    }
    if (!maskIds.has(room.maskId)) {
      errors.push(`${room.roomId}: unknown maskId "${room.maskId}"`);
    }
    for (const locus of room.lociObjects || []) {
      if (seenLoci.has(locus.locusId)) {
        errors.push(`Duplicate locusId "${locus.locusId}"`);
      }
      seenLoci.add(locus.locusId);
    }
    if (room.roomId === "atrium" && room.hubZones?.sanctuaryExitDoor?.graded !== false) {
      errors.push("Atrium Sanctuary Exit Door (S1.4) must remain strictly graded: false");
    }
    for (const enc of room.encounters || []) {
      for (const gid of enc.guestIds || []) {
        if (!guestIds.has(gid)) {
          errors.push(`${room.roomId}/${enc.encounterId}: unknown guestId "${gid}"`);
        }
      }
      for (const turn of enc.turns || []) {
        if (!guestIds.has(turn.speakerId)) {
          errors.push(`${room.roomId}/${enc.encounterId}/${turn.turnId}: unknown speakerId "${turn.speakerId}"`);
        }
        for (const cue of turn.readCues || []) {
          if (cue.revealsLackTag && !lackTags.has(cue.revealsLackTag)) {
            errors.push(`${turn.turnId}/${cue.cueId}: unknown revealsLackTag "${cue.revealsLackTag}"`);
          }
        }
        for (const mv of turn.moves || []) {
          for (const tag of mv.resonatesWith || []) {
            if (!lackTags.has(tag)) {
              errors.push(`${turn.turnId}/${mv.moveId}: unknown resonatesWith tag "${tag}"`);
            }
          }
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

function getGuest(worldBible, guestId) {
  return (worldBible?.guests || []).find((g) => g.guestId === guestId) || null;
}

function makeSnapshot(economy, turnIndex, turnId, moveId = null) {
  return {
    turnIndex,
    turnId,
    moveId,
    unitive_ground: Math.round(economy.unitive_ground),
    mask_bleed: Math.round(economy.mask_bleed),
    dynamic_friction: Math.round(economy.dynamic_friction),
    mutual_vitality: Math.round(economy.mutual_vitality),
  };
}

export function getCurrentEncounter(room, encounterId) {
  if (!room?.encounters?.length) return null;
  if (encounterId) {
    return room.encounters.find((e) => e.encounterId === encounterId) || room.encounters[0];
  }
  return room.encounters[0];
}

export function getCurrentTurn(session) {
  if (!session?.encounter?.turns?.length) return null;
  return (
    session.encounter.turns.find((t) => t.turnId === session.currentTurnId) ||
    session.encounter.turns[session.turnIndex] ||
    null
  );
}

export function isSovereignWindowUnlocked(session) {
  const turn = getCurrentTurn(session);
  const sw = turn?.sovereignWindow;
  if (!sw) return false;
  const hasCue =
    !sw.requiresCueId || (session.inspectedCueIds || []).includes(sw.requiresCueId);
  const bleedOk =
    sw.requiresMaxBleed == null ||
    (session.economy?.mask_bleed ?? 0) <= sw.requiresMaxBleed;
  return hasCue && bleedOk;
}

export function applyCrossRoomFlags(
  startingEconomy,
  flagModifiers = {},
  persistedFlags = {}
) {
  const economy = { ...(startingEconomy || INITIAL_SESSION_ECONOMY) };
  const appliedModifiers = [];

  for (const [flagKey, mod] of Object.entries(flagModifiers || {})) {
    if (!persistedFlags?.[flagKey] || !mod || typeof mod !== "object") continue;
    const delta = mod.economyDelta || {};
    for (const metric of [
      "unitive_ground",
      "mask_bleed",
      "dynamic_friction",
      "mutual_vitality",
    ]) {
      if (typeof delta[metric] === "number" && Number.isFinite(delta[metric])) {
        economy[metric] = clamp((economy[metric] ?? 0) + delta[metric]);
      }
    }
    appliedModifiers.push({
      flag: flagKey,
      effect: mod.effect || null,
      description: mod.description || flagKey,
      economyDelta: delta,
    });
  }

  return { economy, appliedModifiers };
}

export function createSalonSession({
  room,
  encounterId = null,
  worldBible,
  persistentSalon = null,
  kihonMastery = {},
  sandboxMode = false,
}) {
  const encounter = getCurrentEncounter(room, encounterId);
  const startEcon = {
    ...INITIAL_SESSION_ECONOMY,
    ...(encounter?.startingEconomy || {}),
    mask_upkeep_mult: 1.0,
    frictionRatePerTurn: 0,
    activeMaskId: "M00",
    primedTurnsRemaining: 0,
    turnsInCurrentStance: 0,
  };

  // Cross-room Silent State Flag consequence
  let appliedFlagModifiers = [];
  if (room?.flagModifiers) {
    const flagResult = applyCrossRoomFlags(
      startEcon,
      room.flagModifiers,
      persistentSalon?.flags || {}
    );
    Object.assign(startEcon, flagResult.economy);
    appliedFlagModifiers = flagResult.appliedModifiers;
  } else if (
    persistentSalon?.flags?.camila_baited_pd03 &&
    room?.roomId !== "pd03-siren" &&
    encounter?.guestIds?.includes("guest-camila")
  ) {
    startEcon.dynamic_friction = clamp(startEcon.dynamic_friction + 15);
  }

  const roomDynamics = encounter?.roomDynamics
    ? {
        realDeciderId: encounter.roomDynamics.realDeciderId || null,
        activeTriangle: encounter.roomDynamics.activeTriangle
          ? { ...encounter.roomDynamics.activeTriangle }
          : null,
        roomTemperature: encounter.roomDynamics.roomTemperature || "neutral",
      }
    : null;

  const firstTurn = encounter?.turns?.[0] || null;
  return {
    roomId: room?.roomId || "atrium",
    encounterId: encounter?.encounterId || null,
    encounter,
    worldBible,
    beat: "GROUND",
    turnIndex: 0,
    currentTurnId: firstTurn?.turnId || null,
    economy: startEcon,
    roomDynamics,
    appliedFlagModifiers,
    stance: { status: "neutral", temp: "neutral" },
    inspectedCueIds: [],
    discoveredLackTags: {}, // { [guestId]: string[] }
    lureImmune: false,
    sealTempoUsed: false,
    lastBark: null,
    lastCrack: null,
    sovereignSealEarned: false,
    finished: !firstTurn,
    history: [makeSnapshot(startEcon, 0, firstTurn?.turnId || "start", null)],
    turnLog: [],
    alignmentDelta: { ambition: 0, integration: 0 },
    compassDelta: { receptive: 0, autonomous: 0, competitive: 0, steward: 0 },
    weakGateDelta: {
      vitality: 0,
      reversibility: 0,
      recognition: 0,
      othelloError: 0,
      incongruence: 0,
      maskCracks: 0,
    },
    flagsToSet: {},
    guestTrustDelta: {},
    activeKihonBuffs: {
      w1p1: Boolean(kihonMastery?.["W1-P1"]?.mastered),
      w1p2: Boolean(kihonMastery?.["W1-P2"]?.mastered),
      w1p3: Boolean(kihonMastery?.["W1-P3"]?.mastered),
      w1p4: Boolean(kihonMastery?.["W1-P4"]?.mastered),
    },
    sandboxMode: Boolean(sandboxMode),
    exhaledThisTurn: false,
    namedFeelingThisTurn: false,
  };
}

export function deriveDiegeticState(session) {
  const econ = session?.economy || INITIAL_SESSION_ECONOMY;
  const ground = clamp(econ.unitive_ground);
  const bleed = clamp(econ.mask_bleed);
  const friction = clamp(econ.dynamic_friction);
  const vitality = clamp(econ.mutual_vitality);

  const opticalDistortion = bleed >= 55;
  const hubrisDanger =
    bleed >= 85 || (ground < 30 && econ.activeMaskId !== "M00");
  const chromaticIntensity = opticalDistortion
    ? Number(Math.min(1, (bleed - 50) / 40).toFixed(2))
    : 0;
  const vignetteStrength = Number(
    Math.min(0.88, Math.max(0.18, (100 - ground) / 105 + 0.18)).toFixed(2)
  );
  const portraitFraming =
    friction <= 30 ? "eye-level" : friction <= 65 ? "angled-wide" : "distant";
  const rimGlow = Number(
    Math.min(1, Math.max(0, (vitality - 40) / 60)).toFixed(2)
  );

  return {
    vignetteStrength,
    opticalDistortion,
    chromaticIntensity,
    portraitFraming,
    rimGlow,
    primedPulse: (econ.primedTurnsRemaining || 0) > 0,
    hubrisDanger,
    activeMaskId: econ.activeMaskId || "M00",
    lastCrack: session?.lastCrack || null,
    lureImmune: Boolean(session?.lureImmune),
  };
}

export function salonReducer(session, action) {
  if (!session || !action?.type) return session;

  switch (action.type) {
    case "ADVANCE_BEAT": {
      const nextBeat = SALON_BEATS.includes(action.beat)
        ? action.beat
        : session.beat === "GROUND"
          ? "READ"
          : session.beat === "READ"
            ? "ACT"
            : session.beat;
      return { ...session, beat: nextBeat };
    }

    case "EXHALE_ZERO": {
      if (session.exhaledThisTurn) {
        return {
          ...session,
          lastBark: {
            speaker: "System",
            tone: "calm",
            text: "3-2-1 Exhale already used on this beat — make your read or move.",
          },
        };
      }
      const groundGain = session.activeKihonBuffs?.w1p1 ? 13 : 8;
      const nextEcon = {
        ...session.economy,
        unitive_ground: clamp(session.economy.unitive_ground + groundGain),
        mask_bleed: clamp(session.economy.mask_bleed - 10),
      };
      return {
        ...session,
        economy: nextEcon,
        exhaledThisTurn: true,
        lastBark: {
          speaker: "System",
          tone: "calm",
          text: session.activeKihonBuffs?.w1p1
            ? `3-2-1 Exhale (W1·P1 Kihon) — +${groundGain} Ground, -10 Bleed.`
            : "3-2-1 Exhale — somatic noise lowered, Ground steadied.",
        },
      };
    }

    case "NAME_FEELING": {
      if (!session.activeKihonBuffs?.w1p2 || session.namedFeelingThisTurn) {
        return session;
      }
      const nextEcon = {
        ...session.economy,
        mask_bleed: clamp(session.economy.mask_bleed - 10),
      };
      return {
        ...session,
        economy: nextEcon,
        namedFeelingThisTurn: true,
        lastBark: {
          speaker: "System",
          tone: "calm",
          text: "Clean feeling named (W1·P2 Kihon) — -10 Mask Bleed before Optical Distortion.",
        },
      };
    }

    case "SET_STANCE": {
      const nextStance = {
        status: action.status || session.stance.status,
        temp: action.temp || session.stance.temp,
      };
      const changed =
        nextStance.status !== session.stance.status ||
        nextStance.temp !== session.stance.temp;
      return {
        ...session,
        stance: nextStance,
        economy: {
          ...session.economy,
          turnsInCurrentStance: changed
            ? 0
            : session.economy.turnsInCurrentStance,
        },
      };
    }

    case "EQUIP_MASK": {
      const nextMaskId = action.maskId || "M00";
      if (nextMaskId === "M00") {
        // Voluntary Queen Victoria Circuit Breaker
        return {
          ...session,
          lureImmune: true,
          lastCrack: null,
          economy: {
            ...session.economy,
            activeMaskId: "M00",
            mask_bleed: 0,
            mask_upkeep_mult: 1.0,
          },
          lastBark: {
            speaker: "System",
            tone: "calm",
            text: "M00 Queen Victoria engaged — Mask-Bleed reset to 0, immune to active lures this turn.",
          },
        };
      }
      return {
        ...session,
        lureImmune: false,
        economy: {
          ...session.economy,
          activeMaskId: nextMaskId,
        },
      };
    }

    case "USE_SEAL_VERB": {
      if (action.verbId === "tempo_slow" && !session.sealTempoUsed) {
        return {
          ...session,
          sealTempoUsed: true,
          economy: {
            ...session.economy,
            primedTurnsRemaining: 2,
            dynamic_friction: clamp(session.economy.dynamic_friction - 10),
            mask_bleed: clamp(session.economy.mask_bleed - 10),
          },
          lastBark: {
            speaker: "Seal of Still Water",
            tone: "sovereign",
            text: "Tempo Slow activated — the room settles into a Privileged Moment.",
          },
        };
      }
      return session;
    }

    case "INSPECT_CUE": {
      const turn = getCurrentTurn(session);
      const cue = (turn?.readCues || []).find((c) => c.cueId === action.cueId);
      if (!cue) return session;

      const already = session.inspectedCueIds.includes(cue.cueId);
      const nextInspected = already
        ? session.inspectedCueIds
        : [...session.inspectedCueIds, cue.cueId];

      const diegetic = deriveDiegeticState(session);
      const distorted = diegetic.opticalDistortion;

      // Clean read reveals the guest's hidden dominantLackTag
      const nextLackTags = { ...session.discoveredLackTags };
      let nextWeak = session.weakGateDelta;
      if (!distorted && cue.revealsLackTag && turn.speakerId) {
        const cur = new Set(nextLackTags[turn.speakerId] || []);
        cur.add(cue.revealsLackTag);
        nextLackTags[turn.speakerId] = [...cur];
      } else if (distorted && cue.isBenign && !already) {
        nextWeak = {
          ...nextWeak,
          othelloError: (nextWeak.othelloError || 0) + 1,
        };
      }

      return {
        ...session,
        inspectedCueIds: nextInspected,
        discoveredLackTags: nextLackTags,
        weakGateDelta: nextWeak,
      };
    }

    case "CHOOSE_MOVE": {
      if (session.finished) return session;
      const turn = getCurrentTurn(session);
      if (!turn) return session;

      const isSovereignMove =
        Boolean(turn.sovereignWindow) &&
        action.moveId === turn.sovereignWindow.moveId &&
        isSovereignWindowUnlocked(session);

      const move = isSovereignMove
        ? {
            ...turn.sovereignWindow,
            tags: ["BRIGHT", "INTEGRATION"],
            beatRole: "STRIKE",
            effects: {
              ground: 5,
              bleed: -15,
              friction: -15,
              vitality: 25,
              frictionRate: 0,
            },
            nextTurnId:
              turn.moves?.[0]?.nextTurnId || "END_ENCOUNTER",
          }
        : (turn.moves || []).find((m) => m.moveId === action.moveId);

      if (!move) return session;

      const speaker = getGuest(session.worldBible, turn.speakerId);
      const nextEcon = { ...session.economy };
      const nextAlign = { ...session.alignmentDelta };
      const nextCompass = { ...session.compassDelta };
      const nextWeak = { ...session.weakGateDelta };
      const nextFlags = { ...session.flagsToSet };
      const nextTrust = { ...session.guestTrustDelta };

      const tags = move.tags || [];
      const intentKey = String(move.powerIntent || "").toLowerCase();
      const wasPrimed = (nextEcon.primedTurnsRemaining || 0) > 0;
      const preEcon = { ...session.economy };
      const prePressureBand = classifyPressureBand(preEcon);

      // Apply persistent friction upkeep from prior SHADOW escalations
      if (nextEcon.frictionRatePerTurn > 0) {
        nextEcon.dynamic_friction = clamp(
          nextEcon.dynamic_friction + nextEcon.frictionRatePerTurn
        );
      }

      let barkText = move.bark || "";
      let barkTone = "neutral";
      let absenceFailed = false;
      let incongruent = false;
      let resonant = false;
      let mirrorRepulsion = false;
      let detriangled = false;
      let crackInfo = null;
      const nextRoomDynamics = session.roomDynamics
        ? {
            ...session.roomDynamics,
            activeTriangle: session.roomDynamics.activeTriangle
              ? { ...session.roomDynamics.activeTriangle }
              : null,
          }
        : null;

      // Check 2-Beat Absence Rule for WITHDRAW
      if (move.beatRole === "WITHDRAW" && !wasPrimed && !isSovereignMove) {
        absenceFailed = true;
        barkText =
          "Your pull-back fell flat — the moment wasn't primed first.";
        barkTone = "muted";
        nextEcon.unitive_ground = clamp(nextEcon.unitive_ground - 5);
        nextEcon.turnsInCurrentStance += 1;
      } else {
        const eff = {
          ground: move.effects?.ground ?? 0,
          bleed: move.effects?.bleed ?? 0,
          friction: move.effects?.friction ?? 0,
          vitality: move.effects?.vitality ?? 0,
          frictionRate: move.effects?.frictionRate ?? 0,
        };

        // Check Stance Congruence Duel
        if (
          !isSovereignMove &&
          move.expectedStance &&
          (move.expectedStance.status !== session.stance.status ||
            move.expectedStance.temp !== session.stance.temp)
        ) {
          incongruent = true;
          nextWeak.incongruence += 1;
          nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction + 15);
          if (eff.vitality > 0) eff.vitality = Math.round(eff.vitality * 0.5);
          if (eff.ground > 0) eff.ground = Math.round(eff.ground * 0.5);
          if (speaker?.barks?.incongruence) {
            barkText = speaker.barks.incongruence;
            barkTone = "warning";
          }
        }

        // Check Lock-and-Key Resonance (Victim Theory)
        const speakerDiscovered = session.discoveredLackTags[turn.speakerId] || [];
        const moveResonates = (move.resonatesWith || []).some((tag) =>
          speakerDiscovered.includes(tag)
        );
        const maskResonates =
          nextEcon.activeMaskId !== "M00" &&
          speakerDiscovered.some((tag) =>
            session.worldBible?.lackTagMatrix?.[tag]?.resonatesWithMasks?.includes(
              nextEcon.activeMaskId
            )
          );
        if (moveResonates || maskResonates) {
          resonant = true;
          eff.vitality += 15;
          if (eff.ground < 0) eff.ground = Math.round(eff.ground * 0.5);
        }

        // Check Mirror Repulsion
        if (
          !isSovereignMove &&
          nextEcon.activeMaskId !== "M00" &&
          speaker?.repulsionMasks?.includes(nextEcon.activeMaskId)
        ) {
          mirrorRepulsion = true;
          nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction + 20);
          if (speaker?.barks?.repulsion) {
            barkText = speaker.barks.repulsion;
            barkTone = "danger";
          }
        }

        // Check STRIKE without PRIME penalty
        if (move.beatRole === "STRIKE" && move.requiresPrimed && !wasPrimed && !isSovereignMove) {
          if (eff.vitality > 0) eff.vitality = Math.round(eff.vitality * 0.5);
        }

        // Shadow Escalation rule: doubles mask_bleed upkeep until doffed
        if (tags.includes("SHADOW")) {
          nextEcon.mask_upkeep_mult = 2.0;
          if (eff.bleed > 0) {
            eff.bleed = Math.round(eff.bleed * nextEcon.mask_upkeep_mult);
          }
          nextEcon.frictionRatePerTurn += eff.frictionRate || 6;
          if (!incongruent && !mirrorRepulsion) barkTone = "shadow";
        } else if (tags.includes("INTEGRATION") || move.powerIntent === "STEWARD") {
          barkTone = isSovereignMove ? "sovereign" : "bright";
        }

        // W1-P3 Kihon passive: holding silence / withdrawing reduces friction spikes by 20%
        if (
          session.activeKihonBuffs?.w1p3 &&
          eff.friction > 0 &&
          (move.beatRole === "WITHDRAW" ||
            /m00|doff|pause|still/i.test(String(move.moveId || "")))
        ) {
          eff.friction = Math.round(eff.friction * 0.8);
        }

        // Apply deltas
        nextEcon.unitive_ground = clamp(nextEcon.unitive_ground + eff.ground);
        nextEcon.mask_bleed = clamp(nextEcon.mask_bleed + eff.bleed);
        nextEcon.dynamic_friction = clamp(
          nextEcon.dynamic_friction + eff.friction
        );
        nextEcon.mutual_vitality = clamp(
          nextEcon.mutual_vitality + eff.vitality
        );

        // Multi-party room dynamics & Bk3-detriangle bonus (Phase 3, additive)
        if (nextRoomDynamics) {
          if (move.beltTag === "Bk3-detriangle") {
            nextRoomDynamics.activeTriangle = null;
            nextRoomDynamics.roomTemperature = "aligned";
            nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction - 15);
            detriangled = true;
          } else if (tags.includes("SHADOW")) {
            nextRoomDynamics.roomTemperature = "volatile";
          }
        }

        // Voluntary M00 / Doffing move resets bleed & upkeep
        if (
          String(move.moveId).includes("m00") ||
          String(move.moveId).includes("doff")
        ) {
          nextEcon.activeMaskId = "M00";
          nextEcon.mask_bleed = 0;
          nextEcon.mask_upkeep_mult = 1.0;
        }

        // 2-Beat Pre-Suasion window update
        if (move.beatRole === "PRIME") {
          nextEcon.primedTurnsRemaining = 2;
        } else {
          nextEcon.primedTurnsRemaining = Math.max(
            0,
            (nextEcon.primedTurnsRemaining || 0) - 1
          );
        }
        nextEcon.turnsInCurrentStance += 1;

        // Track Alignment & McClelland Power Compass
        if (tags.includes("AMBITION")) nextAlign.ambition += 1;
        if (tags.includes("INTEGRATION")) nextAlign.integration += 1;
        if (intentKey in nextCompass) nextCompass[intentKey] += 1;

        // Weak-gate telemetry
        if (eff.vitality <= -15) nextWeak.vitality += 1;
        if (tags.includes("PLAYER_MANIPULATION")) nextWeak.reversibility += 1;
        if (move.beatRole === "PASSIVE") nextWeak.recognition += 1;

        // Silent flags & trust
        if (move.setsFlag) nextFlags[move.setsFlag] = true;
        if (turn.speakerId) {
          nextTrust[turn.speakerId] =
            (nextTrust[turn.speakerId] || 0) +
            (eff.vitality > 0 ? 12 : eff.vitality < 0 ? -10 : 0);
        }
      }

      // Check involuntary Anti-Seducer Mask Crack
      if (
        nextEcon.activeMaskId !== "M00" &&
        (nextEcon.mask_bleed >= 85 || nextEcon.unitive_ground < 30)
      ) {
        const reg = session.worldBible?.maskRegistry?.[nextEcon.activeMaskId];
        crackInfo = {
          maskId: nextEcon.activeMaskId,
          maskName: reg?.name || nextEcon.activeMaskId,
          crackName: reg?.crackName || "Shadow Collapse",
          crackDescription:
            reg?.crackDescription || "Mask broke under ungrounded strain.",
        };
        nextWeak.maskCracks += 1;
        nextEcon.activeMaskId = "M00";
        nextEcon.mask_upkeep_mult = 1.0;
        barkText = speaker?.barks?.maskCrack || `${crackInfo.crackName}! ${barkText}`;
        barkTone = "crack";
      }

      const sovereignSealEarned =
        session.sovereignSealEarned || Boolean(move.unlocksSovereignSeal);

      const turnCueIds = new Set((turn.readCues || []).map((c) => c.cueId));
      const inspectedThisTurn = (session.inspectedCueIds || []).filter((id) =>
        turnCueIds.has(id)
      ).length;

      const nextLog = [
        ...session.turnLog,
        {
          turnIndex: session.turnIndex,
          turnId: turn.turnId,
          guestId: turn.speakerId || null,
          speakerName: speaker?.name || turn.speakerId,
          maskId: preEcon.activeMaskId || "M00",
          stance: session.stance?.status || "neutral",
          pressureBand: prePressureBand,
          beatRole: move.beatRole || null,
          wasPrimed,
          inspectedCueCount: inspectedThisTurn,
          availableCueCount: turnCueIds.size,
          groundDelta: nextEcon.unitive_ground - preEcon.unitive_ground,
          frictionDelta: nextEcon.dynamic_friction - preEcon.dynamic_friction,
          bleedDelta: nextEcon.mask_bleed - preEcon.mask_bleed,
          bleedAfter: nextEcon.mask_bleed,
          vitalityDelta: nextEcon.mutual_vitality - preEcon.mutual_vitality,
          moveId: move.moveId,
          moveLabel: move.label,
          tags,
          powerIntent: move.powerIntent || null,
          isSovereignWindow: isSovereignMove,
          absenceFailed,
          incongruent,
          resonant,
          mirrorRepulsion,
          detriangled,
          crackName: crackInfo?.crackName || null,
          bark: barkText,
        },
      ];

      // Determine next turn
      const nextTurnId = move.nextTurnId || "END_ENCOUNTER";
      const nextTurnIdx =
        nextTurnId === "END_ENCOUNTER"
          ? -1
          : (session.encounter?.turns || []).findIndex(
              (t) => t.turnId === nextTurnId
            );
      const finished = nextTurnId === "END_ENCOUNTER" || nextTurnIdx === -1;

      const nextHistory = [
        ...session.history,
        makeSnapshot(
          nextEcon,
          session.turnIndex + 1,
          finished ? "END" : nextTurnId,
          move.moveId
        ),
      ];

      return {
        ...session,
        economy: nextEcon,
        roomDynamics: nextRoomDynamics,
        beat: finished ? "WITNESS" : "READ",
        turnIndex: finished ? session.turnIndex : nextTurnIdx,
        currentTurnId: finished ? null : nextTurnId,
        lureImmune: false,
        exhaledThisTurn: false,
        namedFeelingThisTurn: false,
        lastBark: barkText
          ? {
              speaker: speaker?.name || "System",
              tone: barkTone,
              text: barkText,
            }
          : session.lastBark,
        lastCrack: crackInfo,
        sovereignSealEarned,
        finished,
        history: nextHistory,
        turnLog: nextLog,
        alignmentDelta: nextAlign,
        compassDelta: nextCompass,
        weakGateDelta: nextWeak,
        flagsToSet: nextFlags,
        guestTrustDelta: nextTrust,
      };
    }

    default:
      return session;
  }
}

export function evaluateGalaOutcome(session) {
  if (!session || !session.finished) {
    return { standardClear: false, sovereignClear: false };
  }
  const econ = session.economy || {};
  const maskCracks = session.weakGateDelta?.maskCracks || 0;
  const sovereignClear =
    (econ.mutual_vitality ?? 0) >= 75 &&
    (econ.dynamic_friction ?? 100) <= 25 &&
    maskCracks === 0;
  return {
    standardClear: true,
    sovereignClear,
  };
}

export function commitEncounterToSalonState(
  prevSalon,
  session,
  keystoneSubmission = null
) {
  const base = mergeSalonState(prevSalon);
  if (!session || session.sandboxMode) return base;

  const nextTrust = { ...base.guestTrust };
  for (const [gid, delta] of Object.entries(session.guestTrustDelta || {})) {
    nextTrust[gid] = Math.max(-100, Math.min(100, (nextTrust[gid] || 0) + delta));
  }

  const nextCleared = { ...base.clearedRooms };
  const roomId = session.roomId;
  const isMultiPartyBoss = session.encounter?.type === "multi_party_boss";
  const isCrucibleOrRunwayClear =
    session.encounter?.type === "crucible_boss" ||
    session.encounter?.type === "implicit_runway" ||
    session.encounter?.type === "mastery_sweep";

  if (roomId && isMultiPartyBoss) {
    const prevRoom = nextCleared[roomId] || {};
    const vitality = Math.round(session.economy?.mutual_vitality ?? 50);
    const outcome = evaluateGalaOutcome(session);
    nextCleared[roomId] = {
      ...prevRoom,
      standard: Boolean(prevRoom.standard || outcome.standardClear),
      sovereign: Boolean(prevRoom.sovereign || outcome.sovereignClear),
      bestVitality: Math.max(prevRoom.bestVitality || 0, vitality),
      lastClearedAt: new Date().toISOString(),
    };
  } else if (roomId && isCrucibleOrRunwayClear) {
    const prevRoom = nextCleared[roomId] || {};
    const vitality = Math.round(session.economy?.mutual_vitality ?? 50);
    nextCleared[roomId] = {
      ...prevRoom,
      standard: Boolean(
        prevRoom.standard ||
          (session.roomId === "atrium" ||
            session.encounter?.type === "crucible_boss" ||
            vitality >= 45)
      ),
      sovereign: Boolean(prevRoom.sovereign || session.sovereignSealEarned),
      bestVitality: Math.max(prevRoom.bestVitality || 0, vitality),
      lastClearedAt: new Date().toISOString(),
    };
  }

  const nextKeystone = { ...base.keystoneLedger };
  if (keystoneSubmission && roomId) {
    nextKeystone[roomId] = {
      hook: String(keystoneSubmission.hook || ""),
      flinch: String(keystoneSubmission.flinch || ""),
      reversible: String(keystoneSubmission.reversible || ""),
      hookCorrect: Boolean(keystoneSubmission.hookCorrect),
      committedAt: new Date().toISOString(),
    };
  }

  const nextSealCharges = { ...base.sealCharges };
  if (roomId === "pd03-siren" && nextCleared["pd03-siren"]?.standard) {
    nextSealCharges.tempo_slow = Math.max(1, nextSealCharges.tempo_slow || 0);
  }

  return {
    ...base,
    flags: { ...base.flags, ...(session.flagsToSet || {}) },
    guestTrust: nextTrust,
    alignment: {
      ambition: base.alignment.ambition + (session.alignmentDelta?.ambition || 0),
      integration:
        base.alignment.integration + (session.alignmentDelta?.integration || 0),
    },
    powerCompass: {
      receptive: base.powerCompass.receptive + (session.compassDelta?.receptive || 0),
      autonomous:
        base.powerCompass.autonomous + (session.compassDelta?.autonomous || 0),
      competitive:
        base.powerCompass.competitive + (session.compassDelta?.competitive || 0),
      steward: base.powerCompass.steward + (session.compassDelta?.steward || 0),
    },
    clearedRooms: nextCleared,
    keystoneLedger: nextKeystone,
    sealCharges: nextSealCharges,
    ecdWeakGates: {
      vitality: base.ecdWeakGates.vitality + (session.weakGateDelta?.vitality || 0),
      reversibility:
        base.ecdWeakGates.reversibility +
        (session.weakGateDelta?.reversibility || 0),
      recognition:
        base.ecdWeakGates.recognition + (session.weakGateDelta?.recognition || 0),
      othelloError:
        base.ecdWeakGates.othelloError +
        (session.weakGateDelta?.othelloError || 0),
      incongruence:
        base.ecdWeakGates.incongruence +
        (session.weakGateDelta?.incongruence || 0),
      maskCracks:
        base.ecdWeakGates.maskCracks + (session.weakGateDelta?.maskCracks || 0),
    },
  };
}
