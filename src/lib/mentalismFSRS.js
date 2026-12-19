// Pure FSRS-lite spaced-retrieval scheduler for Wing 3's 52 Mind Palace loci.
// Uses the FSRS power-law forgetting curve: R(t) = (1 + elapsedDays / (9 * S))^-1

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const FSRS_RATINGS = [
  { rating: 1, key: "missed", label: "Missed", hint: "Reset · ~12h", tone: "rose" },
  { rating: 2, key: "shaky", label: "Shaky", hint: "Short boost", tone: "amber" },
  { rating: 3, key: "solid", label: "Solid", hint: "Standard jump", tone: "teal" },
  { rating: 4, key: "instant", label: "Instant", hint: "Long jump", tone: "emerald" },
];

export function createDefaultLocusMemory() {
  return {
    stabilityDays: 0,
    difficulty: 5,
    reps: 0,
    lapses: 0,
    lastReviewedAt: null,
    dueAt: null,
  };
}

export function computeRetrievability(locusMem, nowMs = Date.now()) {
  if (!locusMem || !locusMem.lastReviewedAt || !locusMem.stabilityDays) return 0;
  const lastMs = Date.parse(locusMem.lastReviewedAt);
  if (!Number.isFinite(lastMs)) return 0;
  const elapsedDays = Math.max(0, (nowMs - lastMs) / MS_PER_DAY);
  const s = Math.max(0.1, Number(locusMem.stabilityDays));
  const r = Math.pow(1 + elapsedDays / (9 * s), -1);
  return Math.max(0, Math.min(1, r));
}

export function formatIntervalLabel(days) {
  if (!Number.isFinite(days) || days <= 0) return "Now";
  if (days < 1) {
    const hours = Math.max(1, Math.round(days * 24));
    return `${hours}h`;
  }
  if (days < 30) {
    return `${Math.round(days)}d`;
  }
  const months = days / 30;
  return months < 12 ? `${months.toFixed(1)}mo` : `${(days / 365).toFixed(1)}y`;
}

export function reviewLocusFSRS(prevMem, rating, nowMs = Date.now()) {
  const base = { ...createDefaultLocusMemory(), ...(prevMem || {}) };
  const clampedRating = Math.max(1, Math.min(4, Number(rating) || 3));
  const currentR = computeRetrievability(base, nowMs);

  // Update difficulty in [1, 10]
  const difficultyDelta = { 1: 1.2, 2: 0.45, 3: -0.15, 4: -0.75 }[clampedRating];
  const nextDifficulty = Math.max(
    1,
    Math.min(10, Number((base.difficulty + difficultyDelta).toFixed(2)))
  );

  let nextStabilityDays = 0.5;
  let nextLapses = base.lapses || 0;
  let nextReps = base.reps || 0;

  if (clampedRating === 1) {
    nextStabilityDays = 0.5;
    nextLapses += 1;
    nextReps += 1;
  } else if (base.reps === 0 || base.stabilityDays <= 0) {
    // Initial stability seeded by recall quality
    nextStabilityDays = { 2: 1, 3: 3, 4: 6 }[clampedRating];
    nextReps = 1;
  } else {
    const difficultyFactor = 1.25 - (nextDifficulty - 5) * 0.08;
    const ratingMultiplier = { 2: 1.35, 3: 2.0, 4: 2.8 }[clampedRating];
    // Mild bonus when successfully recalling at lower retrievability (desirable difficulty)
    const spacingBonus = 1 + Math.max(0, 0.92 - currentR) * 0.8;
    nextStabilityDays = Math.min(
      365,
      Math.max(
        0.75,
        Number(
          (base.stabilityDays * ratingMultiplier * difficultyFactor * spacingBonus).toFixed(2)
        )
      )
    );
    nextReps += 1;
  }

  return {
    stabilityDays: nextStabilityDays,
    difficulty: nextDifficulty,
    reps: nextReps,
    lapses: nextLapses,
    lastReviewedAt: new Date(nowMs).toISOString(),
    dueAt: new Date(nowMs + nextStabilityDays * MS_PER_DAY).toISOString(),
  };
}

export function getDueLociQueue(allLoci = [], fsrsMap = {}, nowMs = Date.now()) {
  const overdue = [];
  const unreviewed = [];
  let reviewedCount = 0;
  let retrievabilitySum = 0;

  for (const locus of allLoci) {
    const mem = fsrsMap?.[locus.id];
    if (!mem || !mem.lastReviewedAt) {
      unreviewed.push({
        ...locus,
        mem: createDefaultLocusMemory(),
        retrievability: 0,
        status: "unreviewed",
      });
      continue;
    }
    reviewedCount += 1;
    const retrievability = computeRetrievability(mem, nowMs);
    retrievabilitySum += retrievability;
    const dueMs = mem.dueAt ? Date.parse(mem.dueAt) : 0;
    const isDue = !Number.isFinite(dueMs) || dueMs <= nowMs || retrievability < 0.85;
    if (isDue) {
      overdue.push({
        ...locus,
        mem,
        retrievability,
        status: "overdue",
      });
    }
  }

  overdue.sort((a, b) => a.retrievability - b.retrievability);
  const queue = [...overdue, ...unreviewed];
  const avgRetrievabilityPct =
    reviewedCount > 0 ? Math.round((retrievabilitySum / reviewedCount) * 100) : 0;

  return {
    queue,
    overdueCount: overdue.length,
    unreviewedCount: unreviewed.length,
    dueTodayCount: queue.length,
    reviewedCount,
    avgRetrievabilityPct,
  };
}

export function getRoomRetrievabilitySummary(hotspots = [], fsrsMap = {}, nowMs = Date.now()) {
  const totalCount = hotspots.length;
  if (totalCount === 0) {
    return {
      reviewedCount: 0,
      totalCount: 0,
      avgRetrievabilityPct: 0,
      overdueCount: 0,
      status: "unvisited",
    };
  }

  let reviewedCount = 0;
  let rSum = 0;
  let overdueCount = 0;

  for (const spot of hotspots) {
    const mem = fsrsMap?.[spot.id];
    if (!mem || !mem.lastReviewedAt) continue;
    reviewedCount += 1;
    const r = computeRetrievability(mem, nowMs);
    rSum += r;
    const dueMs = mem.dueAt ? Date.parse(mem.dueAt) : 0;
    if (!Number.isFinite(dueMs) || dueMs <= nowMs || r < 0.85) {
      overdueCount += 1;
    }
  }

  if (reviewedCount === 0) {
    return {
      reviewedCount: 0,
      totalCount,
      avgRetrievabilityPct: 0,
      overdueCount: 0,
      status: "unvisited",
    };
  }

  const avgRetrievabilityPct = Math.round((rSum / reviewedCount) * 100);
  const status =
    overdueCount > 0
      ? "overdue"
      : avgRetrievabilityPct >= 90
        ? "strong"
        : "fading";

  return {
    reviewedCount,
    totalCount,
    avgRetrievabilityPct,
    overdueCount,
    status,
  };
}
