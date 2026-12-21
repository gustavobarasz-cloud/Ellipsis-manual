"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  DoorOpen,
  Eye,
  Feather,
  MapPin,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Waves,
  Wind,
  X,
} from "lucide-react";
import {
  SALON_LOCI,
  SALON_ROOM_LIST,
  SALON_WORLD_BIBLE,
  MASK_IMAGE_MAP,
  MASK_SHATTER_ASSETS,
  getSalonGuest,
  getSalonRoom,
} from "../../lib/salonData";
import {
  commitEncounterToSalonState,
  createSalonSession,
  deriveDiegeticState,
  getCurrentTurn,
  isSovereignWindowUnlocked,
  salonReducer,
} from "../../lib/salonEngine";
import {
  FSRS_RATINGS,
  computeRetrievability,
  formatIntervalLabel,
  getDueLociQueue,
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

const ROOM_GRADIENTS = {
  atrium: "from-slate-900 via-indigo-950/90 to-slate-950",
  "pd03-siren": "from-slate-950 via-teal-950/85 to-violet-950/90",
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

export default function SalonShell() {
  const searchParams = useSearchParams();
  const paramRoom = searchParams.get("room");

  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const salon = state?.salon || {};
  const soundEnabled = state?.game?.soundEnabled !== false;

  const [roomId, setRoomId] = useState(
    paramRoom === "pd03-siren" ? "pd03-siren" : salon.currentRoomId === "pd03-siren" ? "pd03-siren" : "atrium"
  );
  const [encounterId, setEncounterId] = useState(null);
  const [session, setSession] = useState(null);
  const [backdropErr, setBackdropErr] = useState(false);
  const [activeLocus, setActiveLocus] = useState(null);
  const [locusGradedMsg, setLocusGradedMsg] = useState("");
  const [sanctuaryOpen, setSanctuaryOpen] = useState(false);
  const [keystoneHook, setKeystoneHook] = useState(0);
  const [keystoneFlinch, setKeystoneFlinch] = useState("");
  const [keystoneReversible, setKeystoneReversible] = useState("");
  const [witnessCommitted, setWitnessCommitted] = useState(false);
  const [showCrackOverlay, setShowCrackOverlay] = useState(false);

  const room = useMemo(() => getSalonRoom(roomId), [roomId]);

  useEffect(() => {
    if (paramRoom && ["atrium", "pd03-siren"].includes(paramRoom)) {
      setRoomId(paramRoom);
    }
  }, [paramRoom]);

  // Initialize or switch room encounter session
  useEffect(() => {
    const nextEncId =
      encounterId && room.encounters?.some((e) => e.encounterId === encounterId)
        ? encounterId
        : room.encounters?.[0]?.encounterId || null;
    setBackdropErr(false);
    setActiveLocus(null);
    setLocusGradedMsg("");
    setWitnessCommitted(false);
    setKeystoneHook(0);
    setKeystoneFlinch("");
    setKeystoneReversible("");
    setShowCrackOverlay(false);
    setSession(
      createSalonSession({
        room,
        encounterId: nextEncId,
        worldBible: SALON_WORLD_BIBLE,
        persistentSalon: salon,
      })
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, encounterId]);

  // Trigger brief crack overlay whenever a new Mask Crack occurs
  useEffect(() => {
    if (session?.lastCrack) {
      setShowCrackOverlay(true);
    }
  }, [session?.lastCrack]);

  const dueSalonLoci = useMemo(
    () => getDueLociQueue(SALON_LOCI, state?.fsrsLoci || {}),
    [state?.fsrsLoci]
  );

  const overdueAdaptiveLocus = useMemo(
    () => dueSalonLoci.queue.find((l) => l.status === "overdue") || null,
    [dueSalonLoci.queue]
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

  const sirenSealUnlocked = Boolean(salon?.clearedRooms?.["pd03-siren"]?.standard);

  const dispatch = (action) => {
    setSession((prev) => salonReducer(prev, action));
  };

  const setLens = (lensId) => {
    updateMentalism((prev) => ({
      ...prev,
      salon: { ...prev.salon, activeLens: lensId },
    }));
  };

  const switchRoom = (nextRoomId, nextEncId = null) => {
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
    if (!session || witnessCommitted) return;
    const hookText = room.keystoneLock?.hookOptions?.[keystoneHook] || "";
    const hookCorrect = keystoneHook === (room.keystoneLock?.correctHookIndex ?? 0);
    if (soundEnabled) playCelebrationChord();

    awardMentalismProgress(updateMentalism, {
      xpGain: session.sovereignSealEarned ? 260 : 180,
      questId: "transfer",
      patchState: (prev) => ({
        ...prev,
        salon: commitEncounterToSalonState(prev.salon, session, {
          hook: hookText,
          flinch: keystoneFlinch,
          reversible: keystoneReversible,
          hookCorrect,
        }),
      }),
    });
    setWitnessCommitted(true);
  };

  const restartEncounter = () => {
    setWitnessCommitted(false);
    setKeystoneHook(0);
    setKeystoneFlinch("");
    setKeystoneReversible("");
    setShowCrackOverlay(false);
    setSession(
      createSalonSession({
        room,
        encounterId: session?.encounterId || room.encounters?.[0]?.encounterId,
        worldBible: SALON_WORLD_BIBLE,
        persistentSalon: salon,
      })
    );
  };

  const activeMask = SALON_WORLD_BIBLE.maskRegistry[diegetic.activeMaskId];
  const maskChoices = ["M00", "M01", "M02", "M03", "M04", "M05", "M06", "M07", "M08", "M09"];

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
              <div className="font-mono text-[11px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Phase 1 Vertical Slice · Diegetic Live Transfer
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                The Nine-Room Salon
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                No cockpit HUD during live encounters — read the room, calibrate Somatic Stance, wield or drop the mask, and audit everything afterward inside the Atrium Witness Mirror.
              </p>
            </div>
            <Link
              href="/mentalism/power-studio"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <Compass className="h-3.5 w-3.5" />
              Read PD00–PD12
            </Link>
          </div>

          <AtelierHudBar state={state} updateMentalism={updateMentalism} />
        </header>

        {/* Adaptive Return Visit Banner (FSRS-driven) */}
        {roomId === "atrium" && overdueAdaptiveLocus && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-300 bg-violet-50/80 px-4 py-3 text-xs dark:border-violet-800 dark:bg-violet-950/40">
            <div className="flex items-center gap-2.5 text-violet-900 dark:text-violet-200">
              <Sparkles className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>
                <strong>Adaptive Return Visit:</strong> Salon locus{" "}
                <span className="font-mono font-bold">{overdueAdaptiveLocus.locusId}</span> (
                {overdueAdaptiveLocus.label}) is fading — tap it in its room to refresh FSRS memory.
              </span>
            </div>
            <button
              type="button"
              onClick={() => switchRoom(overdueAdaptiveLocus.roomId)}
              className="rounded-lg bg-violet-600 px-3 py-1 font-semibold text-white hover:bg-violet-500"
            >
              Visit {overdueAdaptiveLocus.roomId === "pd03-siren" ? "Siren's Parlor" : "Atrium"}
            </button>
          </div>
        )}

        {/* Room Switcher + Focus Lens Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            {SALON_ROOM_LIST.map((r) => {
              const active = r.roomId === roomId;
              const cleared = salon?.clearedRooms?.[r.roomId]?.standard;
              const sovereign = salon?.clearedRooms?.[r.roomId]?.sovereign;
              return (
                <button
                  key={r.roomId}
                  type="button"
                  onClick={() => switchRoom(r.roomId)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? "border-amber-500 bg-amber-600 text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  <span>{r.title}</span>
                  {sovereign ? (
                    <span className="rounded-full bg-emerald-200/90 px-1.5 py-0.5 font-mono text-[9px] uppercase text-emerald-950">
                      5/6
                    </span>
                  ) : cleared ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                  ) : null}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSanctuaryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 transition dark:border-indigo-800/70 dark:bg-indigo-950/40 dark:text-indigo-200"
              title="Sanctuary S1.4 — strictly ungraded boundary"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              Oak Exit Door (S1.4)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mr-1">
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
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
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

        {/* Encounter Sub-Selector for multi-beat rooms (e.g. Siren's Parlor 2-3-1 ladder) */}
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

        {/* DIEGETIC ROOM CANVAS (No raw stat bars shown during play!) */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-300 bg-slate-950 text-white shadow-xl dark:border-slate-800">
          {/* Backdrop layer with warm rim glow */}
          <div
            className={`relative aspect-[16/9] max-h-[360px] w-full overflow-hidden bg-gradient-to-br ${
              ROOM_GRADIENTS[roomId] || ROOM_GRADIENTS.atrium
            }`}
          >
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

            {/* Mask Crack Shatter Overlay */}
            {showCrackOverlay && diegetic.lastCrack && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center backdrop-blur-sm">
                <img
                  src={MASK_SHATTER_ASSETS.plate}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <div className="relative z-10 max-w-md space-y-2 rounded-2xl border border-rose-500/70 bg-slate-950/85 p-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-rose-400">
                    Involuntary Mask Crack
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {diegetic.lastCrack.maskName} → {diegetic.lastCrack.crackName}
                  </h3>
                  <p className="text-xs text-slate-300">
                    {diegetic.lastCrack.crackDescription} Forced back to M00 Neutral.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowCrackOverlay(false)}
                    className="mt-2 rounded-lg bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                  >
                    Regain Footing
                  </button>
                </div>
              </div>
            )}

            {/* Top HUD strip: Room Title & Diegetic Status Words (no raw numbers) */}
            <div className="absolute top-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="rounded-xl border border-white/15 bg-black/55 px-3 py-1.5 backdrop-blur-md">
                <div className="font-mono text-[9px] uppercase tracking-widest text-amber-300">
                  {room.wing} · {session?.finished ? "Witness Mirror Ready" : `Beat: ${session?.beat}`}
                </div>
                <div className="text-sm font-bold text-white">{room.title}</div>
              </div>

              <div className="flex items-center gap-2">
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
                    M00 Lure-Immune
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

            {/* Bottom Guest Presence Bar (diegetic framing) */}
            {speaker && !session?.finished && (
              <div className="absolute bottom-3 left-4 right-4 z-10 flex items-end justify-between gap-3">
                <div
                  className={`flex items-center gap-3 rounded-2xl border bg-slate-950/80 px-3.5 py-2.5 backdrop-blur-md transition-all duration-500 ${
                    diegetic.primedPulse
                      ? "border-amber-300 ring-4 ring-amber-400/25"
                      : "border-white/15"
                  } ${
                    diegetic.portraitFraming === "distant"
                      ? "opacity-75 scale-95"
                      : diegetic.portraitFraming === "angled-wide"
                        ? "opacity-90"
                        : "opacity-100"
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/80 to-violet-600/80 font-mono text-xs font-bold text-white">
                    {speaker.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{speaker.name}</span>
                      <span className="font-mono text-[9px] uppercase text-slate-300">
                        {speaker.role}
                      </span>
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-amber-300/90">
                      Framing: {diegetic.portraitFraming}
                    </div>
                  </div>
                </div>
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

          {/* Persistent Somatic Stance & Mask Dock */}
          {session && !session.finished && (
            <div className="border-t border-slate-800 bg-slate-900 px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 overflow-hidden rounded-xl border border-amber-400/60 bg-slate-950">
                    <img
                      src={MASK_IMAGE_MAP[diegetic.activeMaskId] || MASK_IMAGE_MAP.M00}
                      alt={activeMask?.name || "M00"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase text-amber-300">
                      Active Mask · {diegetic.activeMaskId}
                    </div>
                    <select
                      aria-label="Select active mask"
                      value={diegetic.activeMaskId}
                      onChange={(e) =>
                        dispatch({ type: "EQUIP_MASK", maskId: e.target.value })
                      }
                      className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 text-xs font-semibold text-white"
                    >
                      {maskChoices.map((id) => (
                        <option key={id} value={id}>
                          {id} · {SALON_WORLD_BIBLE.maskRegistry[id]?.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => dispatch({ type: "EQUIP_MASK", maskId: "M00" })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/60 bg-teal-950/60 px-3 py-1.5 text-[11px] font-bold text-teal-200 hover:bg-teal-900/70"
                  title="Drop mask immediately, reset bleed, gain lure immunity"
                >
                  <Shield className="h-3.5 w-3.5" />
                  M00 Circuit Breaker
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: "EXHALE_ZERO" })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-400"
                >
                  <Wind className="h-3.5 w-3.5 text-teal-400" />
                  3-2-1 Exhale
                </button>

                {sirenSealUnlocked && !session.sealTempoUsed && (
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "USE_SEAL_VERB", verbId: "tempo_slow" })}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/80 bg-amber-950/70 px-3 py-1.5 text-[11px] font-bold text-amber-200 hover:bg-amber-900/80"
                  >
                    <Waves className="h-3.5 w-3.5" />
                    Seal Verb: Tempo Slow
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[9px] uppercase text-slate-400 mr-1">
                    Status:
                  </span>
                  {["low", "neutral", "high"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => dispatch({ type: "SET_STANCE", status: st })}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-bold uppercase transition ${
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
                  <span className="font-mono text-[9px] uppercase text-slate-400 mr-1">
                    Temp:
                  </span>
                  {["cool", "neutral", "heat"].map((tmp) => (
                    <button
                      key={tmp}
                      type="button"
                      onClick={() => dispatch({ type: "SET_STANCE", temp: tmp })}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-bold uppercase transition ${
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
            {/* Speaker Prompt & Read Cues */}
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
                  {turn.readCues.map((cue) => {
                    const inspected = session.inspectedCueIds.includes(cue.cueId);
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
                            : "border-slate-200 bg-slate-50 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {cue.channel} · {cue.trackTag}
                          </span>
                          <span>{inspected ? "Inspected" : "Tap to read"}</span>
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
                  })}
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

            {/* ACT Phase: Unmarked Moves (Honest Preview Rule) */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    ACT Phase · Choose Your Move
                  </div>
                  <p className="text-xs text-slate-500">
                    Moves are intentionally unmarked — align your Somatic Stance dock first ({session.stance.status} / {session.stance.temp}).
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
                  Now that the encounter has ended, inspect the hidden Machinations curve, your non-binary alignment, and seal the room&apos;s Keystone Lock.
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

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-500">
                  Turn-by-Turn Economy Arc
                </h3>
                <EconomyGraph history={session.history} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { label: "Receptive", val: session.compassDelta.receptive, tone: "slate" },
                    { label: "Autonomous", val: session.compassDelta.autonomous, tone: "teal" },
                    { label: "Competitive", val: session.compassDelta.competitive, tone: "rose" },
                    { label: "Steward", val: session.compassDelta.steward, tone: "amber" },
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

                <div className="flex flex-wrap gap-3 text-xs">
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
              </div>

              {/* 3-Tag Keystone Lock */}
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-4 dark:border-slate-800 dark:bg-slate-950/70">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                    3-Tag Keystone Lock
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Commit this room&apos;s lesson to unlock XP, flags, and endogenous Seals.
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
                  <button
                    type="button"
                    onClick={handleCommitWitness}
                    className="w-full rounded-xl bg-amber-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-500 transition"
                  >
                    Commit to Witness Mirror (+{session.sovereignSealEarned ? 260 : 180} XP)
                  </button>
                ) : (
                  <div className="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Committed to Atlas Ledger!
                    </div>
                    {roomId === "pd03-siren" && (
                      <div className="text-[11px]">
                        <strong>{SALON_SEALS[0].title}</strong> unlocked — live verb{" "}
                        <span className="font-mono font-bold">Tempo Slow</span> is now active across the Salon.
                      </div>
                    )}
                    {roomId === "atrium" && (
                      <button
                        type="button"
                        onClick={() => switchRoom("pd03-siren")}
                        className="w-full rounded-lg bg-emerald-700 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
                      >
                        Enter The Siren&apos;s Parlor (PD03) →
                      </button>
                    )}
                  </div>
                )}
              </div>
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
                  Sanctuary Boundary · S1.4
                </div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  The Unpainted Oak Door
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Set every mask, lens, and scorecard down at the threshold. This door is strictly ungraded — no XP, no timers, no assessment.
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
