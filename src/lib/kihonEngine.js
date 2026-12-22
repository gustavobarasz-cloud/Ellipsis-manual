// Pure headless state machine for Phase 4 Kihon Micro-Drills.
// Supports RapidClassifier, ContrastDuel, LiveReflexRep (timed + Hold-the-Gap),
// and StoryHeatArena (active feeling-word production via WordLab classify()).
// Zero React/DOM dependencies so Node tests can execute it directly.

import { classify } from "./wordLab.js";

export function fisherYatesShuffle(list = [], rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const FAILURE_TAG_COPY = {
  othelloError:
    "story/verdict words or motive assumptions fired under pressure",
  incongruence:
    "control rules or posture cues slipped out of alignment under pressure",
  reversibility:
    "pace-caving, over-explaining, or abandoning agency under pressure",
  maskCracks:
    "reactive escalation or performative armor broke through under pressure",
};

function prepareItem(item, wave, { shuffleOptions = true, rng = Math.random } = {}) {
  const copy = { ...item };
  if (shuffleOptions && Array.isArray(copy.options)) {
    copy.options = fisherYatesShuffle(copy.options, rng);
  }
  if (shuffleOptions && Array.isArray(copy.quickTokens)) {
    copy.quickTokens = fisherYatesShuffle(copy.quickTokens, rng);
  }
  if (shuffleOptions && Array.isArray(copy.whisperLures)) {
    copy.whisperLures = fisherYatesShuffle(copy.whisperLures, rng);
  }
  return copy;
}

function buildWaveQueue(wave, opts) {
  const items = wave?.items || [];
  const ordered = opts.shuffleItems
    ? fisherYatesShuffle(items, opts.rng)
    : [...items];
  return ordered.map((item) => prepareItem(item, wave, opts));
}

export function createKihonSession(
  partPack,
  {
    shuffleItems = true,
    shuffleOptions = true,
    startWaveIndex = 0,
    rng = Math.random,
  } = {}
) {
  const waves = partPack?.waves || [];
  const clampedStart = Math.max(0, Math.min(waves.length - 1, startWaveIndex));
  const activeWave = waves[clampedStart] || null;
  const queue = activeWave
    ? buildWaveQueue(activeWave, { shuffleItems, shuffleOptions, rng })
    : [];

  return {
    partId: partPack?.partId || "unknown",
    title: partPack?.title || "",
    fsrsLocusId: partPack?.fsrsLocusId || null,
    salonDeepLink: partPack?.salonDeepLink || { roomId: "atrium", focusLens: "white" },
    salonBuff: partPack?.salonBuff || null,
    waves,
    waveIndex: clampedStart,
    shuffleItems,
    shuffleOptions,
    queue,
    initialWaveLength: queue.length,
    clearedInWave: 0,
    seenFirstAttemptIds: {}, // { [itemId]: true }
    waveStats: waves.map(() => ({
      firstAttempts: 0,
      firstCorrect: 0,
      misses: 0,
      requeued: 0,
    })),
    wave3FailureCounts: {}, // { [failureTag]: number }
    misses: [],
    lastFeedback: null,
    finished: !activeWave || queue.length === 0,
    receipt: null,
  };
}

export function getActiveWave(session) {
  if (!session?.waves?.length) return null;
  return session.waves[session.waveIndex] || null;
}

export function getCurrentItem(session) {
  if (!session || session.finished) return null;
  return session.queue?.[0] || null;
}

function pct(correct, total) {
  if (!total) return 100;
  return Math.round((correct / total) * 100);
}

export function buildReflexReceipt(session) {
  const stats = session?.waveStats || [];
  const calmFirst = (stats[0]?.firstAttempts || 0) + (stats[1]?.firstAttempts || 0);
  const calmRight = (stats[0]?.firstCorrect || 0) + (stats[1]?.firstCorrect || 0);
  const stressFirst = stats[2]?.firstAttempts || 0;
  const stressRight = stats[2]?.firstCorrect || 0;

  // If the user ran Wave 3 solo, don't fake calm accuracy as 0 or 100 unfairly
  const hasCalm = calmFirst > 0;
  const calmAccuracy = hasCalm ? pct(calmRight, calmFirst) : null;
  const stressAccuracy = pct(stressRight, stressFirst);
  const stressDelta = hasCalm ? calmAccuracy - stressAccuracy : 0;

  const failureEntries = Object.entries(session?.wave3FailureCounts || {}).sort(
    (a, b) => b[1] - a[1]
  );
  const [topTag, topCount] = failureEntries[0] || [null, 0];

  const confirm = hasCalm
    ? calmAccuracy >= 85
      ? `Untimed calibration held at ${calmAccuracy}% — your mental model is clean when the clock is off.`
      : `Untimed calibration cleared at ${calmAccuracy}% — every missed item was re-queued and resolved cleanly.`
    : `Wave 3 cleared at ${stressAccuracy}% first-try accuracy under live pressure.`;

  // Anti-Barnum discipline: only contradict when >= 2 Wave 3 misses share a failureTag
  const contradict =
    topTag && topCount >= 2
      ? `Under the clock, ${topCount} misses clustered on ${topTag} (${
          FAILURE_TAG_COPY[topTag] || "reactive drift under heat"
        }).`
      : null;

  return {
    confirm,
    contradict,
    topFailureTag: topTag && topCount >= 2 ? topTag : null,
    wave3FailureCounts: { ...(session?.wave3FailureCounts || {}) },
    continueAction: {
      roomId: session?.salonDeepLink?.roomId || "atrium",
      focusLens: session?.salonDeepLink?.focusLens || "white",
    },
    stats: {
      calmAccuracy,
      stressAccuracy,
      stressDelta,
      totalMisses: (session?.misses || []).length,
      wave3Misses: stats[2]?.misses || 0,
    },
  };
}

function cleanUserWord(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, "")
    .replace(
      /^(i am|i'm|im|i feel|i felt|feeling|feel)\s+(like\s+i'?m\s+|so\s+|really\s+|very\s+|a bit\s+)?/,
      ""
    );
}

export function submitKihonAnswer(session, payload = {}, rng = Math.random) {
  if (!session || session.finished || session.lastFeedback) return session;
  const wave = getActiveWave(session);
  const item = getCurrentItem(session);
  if (!wave || !item) return session;

  const isFirstAttempt = !session.seenFirstAttemptIds[item.id];
  const nextSeen = { ...session.seenFirstAttemptIds, [item.id]: true };
  const nextWaveStats = session.waveStats.map((s, idx) =>
    idx === session.waveIndex ? { ...s } : s
  );
  const curStat = nextWaveStats[session.waveIndex];
  const nextFailureCounts = { ...session.wave3FailureCounts };
  const nextMisses = [...session.misses];
  const elapsedMs = Number(payload.elapsedMs) || 0;

  let correct = false;
  let failureTag = item.failureTag || "incongruence";
  let diagnostic = item.diagnostic || "";
  let beat2 = null;
  let prematureHold = false;
  let acceptedWord = null;

  switch (wave.template) {
    case "RapidClassifier": {
      correct = payload.categoryId === item.correctCategory;
      break;
    }

    case "ContrastDuel": {
      const opt = (item.options || []).find((o) => o.id === payload.optionId);
      if (!opt) return session;
      correct = Boolean(opt.isCorrect);
      failureTag = opt.failureTag || item.failureTag || "incongruence";
      diagnostic = opt.diagnostic || item.diagnostic || "";
      break;
    }

    case "LiveReflexRep": {
      if (payload.timedOut) {
        correct = false;
        failureTag = item.failureTag || "reversibility";
        diagnostic = wave.holdGapMode
          ? "Clock ran out after the hold unlocked — exhale once, confirm your grounded line cleanly."
          : "Clock expired — reflex hesitation handed the tempo away. Re-queued for another rep.";
        break;
      }
      const opt = (item.options || []).find((o) => o.id === payload.optionId);
      if (!opt) return session;

      const requiredHold = item.holdDurationMs || wave.holdDurationMs || 2000;
      if (wave.holdGapMode && opt.requiresFullHold && elapsedMs < requiredHold) {
        correct = false;
        prematureHold = true;
        failureTag = "incongruence";
        diagnostic = `You tapped before the ${(requiredHold / 1000).toFixed(
          1
        )}s exhale ring completed — let the silence actually finish before confirming.`;
      } else {
        correct = Boolean(opt.isCorrect);
        failureTag = opt.failureTag || item.failureTag || "reversibility";
        diagnostic = opt.diagnostic || item.diagnostic || "";
      }
      break;
    }

    case "StoryHeatArena": {
      if (payload.timedOut) {
        correct = false;
        failureTag = "othelloError";
        diagnostic =
          "Story Heat hit 100% before you named a clean feeling. Re-queued to practice catching it faster.";
        beat2 = {
          tone: "escalation",
          line: item.escalationLine || "Heat spiked and the reactive story took the wheel.",
        };
        break;
      }

      if (payload.lureId) {
        const lure = (item.whisperLures || []).find((l) => l.id === payload.lureId);
        if (!lure) return session;
        correct = false;
        failureTag = lure.failureTag || "othelloError";
        diagnostic = lure.diagnostic || item.diagnostic || "";
        beat2 = {
          tone: "escalation",
          line: lure.escalationLine || item.escalationLine || "",
        };
        break;
      }

      const rawWord = payload.word ?? "";
      const cleaned = cleanUserWord(rawWord);
      if (!cleaned) return session;

      const check = classify(cleaned);
      const isListedClean = (item.acceptedFeelings || [])
        .map((w) => w.toLowerCase())
        .includes(cleaned);
      const isEngineClean =
        check && (check.kind === "feeling" || check.kind === "handle");

      if (isListedClean || isEngineClean) {
        correct = true;
        acceptedWord = cleaned;
        diagnostic = item.diagnostic || check?.message || "Clean feeling word cooled the room.";
        beat2 = {
          tone: "grounded",
          word: cleaned,
          line: item.groundedOpening || "Room cooled — you kept your ground cleanly.",
        };
      } else {
        correct = false;
        failureTag =
          check?.kind === "story"
            ? "othelloError"
            : check?.kind === "position"
              ? "reversibility"
              : "incongruence";
        diagnostic = check?.message || "Strip the story down to one internal state word.";
        beat2 = {
          tone: "escalation",
          line: item.escalationLine || "That word kept the courtroom heat rising.",
        };
      }
      break;
    }

    default:
      return session;
  }

  if (isFirstAttempt) {
    curStat.firstAttempts += 1;
    if (correct) curStat.firstCorrect += 1;
  }

  const remainingQueue = session.queue.slice(1);
  let nextQueue = remainingQueue;
  let nextClearedInWave = session.clearedInWave;

  if (correct) {
    nextClearedInWave += 1;
  } else {
    curStat.misses += 1;
    curStat.requeued += 1;
    nextMisses.push({
      waveIndex: session.waveIndex,
      itemId: item.id,
      failureTag,
      timedOut: Boolean(payload.timedOut),
      prematureHold,
    });
    if (session.waveIndex === 2) {
      nextFailureCounts[failureTag] = (nextFailureCounts[failureTag] || 0) + 1;
    }
    // Success-required mastery loop: re-queue at end of current wave
    nextQueue = [
      ...remainingQueue,
      prepareItem(item, wave, {
        shuffleOptions: session.shuffleOptions,
        rng,
      }),
    ];
  }

  return {
    ...session,
    seenFirstAttemptIds: nextSeen,
    waveStats: nextWaveStats,
    wave3FailureCounts: nextFailureCounts,
    misses: nextMisses,
    queue: nextQueue,
    clearedInWave: nextClearedInWave,
    lastFeedback: {
      answeredItem: item,
      correct,
      timedOut: Boolean(payload.timedOut),
      prematureHold,
      acceptedWord,
      failureTag: correct ? null : failureTag,
      diagnostic,
      beat2,
      requeued: !correct,
    },
  };
}

export function advanceKihonStep(session, rng = Math.random) {
  if (!session || session.finished) return session;

  // Still items left in the current wave
  if (session.queue.length > 0) {
    return { ...session, lastFeedback: null };
  }

  // Advance to next wave if available
  const nextWaveIdx = session.waveIndex + 1;
  if (nextWaveIdx < session.waves.length) {
    const nextWave = session.waves[nextWaveIdx];
    const nextQueue = buildWaveQueue(nextWave, {
      shuffleItems: session.shuffleItems,
      shuffleOptions: session.shuffleOptions,
      rng,
    });
    return {
      ...session,
      waveIndex: nextWaveIdx,
      queue: nextQueue,
      initialWaveLength: nextQueue.length,
      clearedInWave: 0,
      lastFeedback: null,
    };
  }

  // All waves cleared — generate Calm-vs.-Stress Reflex Receipt
  const completed = {
    ...session,
    lastFeedback: null,
    finished: true,
  };
  return {
    ...completed,
    receipt: buildReflexReceipt(completed),
  };
}
