"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createDefaultSalonState, mergeSalonState } from "../lib/salonEngine";

const LOCAL_STATE_KEY = "bi_personal_state_v2";
const THEME_KEY = "bi_workstation_theme";

export function createDefaultPersonalState() {
  return {
    version: 2,
    updatedAt: null,
    pinnedSeed: {
      belt: "white",
      weekId: "W1",
      partIndex: 0,
      rungIndex: 0,
    },
    rungNotes: {}, // key: "white:W1:0:0" -> string
    partNotes: {}, // key: "W1:Mon" -> string
    completedDrills: {}, // { M01: true }
    drillDrafts: {}, // { M01: string }
    pitCustomCodex: [], // user-created or edited codex cards
    pitDeletedSeedIds: [], // seed codex card IDs hidden by user
    postMortems: [],
    whiteBelt: {
      evidence: {
        apologies: 0,
        restored: 0,
        prefs: 0,
        boundaries: 0,
        codex: 0,
      },
      labReps: 0,
      tells: [
        {
          zone: "Jaw",
          signal: "Back teeth clench / jaw tightens",
          feeling: "Irritated",
          cue: "Quiet exhale + drop jaw + hold 2 beats",
        },
        {
          zone: "Throat",
          signal: "Throat tightens / breath goes shallow",
          feeling: "Pressured",
          cue: "Drop shoulders + exhale longer than inhale",
        },
        {
          zone: "Chest",
          signal: "Heat in chest / urge to argue fast",
          feeling: "Defensive",
          cue: "Feel feet on floor + pause 2 beats before speaking",
        },
      ],
      guardMarks: { homeBase: "", fallback: "", edge: "" },
      monologueJournal: [],
      fallbacks: {
        Expert: { tell: "Jaw", trigger: "", sentence: "", cost: "", exit: "" },
        Diplomat: { tell: "Throat", trigger: "", sentence: "", cost: "", exit: "" },
        Observer: { tell: "Chest", trigger: "", sentence: "", cost: "", exit: "" },
        Opportunist: { tell: "Jaw", trigger: "", sentence: "", cost: "", exit: "" },
      },
      primaryNeed: "Significance",
      secondaryNeed: "Intelligence",
      simon: {
        naivety: 2,
        overconscientious: 3,
        lowconf: 2,
        overintellect: 3,
        emodep: 2,
      },
      immunityMap: {
        col1: "Hold clean boundaries without over-explaining or apologizing",
        col2: "Give extra reasons, soften asks, or rush to smooth discomfort",
        worry: "Looking cold, unhelpful, or losing credibility",
        col3: "I am committed to never being seen as rigid or unreasonable",
        col4: "I assume that if I did NOT add extra justification, then people would dismiss me or pull back trust.",
      },
      needEpisode: "",
      codexEntries: [
        { kind: "Work", words: "", verdict: "Tactic", hook: "", did: "", wish: "" },
        { kind: "Pushing Friend", words: "", verdict: "Blind Spot", hook: "", did: "", wish: "" },
        { kind: "Feeling-Interpreting", words: "", verdict: "Style", hook: "", did: "", wish: "" },
      ],
      linterText:
        "I'm so sorry to bother you, I know you're super busy, I just maybe wanted to ask if we could possibly push the deadline to Tuesday because I have three client decks due?",
      testCard: {
        rung: "Rung 4: Turn down a work ask with one reason",
        form: "Constraint (I can't)",
        script: "",
        prediction: "",
        actual: "",
      },
      sparringWins: 0,
      inoculation: {
        meeting: "",
        expectedTactic: "",
        tell: "Jaw: Back teeth clench / jaw tightens",
        copingCue: "Exhale + downward inflection + 2-beat silence",
        oneLine: "",
      },
      bestLines: {
        office: "",
        personal: "",
        email: "",
      },
      researchDrafts: {},
      capstone: {
        officialTests: [false, false, false],
        gauntlet: [false, false, false, false, false],
        debrief: "",
        t1Draft: {
          scenario: "",
          tactics: ["Guilt-tripping", "Diversion", "Seduction"],
        },
      },
    },
    blueBelt: {
      labChecks: {},
      b5Drafts: {},
      hooksNotes: "",
      capstoneChecks: {},
      capstoneDebrief: "",
    },
    brownBelt: {
      labChecks: {},
      askLinterText:
        "I'm so sorry to bother you, I know Q3 is packed, maybe could we possibly push this review to Thursday if that works?",
      br1FaceWeight: { D: 3, P: 4, R: 4, face: "autonomy", dialect: "office_us" },
      br3WordNotes: {},
      br4Plan: "",
      capstoneChecks: {},
      capstoneDebrief: "",
    },
    blackBelt: {
      labChecks: {},
      bk1Radar: { safety: 3, candor: 3 },
      customCodex: [],
      gauntletChecks: {},
      capstoneDebrief: "",
    },
    sanctuary: {
      markers: {},
      journal: [],
      rim: {
        goal: "",
        instead: "",
        hidden: "",
        bigAssumption: "",
        test: "",
      },
    },
    mentalism: {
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
      fsrsLoci: {},
      skillStats: {},
      blitzBests: {},
      flashAnzanBests: [],
      bossClears: {},
      personalPalaces: [],
      speedDrills: {},
      paoBridgeBest: { maxDigits: 0, perfectRuns: 0 },
      game: {
        xp: 0,
        dailyStreak: 0,
        lastActiveDate: null,
        streakShields: 1,
        dailyQuests: {},
        unlockedSeals: [],
        soundEnabled: true,
        ambientTrack: "off",
      },
      salon: createDefaultSalonState(),
    },
    studyPlan: {
      completed: {}, // { W1: true, CM00: true, PD00: true, ... }
    },
  };
}

function mergePersonalState(incoming) {
  const base = createDefaultPersonalState();
  if (!incoming || typeof incoming !== "object") return base;
  const wb = incoming.whiteBelt || {};
  const bb = incoming.blueBelt || {};
  const brb = incoming.brownBelt || {};
  const bkb = incoming.blackBelt || {};
  const sanc = incoming.sanctuary || {};
  const ment = incoming.mentalism || {};
  return {
    ...base,
    ...incoming,
    pinnedSeed: incoming.pinnedSeed || base.pinnedSeed,
    rungNotes: { ...base.rungNotes, ...(incoming.rungNotes || {}) },
    partNotes: { ...base.partNotes, ...(incoming.partNotes || {}) },
    completedDrills: { ...base.completedDrills, ...(incoming.completedDrills || {}) },
    drillDrafts: { ...base.drillDrafts, ...(incoming.drillDrafts || {}) },
    pitCustomCodex: Array.isArray(incoming.pitCustomCodex)
      ? incoming.pitCustomCodex
      : base.pitCustomCodex,
    pitDeletedSeedIds: Array.isArray(incoming.pitDeletedSeedIds)
      ? incoming.pitDeletedSeedIds
      : base.pitDeletedSeedIds,
    postMortems: Array.isArray(incoming.postMortems)
      ? incoming.postMortems
      : base.postMortems,
    whiteBelt: {
      ...base.whiteBelt,
      ...wb,
      evidence: { ...base.whiteBelt.evidence, ...(wb.evidence || {}) },
      tells: Array.isArray(wb.tells) && wb.tells.length === 3 ? wb.tells : base.whiteBelt.tells,
      guardMarks: { ...base.whiteBelt.guardMarks, ...(wb.guardMarks || {}) },
      monologueJournal: Array.isArray(wb.monologueJournal)
        ? wb.monologueJournal
        : base.whiteBelt.monologueJournal,
      fallbacks: { ...base.whiteBelt.fallbacks, ...(wb.fallbacks || {}) },
      simon: { ...base.whiteBelt.simon, ...(wb.simon || {}) },
      immunityMap: { ...base.whiteBelt.immunityMap, ...(wb.immunityMap || {}) },
      codexEntries: Array.isArray(wb.codexEntries)
        ? wb.codexEntries
        : base.whiteBelt.codexEntries,
      testCard: { ...base.whiteBelt.testCard, ...(wb.testCard || {}) },
      inoculation: { ...base.whiteBelt.inoculation, ...(wb.inoculation || {}) },
      bestLines: { ...base.whiteBelt.bestLines, ...(wb.bestLines || {}) },
      researchDrafts: { ...base.whiteBelt.researchDrafts, ...(wb.researchDrafts || {}) },
      capstone: {
        ...base.whiteBelt.capstone,
        ...(wb.capstone || {}),
        t1Draft: {
          ...base.whiteBelt.capstone.t1Draft,
          ...(wb.capstone?.t1Draft || {}),
        },
      },
    },
    blueBelt: {
      ...base.blueBelt,
      ...bb,
      labChecks: { ...base.blueBelt.labChecks, ...(bb.labChecks || {}) },
      b5Drafts: { ...base.blueBelt.b5Drafts, ...(bb.b5Drafts || {}) },
      capstoneChecks: { ...base.blueBelt.capstoneChecks, ...(bb.capstoneChecks || {}) },
    },
    brownBelt: {
      ...base.brownBelt,
      ...brb,
      labChecks: { ...base.brownBelt.labChecks, ...(brb.labChecks || {}) },
      br1FaceWeight: {
        ...base.brownBelt.br1FaceWeight,
        ...(brb.br1FaceWeight || {}),
      },
      br3WordNotes: { ...base.brownBelt.br3WordNotes, ...(brb.br3WordNotes || {}) },
      capstoneChecks: { ...base.brownBelt.capstoneChecks, ...(brb.capstoneChecks || {}) },
    },
    blackBelt: {
      ...base.blackBelt,
      ...bkb,
      labChecks: { ...base.blackBelt.labChecks, ...(bkb.labChecks || {}) },
      bk1Radar: {
        ...base.blackBelt.bk1Radar,
        ...(bkb.bk1Radar || {}),
      },
      customCodex: Array.isArray(bkb.customCodex)
        ? bkb.customCodex
        : base.blackBelt.customCodex,
      gauntletChecks: { ...base.blackBelt.gauntletChecks, ...(bkb.gauntletChecks || {}) },
    },
    sanctuary: {
      ...base.sanctuary,
      ...sanc,
      markers: { ...base.sanctuary.markers, ...(sanc.markers || {}) },
      journal: Array.isArray(sanc.journal) ? sanc.journal : base.sanctuary.journal,
      rim: { ...base.sanctuary.rim, ...(sanc.rim || {}) },
    },
    mentalism: {
      ...base.mentalism,
      ...ment,
      scratchpad: { ...base.mentalism.scratchpad, ...(ment.scratchpad || {}) },
      anchors: { ...base.mentalism.anchors, ...(ment.anchors || {}) },
      recalledLoci: { ...base.mentalism.recalledLoci, ...(ment.recalledLoci || {}) },
      labProgress: { ...base.mentalism.labProgress, ...(ment.labProgress || {}) },
      practiceChecks: {
        ...base.mentalism.practiceChecks,
        ...(ment.practiceChecks || {}),
      },
      rungNotes: { ...base.mentalism.rungNotes, ...(ment.rungNotes || {}) },
      synthesisGates: {
        ...base.mentalism.synthesisGates,
        ...(ment.synthesisGates || {}),
      },
      mathForge: {
        ...base.mentalism.mathForge,
        ...(ment.mathForge || {}),
        bestByTier: {
          ...base.mentalism.mathForge.bestByTier,
          ...(ment.mathForge?.bestByTier || {}),
        },
        history: Array.isArray(ment.mathForge?.history)
          ? ment.mathForge.history
          : base.mentalism.mathForge.history,
      },
      paoTable: { ...base.mentalism.paoTable, ...(ment.paoTable || {}) },
      palaceDecay: { ...base.mentalism.palaceDecay, ...(ment.palaceDecay || {}) },
      fsrsLoci: { ...base.mentalism.fsrsLoci, ...(ment.fsrsLoci || {}) },
      skillStats: { ...base.mentalism.skillStats, ...(ment.skillStats || {}) },
      blitzBests: { ...base.mentalism.blitzBests, ...(ment.blitzBests || {}) },
      flashAnzanBests: Array.isArray(ment.flashAnzanBests)
        ? ment.flashAnzanBests
        : base.mentalism.flashAnzanBests,
      bossClears: { ...base.mentalism.bossClears, ...(ment.bossClears || {}) },
      personalPalaces: Array.isArray(ment.personalPalaces)
        ? ment.personalPalaces
        : base.mentalism.personalPalaces,
      speedDrills: { ...base.mentalism.speedDrills, ...(ment.speedDrills || {}) },
      paoBridgeBest: {
        ...base.mentalism.paoBridgeBest,
        ...(ment.paoBridgeBest || {}),
      },
      game: {
        ...base.mentalism.game,
        ...(ment.game || {}),
        dailyQuests: {
          ...base.mentalism.game.dailyQuests,
          ...(ment.game?.dailyQuests || {}),
        },
        unlockedSeals: Array.isArray(ment.game?.unlockedSeals)
          ? ment.game.unlockedSeals
          : base.mentalism.game.unlockedSeals,
      },
      salon: mergeSalonState(ment.salon),
    },
    studyPlan: {
      completed: {
        ...base.studyPlan.completed,
        ...(incoming.studyPlan?.completed || {}),
      },
    },
  };
}

const WorkstationContext = createContext(null);

export function WorkstationProvider({ children }) {
  const [theme, setThemeState] = useState("light");
  const [authStatus, setAuthStatus] = useState({
    checked: false,
    authenticated: false,
    passcodeConfigured: false,
    devFallback: false,
    cloudConfigured: false,
  });
  const [personalState, setPersonalState] = useState(null);
  const [syncStatus, setSyncStatus] = useState("locked"); // locked | loading | idle | saving | saved | error
  const [syncSource, setSyncSource] = useState("local-only");

  // Global UI drawers/modals
  const [commandOpen, setCommandOpen] = useState(false);
  const [passcodeModalOpen, setPasscodeModalOpen] = useState(false);
  const [rungDrawerOpen, setRungDrawerOpen] = useState(false);
  const [rungContext, setRungContext] = useState({
    belt: "white",
    weekId: "W1",
    partIndex: 0,
    rungIndex: 0,
  });

  const saveTimerRef = useRef(null);

  const applyTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme);
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === "dark" ? "light" : "dark");
  }, [theme, applyTheme]);

  const hydratePersonalState = useCallback(async () => {
    setSyncStatus("loading");
    let localParsed = null;
    try {
      const raw = localStorage.getItem(LOCAL_STATE_KEY);
      if (raw) localParsed = JSON.parse(raw);
    } catch {}

    let cloudParsed = null;
    let source = "local-only";
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        source = data.source || "local-only";
        cloudParsed = data.state || null;
      }
    } catch {}

    setSyncSource(source);

    // Choose whichever snapshot is newer by updatedAt
    let chosen = cloudParsed || localParsed;
    if (cloudParsed && localParsed) {
      const tCloud = Date.parse(cloudParsed.updatedAt || 0) || 0;
      const tLocal = Date.parse(localParsed.updatedAt || 0) || 0;
      chosen = tLocal > tCloud ? localParsed : cloudParsed;
    }

    const merged = mergePersonalState(chosen);
    setPersonalState(merged);
    if (merged.pinnedSeed) {
      setRungContext(merged.pinnedSeed);
    }
    try {
      localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(merged));
    } catch {}
    setSyncStatus("idle");
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      const initial = savedTheme === "dark" ? "dark" : "light";
      setThemeState(initial);
      document.documentElement.classList.toggle("dark", initial === "dark");
    } catch {}

    (async () => {
      try {
        const res = await fetch("/api/auth", { cache: "no-store" });
        const data = await res.json();
        setAuthStatus({
          checked: true,
          authenticated: Boolean(data.authenticated),
          passcodeConfigured: Boolean(data.passcodeConfigured),
          devFallback: Boolean(data.devFallback),
          cloudConfigured: Boolean(data.cloudConfigured),
        });
        if (data.authenticated) {
          await hydratePersonalState();
        }
      } catch {
        setAuthStatus((prev) => ({ ...prev, checked: true }));
      }
    })();

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [hydratePersonalState]);

  // Global keyboard shortcuts: Cmd/Ctrl+K for Command Palette, Escape to close overlays
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
        return;
      }
      if (
        e.key === "/" &&
        !commandOpen &&
        !passcodeModalOpen &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, passcodeModalOpen]);

  const unlock = useCallback(
    async (passcode) => {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, error: data.error || "Invalid passcode." };
      }
      setAuthStatus({
        checked: true,
        authenticated: true,
        passcodeConfigured: Boolean(data.passcodeConfigured),
        devFallback: Boolean(data.devFallback),
        cloudConfigured: Boolean(data.cloudConfigured),
      });
      await hydratePersonalState();
      return { ok: true };
    },
    [hydratePersonalState]
  );

  const lock = useCallback(async () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    try {
      await fetch("/api/auth", { method: "DELETE" });
    } catch {}
    setAuthStatus((prev) => ({ ...prev, authenticated: false }));
    setPersonalState(null);
    setSyncStatus("locked");
  }, []);

  const persistRemote = useCallback(async (snapshot) => {
    setSyncStatus("saving");
    try {
      const res = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      });
      if (!res.ok) {
        setSyncStatus("error");
        return;
      }
      const data = await res.json();
      setSyncSource(data.source || "local-only");
      setSyncStatus("saved");
    } catch {
      setSyncStatus("error");
    }
  }, []);

  const updatePersonalState = useCallback(
    (updater) => {
      if (!authStatus.authenticated) return false;
      setPersonalState((prev) => {
        const current = prev || createDefaultPersonalState();
        const nextRaw = typeof updater === "function" ? updater(current) : updater;
        const next = {
          ...nextRaw,
          updatedAt: new Date().toISOString(),
        };
        try {
          localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(next));
        } catch {}
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => {
          persistRemote(next);
        }, 700);
        return next;
      });
      return true;
    },
    [authStatus.authenticated, persistRemote]
  );

  const openRungFocus = useCallback((opts = {}) => {
    setRungContext((prev) => ({
      belt: opts.belt || prev.belt || "white",
      weekId: opts.weekId || prev.weekId || "W1",
      partIndex:
        typeof opts.partIndex === "number" ? opts.partIndex : prev.partIndex || 0,
      rungIndex:
        typeof opts.rungIndex === "number" ? opts.rungIndex : prev.rungIndex || 0,
    }));
    setRungDrawerOpen(true);
  }, []);

  const exportBackupJson = useCallback(() => {
    if (!personalState) return;
    const blob = new Blob([JSON.stringify(personalState, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `atlas-personal-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [personalState]);

  const exportNotesMarkdown = useCallback(() => {
    if (!personalState) return;
    const lines = [
      `# Personal Behavioral Intelligence & Communication Notes`,
      `Exported: ${new Date().toISOString()}`,
      "",
      "## 9-Rung Contemplation Reflections",
    ];
    for (const [k, v] of Object.entries(personalState.rungNotes || {})) {
      if (v && v.trim()) {
        lines.push(`- **${k}**: ${v.trim()}`);
      }
    }
    const partEntries = Object.entries(personalState.partNotes || {}).filter(
      ([, v]) => v && v.trim()
    );
    if (partEntries.length > 0) {
      lines.push("", "## Part Study Notes");
      for (const [k, v] of partEntries) {
        lines.push(`- **${k}**: ${v.trim()}`);
      }
    }
    if (
      personalState.blueBelt?.capstoneDebrief?.trim() ||
      personalState.brownBelt?.capstoneDebrief?.trim() ||
      personalState.blackBelt?.capstoneDebrief?.trim()
    ) {
      lines.push("", "## Belt Capstone Debriefs");
      if (personalState.blueBelt?.capstoneDebrief?.trim()) {
        lines.push(`- **Blue Belt**: ${personalState.blueBelt.capstoneDebrief.trim()}`);
      }
      if (personalState.brownBelt?.capstoneDebrief?.trim()) {
        lines.push(`- **Brown Belt**: ${personalState.brownBelt.capstoneDebrief.trim()}`);
      }
      if (personalState.blackBelt?.capstoneDebrief?.trim()) {
        lines.push(`- **Black Belt**: ${personalState.blackBelt.capstoneDebrief.trim()}`);
      }
    }
    lines.push("", "## Pit Post-Mortems");
    for (const pm of personalState.postMortems || []) {
      lines.push(
        `### ${pm.id} (${pm.moduleId}) — ${pm.room}`,
        `- Signal: ${pm.signal}`,
        `- Counter-move: ${pm.counterMove}`,
        `- Operator Shadow: ${pm.temptation}`,
        ""
      );
    }
    lines.push("", "## Sanctuary 3-Line Journal");
    for (const entry of personalState.sanctuary?.journal || []) {
      lines.push(
        `- **${entry.date}**`,
        `  - 1. ${entry.line1}`,
        `  - 2. ${entry.line2}`,
        `  - 3. ${entry.line3}`
      );
    }
    const gateEntries = Object.entries(
      personalState.mentalism?.synthesisGates || {}
    ).filter(([, v]) => v && v.trim());
    const mentRungEntries = Object.entries(
      personalState.mentalism?.rungNotes || {}
    ).filter(([, v]) => v && v.trim());
    if (gateEntries.length > 0 || mentRungEntries.length > 0) {
      lines.push("", "## Wing 3: Cognitive Mentalism & Linguistics");
      for (const [k, v] of gateEntries) {
        lines.push(`- **Synthesis Gate (${k})**: ${v.trim()}`);
      }
      for (const [k, v] of mentRungEntries) {
        lines.push(`- **Rung ${k}**: ${v.trim()}`);
      }
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `atlas-reflections-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }, [personalState]);

  const importBackupJson = useCallback(
    async (file) => {
      if (!authStatus.authenticated || !file) return { ok: false, error: "Locked." };
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const merged = mergePersonalState(parsed);
        updatePersonalState(() => merged);
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err?.message || "Invalid JSON backup." };
      }
    },
    [authStatus.authenticated, updatePersonalState]
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      authStatus,
      authenticated: authStatus.authenticated,
      personalState,
      syncStatus,
      syncSource,
      unlock,
      lock,
      updatePersonalState,
      commandOpen,
      setCommandOpen,
      passcodeModalOpen,
      setPasscodeModalOpen,
      rungDrawerOpen,
      setRungDrawerOpen,
      rungContext,
      setRungContext,
      openRungFocus,
      exportBackupJson,
      exportNotesMarkdown,
      importBackupJson,
    }),
    [
      theme,
      toggleTheme,
      authStatus,
      personalState,
      syncStatus,
      syncSource,
      unlock,
      lock,
      updatePersonalState,
      commandOpen,
      passcodeModalOpen,
      rungDrawerOpen,
      rungContext,
      openRungFocus,
      exportBackupJson,
      exportNotesMarkdown,
      importBackupJson,
    ]
  );

  return (
    <WorkstationContext.Provider value={value}>
      {children}
    </WorkstationContext.Provider>
  );
}

export function useWorkstation() {
  const ctx = useContext(WorkstationContext);
  if (!ctx) {
    throw new Error("useWorkstation must be used within WorkstationProvider");
  }
  return ctx;
}
