"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Anchor,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  DoorOpen,
  Eye,
  Feather,
  Flame,
  GitBranch,
  Heart,
  Lock,
  MapPin,
  RotateCcw,
  Shield,
  Smile,
  Sparkles,
  Star,
  Unlock,
  Waves,
  Wind,
  X,
} from "lucide-react";
import {
  MASK_IMAGE_MAP,
  MASK_SHATTER_ASSETS,
  SALON_ADAPTIVE_RETURNS,
  SALON_LOCI,
  SALON_ROOMS,
  SALON_ROOM_LIST,
  SALON_WINGS,
  SALON_WORLD_BIBLE,
  getAdaptiveReturnForLocus,
  getRoomLoci,
  getSalonGuest,
  getSalonRoom,
} from "../../lib/salonData";
import {
  VALID_LENSES,
  createSalonSession,
  deriveDiegeticState,
  evaluateGalaOutcome,
  getCurrentTurn,
  isSovereignWindowUnlocked,
  salonReducer,
} from "../../lib/salonEngine";
import {
  buildWitnessMirrorReport,
  compareSandboxRuns,
} from "../../lib/witnessMirrorEngine";
import {
  SEAL_VERB_DEFS,
  applySealVerb,
  commitSalonEncounterWithVerbs,
  isRoomUnlocked,
} from "../../lib/salonPhase2";
import {
  FSRS_RATINGS,
  computeRetrievability,
  formatIntervalLabel,
  getDueLociQueue,
  getRoomRetrievabilitySummary,
  reviewLocusFSRS,
} from "../../lib/mentalismFSRS";
import { SALON_SEALS } from "../../lib/mentalismGame";
import {
  playCelebrationChord,
  playHitChime,
  playMissThud,
} from "../../lib/forgeAudio";
import MentalismShell from "../mentalism/MentalismShell";
import AtelierHudBar from "../mentalism/AtelierHudBar";
import { awardMentalismProgress, useMentalismState } from "../mentalism/useMentalismState";

const LENS_OPTIONS = [
  { id: "white", label: "White", hint: "Guard & Ground" },
  { id: "blue", label: "Blue", hint: "Read & Baseline" },
  { id: "brown", label: "Brown", hint: "Influence & Move" },
  { id: "power", label: "Power", hint: "Status & Mask" },
  { id: "sovereign", label: "Sovereign", hint: "Integrated 5/6" },
];

const WING_STYLES = {
  hearth: {
    ring: "border-rose-200 dark:border-rose-900/60",
    header: "text-rose-700 dark:text-rose-400",
    bg: "from-slate-950 via-rose-950/75 to-amber-950/70",
  },
  gallery: {
    ring: "border-violet-200 dark:border-violet-900/60",
    header: "text-violet-700 dark:text-violet-400",
    bg: "from-slate-950 via-violet-950/80 to-indigo-950/80",
  },
  courtyard: {
    ring: "border-teal-200 dark:border-teal-900/60",
    header: "text-teal-700 dark:text-teal-400",
    bg: "from-slate-950 via-teal-950/80 to-emerald-950/70",
  },
  finale: {
    ring: "border-amber-300 dark:border-amber-700/70",
    header: "text-amber-700 dark:text-amber-300",
    bg: "from-slate-950 via-indigo-950/90 to-amber-950/75",
  },
  hub: {
    ring: "border-amber-200 dark:border-amber-900/60",
    header: "text-amber-700 dark:text-amber-400",
    bg: "from-slate-900 via-indigo-950/90 to-slate-950",
  },
};

const VERB_ICONS = {
  tempo_slow: Waves,
  bold_cut: Flame,
  elevate_frame: Sparkles,
  lateral_sidestep: Feather,
  elastic_pause: Wind,
  still_frame: Star,
  deflate_room: Smile,
  warm_dissent: Heart,
  anchor_room: Anchor,
};

const FSRS_BTN_TONE = {
  rose: "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200",
  amber: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200",
  teal: "border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200",
  emerald: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200",
};

const BARK_STYLE = {
  sovereign: "border-amber-400 bg-amber-950/80 text-amber-100",
  bright: "border-emerald-400/70 bg-emerald-950/75 text-emerald-100",
  calm: "border-teal-400/70 bg-teal-950/75 text-teal-100",
  warning: "border-amber-500/70 bg-amber-950/85 text-amber-200",
  shadow: "border-rose-400/60 bg-rose-950/80 text-rose-100",
  danger: "border-rose-500 bg-rose-950/90 text-rose-100",
  crack: "border-rose-400 bg-rose-950 text-rose-50",
  muted: "border-slate-500 bg-slate-900/90 text-slate-300",
  neutral: "border-slate-600 bg-slate-900/85 text-slate-100",
};

function EconomyGraph({ history = [] }) {
  if (!history.length) return null;
  const width = 560;
  const height = 160;
  const padX = 28;
  const padY = 16;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const stepX = history.length > 1 ? innerW / (history.length - 1) : 0;

  const series = [
    { key: "unitive_ground", label: "Ground", color: "#0d9488" },
    { key: "mask_bleed", label: "Mask-Bleed", color: "#e11d48" },
    { key: "dynamic_friction", label: "Friction", color: "#f59e0b" },
    { key: "mutual_vitality", label: "Vitality", color: "#7c3aed" },
  ];

  const toPoints = (key) =>
    history
      .map((snap, i) => {
        const x = history.length === 1 ? padX + innerW / 2 : padX + i * stepX;
        const y = padY + innerH - (Math.max(0, Math.min(100, snap[key] ?? 0)) / 100) * innerH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-slate-950/60">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[320px] h-40">
          {[0, 25, 50, 75, 100].map((v) => {
            const y = padY + innerH - (v / 100) * innerH;
            return (
              <g key={v}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeDasharray="3 3"
                />
                <text
                  x={padX - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[9px]"
                >
                  {v}
                </text>
              </g>
            );
          })}
          {series.map((s) => (
            <polyline
              key={s.key}
              fill="none"
              stroke={s.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={toPoints(s.key)}
            />
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap gap-3 text-[11px] font-mono">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
            {s.label}: {history[history.length - 1]?.[s.key] ?? 0}
          </span>
        ))}
      </div>
    </div>
  );
}

function FloorplanRoomButton({
  roomObj,
  active,
  unlocked,
  cleared,
  sovereign,
  fsrsSummary,
  isMixer = false,
  onSelect,
}) {
  const maskSrc = roomObj.maskId ? MASK_IMAGE_MAP[roomObj.maskId] : null;
  const rStatusColor =
    fsrsSummary.status === "strong"
      ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
      : fsrsSummary.status === "overdue"
        ? "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
        : fsrsSummary.status === "fading"
          ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
          : "border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400";

  return (
    <button
      type="button"
      disabled={!unlocked}
      onClick={() => onSelect(roomObj.roomId)}
      className={`flex w-full items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
        active
          ? "border-amber-500 bg-amber-50 shadow-sm dark:border-amber-500 dark:bg-amber-950/40"
          : unlocked
            ? isMixer
              ? "border-dashed border-amber-300 bg-amber-50/30 hover:border-amber-500 dark:border-amber-800/70 dark:bg-amber-950/15"
              : "border-slate-200 bg-slate-50/70 hover:border-amber-300 dark:border-slate-800 dark:bg-slate-950/50"
            : "border-slate-200/70 bg-slate-100/60 opacity-55 cursor-not-allowed dark:border-slate-800/70 dark:bg-slate-950/30"
      }`}
    >
      {maskSrc ? (
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-slate-300 bg-slate-950 dark:border-slate-700">
          <img src={maskSrc} alt={roomObj.maskId} className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <Sparkles className="h-4 w-4" />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1.5">
          <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
            {roomObj.title}
          </span>
          {!unlocked ? (
            <Lock className="h-3 w-3 shrink-0 text-slate-400" />
          ) : sovereign ? (
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200">
              5/6
            </span>
          ) : cleared ? (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
          ) : null}
        </div>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="font-mono text-[9px] uppercase text-slate-500">
            {roomObj.maskId || "MIX"}
          </span>
          <span className={`rounded border px-1.5 py-0.2 font-mono text-[9px] tabular-nums ${rStatusColor}`}>
            {fsrsSummary.reviewedCount > 0
              ? `${fsrsSummary.avgRetrievabilityPct}% R`
              : `${fsrsSummary.totalCount} loci`}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function SalonShell() {
  const searchParams = useSearchParams();
  const paramRoom = searchParams.get("room");
  const paramLens = searchParams.get("lens");

  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const salon = state?.salon || {};
  const clearedRooms = salon?.clearedRooms || {};
  const soundEnabled = state?.game?.soundEnabled !== false;

  const initialRoomId =
    paramRoom && SALON_ROOMS[paramRoom]
      ? paramRoom
      : salon.currentRoomId && SALON_ROOMS[salon.currentRoomId]
        ? salon.currentRoomId
        : "atrium";

  const [roomId, setRoomId] = useState(initialRoomId);
  const [encounterId, setEncounterId] = useState(null);
  const [session, setSession] = useState(null);
  const [sandboxMode, setSandboxMode] = useState(false);
  const [receiptsOpen, setReceiptsOpen] = useState(false);
  const [freeExplore, setFreeExplore] = useState(false);
  const [backdropErr, setBackdropErr] = useState(false);
  const [activeLocus, setActiveLocus] = useState(null);
  const [locusGradedMsg, setLocusGradedMsg] = useState("");
  const [sanctuaryOpen, setSanctuaryOpen] = useState(false);
  const [keystoneHook, setKeystoneHook] = useState(0);
  const [keystoneFlinch, setKeystoneFlinch] = useState("");
  const [keystoneReversible, setKeystoneReversible] = useState("");
  const [witnessCommitted, setWitnessCommitted] = useState(false);
  const [showCrackOverlay, setShowCrackOverlay] = useState(false);
  const [flagBannerDismissed, setFlagBannerDismissed] = useState(false);
  const [adaptiveReturnOpen, setAdaptiveReturnOpen] = useState(false);
  const [adaptiveCueOpen, setAdaptiveCueOpen] = useState(false);
  const [adaptiveResult, setAdaptiveResult] = useState(null);

  const room = useMemo(() => getSalonRoom(roomId), [roomId]);

  useEffect(() => {
    if (paramRoom && SALON_ROOMS[paramRoom]) {
      setRoomId(paramRoom);
    }
  }, [paramRoom]);

  useEffect(() => {
    if (paramLens && VALID_LENSES.includes(paramLens) && salon.activeLens !== paramLens) {
      updateMentalism((prev) => ({
        ...prev,
        salon: { ...prev.salon, activeLens: paramLens },
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramLens]);

  useEffect(() => {
    const nextEncId =
      encounterId && room.encounters?.some((e) => e.encounterId === encounterId)
        ? encounterId
        : room.encounters?.[0]?.encounterId || null;
    setBackdropErr(false);
    setActiveLocus(null);
    setLocusGradedMsg("");
    setWitnessCommitted(false);
    setReceiptsOpen(false);
    setKeystoneHook(0);
    setKeystoneFlinch("");
    setKeystoneReversible("");
    setShowCrackOverlay(false);
    setFlagBannerDismissed(false);
    setSession(
      createSalonSession({
        room,
        encounterId: nextEncId,
        worldBible: SALON_WORLD_BIBLE,
        persistentSalon: salon,
        kihonMastery: state?.kihonMastery || {},
        sandboxMode,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, encounterId, sandboxMode]);

  useEffect(() => {
    if (session?.lastCrack) {
      setShowCrackOverlay(true);
    }
  }, [session?.lastCrack]);

  const dueSalonLoci = useMemo(
    () => getDueLociQueue(SALON_LOCI, state?.fsrsLoci || {}),
    [state?.fsrsLoci]
  );

  const returnThreshold = SALON_ADAPTIVE_RETURNS?.triggerThreshold ?? 0.85;
  const overdueAdaptiveLocus = useMemo(() => {
    const candidates = dueSalonLoci.queue.filter(
      (l) => l.status === "overdue" || (typeof l.retrievability === "number" && l.retrievability < returnThreshold)
    );
    return (
      candidates.find((l) => /^PD\d\d-L\d$/.test(l.locusId)) ||
      candidates[0] ||
      null
    );
  }, [dueSalonLoci.queue, returnThreshold]);

  const adaptiveTargetLocus = useMemo(() => {
    if (overdueAdaptiveLocus) return overdueAdaptiveLocus;
    return SALON_LOCI.find((l) => /^PD03-L1$/.test(l.locusId)) || SALON_LOCI[0] || null;
  }, [overdueAdaptiveLocus]);

  const activeReturnVisit = useMemo(() => {
    if (!adaptiveTargetLocus) return null;
    return getAdaptiveReturnForLocus(adaptiveTargetLocus.locusId, salon.ecdWeakGates);
  }, [adaptiveTargetLocus, salon.ecdWeakGates]);

  const activeReturnGuest = useMemo(
    () => (activeReturnVisit ? getSalonGuest(activeReturnVisit.guestId) : null),
    [activeReturnVisit]
  );

  const diegetic = useMemo(() => deriveDiegeticState(session), [session]);
  const turn = useMemo(() => getCurrentTurn(session), [session]);
  const speaker = useMemo(
    () => (turn ? getSalonGuest(turn.speakerId) : null),
    [turn]
  );
  const sovereignUnlocked = useMemo(
    () => (session ? isSovereignWindowUnlocked(session) : false),
    [session]
  );

  const unlockedVerbSeals = useMemo(
    () =>
      SALON_SEALS.filter(
        (s) => s.verbId && s.check(state)
      ),
    [state]
  );

  const clearedMixerCount = ["wing1-hearth-mixer", "wing2-gallery-mixer", "wing3-courtyard-mixer"].filter(
    (id) => Boolean(clearedRooms[id]?.standard)
  ).length;

  const clearedCount = Object.values(clearedRooms).filter((c) => c?.standard).length;

  const galaRoom = SALON_ROOMS["pd12-gala"];
  const galaUnlocked = galaRoom ? freeExplore || isRoomUnlocked(galaRoom, clearedRooms) : false;
  const galaCleared = Boolean(clearedRooms["pd12-gala"]?.standard);
  const galaSovereign = Boolean(clearedRooms["pd12-gala"]?.sovereign);
  const galaOutcome = useMemo(
    () => (session?.encounter?.type === "multi_party_boss" ? evaluateGalaOutcome(session) : null),
    [session]
  );

  const activeFlags = useMemo(
    () => Object.entries(salon.flags || {}).filter(([, v]) => Boolean(v)).map(([k]) => k),
    [salon.flags]
  );

  const roomSeal = useMemo(
    () => (room.sealId ? SALON_SEALS.find((s) => s.id === room.sealId) || null : null),
    [room.sealId]
  );

  const nextSuggestedRoom = useMemo(() => {
    const idx = SALON_ROOM_LIST.findIndex((r) => r.roomId === roomId);
    if (idx < 0 || idx >= SALON_ROOM_LIST.length - 1) return null;
    return SALON_ROOM_LIST[idx + 1];
  }, [roomId]);

  const dispatch = (action) => {
    setSession((prev) => salonReducer(prev, action));
  };

  const handleSealVerb = (verbId) => {
    setSession((prev) => applySealVerb(prev, verbId));
    if (soundEnabled) playHitChime(5);
  };

  const setLens = (lensId) => {
    updateMentalism((prev) => ({
      ...prev,
      salon: { ...prev.salon, activeLens: lensId },
    }));
  };

  const switchRoom = (nextRoomId, nextEncId = null) => {
    if (!SALON_ROOMS[nextRoomId]) return;
    setSandboxMode(false);
    setRoomId(nextRoomId);
    setEncounterId(nextEncId);
    updateMentalism((prev) => ({
      ...prev,
      salon: { ...prev.salon, currentRoomId: nextRoomId },
    }));
  };

  const handleMove = (moveId) => {
    if (!session) return;
    const prevLogLen = session.turnLog.length;
    const next = salonReducer(session, { type: "CHOOSE_MOVE", moveId });
    setSession(next);
    const entry = next.turnLog[prevLogLen];
    if (soundEnabled && entry) {
      if (entry.crackName || entry.mirrorRepulsion || entry.absenceFailed) {
        playMissThud();
      } else if (entry.isSovereignWindow) {
        playCelebrationChord();
      } else {
        playHitChime(entry.resonant ? 5 : 3);
      }
    }
  };

  const handleGradeLocus = (locus, rating) => {
    const nextMem = reviewLocusFSRS(state?.fsrsLoci?.[locus.locusId], rating);
    const xp = rating === 1 ? 5 : rating === 2 ? 15 : rating === 3 ? 25 : 35;
    if (soundEnabled) {
      if (rating === 1) playMissThud();
      else playHitChime(rating);
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: xp,
      questId: "palace",
      patchState: (prev) => ({
        ...prev,
        fsrsLoci: { ...prev.fsrsLoci, [locus.locusId]: nextMem },
        recalledLoci: { ...prev.recalledLoci, [locus.locusId]: rating >= 2 },
      }),
    });
    setLocusGradedMsg(
      `${locus.locusId} scheduled → next in ${formatIntervalLabel(nextMem.stabilityDays)} (+${xp} XP)`
    );
  };

  const handleCommitWitness = () => {
    if (!session || witnessCommitted || session.sandboxMode) return;
    const hookText = room.keystoneLock?.hookOptions?.[keystoneHook] || "";
    const hookCorrect = keystoneHook === (room.keystoneLock?.correctHookIndex ?? 0);
    if (soundEnabled) playCelebrationChord();

    const sessionTurns = Array.isArray(session.turnLog) ? session.turnLog : [];
    const baselineSnap = {
      mutual_vitality: Math.round(session.economy?.mutual_vitality ?? 0),
      dynamic_friction: Math.round(session.economy?.dynamic_friction ?? 0),
      unitive_ground: Math.round(session.economy?.unitive_ground ?? 0),
      mask_bleed: Math.round(session.economy?.mask_bleed ?? 0),
      maskCracks: session.weakGateDelta?.maskCracks || 0,
      masksUsed: Array.from(new Set(sessionTurns.map((t) => t.maskId).filter(Boolean))),
      stancesUsed: Array.from(new Set(sessionTurns.map((t) => t.stance).filter(Boolean))),
      recordedAt: new Date().toISOString(),
    };

    awardMentalismProgress(updateMentalism, {
      xpGain: session.sovereignSealEarned ? 260 : 180,
      questId: "transfer",
      patchState: (prev) => ({
        ...prev,
        salon: commitSalonEncounterWithVerbs(prev.salon, session, {
          hook: hookText,
          flinch: keystoneFlinch,
          reversible: keystoneReversible,
          hookCorrect,
        }),
        mirrorTelemetry: {
          ...(prev.mirrorTelemetry || {}),
          turnHistory: [
            ...(prev.mirrorTelemetry?.turnHistory || []),
            ...sessionTurns.map((t) => ({ ...t, roomId })),
          ].slice(-120),
          publishedCards: prev.mirrorTelemetry?.publishedCards || [],
          baselineByRoom: {
            ...(prev.mirrorTelemetry?.baselineByRoom || {}),
            [roomId]: baselineSnap,
          },
        },
      }),
    });
    setWitnessCommitted(true);
  };

  const handleAdaptiveReturnChoice = (choice) => {
    if (!adaptiveTargetLocus || !choice) return;
    const rating = choice.fsrsRating || 3;
    const xp = choice.xpGain || 35;
    const nextMem = reviewLocusFSRS(state?.fsrsLoci?.[adaptiveTargetLocus.locusId], rating);
    if (soundEnabled) {
      if (rating === 1) playMissThud();
      else playHitChime(rating);
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: xp,
      questId: "palace",
      patchState: (prev) => ({
        ...prev,
        fsrsLoci: { ...prev.fsrsLoci, [adaptiveTargetLocus.locusId]: nextMem },
        recalledLoci: { ...prev.recalledLoci, [adaptiveTargetLocus.locusId]: rating >= 2 },
      }),
    });
    setAdaptiveResult({
      bark: choice.bark,
      xp,
      locusId: adaptiveTargetLocus.locusId,
      nextInterval: formatIntervalLabel(nextMem.stabilityDays),
      rating,
    });
  };

  const restartEncounter = () => {
    setWitnessCommitted(false);
    setReceiptsOpen(false);
    setKeystoneHook(0);
    setKeystoneFlinch("");
    setKeystoneReversible("");
    setShowCrackOverlay(false);
    setFlagBannerDismissed(false);
    setSession(
      createSalonSession({
        room,
        encounterId: session?.encounterId || room.encounters?.[0]?.encounterId,
        worldBible: SALON_WORLD_BIBLE,
        persistentSalon: salon,
        kihonMastery: state?.kihonMastery || {},
        sandboxMode,
      })
    );
  };

  const mirrorReport = useMemo(
    () =>
      session?.finished
        ? buildWitnessMirrorReport({
            session,
            priorTurnHistory: state?.mirrorTelemetry?.turnHistory || [],
            roomTitle: room.title,
          })
        : null,
    [session, state?.mirrorTelemetry?.turnHistory, room.title]
  );

  const sandboxComparison = useMemo(
    () =>
      session?.finished && session?.sandboxMode
        ? compareSandboxRuns(state?.mirrorTelemetry?.baselineByRoom?.[roomId], session)
        : null,
    [session, state?.mirrorTelemetry?.baselineByRoom, roomId]
  );

  const wingStyle = WING_STYLES[room.wing] || WING_STYLES.hub;
  const activeMask = SALON_WORLD_BIBLE.maskRegistry[diegetic.activeMaskId];
  const maskChoices = ["M00", "M01", "M02", "M03", "M04", "M05", "M06", "M07", "M08", "M09"];
  const encounterGuestIds = Array.from(
    new Set([
      ...(session?.encounter?.guestIds || []),
      ...(turn?.speakerId ? [turn.speakerId] : []),
    ])
  );
  const encounterGuests = encounterGuestIds
    .map((gid) => getSalonGuest(gid))
    .filter(Boolean);

  return (
    <MentalismShell
      activeTab="salon"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="space-y-1 max-w-3xl">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Power Studio · Live Simulation ({clearedCount}/14 Rooms · 36 FSRS Loci · 13 Seals)
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                The Nine-Room Salon
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Central Atrium branching into The Hearth, The Gallery, The Courtyard, and The Observatory Gala (PD12) — 8 recurring guests, live triangles, cross-room flags, and FSRS-driven Adaptive Return Visits.
              </p>
            </div>
            <Link
              href="/mentalism/power-studio"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <Compass className="h-3.5 w-3.5" />
              Power Studio Curriculum
            </Link>
          </div>

          <AtelierHudBar state={state} updateMentalism={updateMentalism} />
        </header>

        {/* Atrium Adaptive Return Bench (FSRS-driven 60-second twist) */}
        {roomId === "atrium" && activeReturnVisit && (
          <div className="rounded-2xl border border-violet-300 bg-violet-50/80 px-4 py-3 text-xs space-y-3 dark:border-violet-800 dark:bg-violet-950/40">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-violet-900 dark:text-violet-200">
                <Sparkles className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                <span>
                  {overdueAdaptiveLocus ? (
                    <>
                      <strong>Adaptive Return Visit Due:</strong>{" "}
                      <span className="font-mono font-bold">{overdueAdaptiveLocus.locusId}</span> (
                      {overdueAdaptiveLocus.label}) dipped below {Math.round(returnThreshold * 100)}% retrievability.
                    </>
                  ) : (
                    <>
                      <strong>Adaptive Return Bench:</strong> No overdue loci yet — run a quick 60-second refresh with{" "}
                      <strong>{activeReturnGuest?.name || activeReturnVisit.guestId}</strong> ({activeReturnVisit.locusPrefix}).
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {overdueAdaptiveLocus && (
                  <button
                    type="button"
                    onClick={() => switchRoom(overdueAdaptiveLocus.roomId)}
                    className="rounded-lg border border-violet-300 bg-white px-2.5 py-1 font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-700 dark:bg-slate-900 dark:text-violet-200"
                  >
                    Open Room
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setAdaptiveReturnOpen((v) => !v);
                    setAdaptiveCueOpen(false);
                    setAdaptiveResult(null);
                  }}
                  className="rounded-lg bg-violet-600 px-3 py-1 font-semibold text-white hover:bg-violet-500"
                >
                  {adaptiveReturnOpen ? "Hide 60s Visit" : "Run 60s Return Visit"}
                </button>
              </div>
            </div>

            {adaptiveReturnOpen && (
              <div className="rounded-xl border border-violet-200 bg-white p-4 space-y-3 dark:border-violet-800/70 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-amber-500 font-mono text-[11px] font-bold text-white">
                      {(activeReturnGuest?.name || "G")
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {activeReturnGuest?.name || activeReturnVisit.guestId} · {activeReturnVisit.locusPrefix}
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-violet-600 dark:text-violet-400">
                        Weak-gate bias: {activeReturnVisit.weakGateBias} · Target: {adaptiveTargetLocus?.locusId}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  &ldquo;{activeReturnVisit.prompt}&rdquo;
                </p>

                {activeReturnVisit.cue && (
                  <button
                    type="button"
                    onClick={() => setAdaptiveCueOpen((v) => !v)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-[11px] text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3" /> Observable Cue
                      </span>
                      <span>{adaptiveCueOpen ? "Inspected" : "Tap to read"}</span>
                    </div>
                    <div className="mt-1">{activeReturnVisit.cue.text}</div>
                    {adaptiveCueOpen && (
                      <div className="mt-1.5 pt-1.5 border-t border-slate-200/70 text-[10px] font-medium text-amber-800 dark:border-slate-700 dark:text-amber-300">
                        Othello Trap Check: {activeReturnVisit.cue.distortedAlert}
                      </div>
                    )}
                  </button>
                )}

                {!adaptiveResult ? (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(activeReturnVisit.choices || []).map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handleAdaptiveReturnChoice(choice)}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-800 hover:border-violet-500 hover:bg-violet-50/50 transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs space-y-1.5 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                    <div className="italic">&ldquo;{adaptiveResult.bark}&rdquo;</div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[10px]">
                      <span>
                        {adaptiveResult.locusId} FSRS Rating {adaptiveResult.rating}/4 → next in {adaptiveResult.nextInterval} (+{adaptiveResult.xp} XP)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setAdaptiveReturnOpen(false);
                          setAdaptiveResult(null);
                          setAdaptiveCueOpen(false);
                        }}
                        className="rounded bg-emerald-700 px-2.5 py-0.5 font-sans font-semibold text-white hover:bg-emerald-600"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* THREE-WING SALON FLOORPLAN NAVIGATOR */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="w-60">
                <FloorplanRoomButton
                  roomObj={SALON_ROOMS.atrium}
                  active={roomId === "atrium"}
                  unlocked={true}
                  cleared={Boolean(clearedRooms.atrium?.standard)}
                  sovereign={Boolean(clearedRooms.atrium?.sovereign)}
                  fsrsSummary={getRoomRetrievabilitySummary(getRoomLoci("atrium"), state?.fsrsLoci || {})}
                  onSelect={(id) => switchRoom(id)}
                />
              </div>

              <button
                type="button"
                onClick={() => setSanctuaryOpen(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  galaCleared
                    ? "border-indigo-400 bg-indigo-50 text-indigo-900 ring-2 ring-amber-300/60 shadow-[0_0_20px_rgba(129,140,248,0.35)] hover:bg-indigo-100 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-100"
                    : "border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-indigo-200"
                }`}
                title="Sanctuary S1.4 — strictly ungraded boundary"
              >
                <DoorOpen className="h-3.5 w-3.5" />
                {galaCleared ? "Oak Exit Door (Threshold Open)" : "Oak Exit Door (S1.4)"}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFreeExplore((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                  freeExplore
                    ? "border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"
                    : "border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400"
                }`}
                title="Bypass unlockRequires gates for free inspection or instructor review"
              >
                {freeExplore ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                Free Explore
              </button>

              <div className="flex items-center gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mr-0.5">
                  Lens:
                </span>
                {LENS_OPTIONS.map((lens) => {
                  const active = (salon.activeLens || "sovereign") === lens.id;
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => setLens(lens.id)}
                      title={lens.hint}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-semibold transition ${
                        active
                          ? "border-violet-500 bg-violet-100 text-violet-900 dark:bg-violet-950/70 dark:text-violet-200"
                          : "border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                      }`}
                    >
                      {lens.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {SALON_WINGS.map((wing) => {
              const ws = WING_STYLES[wing.wingId] || WING_STYLES.hub;
              return (
                <div
                  key={wing.wingId}
                  className={`rounded-xl border p-3 space-y-2 bg-slate-50/40 dark:bg-slate-950/40 ${ws.ring}`}
                >
                  <div>
                    <div className={`font-mono text-[10px] font-bold uppercase tracking-wider ${ws.header}`}>
                      {wing.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{wing.theme}</div>
                  </div>
                  <div className="space-y-1.5">
                    {wing.roomObjects.map((r) => (
                      <FloorplanRoomButton
                        key={r.roomId}
                        roomObj={r}
                        active={roomId === r.roomId}
                        unlocked={freeExplore || isRoomUnlocked(r, clearedRooms)}
                        cleared={Boolean(clearedRooms[r.roomId]?.standard)}
                        sovereign={Boolean(clearedRooms[r.roomId]?.sovereign)}
                        fsrsSummary={getRoomRetrievabilitySummary(getRoomLoci(r.roomId), state?.fsrsLoci || {})}
                        onSelect={(id) => switchRoom(id)}
                      />
                    ))}
                    {wing.mixerObject && (
                      <FloorplanRoomButton
                        roomObj={wing.mixerObject}
                        active={roomId === wing.mixerObject.roomId}
                        unlocked={freeExplore || isRoomUnlocked(wing.mixerObject, clearedRooms)}
                        cleared={Boolean(clearedRooms[wing.mixerObject.roomId]?.standard)}
                        sovereign={Boolean(clearedRooms[wing.mixerObject.roomId]?.sovereign)}
                        fsrsSummary={getRoomRetrievabilitySummary(
                          getRoomLoci(wing.mixerObject.roomId),
                          state?.fsrsLoci || {}
                        )}
                        isMixer={true}
                        onSelect={(id) => switchRoom(id)}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Observatory Gala Finale Archway (PD12 · Multi-Party Endgame) */}
          {galaRoom && (() => {
            const galaFsrs = getRoomRetrievabilitySummary(getRoomLoci("pd12-gala"), state?.fsrsLoci || {});
            return (
              <button
                type="button"
                disabled={!galaUnlocked}
                onClick={() => switchRoom("pd12-gala")}
                className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-xs transition ${
                  roomId === "pd12-gala"
                    ? "border-amber-500 bg-amber-100/80 shadow-sm dark:border-amber-400 dark:bg-amber-950/50"
                    : galaUnlocked
                      ? "border-amber-400 bg-gradient-to-r from-amber-50 via-indigo-50/50 to-amber-50 hover:border-amber-500 dark:border-amber-700 dark:from-amber-950/30 dark:via-indigo-950/30 dark:to-amber-950/30"
                      : "border-dashed border-amber-300 bg-amber-50/40 opacity-70 cursor-not-allowed dark:border-amber-800/70 dark:bg-amber-950/20"
                }`}
              >
                <div className="flex items-center gap-2.5 text-amber-950 dark:text-amber-100">
                  {galaSovereign ? (
                    <Award className="h-4 w-4 shrink-0 text-amber-500" />
                  ) : galaCleared ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : galaUnlocked ? (
                    <Sparkles className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <Lock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  )}
                  <span>
                    <strong>The Observatory Gala (PD12 · Multi-Party Endgame):</strong>{" "}
                    Unite all 8 guests, live triangles &amp; cross-room flags for the Seal of the Sovereign Mentalist.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                  <span className="rounded border border-amber-300 bg-white/80 px-2 py-0.5 text-amber-900 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200">
                    {galaFsrs.reviewedCount > 0 ? `${galaFsrs.avgRetrievabilityPct}% R` : `${galaFsrs.totalCount} loci`}
                  </span>
                  {galaSovereign && (
                    <span className="rounded bg-emerald-600 px-2 py-0.5 font-bold text-white">
                      Sovereign Cleared
                    </span>
                  )}
                  <span className="font-bold text-amber-800 dark:text-amber-300 tabular-nums">
                    Wings: {clearedMixerCount}/3
                  </span>
                </div>
              </button>
            );
          })()}
        </section>

        {/* Encounter Sub-Selector for multi-beat rooms (2-3-1 ladder) */}
        {room.encounters.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            {room.encounters.map((enc, idx) => {
              const active = session?.encounterId === enc.encounterId;
              return (
                <button
                  key={enc.encounterId}
                  type="button"
                  onClick={() => setEncounterId(enc.encounterId)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-slate-950"
                      : "border-slate-200 bg-white text-slate-600 hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  Beat {idx + 1}: {enc.type.replace("_", " ")} (W{enc.waveLevel})
                </button>
              );
            })}
          </div>
        )}

        {/* Cross-Room Silent Flags Arrival Banner (Observatory Gala) */}
        {session?.appliedFlagModifiers?.length > 0 && !session?.finished && !flagBannerDismissed && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs space-y-2 dark:border-amber-700/70 dark:bg-amber-950/35">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Cross-Room Consequences Active ({session.appliedFlagModifiers.length})
              </div>
              <button
                type="button"
                onClick={() => setFlagBannerDismissed(true)}
                className="rounded p-0.5 text-amber-700 hover:bg-amber-200/60 dark:text-amber-300 dark:hover:bg-amber-900/50"
                aria-label="Dismiss cross-room flags banner"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {session.appliedFlagModifiers.map((mod) => {
                const delta = mod.economyDelta || {};
                const isDebt =
                  (delta.dynamic_friction ?? 0) > 0 ||
                  (delta.mask_bleed ?? 0) > 0 ||
                  (delta.unitive_ground ?? 0) < 0 ||
                  (delta.mutual_vitality ?? 0) < 0;
                const deltaStr = Object.entries(delta)
                  .map(([k, v]) => `${k.replace(/_/g, " ")} ${v > 0 ? `+${v}` : v}`)
                  .join(" · ");
                return (
                  <div
                    key={mod.flag}
                    className={`rounded-xl border px-2.5 py-1.5 text-[11px] ${
                      isDebt
                        ? "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                        : "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                    }`}
                  >
                    <div className="font-semibold">{mod.description}</div>
                    {deltaStr && (
                      <div className="font-mono text-[9px] uppercase opacity-80">{deltaStr}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* DIEGETIC ROOM CANVAS (No raw stat bars shown during play!) */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-300 bg-slate-950 text-white shadow-xl dark:border-slate-800">
          <div className={`relative aspect-[16/9] max-h-[360px] w-full overflow-hidden bg-gradient-to-br ${wingStyle.bg}`}>
            {!backdropErr && room.backdrop && (
              <img
                src={room.backdrop}
                alt={room.title}
                className="h-full w-full object-cover opacity-55 transition duration-500"
                onError={() => setBackdropErr(true)}
              />
            )}

            {/* Diegetic Vignette (unitive_ground) */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle at center, transparent 28%, rgba(2,6,23,${diegetic.vignetteStrength}) 100%)`,
              }}
            />

            {/* Diegetic Mutual Vitality Warm Rim Glow */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                boxShadow: `inset 0 0 90px rgba(245, 158, 11, ${(diegetic.rimGlow * 0.55).toFixed(2)})`,
              }}
            />

            {/* Diegetic Chromatic Optical Distortion (mask_bleed >= 55) */}
            {diegetic.opticalDistortion && (
              <div
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  background: `linear-gradient(120deg, rgba(225,29,72,${(
                    diegetic.chromaticIntensity * 0.25
                  ).toFixed(2)}), transparent 45%, rgba(124,58,237,${(
                    diegetic.chromaticIntensity * 0.22
                  ).toFixed(2)}))`,
                }}
              />
            )}

            {/* Mask Crack Shatter FX Overlay (plate + shards from /assets/salon/fx/) */}
            {showCrackOverlay && diegetic.lastCrack && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/80 p-6 text-center backdrop-blur-sm">
                <img
                  src={MASK_SHATTER_ASSETS.plate}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <img
                  src={MASK_SHATTER_ASSETS.shards}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-50 mix-blend-screen"
                />
                <div className="relative z-10 max-w-md space-y-2 rounded-2xl border border-rose-500/70 bg-slate-950/90 p-5 shadow-2xl">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-rose-400">
                    Involuntary Mask Crack
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {diegetic.lastCrack.maskName} → {diegetic.lastCrack.crackName}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {diegetic.lastCrack.crackDescription}
                  </p>
                  {session?.lastBark?.tone === "crack" && (
                    <p className="pt-1 text-xs italic text-rose-200">
                      &ldquo;{session.lastBark.text}&rdquo;
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowCrackOverlay(false)}
                    className="mt-2 rounded-lg bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Return to M00 Ground
                  </button>
                </div>
              </div>
            )}

            {/* Top HUD strip: Room Title & Diegetic Status Words */}
            <div className="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="rounded-xl border border-white/15 bg-black/55 px-3 py-1.5 backdrop-blur-md">
                <div className="font-mono text-[9px] uppercase tracking-widest text-amber-300">
                  {room.wing} · {session?.finished ? "Witness Mirror Ready" : `Beat: ${session?.beat}`}
                </div>
                <div className="text-sm font-bold text-white">{room.title}</div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {sandboxMode && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/80 bg-violet-950/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-100 backdrop-blur-md">
                    Sandbox Experiment — Non-Destructive
                  </span>
                )}
                {Boolean(clearedRooms[roomId]?.standard) && (
                  <button
                    type="button"
                    onClick={() => setSandboxMode((v) => !v)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md transition ${
                      sandboxMode
                        ? "border-amber-300 bg-amber-500 text-slate-950 hover:bg-amber-400"
                        : "border-white/30 bg-black/55 text-white hover:border-amber-300 hover:text-amber-200"
                    }`}
                  >
                    {sandboxMode ? "Exit Sandbox" : "Sandbox / Experiment"}
                  </button>
                )}
                {session?.roomDynamics && (
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      session.roomDynamics.roomTemperature === "aligned"
                        ? "border-emerald-400/80 bg-emerald-500/25 text-emerald-100"
                        : session.roomDynamics.roomTemperature === "volatile"
                          ? "border-rose-400/80 bg-rose-500/30 text-rose-100"
                          : "border-amber-300/80 bg-amber-500/25 text-amber-100"
                    }`}
                  >
                    Room: {session.roomDynamics.roomTemperature}
                  </span>
                )}
                {session?.roomDynamics?.activeTriangle ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/80 bg-rose-950/70 px-2.5 py-1 font-mono text-[10px] font-bold text-rose-100 backdrop-blur-md">
                    <GitBranch className="h-3 w-3 text-rose-300" />
                    Triangle:{" "}
                    {getSalonGuest(session.roomDynamics.activeTriangle.instigatorId)?.name?.split(" ")[0] ||
                      session.roomDynamics.activeTriangle.instigatorId}{" "}
                    →{" "}
                    {getSalonGuest(session.roomDynamics.activeTriangle.targetId)?.name?.split(" ")[0] ||
                      session.roomDynamics.activeTriangle.targetId}
                  </span>
                ) : session?.roomDynamics ? (
                  <span className="rounded-full border border-emerald-400/80 bg-emerald-950/70 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-200 backdrop-blur-md">
                    Triangle Dissolved
                  </span>
                ) : null}
                {diegetic.primedPulse && (
                  <span className="animate-pulse rounded-full border border-amber-300/80 bg-amber-500/25 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md">
                    Privileged Moment
                  </span>
                )}
                {diegetic.opticalDistortion && (
                  <span className="rounded-full border border-rose-400/80 bg-rose-500/25 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-100 backdrop-blur-md">
                    Optical Distortion
                  </span>
                )}
                {diegetic.lureImmune && (
                  <span className="rounded-full border border-teal-300/80 bg-teal-500/25 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-teal-100 backdrop-blur-md">
                    Protected / Lure-Immune
                  </span>
                )}
              </div>
            </div>

            {/* Clickable FSRS Loci Objects */}
            {(room.lociObjects || []).map((locus) => {
              const mem = state?.fsrsLoci?.[locus.locusId];
              const rPct = mem?.lastReviewedAt
                ? Math.round(computeRetrievability(mem) * 100)
                : null;
              const isSelected = activeLocus?.locusId === locus.locusId;
              return (
                <button
                  key={locus.locusId}
                  type="button"
                  onClick={() => {
                    setActiveLocus(locus);
                    setLocusGradedMsg("");
                  }}
                  style={{ left: `${locus.coords.x}%`, top: `${locus.coords.y}%` }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md transition ${
                    isSelected
                      ? "border-amber-300 bg-amber-500 text-slate-950 scale-105 shadow-lg"
                      : "border-white/30 bg-slate-950/70 text-white hover:border-amber-300 hover:bg-slate-900"
                  }`}
                >
                  <MapPin className="h-3 w-3 shrink-0 text-amber-300" />
                  <span className="font-mono text-[10px]">{locus.locusId}</span>
                  {rPct !== null && (
                    <span className="rounded bg-white/15 px-1 font-mono text-[9px]">
                      {rPct}%
                    </span>
                  )}
                </button>
              );
            })}

            {/* Bottom Guest Presence Bar (multi-guest support for Mixers & Observatory Gala) */}
            {encounterGuests.length > 0 && !session?.finished && (
              <div className="absolute bottom-3 left-4 right-4 z-10 flex flex-wrap items-end gap-2">
                {encounterGuests.map((g) => {
                  const isSpeaking = g.guestId === speaker?.guestId;
                  const isRealDecider = session?.roomDynamics?.realDeciderId === g.guestId;
                  const tri = session?.roomDynamics?.activeTriangle;
                  const triRole = tri
                    ? tri.instigatorId === g.guestId
                      ? "Instigator"
                      : tri.targetId === g.guestId
                        ? "Target"
                        : tri.bystanderId === g.guestId
                          ? "Bystander"
                          : null
                    : null;
                  return (
                    <div
                      key={g.guestId}
                      className={`flex items-center gap-2 rounded-2xl border bg-slate-950/80 px-2.5 py-1.5 backdrop-blur-md transition-all duration-500 ${
                        isSpeaking
                          ? diegetic.primedPulse
                            ? "border-amber-300 ring-4 ring-amber-400/25"
                            : "border-white/40"
                          : triRole
                            ? "border-rose-400/60 opacity-90"
                            : isRealDecider
                              ? "border-amber-400/60 opacity-90"
                              : "border-white/10 opacity-65 scale-95"
                      } ${
                        isSpeaking && diegetic.portraitFraming === "distant"
                          ? "opacity-75 scale-95"
                          : ""
                      }`}
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/80 to-violet-600/80 font-mono text-[11px] font-bold text-white">
                        {g.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-white whitespace-nowrap">
                          <span>{g.name}</span>
                          {isRealDecider && (
                            <span className="rounded bg-amber-500/30 border border-amber-400/60 px-1 font-mono text-[8px] uppercase text-amber-200">
                              Decider
                            </span>
                          )}
                          {triRole && (
                            <span className="rounded bg-rose-500/30 border border-rose-400/60 px-1 font-mono text-[8px] uppercase text-rose-200">
                              {triRole}
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-amber-300/90">
                          {isSpeaking ? `Speaking · ${diegetic.portraitFraming}` : g.archetypeMask}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Inline FSRS Locus Drawer */}
          {activeLocus && (
            <div className="border-t border-slate-800 bg-slate-900/95 p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                    {activeLocus.locusId} · {activeLocus.role} locus
                  </div>
                  <h4 className="text-sm font-bold text-white">{activeLocus.label}</h4>
                  <p className="mt-1 text-xs text-slate-300">{activeLocus.prompt}</p>
                  <p className="mt-1.5 rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-2 text-xs text-amber-100">
                    <strong>Anchor:</strong> {activeLocus.anchorSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLocus(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase text-slate-400 mr-1">
                  Grade FSRS:
                </span>
                {FSRS_RATINGS.map((r) => (
                  <button
                    key={r.rating}
                    type="button"
                    onClick={() => handleGradeLocus(activeLocus, r.rating)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${FSRS_BTN_TONE[r.tone]}`}
                  >
                    {r.label}
                  </button>
                ))}
                {locusGradedMsg && (
                  <span className="font-mono text-[11px] text-emerald-300 ml-2">
                    {locusGradedMsg}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Persistent Somatic Stance, 10-Mask Dock & Unlocked Seal Verbs */}
          {session && !session.finished && (
            <div className="border-t border-slate-800 bg-slate-900 px-4 py-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {maskChoices.map((id) => {
                    const active = diegetic.activeMaskId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => dispatch({ type: "EQUIP_MASK", maskId: id })}
                        title={`${id} · ${SALON_WORLD_BIBLE.maskRegistry[id]?.name}`}
                        className={`relative h-10 w-10 overflow-hidden rounded-xl border-2 transition ${
                          active
                            ? "border-amber-400 ring-2 ring-amber-400/35 scale-105"
                            : "border-slate-700 opacity-70 hover:opacity-100 hover:border-slate-500"
                        }`}
                      >
                        <img
                          src={MASK_IMAGE_MAP[id]}
                          alt={SALON_WORLD_BIBLE.maskRegistry[id]?.name || id}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-black/75 font-mono text-[8px] font-bold text-center text-white">
                          {id}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "EQUIP_MASK", maskId: "M00" })}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/60 bg-teal-950/60 px-3 py-1.5 text-[11px] font-bold text-teal-200 hover:bg-teal-900/70"
                    title="Drop mask immediately, reset bleed, gain lure immunity"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    M00 Breaker
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(session.exhaledThisTurn)}
                    onClick={() => dispatch({ type: "EXHALE_ZERO" })}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition ${
                      session.exhaledThisTurn
                        ? "border-slate-800 bg-slate-950/60 text-slate-600 cursor-not-allowed"
                        : "border-slate-700 bg-slate-950 text-slate-200 hover:border-amber-400"
                    }`}
                  >
                    <Wind className={`h-3.5 w-3.5 ${session.exhaledThisTurn ? "text-slate-600" : "text-teal-400"}`} />
                    {session.exhaledThisTurn
                      ? "Exhaled (1×/beat)"
                      : session.activeKihonBuffs?.w1p1
                        ? "3-2-1 Exhale (+13G)"
                        : "3-2-1 Exhale"}
                  </button>
                  {session.activeKihonBuffs?.w1p2 && (
                    <button
                      type="button"
                      disabled={Boolean(session.namedFeelingThisTurn)}
                      onClick={() => dispatch({ type: "NAME_FEELING" })}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition ${
                        session.namedFeelingThisTurn
                          ? "border-slate-800 bg-slate-950/60 text-slate-600 cursor-not-allowed"
                          : "border-emerald-500/60 bg-emerald-950/60 text-emerald-200 hover:bg-emerald-900/70"
                      }`}
                    >
                      <Feather className="h-3.5 w-3.5" />
                      {session.namedFeelingThisTurn
                        ? "Feeling Named"
                        : "Name Feeling (-10 Bleed)"}
                    </button>
                  )}
                </div>
              </div>

              {(session.activeKihonBuffs?.w1p1 ||
                session.activeKihonBuffs?.w1p2 ||
                session.activeKihonBuffs?.w1p3 ||
                session.activeKihonBuffs?.w1p4) && (
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-teal-400 mr-0.5">
                    Kihon Active:
                  </span>
                  {session.activeKihonBuffs?.w1p1 && (
                    <span className="rounded-md border border-teal-500/40 bg-teal-950/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-teal-200">
                      W1·P1 +5G
                    </span>
                  )}
                  {session.activeKihonBuffs?.w1p2 && (
                    <span className="rounded-md border border-emerald-500/40 bg-emerald-950/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-200">
                      W1·P2 -10B
                    </span>
                  )}
                  {session.activeKihonBuffs?.w1p3 && (
                    <span className="rounded-md border border-sky-500/40 bg-sky-950/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-200">
                      W1·P3 -20%F
                    </span>
                  )}
                  {session.activeKihonBuffs?.w1p4 && (
                    <span className="rounded-md border border-amber-500/40 bg-amber-950/60 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-200">
                      W1·P4 Noise
                    </span>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] text-amber-300">
                    Wearing: <strong>{diegetic.activeMaskId} · {activeMask?.name}</strong>
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[9px] uppercase text-slate-400 mr-0.5">
                      Status:
                    </span>
                    {["low", "neutral", "high"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => dispatch({ type: "SET_STANCE", status: st })}
                        className={`rounded-lg border px-2 py-0.5 text-[10px] font-bold uppercase transition ${
                          session.stance.status === st
                            ? "border-amber-400 bg-amber-500 text-slate-950"
                            : "border-slate-700 bg-slate-950 text-slate-400 hover:text-white"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-mono text-[9px] uppercase text-slate-400 mr-0.5">
                      Temp:
                    </span>
                    {["cool", "neutral", "heat"].map((tmp) => (
                      <button
                        key={tmp}
                        type="button"
                        onClick={() => dispatch({ type: "SET_STANCE", temp: tmp })}
                        className={`rounded-lg border px-2 py-0.5 text-[10px] font-bold uppercase transition ${
                          session.stance.temp === tmp
                            ? "border-violet-400 bg-violet-500 text-white"
                            : "border-slate-700 bg-slate-950 text-slate-400 hover:text-white"
                        }`}
                      >
                        {tmp}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Unlocked Endogenous Seal Verbs */}
                {unlockedVerbSeals.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[9px] uppercase text-slate-400 mr-0.5">
                      Seals:
                    </span>
                    {unlockedVerbSeals.map((seal) => {
                      const def = SEAL_VERB_DEFS[seal.verbId];
                      if (!def) return null;
                      const spent = (session.usedSealVerbs || []).includes(seal.verbId);
                      const VIcon = VERB_ICONS[seal.verbId] || Sparkles;
                      return (
                        <button
                          key={seal.id}
                          type="button"
                          disabled={spent}
                          onClick={() => handleSealVerb(seal.verbId)}
                          title={`${def.label}: ${def.effect}`}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-bold transition ${
                            spent
                              ? "border-slate-800 bg-slate-950 text-slate-600 line-through cursor-not-allowed"
                              : "border-amber-400/70 bg-amber-950/60 text-amber-200 hover:bg-amber-900/70"
                          }`}
                        >
                          <VIcon className="h-3 w-3" />
                          {def.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Systemic Bark Toast */}
        {session?.lastBark && (
          <div
            className={`rounded-2xl border px-4 py-3 text-sm shadow-sm ${
              BARK_STYLE[session.lastBark.tone] || BARK_STYLE.neutral
            }`}
          >
            <div className="font-mono text-[10px] uppercase tracking-wider opacity-80">
              {session.lastBark.speaker}
            </div>
            <p className="mt-0.5 italic">&ldquo;{session.lastBark.text}&rdquo;</p>
          </div>
        )}

        {/* LIVE ENCOUNTER (READ & ACT) */}
        {session && !session.finished && turn && (
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-violet-700 dark:text-violet-400">
                  READ Phase · {speaker?.name}
                </div>
                <p className="text-[15px] leading-relaxed font-medium text-slate-900 dark:text-slate-100">
                  &ldquo;{turn.line}&rdquo;
                </p>
              </div>

              {(turn.readCues || []).length > 0 ? (
                <div className="space-y-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Inspect Observable Cues
                  </div>
                  {(() => {
                    const highlightedBenignCueId =
                      session.activeKihonBuffs?.w1p4 &&
                      (session.economy?.unitive_ground ?? 0) >= 50
                        ? (turn.readCues || []).find((c) => c.isBenign)?.cueId || null
                        : null;
                    return turn.readCues.map((cue) => {
                    const inspected = session.inspectedCueIds.includes(cue.cueId);
                    const noiseZeroed = cue.cueId === highlightedBenignCueId;
                    return (
                      <button
                        key={cue.cueId}
                        type="button"
                        onClick={() => dispatch({ type: "INSPECT_CUE", cueId: cue.cueId })}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          inspected
                            ? diegetic.opticalDistortion
                              ? "border-rose-400 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/40"
                              : "border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30"
                            : noiseZeroed
                              ? "border-teal-300 bg-teal-50/40 hover:border-teal-500 dark:border-teal-700/70 dark:bg-teal-950/20"
                              : "border-slate-200 bg-slate-50 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {cue.channel} · {cue.trackTag}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            {noiseZeroed && (
                              <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[9px] font-bold normal-case text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
                                Zeroed: Likely Baseline Noise
                              </span>
                            )}
                            <span>{inspected ? "Inspected" : "Tap to read"}</span>
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-800 dark:text-slate-200">
                          {cue.text}
                        </p>
                        {inspected && (
                          <div className="mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-xs">
                            {diegetic.opticalDistortion ? (
                              <div className="flex items-start gap-1.5 font-semibold text-rose-700 dark:text-rose-300">
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                <span>{cue.distortedAlert}</span>
                              </div>
                            ) : (
                              <div className="space-y-1 text-emerald-900 dark:text-emerald-200">
                                <p>{cue.trueInterpretation}</p>
                                {cue.revealsLackTag && (
                                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
                                    Lack Tag Uncovered: {cue.revealsLackTag}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  });
                  })()}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-500 dark:border-slate-800">
                  Final beat — no hidden cues left. Close the encounter cleanly.
                </div>
              )}

              {(session.discoveredLackTags[turn.speakerId] || []).length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-200">
                  <strong>Active Hypothesis:</strong>{" "}
                  {(session.discoveredLackTags[turn.speakerId] || []).join(", ")}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    ACT Phase · Choose Your Move
                  </div>
                  <p className="text-xs text-slate-500">
                    Moves are unmarked (Honest Preview Rule) — current stance: {session.stance.status} / {session.stance.temp}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={restartEncounter}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" />
                  Restart
                </button>
              </div>

              <div className="space-y-2.5">
                {(turn.moves || []).map((mv, idx) => (
                  <button
                    key={mv.moveId}
                    type="button"
                    onClick={() => handleMove(mv.moveId)}
                    className="flex w-full items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm leading-relaxed text-slate-800 hover:border-amber-400 hover:bg-amber-50/50 transition dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-amber-600 dark:hover:bg-amber-950/25"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white font-mono text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {idx + 1}
                    </span>
                    <span>{mv.label}</span>
                  </button>
                ))}

                {sovereignUnlocked && turn.sovereignWindow && (
                  <button
                    type="button"
                    onClick={() => handleMove(turn.sovereignWindow.moveId)}
                    className="flex w-full items-start gap-3 rounded-xl border-2 border-amber-400 bg-gradient-to-r from-amber-50 to-emerald-50 p-4 text-left text-sm font-medium leading-relaxed text-amber-950 shadow-sm hover:brightness-95 transition dark:from-amber-950/40 dark:to-emerald-950/30 dark:text-amber-100"
                  >
                    <Sparkles className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-0.5">
                        5/6 Sovereign Window Unlocked
                      </div>
                      <span>{turn.sovereignWindow.label}</span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ATRIUM WITNESS MIRROR (Post-Encounter Reveal) */}
        {session?.finished && (
          <section className="rounded-3xl border border-amber-300 bg-white p-6 sm:p-8 shadow-sm space-y-6 dark:border-amber-700/70 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                  WITNESS Phase · Atrium Witness Mirror
                </div>
                <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
                  Systemic Economy &amp; Power Compass Audit
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Inspect the hidden Machinations curve, McClelland intent breakdown, and seal this room&apos;s Keystone Lock.
                </p>
              </div>
              <button
                type="button"
                onClick={restartEncounter}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-amber-400 dark:border-slate-700 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Encounter
              </button>
            </div>

            {/* Witness Mirror v2: 3-Card Confirm -> Contradict -> Continue Deck */}
            {mirrorReport && (
              <div className="grid gap-4 md:grid-cols-3">
                {/* Card 1: Confirm — Center & Compass */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      1 · {mirrorReport.card1.cadence}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                      {mirrorReport.card1.dominantCompass}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {mirrorReport.card1.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {mirrorReport.card1.body}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[10px]">
                    <span className="rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-emerald-800 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300">
                      Calm: {mirrorReport.card1.bandCounts.BASELINE_CALM}
                    </span>
                    <span className="rounded-md border border-amber-200 bg-white px-2 py-0.5 text-amber-800 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-300">
                      Contested: {mirrorReport.card1.bandCounts.CONTESTED}
                    </span>
                    <span className="rounded-md border border-rose-200 bg-white px-2 py-0.5 text-rose-800 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-300">
                      Threat: {mirrorReport.card1.bandCounts.THREAT_CRISIS}
                    </span>
                  </div>
                </div>

                {/* Card 2: Contradict — Anti-Barnum Gated Pattern */}
                <div
                  className={`rounded-2xl border p-4 space-y-2.5 ${
                    mirrorReport.card2.published
                      ? "border-amber-300 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/25"
                      : "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        mirrorReport.card2.published
                          ? "text-amber-800 dark:text-amber-300"
                          : "text-slate-500"
                      }`}
                    >
                      2 · {mirrorReport.card2.cadence}
                    </span>
                    {mirrorReport.card2.published ? (
                      <span className="rounded-full bg-amber-200/80 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200">
                        {Math.round(mirrorReport.card2.posterior * 100)}% · n={mirrorReport.card2.qualifyingCount}
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-200/70 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        Anti-Barnum Gate
                      </span>
                    )}
                  </div>
                  <div className="space-y-0.5">
                    {mirrorReport.card2.published && (
                      <div className="font-mono text-[9px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        {mirrorReport.card2.lens}
                      </div>
                    )}
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {mirrorReport.card2.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {mirrorReport.card2.body}
                  </p>
                  {mirrorReport.card2.published && mirrorReport.card2.receipts.length > 0 && (
                    <div className="pt-1 space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setReceiptsOpen((o) => !o)}
                        className="font-mono text-[10px] font-bold text-amber-800 underline underline-offset-2 hover:text-amber-600 dark:text-amber-300"
                      >
                        {receiptsOpen ? "Hide Turn Receipts" : `View ${mirrorReport.card2.receipts.length} Turn Receipts`}
                      </button>
                      {receiptsOpen && (
                        <ul className="space-y-1 rounded-lg border border-amber-200/80 bg-white/80 p-2 font-mono text-[10px] text-slate-700 dark:border-amber-900/60 dark:bg-slate-900/80 dark:text-slate-300">
                          {mirrorReport.card2.receipts.map((r) => (
                            <li key={`${r.turnId}-${r.turnNumber}`}>{r.summary}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>

                {/* Card 3: Continue — Growth Edge & Kihon Deep-Link */}
                <div className="flex flex-col justify-between rounded-2xl border border-teal-200 bg-teal-50/50 p-4 space-y-3 dark:border-teal-900/60 dark:bg-teal-950/20">
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      3 · {mirrorReport.card3.cadence}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {mirrorReport.card3.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {mirrorReport.card3.positiveReceipt}
                    </p>
                  </div>
                  <Link
                    href={mirrorReport.card3.deepLink.href}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-center font-mono text-[11px] font-semibold text-white hover:bg-teal-600 transition"
                  >
                    {mirrorReport.card3.deepLink.label}
                  </Link>
                </div>
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-500">
                  Turn-by-Turn Economy Arc
                </h3>
                <EconomyGraph history={session.history} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { label: "Receptive", val: session.compassDelta.receptive },
                    { label: "Autonomous", val: session.compassDelta.autonomous },
                    { label: "Competitive", val: session.compassDelta.competitive },
                    { label: "Steward", val: session.compassDelta.steward },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="font-mono text-[10px] uppercase text-slate-500">
                        {item.label}
                      </div>
                      <div className="mt-1 text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                        {item.val}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 font-mono font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                    Ambition: +{session.alignmentDelta.ambition}
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                    Integration: +{session.alignmentDelta.integration}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    Incongruence: {session.weakGateDelta.incongruence} · Cracks: {session.weakGateDelta.maskCracks}
                  </span>
                </div>

                {activeFlags.length > 0 && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Cross-Room Silent Flags Recorded (for Observatory Gala)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeFlags.map((flag) => (
                        <span
                          key={flag}
                          className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-[10px] text-violet-800 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300"
                        >
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sandbox Comparison OR 3-Tag Keystone Lock */}
              {session.sandboxMode ? (
                <div className="lg:col-span-5 rounded-2xl border border-violet-300 bg-violet-50/70 p-5 space-y-4 dark:border-violet-800 dark:bg-violet-950/30">
                  <div className="space-y-1">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                      Sandbox vs. Baseline Comparison
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {sandboxComparison?.summary ||
                        "Sandbox run complete. Campaign state untouched."}
                    </p>
                  </div>

                  {sandboxComparison?.hasBaseline && (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {[
                        { label: "Vitality Δ", val: sandboxComparison.vitalityDelta, goodPos: true },
                        { label: "Friction Δ", val: sandboxComparison.frictionDelta, goodPos: false },
                        { label: "Ground Δ", val: sandboxComparison.groundDelta, goodPos: true },
                        { label: "Bleed Δ", val: sandboxComparison.bleedDelta, goodPos: false },
                        { label: "Cracks Δ", val: sandboxComparison.crackDelta, goodPos: false },
                      ].map((m) => {
                        const isGood = m.val === 0 ? null : m.goodPos ? m.val > 0 : m.val < 0;
                        return (
                          <div
                            key={m.label}
                            className="rounded-xl border border-violet-200/80 bg-white p-2.5 dark:border-violet-900/60 dark:bg-slate-900/80"
                          >
                            <div className="font-mono text-[9px] uppercase text-slate-500">
                              {m.label}
                            </div>
                            <div
                              className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${
                                isGood === null
                                  ? "text-slate-600 dark:text-slate-300"
                                  : isGood
                                    ? "text-emerald-600 dark:text-emerald-400"
                                    : "text-rose-600 dark:text-rose-400"
                              }`}
                            >
                              {m.val > 0 ? `+${m.val}` : m.val}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {(sandboxComparison?.newMasksTried?.length > 0 ||
                    sandboxComparison?.newStancesTried?.length > 0) && (
                    <div className="rounded-xl border border-violet-200 bg-white/80 p-3 space-y-1.5 dark:border-violet-900/60 dark:bg-slate-900/80">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        New Experiments Tested
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(sandboxComparison.newMasksTried || []).map((m) => (
                          <span
                            key={`mask-${m}`}
                            className="rounded-full bg-violet-100 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-900 dark:bg-violet-900/60 dark:text-violet-200"
                          >
                            Mask: {m}
                          </span>
                        ))}
                        {(sandboxComparison.newStancesTried || []).map((s) => (
                          <span
                            key={`stance-${s}`}
                            className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-900/60 dark:text-amber-200"
                          >
                            Stance: {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-emerald-300/70 bg-emerald-50/70 px-3 py-2 font-mono text-[10px] font-semibold text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-200">
                    Campaign flags, cleared rooms &amp; guest trust untouched.
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={restartEncounter}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-700 px-3 py-2.5 text-xs font-bold text-white hover:bg-violet-600 transition"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Try Another Sandbox Run
                    </button>
                    <button
                      type="button"
                      onClick={() => setSandboxMode(false)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      Exit Sandbox
                    </button>
                  </div>
                </div>
              ) : (
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                    3-Tag Keystone Lock
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Commit this room&apos;s lesson to unlock XP, flags, next room, and Seals.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    1. Primary Hook Identified
                  </div>
                  {(room.keystoneLock?.hookOptions || []).map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setKeystoneHook(idx)}
                      className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition ${
                        keystoneHook === idx
                          ? "border-violet-600 bg-violet-50 font-semibold text-violet-900 dark:bg-violet-950/60 dark:text-violet-200"
                          : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    2. {room.keystoneLock?.flinchPrompt}
                  </span>
                  <input
                    type="text"
                    value={keystoneFlinch}
                    onChange={(e) => setKeystoneFlinch(e.target.value)}
                    placeholder="1-line honest note..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    3. {room.keystoneLock?.reversibilityCheck}
                  </span>
                  <input
                    type="text"
                    value={keystoneReversible}
                    onChange={(e) => setKeystoneReversible(e.target.value)}
                    placeholder="Yes / what stayed reversible..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>

                {!witnessCommitted ? (
                  <div className="space-y-2.5">
                    {galaOutcome && (
                      <div className="rounded-xl border border-amber-200 bg-white p-3 text-[11px] space-y-1.5 dark:border-amber-800/60 dark:bg-slate-900">
                        <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          Sovereign Seal Criteria (PD12 Act II)
                        </div>
                        {[
                          {
                            label: `Mutual Vitality ≥ 75 (${Math.round(session.economy?.mutual_vitality ?? 0)})`,
                            ok: (session.economy?.mutual_vitality ?? 0) >= 75,
                          },
                          {
                            label: `Dynamic Friction ≤ 25 (${Math.round(session.economy?.dynamic_friction ?? 0)})`,
                            ok: (session.economy?.dynamic_friction ?? 100) <= 25,
                          },
                          {
                            label: `Mask Cracks === 0 (${session.weakGateDelta?.maskCracks || 0})`,
                            ok: (session.weakGateDelta?.maskCracks || 0) === 0,
                          },
                        ].map((crit) => (
                          <div key={crit.label} className="flex items-center gap-1.5">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                crit.ok ? "text-emerald-500" : "text-slate-300 dark:text-slate-600"
                              }`}
                            />
                            <span className={crit.ok ? "text-emerald-900 dark:text-emerald-200 font-medium" : "text-slate-500"}>
                              {crit.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={handleCommitWitness}
                      className="w-full rounded-xl bg-amber-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-500 transition"
                    >
                      Commit to Witness Mirror (+{session.sovereignSealEarned ? 260 : 180} XP)
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Committed to Atlas Ledger!
                    </div>
                    {roomId === "pd12-gala" && session?.encounter?.type === "multi_party_crucible" ? (
                      <div className="space-y-2 text-[11px]">
                        <p>Act I Brokerage logged. Step under the central glass dome for the 8-guest Finale.</p>
                        <button
                          type="button"
                          onClick={() => setEncounterId("pd12-act2-crucible")}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-600 py-2 text-xs font-semibold text-white hover:bg-amber-500"
                        >
                          Enter Act II: 8-Guest Crucible
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : roomSeal && (roomId !== "pd12-gala" || galaOutcome?.sovereignClear || galaSovereign) ? (
                      <div className="text-[11px]">
                        <strong>{roomSeal.title}</strong> unlocked
                        {roomSeal.verbId && SEAL_VERB_DEFS[roomSeal.verbId] && (
                          <>
                            {" "}— live verb{" "}
                            <span className="font-mono font-bold">
                              {SEAL_VERB_DEFS[roomSeal.verbId].label}
                            </span>{" "}
                            is now active across the Salon.
                          </>
                        )}
                      </div>
                    ) : roomId === "pd12-gala" && session?.encounter?.type === "multi_party_boss" ? (
                      <div className="text-[11px]">
                        Observatory Gala cleared! Replay Act II to hit Vitality ≥ 75, Friction ≤ 25, and 0 Mask Cracks for{" "}
                        <strong>Seal of the Sovereign Mentalist</strong>.
                      </div>
                    ) : null}
                    {roomId === "pd12-gala" && session?.encounter?.type === "multi_party_boss" && (
                      <button
                        type="button"
                        onClick={() => setSanctuaryOpen(true)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-indigo-400 bg-indigo-600 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                      >
                        <DoorOpen className="h-3.5 w-3.5" />
                        Visit Unpainted Oak Exit Door (S1.4)
                      </button>
                    )}
                    {nextSuggestedRoom && (
                      <button
                        type="button"
                        onClick={() => switchRoom(nextSuggestedRoom.roomId)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                      >
                        Next: {nextSuggestedRoom.title}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
              )}
            </div>
          </section>
        )}

        {/* UNPAINTED OAK EXIT DOOR MODAL (S1.4 Sanctuary Boundary — STRICTLY UNGRADED) */}
        {sanctuaryOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setSanctuaryOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-3xl border border-indigo-200 bg-white p-7 text-center shadow-2xl space-y-5 dark:border-indigo-900 dark:bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                <Feather className="h-7 w-7" />
              </div>
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  Sanctuary Boundary · S1.4 · Ungraded
                </div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  The Unpainted Oak Door
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {galaCleared
                    ? "All three wings and the Observatory Gala are behind you. Lay down every mask, lens, and stance on the sill before crossing — no XP, no score, no timer."
                    : "Set every mask, lens, and scorecard down at the threshold. This door is strictly ungraded — no XP, no timers, no assessment."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                <Link
                  href="/sanctuary"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition"
                >
                  Step into The Sanctuary
                </Link>
                <button
                  type="button"
                  onClick={() => setSanctuaryOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  Stay in Atrium
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MentalismShell>
  );
}
