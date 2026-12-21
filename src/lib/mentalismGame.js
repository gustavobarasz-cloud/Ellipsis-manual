// Pure Game-Progression, Daily Rituals, Combo Multipliers, Mastery Seals & Boss Gauntlets
// for Wing 3: Cognitive Mentalism & Linguistics.

export const ATELIER_RANKS = [
  { level: 1, title: "Initiate of the Threshold", minXp: 0 },
  { level: 2, title: "Observer of Signals", minXp: 350 },
  { level: 3, title: "Apprentice of Loci", minXp: 900 },
  { level: 4, title: "Architect of Attention", minXp: 1800 },
  { level: 5, title: "Calendar Savant", minXp: 3200 },
  { level: 6, title: "Master of the Hall", minXp: 5000 },
  { level: 7, title: "Weaver of Frames", minXp: 7500 },
  { level: 8, title: "Grand Mentalist", minXp: 10500 },
];

export function getRankProgress(xp = 0) {
  const currentXp = Math.max(0, Number(xp) || 0);
  let rankIdx = 0;
  for (let i = 0; i < ATELIER_RANKS.length; i++) {
    if (currentXp >= ATELIER_RANKS[i].minXp) rankIdx = i;
  }
  const rank = ATELIER_RANKS[rankIdx];
  const nextRank = ATELIER_RANKS[rankIdx + 1] || null;
  if (!nextRank) {
    return {
      rank,
      nextRank: null,
      currentXp,
      progressPct: 100,
      xpToNext: 0,
    };
  }
  const span = nextRank.minXp - rank.minXp;
  const into = currentXp - rank.minXp;
  return {
    rank,
    nextRank,
    currentXp,
    progressPct: Math.max(0, Math.min(100, Math.round((into / span) * 100))),
    xpToNext: Math.max(0, nextRank.minXp - currentXp),
  };
}

export function getComboMultiplier(streak = 0) {
  const s = Math.max(0, Number(streak) || 0);
  if (s >= 15) return 5;
  if (s >= 10) return 3;
  if (s >= 6) return 2;
  if (s >= 3) return 1.5;
  return 1;
}

export function getTodayDateKey(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function diffDaysBetweenKeys(prevKey, nextKey) {
  if (!prevKey || !nextKey) return Infinity;
  const a = Date.parse(`${prevKey}T12:00:00Z`);
  const b = Date.parse(`${nextKey}T12:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return Infinity;
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export function getDailyQuestsForDate(dateKey) {
  return [
    {
      id: "palace",
      dateKey,
      title: "Clear a Palace Check",
      description: "Grade at least one Mind Palace locus inside Fog Recall or the FSRS Queue.",
      xpReward: 120,
      target: 1,
    },
    {
      id: "math",
      dateKey,
      title: "Sharpen the Blade",
      description: "Finish a Math Forge sprint, Flash Anzan stream, or 60-second Speed Blitz.",
      xpReward: 120,
      target: 1,
    },
    {
      id: "transfer",
      dateKey,
      title: "Live Transfer",
      description: "Complete a Calibration Lab, Synthesis Gate, PAO Bridge, or Boss Trial.",
      xpReward: 120,
      target: 1,
    },
  ];
}

export function countFilledPao(paoTable = {}) {
  return Object.values(paoTable || {}).filter(
    (e) => e && (e.person?.trim() || e.action?.trim() || e.object?.trim())
  ).length;
}

export const MENTALISM_SEALS = [
  {
    id: "left-to-right",
    title: "Left-to-Right Initiate",
    subtitle: "Pass the Tier 1 Math Forge fluency gate",
    category: "Math Forge",
    iconKey: "calculator",
    imagePath: "/assets/mentalism/seals/seal-left-to-right.png",
    check: (st) => Boolean(st?.mathForge?.bestByTier?.[1]?.gatePassed),
  },
  {
    id: "reference-master",
    title: "Reference Base Master",
    subtitle: "Pass the Tier 2 Multiplication & Reference gate",
    category: "Math Forge",
    iconKey: "zap",
    imagePath: "/assets/mentalism/seals/seal-reference-master.png",
    check: (st) => Boolean(st?.mathForge?.bestByTier?.[2]?.gatePassed),
  },
  {
    id: "doomsday-oracle",
    title: "Doomsday Oracle",
    subtitle: "Pass Tier 4 Calendar gate or score ≥8 in 60s Calendar Blitz",
    category: "Math Forge",
    iconKey: "calendar",
    imagePath: "/assets/mentalism/seals/seal-doomsday-oracle.png",
    check: (st) =>
      Boolean(st?.mathForge?.bestByTier?.[4]?.gatePassed) ||
      (st?.blitzBests?.calendar?.score || 0) >= 8,
  },
  {
    id: "split-attention",
    title: "Dual-Channel Sovereign",
    subtitle: "Pass the Tier 5 Dual-Task Split Attention gate",
    category: "Math Forge",
    iconKey: "layers",
    imagePath: "/assets/mentalism/seals/seal-split-attention.png",
    check: (st) => Boolean(st?.mathForge?.bestByTier?.[5]?.gatePassed),
  },
  {
    id: "flash-anzan-5",
    title: "Abacus Ghost",
    subtitle: "Nail a Flash Anzan stream of ≥5 numbers (2+ digits)",
    category: "Math Forge",
    iconKey: "flame",
    imagePath: "/assets/mentalism/seals/seal-flash-anzan-5.png",
    check: (st) =>
      (st?.flashAnzanBests || []).some(
        (r) => r.correct && r.count >= 5 && r.digits >= 2
      ),
  },
  {
    id: "pao-architect",
    title: "PAO Architect",
    subtitle: "Populate at least 25 entries in your 00–99 PAO table",
    category: "Memory Forge",
    iconKey: "grid",
    imagePath: "/assets/mentalism/seals/seal-pao-architect.png",
    check: (st) => countFilledPao(st?.paoTable) >= 25,
  },
  {
    id: "pao-centurion",
    title: "PAO Centurion",
    subtitle: "Populate at least 50 entries in your 00–99 PAO table",
    category: "Memory Forge",
    iconKey: "crown",
    imagePath: "/assets/mentalism/seals/seal-pao-centurion.png",
    check: (st) => countFilledPao(st?.paoTable) >= 50,
  },
  {
    id: "palace-cartographer",
    title: "Palace Cartographer",
    subtitle: "Review at least 1 locus in all 13 Wing 3 rooms (CM00–CM12)",
    category: "Memory Palace",
    iconKey: "compass",
    imagePath: "/assets/mentalism/seals/seal-palace-cartographer.png",
    check: (st) => {
      const reviewedRooms = new Set();
      for (const [locusId, mem] of Object.entries(st?.fsrsLoci || {})) {
        if (mem?.lastReviewedAt) {
          const room = locusId.split("-")[0];
          if (/^CM\d\d$/.test(room)) reviewedRooms.add(room);
        }
      }
      for (const [locusId, ok] of Object.entries(st?.recalledLoci || {})) {
        if (ok) {
          const room = locusId.split("-")[0];
          if (/^CM\d\d$/.test(room)) reviewedRooms.add(room);
        }
      }
      return reviewedRooms.size >= 13;
    },
  },
  {
    id: "zero-ghosting",
    title: "Unforgettable Host",
    subtitle: "Score 10/10 (or ≥10 exact) on a Names & Faces sprint",
    category: "Memory Forge",
    iconKey: "users",
    imagePath: "/assets/mentalism/seals/seal-zero-ghosting.png",
    check: (st) => (st?.speedDrills?.names?.bestScore || 0) >= 10,
  },
  {
    id: "bridge-keeper",
    title: "Bridge Keeper",
    subtitle: "Complete a 6-digit PAO-Parked Math Bridge with 100% recall",
    category: "Cross-Lab",
    iconKey: "link",
    imagePath: "/assets/mentalism/seals/seal-bridge-keeper.png",
    check: (st) =>
      (st?.paoBridgeBest?.maxDigits || 0) >= 6 &&
      (st?.paoBridgeBest?.perfectRuns || 0) >= 1,
  },
  {
    id: "real-world-builder",
    title: "Memory Architect",
    subtitle: "Create a personal Real-World Palace with ≥5 loci",
    category: "Memory Palace",
    iconKey: "map",
    imagePath: "/assets/mentalism/seals/seal-real-world-builder.png",
    check: (st) =>
      (st?.personalPalaces || []).some((p) => (p.loci || []).length >= 5),
  },
  {
    id: "grand-boss-victor",
    title: "Gauntlet Sovereign",
    subtitle: "Defeat any Boss Gauntlet encounter with shields intact",
    category: "Boss Gauntlet",
    iconKey: "shield",
    imagePath: "/assets/mentalism/seals/seal-grand-boss-victor.png",
    check: (st) => Object.keys(st?.bossClears || {}).length >= 1,
  },
];

export const SALON_SEALS = [
  // Wing I: The Hearth
  {
    id: "salon-siren-seal",
    title: "Seal of Still Water",
    subtitle: "Clear the Siren's Parlor Crucible (PD03) with a reversible board",
    category: "Power Salon · Hearth",
    iconKey: "waves",
    imagePath: "/assets/salon/seals/seal-siren.png",
    verbId: "tempo_slow",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd03-siren"]?.standard),
  },
  {
    id: "salon-rake-seal",
    title: "Seal of Clean Nerve",
    subtitle: "Clear the Rake's Study Crucible (PD04)",
    category: "Power Salon · Hearth",
    iconKey: "flame",
    imagePath: "/assets/salon/seals/seal-rake.png",
    verbId: "bold_cut",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd04-rake"]?.standard),
  },
  {
    id: "salon-ideal-lover-seal",
    title: "Seal of Grounded Lift",
    subtitle: "Clear the Ideal Lover's Conservatory Crucible (PD05)",
    category: "Power Salon · Hearth",
    iconKey: "sparkles",
    imagePath: "/assets/salon/seals/seal-ideal-lover.png",
    verbId: "elevate_frame",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd05-ideal-lover"]?.standard),
  },
  {
    id: "salon-hearth-wing-seal",
    title: "Hearth Wing Sovereign",
    subtitle: "Clear the Wing I Interleaved Switching Mixer",
    category: "Power Salon · Hearth",
    iconKey: "crown",
    imagePath: "/assets/salon/seals/seal-hearth-wing.png",
    verbId: null,
    check: (st) => Boolean(st?.salon?.clearedRooms?.["wing1-hearth-mixer"]?.standard),
  },
  // Wing II: The Gallery
  {
    id: "salon-dandy-seal",
    title: "Seal of the Sidestep",
    subtitle: "Clear the Dandy's Gallery Crucible (PD06)",
    category: "Power Salon · Gallery",
    iconKey: "feather",
    imagePath: "/assets/salon/seals/seal-dandy.png",
    verbId: "lateral_sidestep",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd06-dandy"]?.standard),
  },
  {
    id: "salon-coquette-seal",
    title: "Seal of Elastic Space",
    subtitle: "Clear the Coquette's Terrace Crucible (PD07)",
    category: "Power Salon · Gallery",
    iconKey: "wind",
    imagePath: "/assets/salon/seals/seal-coquette.png",
    verbId: "elastic_pause",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd07-coquette"]?.standard),
  },
  {
    id: "salon-star-seal",
    title: "Seal of the Still Frame",
    subtitle: "Clear the Star's Rotunda Crucible (PD08)",
    category: "Power Salon · Gallery",
    iconKey: "star",
    imagePath: "/assets/salon/seals/seal-star.png",
    verbId: "still_frame",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd08-star"]?.standard),
  },
  {
    id: "salon-gallery-wing-seal",
    title: "Gallery Wing Sovereign",
    subtitle: "Clear the Wing II Interleaved Switching Mixer",
    category: "Power Salon · Gallery",
    iconKey: "crown",
    imagePath: "/assets/salon/seals/seal-gallery-wing.png",
    verbId: null,
    check: (st) => Boolean(st?.salon?.clearedRooms?.["wing2-gallery-mixer"]?.standard),
  },
  // Wing III: The Courtyard
  {
    id: "salon-natural-seal",
    title: "Seal of the Wise Fool",
    subtitle: "Clear the Natural's Garden Crucible (PD09)",
    category: "Power Salon · Courtyard",
    iconKey: "smile",
    imagePath: "/assets/salon/seals/seal-natural.png",
    verbId: "deflate_room",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd09-natural"]?.standard),
  },
  {
    id: "salon-charmer-seal",
    title: "Seal of Warm Dissent",
    subtitle: "Clear the Charmer's Courtyard Crucible (PD10)",
    category: "Power Salon · Courtyard",
    iconKey: "heart",
    imagePath: "/assets/salon/seals/seal-charmer.png",
    verbId: "warm_dissent",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd10-charmer"]?.standard),
  },
  {
    id: "salon-charismatic-seal",
    title: "Seal of the Anchor",
    subtitle: "Clear the Charismatic's Forum Crucible (PD11)",
    category: "Power Salon · Courtyard",
    iconKey: "anchor",
    imagePath: "/assets/salon/seals/seal-charismatic.png",
    verbId: "anchor_room",
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd11-charismatic"]?.standard),
  },
  {
    id: "salon-courtyard-wing-seal",
    title: "Courtyard Wing Sovereign",
    subtitle: "Clear the Wing III Interleaved Switching Mixer",
    category: "Power Salon · Courtyard",
    iconKey: "crown",
    imagePath: "/assets/salon/seals/seal-courtyard-wing.png",
    verbId: null,
    check: (st) => Boolean(st?.salon?.clearedRooms?.["wing3-courtyard-mixer"]?.standard),
  },
  // Finale: The Observatory Gala (PD12)
  {
    id: "salon-sovereign-seal",
    title: "Seal of the Sovereign Mentalist",
    subtitle: "Clear The Observatory Gala (PD12) with Mutual Vitality ≥ 75, Friction ≤ 25, and zero Mask Cracks",
    category: "Power Salon · Endgame",
    iconKey: "award",
    imagePath: "/assets/salon/seals/seal-sovereign.png",
    verbId: null,
    check: (st) => Boolean(st?.salon?.clearedRooms?.["pd12-gala"]?.sovereign),
  },
];

export const ACHIEVEMENT_SEALS = [...MENTALISM_SEALS, ...SALON_SEALS];

export function evaluateUnlockedSeals(mentalismState = {}) {
  return ACHIEVEMENT_SEALS.filter((seal) => {
    try {
      return Boolean(seal.check(mentalismState));
    } catch {
      return false;
    }
  }).map((s) => s.id);
}

export function createDefaultGameState() {
  return {
    xp: 0,
    dailyStreak: 0,
    lastActiveDate: null,
    streakShields: 1,
    dailyQuests: {},
    unlockedSeals: [],
    soundEnabled: true,
    ambientTrack: "off",
  };
}

export function applyGameAction(prevGame, { xpGain = 0, questId = null, now = new Date() } = {}) {
  const base = {
    ...createDefaultGameState(),
    ...(prevGame || {}),
    dailyQuests: { ...(prevGame?.dailyQuests || {}) },
    unlockedSeals: Array.isArray(prevGame?.unlockedSeals)
      ? [...prevGame.unlockedSeals]
      : [],
  };

  const todayKey = getTodayDateKey(now);
  let totalXpAdded = Math.max(0, Number(xpGain) || 0);
  let bonusTriggered = false;

  // Update daily streak when an action produces progress
  if (totalXpAdded > 0 || questId) {
    if (!base.lastActiveDate) {
      base.dailyStreak = 1;
      base.lastActiveDate = todayKey;
    } else if (base.lastActiveDate !== todayKey) {
      const gap = diffDaysBetweenKeys(base.lastActiveDate, todayKey);
      if (gap === 1) {
        base.dailyStreak = (base.dailyStreak || 0) + 1;
      } else if (gap === 2 && (base.streakShields || 0) > 0) {
        // Consume one streak shield automatically to protect a single missed day
        base.streakShields -= 1;
        base.dailyStreak = (base.dailyStreak || 0) + 1;
      } else if (gap > 1) {
        base.dailyStreak = 1;
      }
      base.lastActiveDate = todayKey;
    }
  }

  // Update daily quest completion
  if (questId && ["palace", "math", "transfer"].includes(questId)) {
    const todayRec = {
      palace: false,
      math: false,
      transfer: false,
      bonusClaimed: false,
      ...(base.dailyQuests[todayKey] || {}),
    };
    if (!todayRec[questId]) {
      todayRec[questId] = true;
      totalXpAdded += 120;
    }
    if (
      todayRec.palace &&
      todayRec.math &&
      todayRec.transfer &&
      !todayRec.bonusClaimed
    ) {
      todayRec.bonusClaimed = true;
      totalXpAdded += 200;
      base.streakShields = Math.min(5, (base.streakShields || 0) + 1);
      bonusTriggered = true;
    }
    base.dailyQuests[todayKey] = todayRec;
  }

  base.xp = Math.max(0, (base.xp || 0) + totalXpAdded);

  return {
    nextGame: base,
    xpAdded: totalXpAdded,
    bonusTriggered,
  };
}

export const BOSS_ENCOUNTERS = [
  {
    id: "clockmaker",
    title: "The Clockmaker's Trial",
    subtitle: "Left-to-right speed, squares, division, and complements under 3 shields.",
    hearts: 3,
    xpReward: 450,
    accent: "amber",
    backdropPath: "/assets/mentalism/bosses/boss-clockmaker.jpg",
    stages: "9 Rapid Arithmetic & Reference Challenges",
  },
  {
    id: "oracle",
    title: "The Calendar Oracle",
    subtitle: "1900–2099 Doomsday precision, leap-year twists, cube roots, and palace recall.",
    hearts: 3,
    xpReward: 650,
    accent: "violet",
    backdropPath: "/assets/mentalism/bosses/boss-oracle.jpg",
    stages: "9 Temporal, Root & Random-Access Trials",
  },
  {
    id: "grand-mentalist",
    title: "The Grand Mentalist's Exam",
    subtitle: "Split-attention mastery: Flash sums, LAB profiling, Doomsday, cube roots & loci.",
    hearts: 3,
    xpReward: 1000,
    accent: "emerald",
    backdropPath: "/assets/mentalism/bosses/boss-grand-mentalist.jpg",
    stages: "9 Full-Spectrum Capstone Challenges",
  },
];
