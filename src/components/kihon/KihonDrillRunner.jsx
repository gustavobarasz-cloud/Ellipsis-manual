"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
  Wind,
  XCircle,
  Zap,
} from "lucide-react";
import {
  advanceKihonStep,
  createKihonSession,
  getActiveWave,
  getCurrentItem,
  submitKihonAnswer,
} from "../../lib/kihonEngine";
import { reviewLocusFSRS } from "../../lib/mentalismFSRS";
import {
  awardMentalismProgress,
  useMentalismState,
} from "../mentalism/useMentalismState";
import {
  playCelebrationChord,
  playHitChime,
  playMissThud,
  speakMathText,
  stopMathSpeech,
} from "../../lib/forgeAudio";

const RING_RADIUS = 24;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function KihonDrillRunner({ partPack, onMastered = null }) {
  const { state, updateMentalism } = useMentalismState();
  const [runNonce, setRunNonce] = useState(0);
  const [session, setSession] = useState(() =>
    partPack ? createKihonSession(partPack) : null
  );
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [streak, setStreak] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [wordInput, setWordInput] = useState("");
  const [justAwardedXp, setJustAwardedXp] = useState(false);

  const itemStartRef = useRef(0);
  const timedOutRef = useRef(false);
  const persistedRunRef = useRef(-1);
  const inputRef = useRef(null);

  // Reset when partPack changes
  useEffect(() => {
    stopMathSpeech();
    if (!partPack) return;
    setSession(createKihonSession(partPack));
    setStreak(0);
    setElapsedMs(0);
    setWordInput("");
    setJustAwardedXp(false);
    setRunNonce((n) => n + 1);
  }, [partPack?.partId]);

  useEffect(() => {
    return () => {
      stopMathSpeech();
    };
  }, []);

  const wave = useMemo(() => getActiveWave(session), [session]);
  const item = useMemo(() => getCurrentItem(session), [session]);
  const activeItem = session?.lastFeedback?.answeredItem || item;
  const isHoldGap = Boolean(wave?.template === "LiveReflexRep" && wave?.holdGapMode);
  const isStoryHeat = wave?.template === "StoryHeatArena";
  const isTimedReflex = Boolean(
    wave?.template === "LiveReflexRep" && !wave?.holdGapMode && wave?.timeLimitMs
  );

  const readGraceMs = wave?.readGraceMs || 0;
  const holdDurationMs = item?.holdDurationMs || wave?.holdDurationMs || 2000;
  const activeClockLimitMs = isStoryHeat
    ? wave?.heatDurationMs || 7000
    : wave?.timeLimitMs || 5500;

  // Unique key per presented rep (changes on advance or re-queue return)
  const repKey = item
    ? `${runNonce}:${session?.waveIndex}:${session?.clearedInWave}:${session?.misses?.length}:${item.id}`
    : `${runNonce}:done`;

  const handleSubmit = useCallback(
    (payload) => {
      if (!session || session.finished || session.lastFeedback) return;
      const measuredElapsed =
        payload.elapsedMs != null
          ? payload.elapsedMs
          : Math.max(0, Date.now() - itemStartRef.current);
      const next = submitKihonAnswer(session, {
        ...payload,
        elapsedMs: measuredElapsed,
      });
      if (next === session) return;
      setSession(next);
      if (next.lastFeedback?.correct) {
        if (sfxEnabled) playHitChime(streak + 1);
        setStreak((s) => s + 1);
      } else {
        if (sfxEnabled) playMissThud();
        setStreak(0);
      }
    },
    [session, streak, sfxEnabled]
  );

  const handleAdvance = useCallback(() => {
    stopMathSpeech();
    if (!session || session.finished || !session.lastFeedback) return;
    const next = advanceKihonStep(session);
    setSession(next);
    if (next.finished && sfxEnabled) {
      playCelebrationChord();
    }
  }, [session, sfxEnabled]);

  const restartRun = useCallback(
    (startWaveIndex = 0) => {
      stopMathSpeech();
      if (!partPack) return;
      setSession(createKihonSession(partPack, { startWaveIndex }));
      setStreak(0);
      setElapsedMs(0);
      setWordInput("");
      setJustAwardedXp(false);
      setRunNonce((n) => n + 1);
    },
    [partPack]
  );

  const voiceEnabledRef = useRef(voiceEnabled);
  voiceEnabledRef.current = voiceEnabled;
  const hasFeedback = Boolean(session?.lastFeedback);

  // Reset clock & optionally speak provocation when a new rep appears
  useEffect(() => {
    if (!item || session?.finished || hasFeedback) return;
    itemStartRef.current = Date.now();
    timedOutRef.current = false;
    setElapsedMs(0);
    setWordInput("");

    if (voiceEnabledRef.current && item.prompt) {
      speakMathText(item.prompt, 1.0);
    }

    if (isStoryHeat) {
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => clearTimeout(t);
    }
  }, [repKey, hasFeedback, isStoryHeat, session?.finished]);

  // 50ms precision timer for Hold-the-Gap, Timed Reflex, and Story Heat Arena
  useEffect(() => {
    if (!item || session?.finished || session?.lastFeedback) return;
    if (!isHoldGap && !isTimedReflex && !isStoryHeat) return;

    const timer = setInterval(() => {
      const nowElapsed = Math.max(0, Date.now() - itemStartRef.current);
      setElapsedMs(nowElapsed);

      const deadline = isHoldGap
        ? activeClockLimitMs
        : readGraceMs + activeClockLimitMs;

      if (nowElapsed >= deadline && !timedOutRef.current) {
        timedOutRef.current = true;
        handleSubmit({ timedOut: true, elapsedMs: nowElapsed });
      }
    }, 50);

    return () => clearInterval(timer);
  }, [
    repKey,
    item,
    session?.finished,
    session?.lastFeedback,
    isHoldGap,
    isTimedReflex,
    isStoryHeat,
    readGraceMs,
    activeClockLimitMs,
    handleSubmit,
  ]);

  // Keyboard shortcuts (1/2/3 to pick, Enter/Space to advance)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const inTextField = tag === "INPUT" || tag === "TEXTAREA";

      if (session?.lastFeedback) {
        if ((e.key === "Enter" || e.key === " ") && !inTextField) {
          e.preventDefault();
          handleAdvance();
        }
        return;
      }

      if (!item || session?.finished || inTextField) return;

      if (wave?.template === "RapidClassifier") {
        const idx = ["1", "2", "3"].indexOf(e.key);
        if (idx >= 0 && wave.categories?.[idx]) {
          e.preventDefault();
          handleSubmit({ categoryId: wave.categories[idx].id });
        }
      } else if (
        wave?.template === "ContrastDuel" ||
        wave?.template === "LiveReflexRep"
      ) {
        const idx = ["1", "2", "3"].indexOf(e.key);
        if (idx >= 0 && item.options?.[idx]) {
          e.preventDefault();
          handleSubmit({ optionId: item.options[idx].id });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [session, wave, item, handleSubmit, handleAdvance]);

  // Persist Wave 3 mastery, +25 XP, FSRS review, and ecdWeakGates telemetry once per completed run
  useEffect(() => {
    if (!session?.finished || !session?.receipt || !partPack) return;
    if (persistedRunRef.current === runNonce) return;
    persistedRunRef.current = runNonce;

    const receipt = session.receipt;
    const stressAcc = receipt.stats?.stressAccuracy ?? 0;
    const calmAcc = receipt.stats?.calmAccuracy ?? null;
    const fsrsRating = stressAcc >= 80 ? 4 : 3;

    awardMentalismProgress(updateMentalism, {
      xpGain: 25,
      questId: "palace",
      patchState: (prev) => {
        const prevPart = prev.kihonMastery?.[partPack.partId] || {};
        const prevWeak = prev.salon?.ecdWeakGates || {};
        const nextWeak = { ...prevWeak };
        for (const [tag, count] of Object.entries(
          receipt.wave3FailureCounts || {}
        )) {
          if (count > 0) {
            nextWeak[tag] = (nextWeak[tag] || 0) + count;
          }
        }
        const locusId = partPack.fsrsLocusId || `KIHON-${partPack.partId}`;
        return {
          ...prev,
          kihonMastery: {
            ...(prev.kihonMastery || {}),
            [partPack.partId]: {
              mastered: true,
              bestWave3Acc: Math.max(prevPart.bestWave3Acc || 0, stressAcc),
              lastWave3Acc: stressAcc,
              lastCalmAcc: calmAcc,
              lastStressDelta: receipt.stats?.stressDelta ?? 0,
              runs: (prevPart.runs || 0) + 1,
              lastCompletedAt: new Date().toISOString(),
              salonBuffUnlocked: true,
            },
          },
          fsrsLoci: {
            ...(prev.fsrsLoci || {}),
            [locusId]: reviewLocusFSRS(prev.fsrsLoci?.[locusId], fsrsRating),
          },
          salon: {
            ...(prev.salon || {}),
            ecdWeakGates: nextWeak,
          },
        };
      },
    });
    setJustAwardedXp(true);
    onMastered?.(receipt);
  }, [session?.finished, session?.receipt, partPack, runNonce, updateMentalism, onMastered]);

  if (!partPack || !session) return null;

  const savedMastery = state?.kihonMastery?.[partPack.partId];
  const inReadGrace = !isHoldGap && readGraceMs > 0 && elapsedMs < readGraceMs;
  const activeElapsed = isHoldGap ? elapsedMs : Math.max(0, elapsedMs - readGraceMs);
  const heatProgress = isStoryHeat
    ? Math.max(0, Math.min(1, activeElapsed / activeClockLimitMs))
    : 0;
  const timeRemainingMs = Math.max(0, activeClockLimitMs - activeElapsed);
  const timerRatio = Math.max(0, Math.min(1, timeRemainingMs / activeClockLimitMs));
  const holdProgress = isHoldGap
    ? Math.max(0, Math.min(1, elapsedMs / holdDurationMs))
    : 1;
  const holdUnlocked = !isHoldGap || elapsedMs >= holdDurationMs;
  const ringOffset = RING_CIRCUMFERENCE * (1 - holdProgress);

  const totalItemsInWave = session.initialWaveLength || 1;
  const requeuedCount = Math.max(
    0,
    session.clearedInWave + session.queue.length - session.initialWaveLength
  );

  // Subtle crimson vignette in StoryHeatArena as Story Heat climbs
  const vignetteOpacity = isStoryHeat && !session.finished ? Math.min(0.6, heatProgress * 0.65) : 0;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xl">
      {/* Diegetic Story Heat vignette */}
      {isStoryHeat && !session.finished && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-75"
          style={{
            opacity: vignetteOpacity,
            boxShadow: "inset 0 0 85px rgba(225, 29, 72, 0.85)",
          }}
        />
      )}

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-900/75 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-teal-500/40 bg-teal-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-300">
              <Zap className="h-3 w-3" />
              Kihon Drill · {partPack.partId}
            </span>
            {savedMastery?.mastered && (
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                Mastered · Best {savedMastery.bestWave3Acc ?? 0}%
              </span>
            )}
          </div>
          <h4 className="mt-1 truncate text-sm font-bold text-slate-100 sm:text-base">
            {partPack.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const next = !voiceEnabled;
              setVoiceEnabled(next);
              if (!next) stopMathSpeech();
              else if (item?.prompt && !session.finished) speakMathText(item.prompt, 1.0);
            }}
            title={voiceEnabled ? "Mute spoken provocations" : "Speak provocations aloud"}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 font-mono text-[10px] font-semibold transition ${
              voiceEnabled
                ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            Voice
          </button>

          <button
            type="button"
            onClick={() => setSfxEnabled((s) => !s)}
            title={sfxEnabled ? "Mute drill sound effects" : "Enable drill sound effects"}
            className={`rounded-lg border px-2 py-1.5 font-mono text-[10px] font-semibold transition ${
              sfxEnabled
                ? "border-teal-500/40 bg-teal-500/10 text-teal-300"
                : "border-slate-700 bg-slate-900 text-slate-500 hover:text-slate-300"
            }`}
          >
            SFX {sfxEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => restartRun(0)}
            title="Restart drill from Wave 1"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 font-mono text-[10px] font-semibold text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Wave strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/70 bg-slate-950/80 px-4 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {session.waves.map((w, idx) => {
            const active = !session.finished && session.waveIndex === idx;
            const done = session.finished || session.waveIndex > idx;
            const shortLabel =
              idx === 0
                ? "Wave 1 · Calibration"
                : idx === 1
                  ? "Wave 2 · Contrast"
                  : w.holdGapMode
                    ? "Wave 3 · Hold-the-Gap"
                    : w.template === "StoryHeatArena"
                      ? "Wave 3 · Heat Arena"
                      : "Wave 3 · Under Fire";
            return (
              <button
                key={w.waveNumber || idx}
                type="button"
                onClick={() => restartRun(idx)}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                  active
                    ? "border-teal-400/70 bg-teal-500/20 text-teal-200"
                    : done
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                      : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {done && <CheckCircle2 className="h-3 w-3" />}
                {shortLabel}
              </button>
            );
          })}
        </div>

        {!session.finished && (
          <div className="flex items-center gap-2 font-mono text-[11px]">
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                <Flame className="h-3 w-3" />
                {streak} streak
              </span>
            )}
            <span className="text-slate-400">
              {session.clearedInWave}/{totalItemsInWave} cleared
            </span>
            {requeuedCount > 0 && (
              <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] text-rose-300">
                +{requeuedCount} re-queued
              </span>
            )}
          </div>
        )}
      </div>

      {/* Main Stage */}
      <div className="relative z-10 p-4 sm:p-6 space-y-5">
        {session.finished && session.receipt ? (
          /* Reflex Receipt Card */
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                  <Award className="h-3.5 w-3.5" />
                  Reflex Receipt · Wave 3 Cleared
                </div>
                <h5 className="mt-1 text-xl font-bold text-white">
                  {partPack.title}
                </h5>
              </div>
              {justAwardedXp && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  +25 XP · FSRS Scheduled
                </span>
              )}
            </div>

            {/* Calm vs Stress metrics */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Calm (W1–W2)
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-teal-300">
                  {session.receipt.stats.calmAccuracy != null
                    ? `${session.receipt.stats.calmAccuracy}%`
                    : "—"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Under Fire (W3)
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-white">
                  {session.receipt.stats.stressAccuracy}%
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Stress Delta (Δ)
                </div>
                <div
                  className={`mt-1 font-mono text-2xl font-bold ${
                    session.receipt.stats.stressDelta > 15
                      ? "text-amber-300"
                      : "text-emerald-300"
                  }`}
                >
                  {session.receipt.stats.calmAccuracy != null
                    ? `${session.receipt.stats.stressDelta >= 0 ? "+" : ""}${session.receipt.stats.stressDelta}%`
                    : "—"}
                </div>
              </div>
            </div>

            {/* Confirm -> Contradict -> Buff */}
            <div className="space-y-2.5">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Confirm
                </div>
                <p className="mt-1 text-sm text-slate-200">
                  {session.receipt.confirm}
                </p>
              </div>

              {session.receipt.contradict && (
                <div className="rounded-xl border border-amber-500/35 bg-amber-950/25 p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    Contradict · Stress Cluster Detected
                  </div>
                  <p className="mt-1 text-sm text-slate-200">
                    {session.receipt.contradict}
                  </p>
                </div>
              )}

              {partPack.salonBuff?.description && (
                <div className="rounded-xl border border-teal-500/30 bg-teal-950/25 p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-300">
                    Salon Passive Unlocked
                  </div>
                  <p className="mt-1 text-sm text-slate-200">
                    {partPack.salonBuff.description}
                  </p>
                </div>
              )}
            </div>

            {/* Continue Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => restartRun(2)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-slate-100 hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Run Wave 3 Again
              </button>
              <button
                type="button"
                onClick={() => restartRun(0)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 font-mono text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white"
              >
                Full 3-Wave Replay
              </button>
              <Link
                href={`/mentalism/salon?room=${encodeURIComponent(
                  session.receipt.continueAction.roomId
                )}&lens=${encodeURIComponent(
                  session.receipt.continueAction.focusLens
                )}`}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 font-mono text-xs font-semibold text-white hover:bg-teal-500"
              >
                Test this live in the Salon
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : wave && activeItem ? (
          <>
            {/* Wave Title & Optional Instructions */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  {wave.title}
                </div>
                {wave.instructions && (
                  <p className="mt-1 text-xs text-slate-400 max-w-2xl">
                    {wave.instructions}
                  </p>
                )}
              </div>

              {/* Clock readout for Timed Reflex / Hold-the-Gap */}
              {(isTimedReflex || isHoldGap) && (
                <div
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold ${
                    inReadGrace
                      ? "border-sky-500/40 bg-sky-500/15 text-sky-200"
                      : timeRemainingMs < 1500
                        ? "border-rose-500/50 bg-rose-500/20 text-rose-200"
                        : "border-slate-700 bg-slate-900 text-slate-200"
                  }`}
                >
                  <Timer className="h-3.5 w-3.5" />
                  {inReadGrace
                    ? "Read…"
                    : `${(timeRemainingMs / 1000).toFixed(1)}s`}
                </div>
              )}
            </div>

            {/* Linear Progress Bar for Timed Reflex */}
            {isTimedReflex && (
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full transition-all duration-75 ${
                    inReadGrace
                      ? "bg-sky-400"
                      : timerRatio < 0.3
                        ? "bg-rose-500"
                        : "bg-teal-400"
                  }`}
                  style={{ width: `${inReadGrace ? 100 : timerRatio * 100}%` }}
                />
              </div>
            )}

            {/* Story Heat Gauge */}
            {isStoryHeat && (
              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1 text-rose-300">
                    <Flame className="h-3 w-3" />
                    Story Heat
                  </span>
                  <span
                    className={
                      inReadGrace
                        ? "text-sky-300"
                        : heatProgress >= 0.75
                          ? "text-rose-400 font-bold"
                          : "text-amber-300"
                    }
                  >
                    {inReadGrace
                      ? "Listen… (Grace)"
                      : `${Math.round(heatProgress * 100)}%`}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900">
                  <div
                    className={`h-full transition-all duration-75 ${
                      inReadGrace
                        ? "bg-sky-500/40"
                        : heatProgress >= 0.7
                          ? "bg-gradient-to-r from-amber-500 to-rose-600"
                          : "bg-gradient-to-r from-teal-500 to-amber-500"
                    }`}
                    style={{
                      width: `${inReadGrace ? 4 : Math.max(4, heatProgress * 100)}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Scenario / Prompt Box */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 space-y-2">
              {activeItem.context && (
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {activeItem.context}
                  </span>
                  {isStoryHeat && (
                    <button
                      type="button"
                      onClick={() => speakMathText(activeItem.prompt, 1.0)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300 hover:border-teal-500/50 hover:text-teal-200"
                    >
                      <Volume2 className="h-3 w-3" />
                      Replay Line
                    </button>
                  )}
                </div>
              )}

              {activeItem.scenario && (
                <p className="text-sm leading-relaxed text-slate-300">
                  {activeItem.scenario}
                </p>
              )}

              <p className="text-base font-semibold leading-snug text-white sm:text-lg">
                {activeItem.question || activeItem.prompt}
              </p>
            </div>

            {/* Hold-the-Gap SVG Exhale Ring */}
            {isHoldGap && !session.lastFeedback && (
              <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                <div className="relative h-14 w-14 shrink-0">
                  <svg className="h-14 w-14 -rotate-90" viewBox="0 0 60 60">
                    <circle
                      cx="30"
                      cy="30"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="rgb(30 41 59)"
                      strokeWidth="5"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={holdUnlocked ? "rgb(16 185 129)" : "rgb(45 212 191)"}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={ringOffset}
                      className="transition-all duration-75"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-bold text-white">
                    {holdUnlocked ? (
                      <Wind className="h-4 w-4 text-emerald-400" />
                    ) : (
                      `${((holdDurationMs - elapsedMs) / 1000).toFixed(1)}`
                    )}
                  </div>
                </div>
                <div className="text-xs leading-relaxed">
                  <div
                    className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                      holdUnlocked ? "text-emerald-300" : "text-teal-300"
                    }`}
                  >
                    {holdUnlocked
                      ? "2.0s Exhale Complete — Hold Line Unlocked"
                      : "Hold Your Silence · Unclench Jaw & Exhale"}
                  </div>
                  <p className="mt-0.5 text-slate-400">
                    {holdUnlocked
                      ? "Confirm your grounded hold before the clock runs out."
                      : "Tapping padding lines now caves the gap. Wait for the ring to turn emerald."}
                  </p>
                </div>
              </div>
            )}

            {/* Answer Controls (hidden once feedback arrives so Beat 2 breathes cleanly) */}
            {!session.lastFeedback && (
              <>
                {wave.template === "RapidClassifier" && (
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(wave.categories || []).map((cat, idx) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSubmit({ categoryId: cat.id })}
                        className="group flex min-h-[58px] items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-left text-sm font-semibold text-slate-100 transition hover:border-teal-400 hover:bg-slate-800 active:scale-[0.99]"
                      >
                        <span>{cat.label}</span>
                        <span className="shrink-0 rounded-md border border-slate-600 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400 group-hover:border-teal-400/60 group-hover:text-teal-300">
                          {cat.hotkey || idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {(wave.template === "ContrastDuel" ||
                  wave.template === "LiveReflexRep") && (
                  <div className="grid grid-cols-1 gap-2.5">
                    {(item.options || []).map((opt, idx) => {
                      const lockedHold =
                        isHoldGap && opt.requiresFullHold && !holdUnlocked;
                      const unlockedHold =
                        isHoldGap && opt.requiresFullHold && holdUnlocked;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSubmit({ optionId: opt.id })}
                          className={`group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition active:scale-[0.99] ${
                            unlockedHold
                              ? "border-emerald-400 bg-emerald-500/20 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:bg-emerald-500/30"
                              : lockedHold
                                ? "border-slate-700/80 bg-slate-900/50 text-slate-400 hover:border-amber-500/40"
                                : "border-slate-700 bg-slate-900 text-slate-100 hover:border-teal-400 hover:bg-slate-800"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {lockedHold && (
                              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-teal-300">
                                {((holdDurationMs - elapsedMs) / 1000).toFixed(1)}s
                              </span>
                            )}
                            {unlockedHold && (
                              <Wind className="h-4 w-4 shrink-0 text-emerald-300" />
                            )}
                            <span>{opt.label}</span>
                          </span>
                          <span className="shrink-0 rounded-md border border-slate-600 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400 group-hover:border-teal-400/60 group-hover:text-teal-300">
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {isStoryHeat && (
                  <div className="space-y-4">
                    {/* Active Strip-to-Feeling input */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!wordInput.trim()) return;
                        handleSubmit({ word: wordInput.trim() });
                      }}
                      className="flex flex-col gap-2 sm:flex-row"
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={wordInput}
                        onChange={(e) => setWordInput(e.target.value)}
                        placeholder="Strip to 1 clean feeling word (e.g. stung, tense, uneasy)…"
                        className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-teal-600 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-teal-500"
                      >
                        Name Feeling
                      </button>
                    </form>

                    {/* 4 Unmarked Quick-Tap Tokens */}
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Or tap one quick word (unmarked — trust your body check)
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {(item.quickTokens || []).map((tok) => (
                          <button
                            key={tok.word}
                            type="button"
                            onClick={() => handleSubmit({ word: tok.word })}
                            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm font-medium capitalize text-slate-200 transition hover:border-teal-400 hover:bg-slate-800"
                          >
                            {tok.word}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Whisper Lures */}
                    {Array.isArray(item.whisperLures) &&
                      item.whisperLures.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400/80">
                            Courtroom impulses pulling at you
                          </div>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {item.whisperLures.map((lure) => (
                              <button
                                key={lure.id}
                                type="button"
                                onClick={() => handleSubmit({ lureId: lure.id })}
                                className="rounded-xl border border-dashed border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-left text-xs italic text-slate-300 transition hover:border-rose-500/60 hover:bg-rose-950/20 hover:text-rose-200"
                              >
                                {lure.text}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                )}
              </>
            )}

            {/* Instant Diagnostic + Beat 2 Feedback */}
            {session.lastFeedback && (
              <div
                className={`space-y-3 rounded-xl border p-4 ${
                  session.lastFeedback.correct
                    ? "border-emerald-500/40 bg-emerald-950/25"
                    : "border-rose-500/40 bg-rose-950/25"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                    {session.lastFeedback.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-300">
                          {session.lastFeedback.acceptedWord
                            ? `Clean Label · "${session.lastFeedback.acceptedWord}"`
                            : "Clean Rep"}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-400" />
                        <span className="text-rose-300">
                          {session.lastFeedback.prematureHold
                            ? "Rushed the Silence"
                            : session.lastFeedback.timedOut
                              ? "Clock Expired"
                              : "Missed Distinction"}
                        </span>
                      </>
                    )}
                  </div>
                  {session.lastFeedback.requeued && (
                    <span className="rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-200">
                      Re-queued in wave
                    </span>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-slate-200">
                  {session.lastFeedback.diagnostic}
                </p>

                {/* Beat 2 Consequence Reveal (StoryHeatArena) */}
                {session.lastFeedback.beat2?.line && (
                  <div
                    className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                      session.lastFeedback.beat2.tone === "grounded"
                        ? "border-teal-500/40 bg-teal-950/40 text-teal-100"
                        : "border-rose-500/40 bg-rose-950/50 text-rose-100"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">
                      {session.lastFeedback.beat2.tone === "grounded"
                        ? "Beat 2 · Grounded Opening"
                        : "Beat 2 · Escalation Consequence"}
                    </div>
                    <p className="mt-1">{session.lastFeedback.beat2.line}</p>
                    {session.lastFeedback.beat2.tone === "grounded" &&
                      session.lastFeedback.beat2.word && (
                        <p className="mt-1.5 font-mono text-[10px] text-teal-300/90">
                          Optional 1-beat rep: say &ldquo;
                          {session.lastFeedback.beat2.word}&rdquo; aloud on one
                          quiet exhale.
                        </p>
                      )}
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleAdvance}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 font-mono text-xs font-bold text-slate-950 hover:bg-slate-200"
                  >
                    {session.queue.length === 0
                      ? session.waveIndex + 1 < session.waves.length
                        ? `Start Wave ${session.waveIndex + 2}`
                        : "View Reflex Receipt"
                      : "Next Rep"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
}
