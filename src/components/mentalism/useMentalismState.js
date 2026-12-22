"use client";
import { useCallback, useEffect, useState } from "react";
import { useWorkstation } from "../../context/WorkstationContext";
import {
  applyGameAction,
  createDefaultGameState,
  evaluateUnlockedSeals,
} from "../../lib/mentalismGame";
import {
  createDefaultSalonState,
  mergeSalonState,
} from "../../lib/salonEngine";

const GUEST_STORAGE_KEY = "bi_mentalism_guest_v1";

export function createDefaultMentalismState() {
  return {
    scratchpad: { l1: "", l2: "", l3: "", l4: "", l5: "" },
    anchors: {},
    recalledLoci: {},
    labProgress: {},
    practiceChecks: {},
    rungNotes: {},
    synthesisGates: { CM04: "", CM08: "", CM12: "" },
    mathForge: { unlockedTier: 1, bestByTier: {}, history: [] },
    paoTable: {},
    palaceDecay: {},
    // v2 Game-Engine & FSRS fields (all backward-compatible)
    fsrsLoci: {},
    skillStats: {},
    blitzBests: {},
    flashAnzanBests: [],
    bossClears: {},
    personalPalaces: [],
    speedDrills: {},
    paoBridgeBest: { maxDigits: 0, perfectRuns: 0 },
    game: createDefaultGameState(),
    // Phase 1 Unified Nine-Room Salon slice
    salon: createDefaultSalonState(),
    // Phase 4 Kihon Micro-Drills & Witness Mirror v2 telemetry
    kihonMastery: {},
    mirrorTelemetry: {
      turnHistory: [],
      publishedCards: [],
      baselineByRoom: {},
    },
    // Mental Math Curriculum (MM00–MM08) & Practice Labs telemetry
    mathCurriculum: {
      completedModules: {},
      microChecks: {},
      feynmanNotes: {},
      labBests: {},
    },
  };
}

export function mergeMentalismState(incoming) {
  const base = createDefaultMentalismState();
  if (!incoming || typeof incoming !== "object") return base;
  return {
    ...base,
    ...incoming,
    scratchpad: { ...base.scratchpad, ...(incoming.scratchpad || {}) },
    anchors: { ...base.anchors, ...(incoming.anchors || {}) },
    recalledLoci: { ...base.recalledLoci, ...(incoming.recalledLoci || {}) },
    labProgress: { ...base.labProgress, ...(incoming.labProgress || {}) },
    practiceChecks: { ...base.practiceChecks, ...(incoming.practiceChecks || {}) },
    rungNotes: { ...base.rungNotes, ...(incoming.rungNotes || {}) },
    synthesisGates: {
      ...base.synthesisGates,
      ...(incoming.synthesisGates || {}),
    },
    mathForge: {
      ...base.mathForge,
      ...(incoming.mathForge || {}),
      bestByTier: {
        ...base.mathForge.bestByTier,
        ...(incoming.mathForge?.bestByTier || {}),
      },
      history: Array.isArray(incoming.mathForge?.history)
        ? incoming.mathForge.history
        : base.mathForge.history,
    },
    paoTable: { ...base.paoTable, ...(incoming.paoTable || {}) },
    palaceDecay: { ...base.palaceDecay, ...(incoming.palaceDecay || {}) },
    fsrsLoci: { ...base.fsrsLoci, ...(incoming.fsrsLoci || {}) },
    skillStats: { ...base.skillStats, ...(incoming.skillStats || {}) },
    blitzBests: { ...base.blitzBests, ...(incoming.blitzBests || {}) },
    flashAnzanBests: Array.isArray(incoming.flashAnzanBests)
      ? incoming.flashAnzanBests
      : base.flashAnzanBests,
    bossClears: { ...base.bossClears, ...(incoming.bossClears || {}) },
    personalPalaces: Array.isArray(incoming.personalPalaces)
      ? incoming.personalPalaces
      : base.personalPalaces,
    speedDrills: { ...base.speedDrills, ...(incoming.speedDrills || {}) },
    paoBridgeBest: {
      ...base.paoBridgeBest,
      ...(incoming.paoBridgeBest || {}),
    },
    game: {
      ...base.game,
      ...(incoming.game || {}),
      dailyQuests: {
        ...base.game.dailyQuests,
        ...(incoming.game?.dailyQuests || {}),
      },
      unlockedSeals: Array.isArray(incoming.game?.unlockedSeals)
        ? incoming.game.unlockedSeals
        : base.game.unlockedSeals,
    },
    salon: mergeSalonState(incoming.salon),
    kihonMastery: {
      ...base.kihonMastery,
      ...(incoming.kihonMastery || {}),
    },
    mirrorTelemetry: {
      turnHistory: Array.isArray(incoming.mirrorTelemetry?.turnHistory)
        ? incoming.mirrorTelemetry.turnHistory.slice(-120)
        : base.mirrorTelemetry.turnHistory,
      publishedCards: Array.isArray(incoming.mirrorTelemetry?.publishedCards)
        ? incoming.mirrorTelemetry.publishedCards
        : base.mirrorTelemetry.publishedCards,
      baselineByRoom: {
        ...base.mirrorTelemetry.baselineByRoom,
        ...(incoming.mirrorTelemetry?.baselineByRoom || {}),
      },
    },
    mathCurriculum: {
      completedModules: {
        ...base.mathCurriculum.completedModules,
        ...(incoming.mathCurriculum?.completedModules || {}),
      },
      microChecks: {
        ...base.mathCurriculum.microChecks,
        ...(incoming.mathCurriculum?.microChecks || {}),
      },
      feynmanNotes: {
        ...base.mathCurriculum.feynmanNotes,
        ...(incoming.mathCurriculum?.feynmanNotes || {}),
      },
      labBests: {
        ...base.mathCurriculum.labBests,
        ...(incoming.mathCurriculum?.labBests || {}),
      },
    },
  };
}

// Atomic helper that applies state patches, XP, Daily Quests, and Mastery Seal checks
export function awardMentalismProgress(
  updateMentalism,
  { xpGain = 0, questId = null, patchState = null } = {}
) {
  updateMentalism((prev) => {
    const patched =
      typeof patchState === "function"
        ? patchState(prev)
        : patchState
          ? { ...prev, ...patchState }
          : prev;
    const { nextGame } = applyGameAction(patched.game, { xpGain, questId });
    const withGame = { ...patched, game: nextGame };
    const seals = Array.from(
      new Set([
        ...(nextGame.unlockedSeals || []),
        ...evaluateUnlockedSeals(withGame),
      ])
    );
    return {
      ...withGame,
      game: { ...nextGame, unlockedSeals: seals },
    };
  });
}

// Persists to WorkstationContext (Vercel Blob + localStorage) when unlocked,
// or falls back seamlessly to guest localStorage so labs/scratchpad/forge always work.
export function useMentalismState() {
  const { authenticated, personalState, updatePersonalState, syncSource } =
    useWorkstation();
  const [guestState, setGuestState] = useState(createDefaultMentalismState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(GUEST_STORAGE_KEY);
      if (raw) {
        setGuestState(mergeMentalismState(JSON.parse(raw)));
      }
    } catch {}
  }, []);

  const state = authenticated
    ? mergeMentalismState(personalState?.mentalism)
    : guestState;

  const updateMentalism = useCallback(
    (updater) => {
      if (authenticated) {
        updatePersonalState((prev) => {
          const current = mergeMentalismState(prev.mentalism);
          const next = typeof updater === "function" ? updater(current) : updater;
          return {
            ...prev,
            mentalism: mergeMentalismState(next),
          };
        });
        return;
      }
      setGuestState((prev) => {
        const next = mergeMentalismState(
          typeof updater === "function" ? updater(prev) : updater
        );
        try {
          localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [authenticated, updatePersonalState]
  );

  const persistenceMode = authenticated
    ? syncSource && syncSource !== "local-only"
      ? "cloud"
      : "personal"
    : "local";

  return { state, updateMentalism, persistenceMode, authenticated };
}
