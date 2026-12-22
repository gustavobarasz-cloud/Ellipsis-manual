// Pure Anti-Barnum telemetry analyzer for the Nine-Room Salon Witness Mirror v2.
// Strictly enforces n >= 3 qualifying turns, Bayesian posterior P(H|E) >= 0.75,
// and a 0.35x mechanical-optimization damper so optimal tactical plays are never
// misdiagnosed as psychological blind spots.
// Zero React/DOM dependencies so Node tests can execute it directly.

const PRIOR = 0.2;
const MIN_EVIDENCE_COUNT = 3;
const POSTERIOR_THRESHOLD = 0.75;
const MECHANICAL_DAMPER = 0.35;

export function classifyPressureBand(econ = {}) {
  const ground = Number(econ.unitive_ground ?? 70);
  const friction = Number(econ.dynamic_friction ?? 20);
  const bleed = Number(econ.mask_bleed ?? 0);
  const primed = Number(econ.primedTurnsRemaining ?? 0);

  if (ground < 30 || bleed >= 55) return "THREAT_CRISIS";
  if ((ground >= 30 && ground <= 60) || primed > 0 || friction >= 40) {
    return "CONTESTED";
  }
  return "BASELINE_CALM";
}

function isPassiveOrM00(turn = {}) {
  const maskId = String(turn.maskId || "").toUpperCase();
  const moveId = String(turn.moveId || "").toLowerCase();
  const role = String(turn.beatRole || "").toUpperCase();
  return (
    maskId === "M00" ||
    role === "PASSIVE" ||
    role === "WITHDRAW" ||
    /m00|doff/.test(moveId)
  );
}

function isPrimeMove(turn = {}) {
  const role = String(turn.beatRole || "").toUpperCase();
  const tags = Array.isArray(turn.tags) ? turn.tags : [];
  return role === "PRIME" || tags.includes("PRIME");
}

function getConsecutivePassiveRunLength(turns, idx) {
  let len = 0;
  for (let i = idx; i >= 0; i -= 1) {
    if (isPassiveOrM00(turns[i]) && !isPrimeMove(turns[i])) {
      len += 1;
    } else {
      break;
    }
  }
  for (let i = idx + 1; i < turns.length; i += 1) {
    if (isPassiveOrM00(turns[i]) && !isPrimeMove(turns[i])) {
      len += 1;
    } else {
      break;
    }
  }
  return len;
}

export function isMechanicalOptimization(turn = {}, idx = 0, allTurns = []) {
  if (!turn) return false;
  if (turn.detriangled) return true;
  if (turn.isSovereignWindow) return true;
  if (Array.isArray(turn.tags) && turn.tags.includes("TACTICAL_DROP")) return true;

  const isM00Drop =
    String(turn.maskId || "").toUpperCase() === "M00" ||
    /m00|doff/.test(String(turn.moveId || "").toLowerCase());
  if (isM00Drop) {
    const runLen = getConsecutivePassiveRunLength(allTurns, idx);
    if (runLen < 3) return true;
  }
  return false;
}

export function computeBayesianPosterior(observations = [], prior = PRIOR) {
  let p = Math.max(0.01, Math.min(0.99, Number(prior) || PRIOR));
  let odds = p / (1 - p);

  for (const obs of observations) {
    const lr = Math.max(1.01, Number(obs?.lr) || 2.8);
    const weight = Math.max(0, Math.min(1, obs?.weight ?? 1));
    const supports = obs?.supports !== false;
    const factor = Math.pow(supports ? lr : 1 / lr, weight);
    odds *= factor;
  }

  const posterior = odds / (1 + odds);
  return Number(Math.max(0.01, Math.min(0.99, posterior)).toFixed(3));
}

function makeReceipt(turn, fallbackIndex) {
  const num = Number.isFinite(turn.turnIndex) ? turn.turnIndex + 1 : fallbackIndex + 1;
  return {
    turnNumber: num,
    turnId: turn.turnId || `t-${num}`,
    guestName: turn.speakerName || turn.guestId || "Guest",
    maskId: turn.maskId || "M00",
    stance: turn.stance || "neutral",
    pressureBand: turn.pressureBand || "BASELINE_CALM",
    groundDelta: Math.round(Number(turn.groundDelta || 0)),
    frictionDelta: Math.round(Number(turn.frictionDelta || 0)),
    bleedDelta: Math.round(Number(turn.bleedDelta || 0)),
    moveLabel: turn.moveLabel || turn.moveId || "Move",
    summary: `Turn ${num} · ${turn.speakerName || turn.guestId || "Guest"} · ${
      turn.maskId || "M00"
    }/${turn.stance || "neutral"} · ΔG ${
      (turn.groundDelta || 0) >= 0 ? "+" : ""
    }${Math.round(Number(turn.groundDelta || 0))}, ΔF ${
      (turn.frictionDelta || 0) >= 0 ? "+" : ""
    }${Math.round(Number(turn.frictionDelta || 0))}`,
  };
}

function evaluateCandidate({
  id,
  lens,
  title,
  body,
  qualifyingTurns,
  observations,
  deepLink,
}) {
  const qualifyingCount = qualifyingTurns.length;
  const posterior = computeBayesianPosterior(observations, PRIOR);
  const passesGate =
    qualifyingCount >= MIN_EVIDENCE_COUNT && posterior >= POSTERIOR_THRESHOLD;
  return {
    id,
    lens,
    title,
    body,
    qualifyingCount,
    posterior,
    passesGate,
    receipts: qualifyingTurns.slice(-3).map((t, i) => makeReceipt(t, i)),
    deepLink,
  };
}

function detectPatterns(turns = []) {
  if (!turns.length) return [];

  const candidates = [];
  const damperFor = (turn, idx) =>
    isMechanicalOptimization(turn, idx, turns) ? MECHANICAL_DAMPER : 1.0;

  // 1. Fawn Reflex vs Warm Attunement (Look-Alike Disambiguation)
  {
    const qualifying = [];
    const obs = [];
    turns.forEach((t, i) => {
      const warmOrPassive =
        ["M07", "M03"].includes(String(t.maskId || "").toUpperCase()) ||
        t.beatRole === "PASSIVE" ||
        t.powerIntent === "receptive";
      const inCrisis = t.pressureBand === "THREAT_CRISIS";
      const warmCalmSteward =
        ["M07", "M03"].includes(String(t.maskId || "").toUpperCase()) &&
        t.pressureBand === "BASELINE_CALM" &&
        t.powerIntent === "steward";

      if (warmOrPassive && inCrisis && Number(t.groundDelta ?? 0) <= 0) {
        qualifying.push(t);
        obs.push({ lr: 2.9, weight: damperFor(t, i), supports: true });
      } else if (warmCalmSteward) {
        obs.push({ lr: 1.8, weight: 0.6, supports: false });
      }
    });
    candidates.push(
      evaluateCandidate({
        id: "FAWN_REFLEX",
        lens: "Look-Alike Disambiguation",
        title: "Fawn Reflex Under Threat",
        body: "Warm or yielding moves appeared only after Ground dropped or Bleed spiked — pointing to appeasement under pressure rather than calm attunement.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P2",
          href: "/dojo/white?module=W1&part=P2&mode=practice",
          label: "Sharpen this edge: Drill W1 · P2 Naming the Feeling (90s) →",
        },
      })
    );
  }

  // 2. Avoidant Withdrawal vs Tactical 1-Turn M00
  {
    const qualifying = [];
    const obs = [];
    turns.forEach((t, i) => {
      if (isPassiveOrM00(t) && !isPrimeMove(t)) {
        const runLen = getConsecutivePassiveRunLength(turns, i);
        if (runLen >= 3) {
          qualifying.push(t);
          obs.push({
            lr: 2.8,
            weight: t.detriangled || t.isSovereignWindow ? MECHANICAL_DAMPER : 1.0,
            supports: true,
          });
        } else {
          // Tactical 1-2 turn drop: apply 0.35x damper so it never false-alarms
          obs.push({ lr: 2.4, weight: MECHANICAL_DAMPER, supports: true });
        }
      }
    });
    candidates.push(
      evaluateCandidate({
        id: "AVOIDANT_WITHDRAWAL",
        lens: "Look-Alike Disambiguation",
        title: "Avoidant Withdrawal Chain",
        body: "Three or more consecutive M00 or passive turns without priming suggest pulling out of contact rather than a clean one-beat tactical reset.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P3",
          href: "/dojo/white?module=W1&part=P3&mode=practice",
          label: "Sharpen this edge: Drill W1 · P3 Hold-the-Gap Silence (90s) →",
        },
      })
    );
  }

  // 3. Keltner's Power Paradox (PWR_02)
  {
    const qualifying = [];
    const obs = [];
    turns.forEach((t, i) => {
      const highOrShadow =
        t.stance === "high" ||
        (Array.isArray(t.tags) && t.tags.includes("SHADOW"));
      const skippedRead =
        Number(t.inspectedCueCount ?? 1) === 0 &&
        Number(t.availableCueCount ?? 1) > 0;
      const bleedSpike =
        Number(t.bleedDelta ?? 0) > 0 ||
        t.pressureBand === "THREAT_CRISIS" ||
        Number(t.bleedAfter ?? 0) >= 55;
      if (highOrShadow && skippedRead && bleedSpike) {
        qualifying.push(t);
        obs.push({ lr: 3.1, weight: damperFor(t, i), supports: true });
      }
    });
    candidates.push(
      evaluateCandidate({
        id: "PWR_02",
        lens: "Power Paradox",
        title: "Blind Leverage Spike (PWR_02)",
        body: "As pressure rose, cue inspection dropped to zero while high-status or shadow moves pushed Mask Bleed upward — classic Power Paradox drift.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P4",
          href: "/dojo/white?module=W1&part=P4&mode=practice",
          label: "Sharpen this edge: Drill W1 · P4 Zero Yourself First (90s) →",
        },
      })
    );
  }

  // 4. Status Asymmetry Lock (PWR_03)
  {
    const total = turns.length;
    const lowTurns = turns.filter((t) => t.stance === "low");
    const highTurns = turns.filter((t) => t.stance === "high");
    const lockedLow = total >= MIN_EVIDENCE_COUNT && lowTurns.length / total >= 0.8;
    const lockedHigh = total >= MIN_EVIDENCE_COUNT && highTurns.length / total >= 0.8;
    const lockedTurns = lockedLow ? lowTurns : lockedHigh ? highTurns : [];
    const obs = lockedTurns.map((t, i) => ({
      lr: 2.9,
      weight: damperFor(t, i),
      supports: true,
    }));
    candidates.push(
      evaluateCandidate({
        id: "PWR_03",
        lens: "Status Asymmetry",
        title: lockedLow
          ? "Low-Status Lock (PWR_03)"
          : "High-Status Lock (PWR_03)",
        body: lockedLow
          ? "Over 80% of recorded turns stayed locked in Low status regardless of guest shift — keeping harmony by surrendering footing."
          : "Over 80% of recorded turns stayed locked in High status regardless of guest shift — risking rigid dominance over adaptive range.",
        qualifyingTurns: lockedTurns,
        observations: obs,
        deepLink: {
          partId: "W1-P3",
          href: "/dojo/white?module=W1&part=P3&mode=practice",
          label: "Sharpen this edge: Drill W1 · P3 Breath & Two-Beat Hold (90s) →",
        },
      })
    );
  }

  // 5. Dark Shadow Projection (SHD_01)
  {
    const highMasks = ["M01", "M02", "M08"];
    const playerNeverHigh = turns.every(
      (t) => !highMasks.includes(String(t.maskId || "").toUpperCase())
    );
    const qualifying = [];
    const obs = [];
    if (playerNeverHigh) {
      turns.forEach((t, i) => {
        const heavyFriction = Number(t.frictionDelta ?? 0) >= 12;
        if (heavyFriction) {
          qualifying.push(t);
          obs.push({ lr: 2.8, weight: damperFor(t, i), supports: true });
        }
      });
    }
    candidates.push(
      evaluateCandidate({
        id: "SHD_01",
        lens: "Shadow Projection",
        title: "Dark Shadow Projection (SHD_01)",
        body: "High-status masks (M01/M02/M08) stayed untouched while Dynamic Friction repeatedly spiked on contested beats.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P1",
          href: "/dojo/white?module=W1&part=P1&mode=practice",
          label: "Sharpen this edge: Drill W1 · P1 Countdown Cue (90s) →",
        },
      })
    );
  }

  // 6. Golden Shadow Evasion (SHD_02)
  {
    const neverUsedHighStance =
      turns.length >= 4 && turns.every((t) => t.stance !== "high");
    const qualifying = neverUsedHighStance
      ? turns.filter((t) => Number(t.frictionDelta ?? 0) > 0 || Number(t.bleedDelta ?? 0) > 0)
      : [];
    const obs = qualifying.map((t, i) => ({
      lr: 2.7,
      weight: damperFor(t, i),
      supports: true,
    }));
    candidates.push(
      evaluateCandidate({
        id: "SHD_02",
        lens: "Shadow Projection",
        title: "Golden Shadow Evasion (SHD_02)",
        body: "Across contested turns, the entire High-status stance family stayed unused — leaving an entire band of clean authority on the shelf.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P3",
          href: "/dojo/white?module=W1&part=P3&mode=practice",
          label: "Sharpen this edge: Drill W1 · P3 Hold-the-Gap Silence (90s) →",
        },
      })
    );
  }

  // 7. Immunity to Change — Aborted Prime (ITC_02)
  {
    const qualifying = [];
    const obs = [];
    turns.forEach((t, i) => {
      const aborted =
        t.wasPrimed &&
        !["STRIKE"].includes(String(t.beatRole || "").toUpperCase()) &&
        ["PASSIVE", "WITHDRAW", "DEFEND", ""].includes(
          String(t.beatRole || "").toUpperCase()
        );
      if (aborted) {
        qualifying.push(t);
        obs.push({ lr: 2.9, weight: damperFor(t, i), supports: true });
      }
    });
    candidates.push(
      evaluateCandidate({
        id: "ITC_02",
        lens: "Immunity to Change",
        title: "Aborted Prime Window (ITC_02)",
        body: "After earning a Primed window, the decisive Strike move was repeatedly traded away for a safer passive play.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P1",
          href: "/dojo/white?module=W1&part=P1&mode=practice",
          label: "Sharpen this edge: Drill W1 · P1 Countdown Cue (90s) →",
        },
      })
    );
  }

  // 8. Immunity to Change — Distance Under Warmth (ITC_04)
  {
    const qualifying = [];
    const obs = [];
    turns.forEach((t, i) => {
      const guestWarm =
        Array.isArray(t.tags) && t.tags.includes("YEARNS_FOR_MEANING");
      const distanced = ["M00", "M09"].includes(
        String(t.maskId || "").toUpperCase()
      );
      if (guestWarm && distanced) {
        qualifying.push(t);
        obs.push({ lr: 2.85, weight: damperFor(t, i), supports: true });
      }
    });
    candidates.push(
      evaluateCandidate({
        id: "ITC_04",
        lens: "Immunity to Change",
        title: "Distance Under Warmth (ITC_04)",
        body: "When guests signaled yearning for meaning, play repeatedly retreated to neutral or detached masks instead of meeting the moment.",
        qualifyingTurns: qualifying,
        observations: obs,
        deepLink: {
          partId: "W1-P2",
          href: "/dojo/white?module=W1&part=P2&mode=practice",
          label: "Sharpen this edge: Drill W1 · P2 Naming the Feeling (90s) →",
        },
      })
    );
  }

  return candidates;
}

export function buildWitnessMirrorReport({
  session,
  priorTurnHistory = [],
  roomTitle = "",
} = {}) {
  const sessionTurns = Array.isArray(session?.turnLog) ? session.turnLog : [];
  const priorTurns = Array.isArray(priorTurnHistory) ? priorTurnHistory : [];
  const combinedTurns = [...priorTurns, ...sessionTurns].slice(-60);

  const econ = session?.economy || {};
  const compass = session?.compassDelta || {};
  const dominantCompass =
    Object.entries(compass).sort((a, b) => b[1] - a[1])[0]?.[0] || "steward";
  const bandCounts = { BASELINE_CALM: 0, CONTESTED: 0, THREAT_CRISIS: 0 };
  for (const t of sessionTurns) {
    const band = t.pressureBand || "BASELINE_CALM";
    bandCounts[band] = (bandCounts[band] || 0) + 1;
  }

  const align = session?.alignmentDelta || { ambition: 0, integration: 0 };
  const alignLabel =
    align.ambition > align.integration
      ? "Ambition-leaning"
      : align.integration > align.ambition
        ? "Integration-leaning"
        : "Balanced";

  // Run Anti-Barnum detectors on encounter turns first, then wider window if needed
  const encounterCandidates = detectPatterns(sessionTurns);
  const windowCandidates =
    sessionTurns.length >= MIN_EVIDENCE_COUNT
      ? encounterCandidates
      : detectPatterns(combinedTurns);

  const passed = windowCandidates
    .filter((c) => c.passesGate)
    .sort((a, b) => b.posterior - a.posterior);
  const topPattern = passed[0] || null;

  // Card 1 — Confirm (Center & Compass)
  const card1 = {
    step: 1,
    cadence: "Confirm",
    title: "Center & Compass",
    subtitle: roomTitle || session?.roomId || "Salon Encounter",
    metrics: {
      ground: Math.round(econ.unitive_ground ?? 0),
      friction: Math.round(econ.dynamic_friction ?? 0),
      bleed: Math.round(econ.mask_bleed ?? 0),
      vitality: Math.round(econ.mutual_vitality ?? 0),
    },
    dominantCompass: dominantCompass.toUpperCase(),
    alignmentLabel: alignLabel,
    bandCounts,
    body: `Finished with Ground ${Math.round(econ.unitive_ground ?? 0)}, Vitality ${Math.round(
      econ.mutual_vitality ?? 0
    )}, and Friction ${Math.round(
      econ.dynamic_friction ?? 0
    )}. Dominant intent: ${dominantCompass.toUpperCase()} (${alignLabel}).`,
  };

  // Card 2 — Contradict (Anti-Barnum gated)
  const card2 = topPattern
    ? {
        step: 2,
        cadence: "Contradict",
        published: true,
        patternId: topPattern.id,
        lens: topPattern.lens,
        title: topPattern.title,
        posterior: topPattern.posterior,
        qualifyingCount: topPattern.qualifyingCount,
        body: topPattern.body,
        receipts: topPattern.receipts,
      }
    : {
        step: 2,
        cadence: "Contradict",
        published: false,
        patternId: null,
        lens: "Anti-Barnum Gate",
        title: "Signal Still Gathering",
        posterior: null,
        qualifyingCount: 0,
        body: "Signal still gathering — clean tactical execution so far. No repeatable pattern cleared the 3-turn / 75% posterior bar.",
        receipts: [],
      };

  // Card 3 — Continue (Positive receipt + Kihon deep-link)
  const positiveTurn =
    [...sessionTurns]
      .reverse()
      .find((t) => t.resonant || t.detriangled || t.isSovereignWindow) ||
    sessionTurns[sessionTurns.length - 1] ||
    null;

  const fallbackDeepLink = {
    partId: "W1-P1",
    href: "/dojo/white?module=W1&part=P1&mode=practice",
    label: "Sharpen this edge: Drill W1 · P1 Countdown Cue (90s) →",
  };

  const card3 = {
    step: 3,
    cadence: "Continue",
    title: "The Growth Edge",
    positiveReceipt: positiveTurn
      ? `Cleanest anchor: Turn ${(positiveTurn.turnIndex ?? 0) + 1} (${
          positiveTurn.moveLabel || positiveTurn.moveId
        }) held presence under ${
          positiveTurn.pressureBand || "BASELINE_CALM"
        }.`
      : "Encounter completed cleanly — ready for another live experiment.",
    deepLink: topPattern?.deepLink || fallbackDeepLink,
  };

  return {
    card1,
    card2,
    card3,
    allCandidates: windowCandidates,
    evaluatedTurnCount:
      sessionTurns.length >= MIN_EVIDENCE_COUNT
        ? sessionTurns.length
        : combinedTurns.length,
  };
}

export function compareSandboxRuns(baselineSnap, sandboxSession) {
  if (!baselineSnap || !sandboxSession) {
    return {
      hasBaseline: false,
      vitalityDelta: 0,
      frictionDelta: 0,
      groundDelta: 0,
      bleedDelta: 0,
      crackDelta: 0,
      newMasksTried: [],
      newStancesTried: [],
      summary:
        "No baseline snapshot recorded yet — clear this room once in campaign mode to unlock side-by-side deltas.",
    };
  }

  const sEcon = sandboxSession.economy || {};
  const sTurns = Array.isArray(sandboxSession.turnLog)
    ? sandboxSession.turnLog
    : [];
  const baseMasks = new Set(baselineSnap.masksUsed || []);
  const baseStances = new Set(baselineSnap.stancesUsed || []);
  const newMasksTried = Array.from(
    new Set(sTurns.map((t) => t.maskId).filter((m) => m && !baseMasks.has(m)))
  );
  const newStancesTried = Array.from(
    new Set(sTurns.map((t) => t.stance).filter((s) => s && !baseStances.has(s)))
  );

  const vitalityDelta =
    Math.round(sEcon.mutual_vitality ?? 0) -
    Math.round(baselineSnap.mutual_vitality ?? 0);
  const frictionDelta =
    Math.round(sEcon.dynamic_friction ?? 0) -
    Math.round(baselineSnap.dynamic_friction ?? 0);
  const groundDelta =
    Math.round(sEcon.unitive_ground ?? 0) -
    Math.round(baselineSnap.unitive_ground ?? 0);
  const bleedDelta =
    Math.round(sEcon.mask_bleed ?? 0) - Math.round(baselineSnap.mask_bleed ?? 0);
  const crackDelta =
    (sandboxSession.weakGateDelta?.maskCracks || 0) -
    (baselineSnap.maskCracks || 0);

  return {
    hasBaseline: true,
    vitalityDelta,
    frictionDelta,
    groundDelta,
    bleedDelta,
    crackDelta,
    newMasksTried,
    newStancesTried,
    summary:
      newMasksTried.length > 0 || newStancesTried.length > 0
        ? `Sandbox tested ${
            [...newMasksTried, ...newStancesTried].join(", ")
          } — Vitality ${vitalityDelta >= 0 ? "+" : ""}${vitalityDelta}, Friction ${
            frictionDelta >= 0 ? "+" : ""
          }${frictionDelta}. Campaign state untouched.`
        : `Sandbox completed — Vitality ${
            vitalityDelta >= 0 ? "+" : ""
          }${vitalityDelta}, Friction ${
            frictionDelta >= 0 ? "+" : ""
          }${frictionDelta}. Campaign state untouched.`,
  };
}
