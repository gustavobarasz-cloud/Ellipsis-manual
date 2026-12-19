"use client";
import { useCallback, useEffect, useState } from "react";
import { useWorkstation } from "../../context/WorkstationContext";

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
  };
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
