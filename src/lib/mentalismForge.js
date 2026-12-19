// Pure math generators, Doomsday solver, Rule-of-Five spacing calculator,
// and Names & Faces sprint deck for Wing 3 Cognitive Forge.

export const MATH_FORGE_TIERS = [
  {
    tier: 1,
    title: "Left-to-Right Rewiring",
    subtitle: "2-digit & 3-digit addition / subtraction",
    gateLabel: "≥95% acc · <3.5s avg",
    minAccuracy: 95,
    maxAvgLatencyMs: 3500,
    dualTask: false,
  },
  {
    tier: 2,
    title: "Multiplication & Reference Numbers",
    subtitle: "2×1, 3×1 left-to-right & near-base products",
    gateLabel: "≥90% acc · <5.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 5000,
    dualTask: false,
  },
  {
    tier: 3,
    title: "Squaring, Division & Quick-Checks",
    subtitle: "2-digit squares, 3÷1 division & casting-out-nines",
    gateLabel: "≥90% acc · <7.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 7000,
    dualTask: false,
  },
  {
    tier: 4,
    title: "The Mentalist's Calendar",
    subtitle: "Exact day of the week (1900–2099 Doomsday)",
    gateLabel: "≥90% acc · <6.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 6000,
    dualTask: false,
  },
  {
    tier: 5,
    title: "Dual-Task Split Attention",
    subtitle: "Tier 2–3 math paired with live LAB / Palace cue",
    gateLabel: "≥85% dual acc",
    minAccuracy: 85,
    maxAvgLatencyMs: null,
    dualTask: true,
  },
];

export const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const DUAL_TASK_CUES = [
  {
    prompt: "Speaker: \"I just want to stop these recurring outages and follow a clean checklist.\"",
    question: "Dominant Direction + Reason filters?",
    options: [
      "Away From · Procedures",
      "Toward · Options",
      "Away From · Options",
      "Toward · Procedures",
    ],
    answer: "Away From · Procedures",
  },
  {
    prompt: "Speaker: \"Only I can decide whether the numbers hold up across two full quarters.\"",
    question: "Source + Convincer Mode?",
    options: [
      "Internal · Period of Time",
      "External · Automatic",
      "Internal · Number of Examples",
      "External · Consistent",
    ],
    answer: "Internal · Period of Time",
  },
  {
    prompt: "Speaker: \"Walk me through the big picture first — I want three creative angles.\"",
    question: "Scope + Reason filters?",
    options: [
      "General · Options",
      "Specific · Procedures",
      "General · Procedures",
      "Specific · Options",
    ],
    answer: "General · Options",
  },
  {
    prompt: "Palace check (CM01): L1 blank mask · L2 four stone steps · L3 bench perimeter.",
    question: "What does L4 (cracked red lantern) audit?",
    options: [
      "Premature Labeling",
      "Foot Freeze",
      "Othello Error",
      "Choice Blindness",
    ],
    answer: "Premature Labeling",
  },
  {
    prompt: "Palace check (CM03): Sudden smile masks a 1/5-second grimace after naming the vendor.",
    question: "Exact behavioral signal?",
    options: [
      "Squelched Expression",
      "Exogenous Noise",
      "Leg-Cleanser Pacifier",
      "Rainbow Ruse",
    ],
    answer: "Squelched Expression",
  },
  {
    prompt: "Speaker: \"Everyone on the board raves about it, so show me one headline win.\"",
    question: "Source + Scope filters?",
    options: [
      "External · General",
      "Internal · Specific",
      "External · Specific",
      "Internal · General",
    ],
    answer: "External · General",
  },
  {
    prompt: "Palace check (CM06): Primary force missed. You pivot smoothly to a framed envelope.",
    question: "What architecture saved the moment?",
    options: [
      "Multiple-Out Architecture",
      "Thought Virus",
      "Abductive Chunking",
      "Othello Error",
    ],
    answer: "Multiple-Out Architecture",
  },
  {
    prompt: "Speaker: \"I need to see it work three separate times before I sign off.\"",
    question: "Convincer Channel + Mode?",
    options: [
      "See · Number of Examples",
      "Hear · Automatic",
      "Read · Consistent",
      "Do · Period of Time",
    ],
    answer: "See · Number of Examples",
  },
];

export const RULE_OF_FIVE_INTERVALS = [
  { index: 0, label: "Immediate", shortLabel: "Now", offsetMs: 0 },
  { index: 1, label: "24 Hours", shortLabel: "24h", offsetMs: 24 * 60 * 60 * 1000 },
  { index: 2, label: "1 Week", shortLabel: "1w", offsetMs: 7 * 24 * 60 * 60 * 1000 },
  { index: 3, label: "1 Month", shortLabel: "1m", offsetMs: 30 * 24 * 60 * 60 * 1000 },
  { index: 4, label: "3 Months", shortLabel: "3m", offsetMs: 90 * 24 * 60 * 60 * 1000 },
];

export const NAMES_FACES_DECK = [
  { id: "nf-01", name: "Clara Mendez", role: "Acoustic Architect", hint: "Silver glasses, crisp collar", color: "#7c3aed", initials: "CM" },
  { id: "nf-02", name: "Tariq Haddad", role: "Port Logistics Lead", hint: "Square jaw, brass watch", color: "#0284c7", initials: "TH" },
  { id: "nf-03", name: "Nadia Okafor", role: "Neuroscience Fellow", hint: "Warm laugh, curved brow", color: "#0d9488", initials: "NO" },
  { id: "nf-04", name: "Martin Novak", role: "Bridge Engineer", hint: "Tall forehead, tilted smile", color: "#d97706", initials: "MN" },
  { id: "nf-05", name: "Keiko Sato", role: "Stage Lighting Director", hint: "Sharp bob, poised shoulders", color: "#e11d48", initials: "KS" },
  { id: "nf-06", name: "Rafael Costa", role: "Maritime Attorney", hint: "Deep dimple, steady gaze", color: "#4f46e5", initials: "RC" },
  { id: "nf-07", name: "Hannah Berg", role: "Systems Botanist", hint: "Round frames, freckled nose", color: "#059669", initials: "HB" },
  { id: "nf-08", name: "Dev Patel", role: "Chess Coach", hint: "Neatly trimmed beard, raised chin", color: "#9333ea", initials: "DP" },
  { id: "nf-09", name: "Sofia Lind", role: "Glassblower", hint: "High cheekbones, bright scarf", color: "#2563eb", initials: "SL" },
  { id: "nf-10", name: "Tomas Vega", role: "Typography Designer", hint: "Wavy hair, narrow tie", color: "#be123c", initials: "TV" },
];

export const PAO_STARTER_PRESETS = {
  "00": { person: "Zero-G Astronaut", action: "floats over", object: "silver orb" },
  "01": { person: "Neil Armstrong", action: "plants", object: "steel flagpole" },
  "02": { person: "Swan Queen", action: "glides past", object: "glass mirror" },
  "07": { person: "James Bond", action: "polishes", object: "brass cufflink" },
  "10": { person: "Lionel Messi", action: "curves", object: "glowing soccer ball" },
  "12": { person: "Clockmaker", action: "winds", object: "pocket watch" },
  "24": { person: "Kobe Bryant", action: "sinks", object: "fadeaway hoop" },
  "42": { person: "Jackie Robinson", action: "slides across", object: "chalk base" },
  "50": { person: "Captain America", action: "blocks with", object: "painted shield" },
  "99": { person: "Wayne Gretzky", action: "flicks", object: "frozen puck" },
};

function randInt(min, max, rng = Math.random) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getCenturyAnchor(year) {
  const century = Math.floor(year / 100);
  // 1900 -> 3 (Wed), 2000 -> 2 (Tue)
  return (5 * (century % 4) + 2) % 7;
}

export function getYearDoomsday(year) {
  const yy = year % 100;
  const anchor = getCenturyAnchor(year);
  const dozens = Math.floor(yy / 12);
  const rem = yy % 12;
  const fours = Math.floor(rem / 4);
  return (anchor + dozens + rem + fours) % 7;
}

export function getMonthDoomsdayDay(year, month) {
  const leap = isLeapYear(year);
  const anchors = {
    1: leap ? 4 : 3,
    2: leap ? 29 : 28,
    3: 14,
    4: 4,
    5: 9,
    6: 6,
    7: 11,
    8: 8,
    9: 5,
    10: 10,
    11: 7,
    12: 12,
  };
  return anchors[month];
}

export function computeDayOfWeek(year, month, day) {
  const doomsday = getYearDoomsday(year);
  const refDay = getMonthDoomsdayDay(year, month);
  const diff = day - refDay;
  const dowIdx = ((doomsday + diff) % 7 + 7) % 7;
  return DAYS_OF_WEEK[dowIdx];
}

function digitalRoot(n) {
  const v = Math.abs(Math.trunc(n));
  if (v === 0) return 0;
  return 1 + ((v - 1) % 9);
}

export function generateTierProblem(tier, rng = Math.random) {
  if (tier === 1) {
    const mode = randInt(0, 3, rng);
    if (mode === 0) {
      const a = randInt(23, 98, rng);
      const b = randInt(14, 89, rng);
      const tens = Math.floor(b / 10) * 10;
      const ones = b % 10;
      return {
        tier: 1,
        kind: "numeric",
        prompt: `${a} + ${b}`,
        answer: String(a + b),
        explanation: `Left-to-right: ${a} + ${tens} = ${a + tens}, then + ${ones} = ${a + b}.`,
      };
    }
    if (mode === 1) {
      const a = randInt(48, 99, rng);
      const b = randInt(13, a - 11, rng);
      const tens = Math.floor(b / 10) * 10;
      const ones = b % 10;
      return {
        tier: 1,
        kind: "numeric",
        prompt: `${a} − ${b}`,
        answer: String(a - b),
        explanation: `Left-to-right: ${a} − ${tens} = ${a - tens}, then − ${ones} = ${a - b}.`,
      };
    }
    if (mode === 2) {
      const a = randInt(125, 640, rng);
      const b = randInt(118, 355, rng);
      const hundreds = Math.floor(b / 100) * 100;
      const tens = Math.floor((b % 100) / 10) * 10;
      const ones = b % 10;
      const s1 = a + hundreds;
      const s2 = s1 + tens;
      return {
        tier: 1,
        kind: "numeric",
        prompt: `${a} + ${b}`,
        answer: String(a + b),
        explanation: `Left-to-right: ${a} + ${hundreds} = ${s1} → + ${tens} = ${s2} → + ${ones} = ${a + b}.`,
      };
    }
    const a = randInt(320, 890, rng);
    const b = randInt(115, a - 105, rng);
    const hundreds = Math.floor(b / 100) * 100;
    const tens = Math.floor((b % 100) / 10) * 10;
    const ones = b % 10;
    const s1 = a - hundreds;
    const s2 = s1 - tens;
    return {
      tier: 1,
      kind: "numeric",
      prompt: `${a} − ${b}`,
      answer: String(a - b),
      explanation: `Left-to-right: ${a} − ${hundreds} = ${s1} → − ${tens} = ${s2} → − ${ones} = ${a - b}.`,
    };
  }

  if (tier === 2) {
    const mode = randInt(0, 2, rng);
    if (mode === 0) {
      const a = randInt(23, 97, rng);
      const b = randInt(3, 9, rng);
      const tens = Math.floor(a / 10) * 10;
      const ones = a % 10;
      return {
        tier: 2,
        kind: "numeric",
        prompt: `${a} × ${b}`,
        answer: String(a * b),
        explanation: `Left-to-right: (${tens}×${b}) + (${ones}×${b}) = ${tens * b} + ${ones * b} = ${a * b}.`,
      };
    }
    if (mode === 1) {
      const a = randInt(115, 489, rng);
      const b = randInt(3, 8, rng);
      const hundreds = Math.floor(a / 100) * 100;
      const tens = Math.floor((a % 100) / 10) * 10;
      const ones = a % 10;
      return {
        tier: 2,
        kind: "numeric",
        prompt: `${a} × ${b}`,
        answer: String(a * b),
        explanation: `Left-to-right: ${hundreds * b} + ${tens * b} + ${ones * b} = ${a * b}.`,
      };
    }
    const bases = [10, 20, 50, 100];
    const base = bases[randInt(0, bases.length - 1, rng)];
    const spread = base === 10 ? 3 : base === 20 ? 4 : base === 50 ? 6 : 9;
    const da = randInt(-spread, spread, rng) || 2;
    const db = randInt(-spread, spread, rng) || -3;
    const a = base + da;
    const b = base + db;
    return {
      tier: 2,
      kind: "numeric",
      prompt: `${a} × ${b}`,
      answer: String(a * b),
      explanation: `Reference base ${base}: (${a} ${db >= 0 ? "+" : ""}${db})×${base} + (${da}×${db}) = ${(a + db) * base} + ${da * db} = ${a * b}.`,
    };
  }

  if (tier === 3) {
    const mode = randInt(0, 2, rng);
    if (mode === 0) {
      const a = randInt(14, 96, rng);
      const d = Math.min(a % 10, 10 - (a % 10));
      const down = a - d;
      const up = a + d;
      return {
        tier: 3,
        kind: "numeric",
        prompt: `${a}²`,
        answer: String(a * a),
        explanation: `Identity (a−d)(a+d)+d² with d=${d}: ${down}×${up} + ${d * d} = ${down * up} + ${d * d} = ${a * a}.`,
      };
    }
    if (mode === 1) {
      const divisor = randInt(3, 9, rng);
      const q = randInt(24, Math.floor(940 / divisor), rng);
      const dividend = divisor * q;
      return {
        tier: 3,
        kind: "numeric",
        prompt: `${dividend} ÷ ${divisor}`,
        answer: String(q),
        explanation: `Check by multiplication: ${q} × ${divisor} = ${dividend}.`,
      };
    }
    const a = randInt(14, 89, rng);
    const b = randInt(14, 89, rng);
    const prod = a * b;
    const dr = digitalRoot(prod);
    return {
      tier: 3,
      kind: "numeric",
      prompt: `Digital root (casting out 9s) of ${a} × ${b}`,
      answer: String(dr),
      explanation: `dr(${a})=${digitalRoot(a)}, dr(${b})=${digitalRoot(b)}; ${digitalRoot(a)}×${digitalRoot(b)}=${digitalRoot(a) * digitalRoot(b)} → root ${dr} (exact product ${prod}).`,
    };
  }

  if (tier === 4) {
    const year = randInt(1900, 2099, rng);
    const month = randInt(1, 12, rng);
    const maxDay =
      month === 2
        ? isLeapYear(year)
          ? 29
          : 28
        : [4, 6, 9, 11].includes(month)
          ? 30
          : 31;
    const day = randInt(1, maxDay, rng);
    const answer = computeDayOfWeek(year, month, day);
    const yearDoom = DAYS_OF_WEEK[getYearDoomsday(year)];
    const refDay = getMonthDoomsdayDay(year, month);
    return {
      tier: 4,
      kind: "choice",
      prompt: `${MONTH_NAMES[month - 1]} ${day}, ${year}`,
      options: DAYS_OF_WEEK,
      answer,
      explanation: `${year} Doomsday is ${yearDoom}; ${MONTH_NAMES[month - 1]} anchor is the ${refDay}th; offset = ${day - refDay >= 0 ? "+" : ""}${day - refDay} days → ${answer}.`,
    };
  }

  // Tier 5: Dual-task split attention (Tier 2-3 math + LAB/Palace cue)
  const mathPart = generateTierProblem(randInt(2, 3, rng), rng);
  // Avoid casting-out-nines wordy prompt inside dual-task for cleaner split attention
  const cleanMath = mathPart.prompt.startsWith("Digital root")
    ? generateTierProblem(2, rng)
    : mathPart;
  const cue = DUAL_TASK_CUES[randInt(0, DUAL_TASK_CUES.length - 1, rng)];
  return {
    tier: 5,
    kind: "dual",
    prompt: cleanMath.prompt,
    answer: cleanMath.answer,
    cuePrompt: cue.prompt,
    cueQuestion: cue.question,
    cueOptions: cue.options,
    cueAnswer: cue.answer,
    explanation: `Math: ${cleanMath.explanation} | Cue: ${cue.answer}.`,
  };
}

export function generateSprintDeck(tier, count = 20, rng = Math.random) {
  const safeTier = Math.max(1, Math.min(5, Number(tier) || 1));
  if (safeTier === 1) {
    return Array.from({ length: count }, (_, idx) => ({
      ...generateTierProblem(1, rng),
      id: `t1-${idx}`,
      sourceTier: 1,
      isReview: false,
    }));
  }

  // Exact 75% current frontier / 25% prior-tier anti-decay mix
  const reviewCount = Math.round(count * 0.25);
  const frontierCount = count - reviewCount;
  const deck = [];

  for (let i = 0; i < frontierCount; i++) {
    const p = generateTierProblem(safeTier, rng);
    deck.push({ ...p, id: `t${safeTier}-f-${i}`, sourceTier: safeTier, isReview: false });
  }
  for (let i = 0; i < reviewCount; i++) {
    const priorTier = randInt(1, safeTier - 1, rng);
    const p = generateTierProblem(priorTier, rng);
    deck.push({ ...p, id: `t${safeTier}-r-${i}`, sourceTier: priorTier, isReview: true });
  }

  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function evaluateSprintGate(tier, accuracyPct, avgLatencyMs) {
  const spec = MATH_FORGE_TIERS.find((t) => t.tier === tier) || MATH_FORGE_TIERS[0];
  const accOk = accuracyPct >= spec.minAccuracy;
  const speedOk =
    spec.maxAvgLatencyMs === null ? true : avgLatencyMs < spec.maxAvgLatencyMs;
  return {
    passed: accOk && speedOk,
    accOk,
    speedOk,
    minAccuracy: spec.minAccuracy,
    maxAvgLatencyMs: spec.maxAvgLatencyMs,
  };
}

export function getPalaceReviewStatus(roomState = null, nowMs = Date.now()) {
  const reviews = Array.isArray(roomState?.reviews)
    ? roomState.reviews.slice(0, 5)
    : [false, false, false, false, false];
  while (reviews.length < 5) reviews.push(false);
  const completedCount = reviews.filter(Boolean).length;
  if (completedCount === 5) {
    return {
      completedCount,
      nextIndex: null,
      nextLabel: "Consolidated",
      due: false,
      dueInLabel: "Complete",
    };
  }
  const nextIndex = reviews.findIndex((done) => !done);
  const nextInterval = RULE_OF_FIVE_INTERVALS[nextIndex];
  if (!roomState?.lastReviewedAt || nextIndex === 0) {
    return {
      completedCount,
      nextIndex,
      nextLabel: nextInterval.label,
      due: true,
      dueInLabel: "Due now",
    };
  }
  const lastMs = Date.parse(roomState.lastReviewedAt) || 0;
  const elapsed = Math.max(0, nowMs - lastMs);
  const due = elapsed >= nextInterval.offsetMs;
  if (due) {
    return {
      completedCount,
      nextIndex,
      nextLabel: nextInterval.label,
      due: true,
      dueInLabel: `Due (${nextInterval.shortLabel})`,
    };
  }
  const remainingHours = Math.ceil((nextInterval.offsetMs - elapsed) / (60 * 60 * 1000));
  const dueInLabel =
    remainingHours >= 48
      ? `In ${Math.ceil(remainingHours / 24)}d`
      : `In ${remainingHours}h`;
  return {
    completedCount,
    nextIndex,
    nextLabel: nextInterval.label,
    due: false,
    dueInLabel,
  };
}
