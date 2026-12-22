// Pure Phase 2 helpers composing src/lib/salonEngine.js without modifying it.
// Handles all 9 endogenous Seal verbs, interleaved wing mixer commits,
// unlock gates, and Phase 2 DAG/schema validation across all 13 rooms.

import {
  commitEncounterToSalonState,
  getCurrentTurn,
  salonReducer,
  validateSalonBundle,
} from "./salonEngine.js";

function clamp(v, lo = 0, hi = 100) {
  return Math.max(lo, Math.min(hi, Number.isFinite(v) ? v : lo));
}

export const SEAL_VERB_DEFS = {
  tempo_slow: {
    id: "tempo_slow",
    label: "Tempo Slow",
    roomId: "pd03-siren",
    effect: "Open Privileged Moment, -10 friction, -10 bleed",
  },
  bold_cut: {
    id: "bold_cut",
    label: "Bold Cut",
    roomId: "pd04-rake",
    effect: "-15 friction on high-heat pivots, prime 2 turns",
  },
  elevate_frame: {
    id: "elevate_frame",
    label: "Elevate Frame",
    roomId: "pd05-ideal-lover",
    effect: "+12 vitality, -8 mask-bleed",
  },
  lateral_sidestep: {
    id: "lateral_sidestep",
    label: "Lateral Sidestep",
    roomId: "pd06-dandy",
    effect: "-12 friction, reset Shadow upkeep multiplier to 1.0",
  },
  elastic_pause: {
    id: "elastic_pause",
    label: "Elastic Pause",
    roomId: "pd07-coquette",
    effect: "Prime 2 turns, +8 unitive ground",
  },
  still_frame: {
    id: "still_frame",
    label: "Still Frame",
    roomId: "pd08-star",
    effect: "Reveal speaker's hidden dominantLackTag immediately",
  },
  deflate_room: {
    id: "deflate_room",
    label: "Deflate Room",
    roomId: "pd09-natural",
    effect: "+10 unitive ground, clear Optical Distortion",
  },
  warm_dissent: {
    id: "warm_dissent",
    label: "Warm Dissent",
    roomId: "pd10-charmer",
    effect: "-12 friction, +10 mutual vitality",
  },
  anchor_room: {
    id: "anchor_room",
    label: "Anchor Room",
    roomId: "pd11-charismatic",
    effect: "Lure-immune crisis protection, zero friction rate, +8 ground",
  },
};

export const ROOM_TO_VERB = Object.fromEntries(
  Object.values(SEAL_VERB_DEFS).map((def) => [def.roomId, def.id])
);

export function applySealVerb(session, verbId) {
  if (!session || !verbId || !SEAL_VERB_DEFS[verbId]) return session;
  const used = session.usedSealVerbs || [];
  if (used.includes(verbId)) return session;

  const def = SEAL_VERB_DEFS[verbId];

  if (verbId === "tempo_slow") {
    const next = salonReducer(session, { type: "USE_SEAL_VERB", verbId: "tempo_slow" });
    return {
      ...next,
      usedSealVerbs: [...used, verbId],
    };
  }

  const nextEcon = { ...session.economy };
  const nextLackTags = { ...(session.discoveredLackTags || {}) };
  let lureImmune = Boolean(session.lureImmune);
  let barkText = `${def.label} activated — ${def.effect}.`;

  switch (verbId) {
    case "bold_cut":
      nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction - 15);
      nextEcon.primedTurnsRemaining = Math.max(2, nextEcon.primedTurnsRemaining || 0);
      break;
    case "elevate_frame":
      nextEcon.mutual_vitality = clamp(nextEcon.mutual_vitality + 12);
      nextEcon.mask_bleed = clamp(nextEcon.mask_bleed - 8);
      break;
    case "lateral_sidestep":
      nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction - 12);
      nextEcon.mask_upkeep_mult = 1.0;
      break;
    case "elastic_pause":
      nextEcon.primedTurnsRemaining = 2;
      nextEcon.unitive_ground = clamp(nextEcon.unitive_ground + 8);
      break;
    case "still_frame": {
      const turn = getCurrentTurn(session);
      const guest = turn
        ? (session.worldBible?.guests || []).find((g) => g.guestId === turn.speakerId)
        : null;
      if (guest?.dominantLackTag) {
        const cur = new Set(nextLackTags[guest.guestId] || []);
        cur.add(guest.dominantLackTag);
        nextLackTags[guest.guestId] = [...cur];
        barkText = `Still Frame — uncovered ${guest.name}'s hidden need: ${guest.dominantLackTag}.`;
      } else {
        barkText = "Still Frame — room settled, no hidden lack tag left on this speaker.";
      }
      break;
    }
    case "deflate_room":
      nextEcon.unitive_ground = clamp(nextEcon.unitive_ground + 10);
      nextEcon.mask_bleed = Math.min(45, clamp(nextEcon.mask_bleed - 15));
      break;
    case "warm_dissent":
      nextEcon.dynamic_friction = clamp(nextEcon.dynamic_friction - 12);
      nextEcon.mutual_vitality = clamp(nextEcon.mutual_vitality + 10);
      break;
    case "anchor_room":
      lureImmune = true;
      nextEcon.frictionRatePerTurn = 0;
      nextEcon.unitive_ground = clamp(nextEcon.unitive_ground + 8);
      break;
    default:
      return session;
  }

  return {
    ...session,
    economy: nextEcon,
    discoveredLackTags: nextLackTags,
    lureImmune,
    usedSealVerbs: [...used, verbId],
    lastBark: {
      speaker: `Seal · ${def.label}`,
      tone: "sovereign",
      text: barkText,
    },
  };
}

export function commitSalonEncounterWithVerbs(
  prevSalon,
  session,
  keystoneSubmission = null
) {
  const committed = commitEncounterToSalonState(
    prevSalon,
    session,
    keystoneSubmission
  );
  if (!session || session.sandboxMode) return committed;

  const roomId = session.roomId;
  const nextCleared = { ...committed.clearedRooms };

  // Handle Phase 2 wing mixer rooms (encounter.type === "interleaved_switching")
  if (roomId && session.encounter?.type === "interleaved_switching") {
    const prevRoom = nextCleared[roomId] || {};
    const vitality = Math.round(session.economy?.mutual_vitality ?? 50);
    nextCleared[roomId] = {
      ...prevRoom,
      standard: Boolean(prevRoom.standard || session.finished),
      sovereign: Boolean(prevRoom.sovereign || session.sovereignSealEarned),
      bestVitality: Math.max(prevRoom.bestVitality || 0, vitality),
      lastClearedAt: new Date().toISOString(),
    };
  }

  // Grant endogenous Seal charges for all 9 archetype rooms
  const nextSealCharges = { ...committed.sealCharges };
  const verbId = ROOM_TO_VERB[roomId];
  if (verbId && nextCleared[roomId]?.standard) {
    nextSealCharges[verbId] = Math.max(1, nextSealCharges[verbId] || 0);
  }

  return {
    ...committed,
    clearedRooms: nextCleared,
    sealCharges: nextSealCharges,
  };
}

export function isRoomUnlocked(room, clearedRooms = {}) {
  const reqs = room?.unlockRequires || [];
  if (reqs.length === 0) return true;
  return reqs.every((reqId) => Boolean(clearedRooms?.[reqId]?.standard));
}

export function validateSalonPhase2Bundle({
  worldBible,
  rooms = [],
  salonSeals = [],
}) {
  const errors = [];

  // Run base Phase 1 validator only on rooms with non-null maskId,
  // because wing mixer rooms intentionally carry maskId: null.
  const nonNullMaskRooms = rooms.filter((r) => r?.maskId != null);
  const baseRes = validateSalonBundle(worldBible, nonNullMaskRooms);
  if (!baseRes.valid) errors.push(...baseRes.errors);

  const guestIds = new Set((worldBible?.guests || []).map((g) => g.guestId));
  const maskIds = new Set(Object.keys(worldBible?.maskRegistry || {}));
  const lackTags = new Set(Object.keys(worldBible?.lackTagMatrix || {}));
  const sealIds = new Set((salonSeals || []).map((s) => s.id));
  const roomMap = new Map(rooms.map((r) => [r.roomId, r]));
  const seenLoci = new Set();

  for (const room of rooms) {
    if (!room?.roomId) {
      errors.push("Room missing roomId");
      continue;
    }

    if (room.maskId !== null && room.maskId !== undefined && !maskIds.has(room.maskId)) {
      errors.push(`${room.roomId}: unknown maskId "${room.maskId}"`);
    }

    if (room.sealId !== null && room.sealId !== undefined && !sealIds.has(room.sealId)) {
      errors.push(`${room.roomId}: unknown sealId "${room.sealId}"`);
    }

    if (
      room.roomId === "atrium" &&
      room.hubZones?.sanctuaryExitDoor?.graded !== false
    ) {
      errors.push("Atrium Sanctuary Exit Door (S1.4) must remain strictly graded: false");
    }

    for (const reqId of room.unlockRequires || []) {
      if (!roomMap.has(reqId)) {
        errors.push(`${room.roomId}: unlockRequires references missing room "${reqId}"`);
      }
    }

    for (const locus of room.lociObjects || []) {
      if (seenLoci.has(locus.locusId)) {
        errors.push(`Duplicate locusId "${locus.locusId}"`);
      }
      if (/^CM\d\d/i.test(locus.locusId)) {
        errors.push(`Salon locusId "${locus.locusId}" collides with CM Wing 3 namespace`);
      }
      seenLoci.add(locus.locusId);
    }

    for (const enc of room.encounters || []) {
      for (const gid of enc.guestIds || []) {
        if (!guestIds.has(gid)) {
          errors.push(`${room.roomId}/${enc.encounterId}: unknown guestId "${gid}"`);
        }
      }
      const turnIds = new Set((enc.turns || []).map((t) => t.turnId));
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
              errors.push(`${turn.turnId}/${mv.moveId}: unknown resonatesWith "${tag}"`);
            }
          }
          if (
            mv.nextTurnId &&
            mv.nextTurnId !== "END_ENCOUNTER" &&
            !turnIds.has(mv.nextTurnId)
          ) {
            errors.push(
              `${room.roomId}/${enc.encounterId}/${turn.turnId}/${mv.moveId}: invalid nextTurnId "${mv.nextTurnId}"`
            );
          }
        }
      }
    }
  }

  // DFS cycle detection on unlockRequires DAG
  const visiting = new Set();
  const visited = new Set();
  const hasCycle = (id) => {
    if (visiting.has(id)) return true;
    if (visited.has(id)) return false;
    visiting.add(id);
    const room = roomMap.get(id);
    for (const dep of room?.unlockRequires || []) {
      if (roomMap.has(dep) && hasCycle(dep)) return true;
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  };
  for (const id of roomMap.keys()) {
    if (hasCycle(id)) {
      errors.push(`Circular unlockRequires dependency detected involving "${id}"`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    roomCount: rooms.length,
    locusCount: seenLoci.size,
  };
}
