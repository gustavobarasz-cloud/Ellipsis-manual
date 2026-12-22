"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Calculator,
  Clock,
  Compass,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  HelpCircle,
  ListChecks,
  Lock,
  Play,
  RotateCcw,
  Target,
  Trophy,
  Unlock,
  Volume2,
  Zap,
} from "lucide-react";
import {
  DAYS_OF_WEEK,
  MATH_FORGE_TIERS,
  SKILL_LABELS,
  evaluateSprintGate,
  generateBlitzProblem,
  generateFlashAnzanStream,
  generateSprintDeck,
  generateTargetedDeck,
} from "../../lib/mentalismForge";
import { getComboMultiplier } from "../../lib/mentalismGame";
import {
  playAnzanTick,
  playCelebrationChord,
  playHitChime,
  playMissThud,
  speakMathText,
  stopMathSpeech,
} from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";
import MathCurriculumPanel from "./MathCurriculumPanel";
import MathPracticeLabsPanel from "./MathPracticeLabsPanel";
import MathMethodDrawer from "./MathMethodDrawer";

const SPRINT_COUNT = 20;
const CHALKBOARD_HIDE_MS = 2500;

const BLITZ_MODES = [
  { id: "complements", title: "Complements to 100 / 1,000", desc: "Instant 9s-from-left, 10s-on-last subtraction", icon: "100" },
  { id: "shortcuts", title: "Pattern Shortcuts", desc: "×11, ×5/÷5, ×99, n5², Sum-10, D&H & Diff-Sq", icon: "×11" },
  { id: "percentages", title: "Executive Percentages", desc: "10% / 5% / 1% splits on live quantities", icon: "%" },
  { id: "divdec", title: "Divisibility & Decimals", desc: "Rules 7 & 11, /7 wheel (142857) & /11 pairs", icon: "1/7" },
  { id: "estimation", title: "Executive Estimation", desc: "Heron √N, Rule of 72, hourly↔annual & °C/°F", icon: "≈" },
  { id: "calendar", title: "Calendar 60s Blitz", desc: "Memoriad-style 1900–2099 weekday speed (keys 0–6)", icon: "CAL" },
  { id: "squareroot", title: "Exact Square Roots (√)", desc: "2-digit exact roots via x5² midpoint check", icon: "√" },
  { id: "cuberoot", title: "Mentalist Cube Roots (∛)", desc: "Instant 2-digit roots from 1³–9³ + last-digit rule", icon: "∛" },
];

const TIER_DEFAULT_METHOD = {
  1: "add-3d",
  2: "mul-2x2",
  3: "square-2d",
  4: "doomsday-2000s",
  5: "dual-task",
};

const CUBE_REF = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ n, c: n * n * n }));
const SQ_MID_REF = [15, 25, 35, 45, 55, 65, 75, 85, 95].map((n) => ({ n, s: n * n }));

function formatMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return "0.0s";
  return `${(ms / 1000).toFixed(2)}s`;
}

function SprintsSubMode({
  state,
  updateMentalism,
  initialTier = 1,
  initialGuidedSteps = false,
  onOpenMethod,
}) {
  const mathForge = state?.mathForge || { unlockedTier: 1, bestByTier: {}, history: [] };
  const skillStats = state?.skillStats || {};
  const soundEnabled = state?.game?.soundEnabled !== false;

  const [selectedTier, setSelectedTier] = useState(initialTier);
  const [practiceAny, setPracticeAny] = useState(false);
  const [chalkboardMode, setChalkboardMode] = useState(false);
  const [guidedStepsMode, setGuidedStepsMode] = useState(initialGuidedSteps);
  const [audioMode, setAudioMode] = useState(false);

  useEffect(() => {
    if (initialTier >= 1 && initialTier <= 5) setSelectedTier(initialTier);
  }, [initialTier]);

  useEffect(() => {
    if (initialGuidedSteps) setGuidedStepsMode(true);
  }, [initialGuidedSteps]);

  const [phase, setPhase] = useState("setup"); // setup | active | summary
  const [isTargeted, setIsTargeted] = useState(false);
  const [deck, setDeck] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [cueChoice, setCueChoice] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [promptHidden, setPromptHidden] = useState(false);
  const [summary, setSummary] = useState(null);

  const qStartRef = useRef(0);
  const inputRef = useRef(null);
  const currentProblem = deck[qIdx] || null;
  const activeSteps =
    guidedStepsMode &&
    currentProblem?.steps?.length > 1 &&
    currentProblem?.kind !== "dual"
      ? currentProblem.steps
      : null;
  const isFinalStep = !activeSteps || stepIdx >= activeSteps.length - 1;

  // Chalkboard auto-hide + Spoken Audio on problem change
  useEffect(() => {
    if (phase !== "active" || !currentProblem || feedback) {
      setPromptHidden(false);
      return undefined;
    }
    if (stepIdx === 0) {
      qStartRef.current = Date.now();
      if (audioMode) {
        speakMathText(currentProblem.prompt);
      }
    }
    if (!chalkboardMode) {
      setPromptHidden(false);
      return undefined;
    }
    setPromptHidden(false);
    const timer = setTimeout(() => setPromptHidden(true), CHALKBOARD_HIDE_MS);
    return () => clearTimeout(timer);
  }, [phase, qIdx, currentProblem, chalkboardMode, audioMode, feedback, stepIdx]);

  useEffect(() => {
    if (phase === "active" && !feedback) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [phase, qIdx, stepIdx, feedback]);

  useEffect(() => () => stopMathSpeech(), []);

  // Keyboard 0-6 hotkeys for Doomsday weekday buttons
  useEffect(() => {
    if (phase !== "active" || !currentProblem || feedback) return undefined;
    if (currentProblem.kind !== "choice") return undefined;
    const onKey = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const n = Number(e.key);
      if (/^[0-6]$/.test(e.key) && DAYS_OF_WEEK[n]) {
        e.preventDefault();
        recordAnswer(DAYS_OF_WEEK[n]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const liveStreak = (() => {
    let s = 0;
    for (let i = results.length - 1; i >= 0; i--) {
      if (results[i].isCorrect) s += 1;
      else break;
    }
    return s;
  })();
  const liveCombo = getComboMultiplier(liveStreak);

  const startSprint = (tier = selectedTier) => {
    setIsTargeted(false);
    setSelectedTier(tier);
    setDeck(generateSprintDeck(tier, SPRINT_COUNT));
    setQIdx(0);
    setStepIdx(0);
    setInputVal("");
    setCueChoice(null);
    setFeedback(null);
    setResults([]);
    setSummary(null);
    setPhase("active");
  };

  const startWeakestDrill = () => {
    const ranked = Object.entries(skillStats)
      .filter(([, s]) => s && s.attempts > 0)
      .map(([tag, s]) => ({
        tag,
        acc: s.correct / s.attempts,
        avgMs: s.totalMs / s.attempts,
      }))
      .sort((a, b) => a.acc - b.acc || b.avgMs - a.avgMs)
      .slice(0, 3)
      .map((x) => x.tag);

    setIsTargeted(true);
    setDeck(generateTargetedDeck(ranked, 10));
    setQIdx(0);
    setStepIdx(0);
    setInputVal("");
    setCueChoice(null);
    setFeedback(null);
    setResults([]);
    setSummary(null);
    setPhase("active");
  };

  const recordAnswer = (answerVal, pickedCue = cueChoice) => {
    if (!currentProblem || feedback) return;
    const cleanAns = String(answerVal || "").trim();

    // If in Guided Step-Scaffold mode and not yet at the final step, validate intermediate step first
    if (activeSteps && !isFinalStep) {
      const expected = String(activeSteps[stepIdx].answer).trim().toLowerCase();
      if (cleanAns.toLowerCase() === expected) {
        if (soundEnabled) playHitChime(Math.min(5, stepIdx + 1));
        setStepIdx((i) => i + 1);
        setInputVal("");
      } else {
        if (soundEnabled) playMissThud();
        setInputVal("");
      }
      return;
    }

    const elapsedMs = Math.max(100, Date.now() - qStartRef.current);
    let isCorrect = false;

    if (currentProblem.kind === "choice") {
      isCorrect = cleanAns.toLowerCase() === currentProblem.answer.toLowerCase();
    } else if (currentProblem.kind === "dual") {
      isCorrect = cleanAns === currentProblem.answer && pickedCue === currentProblem.cueAnswer;
    } else {
      isCorrect = cleanAns === currentProblem.answer;
    }

    if (soundEnabled) {
      if (isCorrect) playHitChime(Math.min(7, liveStreak + 1));
      else playMissThud();
    }

    const entry = {
      id: currentProblem.id,
      skillTag: currentProblem.skillTag || `t${currentProblem.sourceTier}`,
      prompt: currentProblem.prompt,
      userAnswer: cleanAns,
      correctAnswer: currentProblem.answer,
      cueAnswer: currentProblem.cueAnswer,
      isCorrect,
      latencyMs: elapsedMs,
      explanation: currentProblem.explanation,
      isReview: currentProblem.isReview,
      sourceTier: currentProblem.sourceTier,
    };

    setResults((prev) => [...prev, entry]);
    setFeedback(entry);
  };

  const nextQuestion = () => {
    if (qIdx + 1 < deck.length) {
      setQIdx((i) => i + 1);
      setStepIdx(0);
      setInputVal("");
      setCueChoice(null);
      setFeedback(null);
      return;
    }

    const total = results.length;
    const correct = results.filter((r) => r.isCorrect).length;
    const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgLatencyMs =
      total > 0 ? Math.round(results.reduce((sum, r) => sum + r.latencyMs, 0) / total) : 0;

    let bestStreak = 0;
    let cur = 0;
    for (const r of results) {
      if (r.isCorrect) {
        cur += 1;
        bestStreak = Math.max(bestStreak, cur);
      } else {
        cur = 0;
      }
    }

    const gate = isTargeted
      ? { passed: accuracyPct >= 85 }
      : evaluateSprintGate(selectedTier, accuracyPct, avgLatencyMs);
    const xpEarned = Math.round(
      correct * 12 * getComboMultiplier(bestStreak) + (gate.passed ? 80 : 0)
    );
    const nextUnlocked =
      !isTargeted && gate.passed
        ? Math.min(5, Math.max(mathForge.unlockedTier || 1, selectedTier + 1))
        : mathForge.unlockedTier || 1;

    const sprintRecord = {
      tier: selectedTier,
      accuracyPct,
      avgLatencyMs,
      streakCount: bestStreak,
      unlockedTier: nextUnlocked,
      chalkboardMode,
      guidedStepsMode,
      audioMode,
      gatePassed: gate.passed,
      isTargeted,
      completedAt: new Date().toISOString(),
    };

    if (soundEnabled && gate.passed) playCelebrationChord();

    setSummary({ ...sprintRecord, gate, correct, total, xpEarned });
    setPhase("summary");

    awardMentalismProgress(updateMentalism, {
      xpGain: xpEarned,
      questId: "math",
      patchState: (prev) => {
        // Merge per-skill bottleneck stats
        const nextSkills = { ...(prev.skillStats || {}) };
        for (const r of results) {
          const prevStat = nextSkills[r.skillTag] || {
            attempts: 0,
            correct: 0,
            totalMs: 0,
          };
          nextSkills[r.skillTag] = {
            attempts: prevStat.attempts + 1,
            correct: prevStat.correct + (r.isCorrect ? 1 : 0),
            totalMs: prevStat.totalMs + r.latencyMs,
          };
        }

        if (isTargeted) {
          return { ...prev, skillStats: nextSkills };
        }

        const prevMf = prev.mathForge || { unlockedTier: 1, bestByTier: {}, history: [] };
        const prevBest = prevMf.bestByTier?.[selectedTier];
        const isBetter =
          !prevBest ||
          accuracyPct > prevBest.accuracyPct ||
          (accuracyPct === prevBest.accuracyPct && avgLatencyMs < prevBest.avgLatencyMs);

        return {
          ...prev,
          skillStats: nextSkills,
          mathForge: {
            unlockedTier: Math.max(prevMf.unlockedTier || 1, nextUnlocked),
            bestByTier: isBetter
              ? { ...prevMf.bestByTier, [selectedTier]: sprintRecord }
              : prevMf.bestByTier,
            history: [sprintRecord, ...(prevMf.history || [])].slice(0, 25),
          },
        };
      },
    });
  };

  // Bottleneck Heatmap sorted weakest-first
  const heatmapRows = useMemo(() => {
    return Object.entries(skillStats)
      .filter(([tag, s]) => SKILL_LABELS[tag] && s?.attempts > 0)
      .map(([tag, s]) => ({
        tag,
        label: SKILL_LABELS[tag],
        attempts: s.attempts,
        accPct: Math.round((s.correct / s.attempts) * 100),
        avgMs: Math.round(s.totalMs / s.attempts),
      }))
      .sort((a, b) => a.accPct - b.accPct || b.avgMs - a.avgMs);
  }, [skillStats]);

  const ghostBest = mathForge.bestByTier?.[selectedTier];

  return (
    <div className="space-y-5">
      {/* Tier Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {MATH_FORGE_TIERS.map((spec) => {
          const unlocked = practiceAny || spec.tier <= (mathForge.unlockedTier || 1);
          const best = mathForge.bestByTier?.[spec.tier];
          const isSelected = selectedTier === spec.tier;
          return (
            <button
              key={spec.tier}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                setSelectedTier(spec.tier);
                setPhase("setup");
              }}
              className={`rounded-2xl border p-3.5 text-left transition ${
                !unlocked
                  ? "cursor-not-allowed border-slate-200 bg-slate-50/70 opacity-60 dark:border-slate-800 dark:bg-slate-900/40"
                  : isSelected
                    ? "border-violet-500 bg-violet-50/80 shadow-sm dark:border-violet-400 dark:bg-violet-950/40"
                    : "border-slate-200 bg-white hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase text-violet-700 dark:text-violet-400">
                  Tier {spec.tier}
                </span>
                {unlocked ? (
                  best?.gatePassed ? (
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                  ) : (
                    <Unlock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  )
                ) : (
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                )}
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                {spec.title}
              </div>
              <div className="mt-1 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                {spec.gateLabel}
              </div>
              {best && (
                <div className="mt-2 border-t border-slate-200/70 pt-2 font-mono text-[10px] tabular-nums text-emerald-700 dark:border-slate-700 dark:text-emerald-400">
                  Ghost: {best.accuracyPct}% · {formatMs(best.avgLatencyMs)}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Mode Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setChalkboardMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              chalkboardMode
                ? "border-purple-400 bg-purple-100 text-purple-900 dark:border-purple-500/60 dark:bg-purple-950/60 dark:text-purple-200"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {chalkboardMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            Chalkboard (2.5s)
          </button>

          <button
            type="button"
            onClick={() => setGuidedStepsMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              guidedStepsMode
                ? "border-teal-400 bg-teal-100 text-teal-900 dark:border-teal-600 dark:bg-teal-950/60 dark:text-teal-200"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <ListChecks className="h-3.5 w-3.5" />
            Guided Steps
          </button>

          <button
            type="button"
            onClick={() => setAudioMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              audioMode
                ? "border-blue-400 bg-blue-100 text-blue-900 dark:border-blue-600 dark:bg-blue-950/60 dark:text-blue-200"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            Spoken Audio
          </button>

          <label className="ml-1 inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={practiceAny}
              onChange={(e) => setPracticeAny(e.target.checked)}
              className="rounded border-slate-300 text-violet-600"
            />
            Unlock All
          </label>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onOpenMethod?.(
                (phase === "active" && currentProblem?.skillTag) ||
                  TIER_DEFAULT_METHOD[selectedTier] ||
                  "add-3d"
              )
            }
            className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Method
          </button>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            20 problems · {selectedTier === 1 ? "100% T1" : "75% frontier / 25% anti-decay"}
          </span>
        </div>
      </div>

      {/* Sprint Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {phase === "setup" && (
          <div className="mx-auto max-w-xl text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 font-mono text-[11px] font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
              Tier {selectedTier} · {MATH_FORGE_TIERS[selectedTier - 1].title}
            </div>
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
              {MATH_FORGE_TIERS[selectedTier - 1].subtitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Fluency Gate: <strong>{MATH_FORGE_TIERS[selectedTier - 1].gateLabel}</strong>.
              {ghostBest && ` Personal Ghost: ${ghostBest.accuracyPct}% in ${formatMs(ghostBest.avgLatencyMs)} avg.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => startSprint(selectedTier)}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 transition"
              >
                <Play className="h-4 w-4" />
                Start 20-Problem Sprint
              </button>
              {heatmapRows.length > 0 && (
                <button
                  type="button"
                  onClick={startWeakestDrill}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
                >
                  <Target className="h-4 w-4" />
                  Drill My Weakest 10
                </button>
              )}
            </div>
          </div>
        )}

        {phase === "active" && currentProblem && (
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-900 tabular-nums dark:text-white">
                  {qIdx + 1} / {deck.length}
                </span>
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                    currentProblem.isReview
                      ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      : "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                  }`}
                >
                  {isTargeted
                    ? "WEAK SPOT"
                    : currentProblem.isReview
                      ? `ANTI-DECAY · T${currentProblem.sourceTier}`
                      : `FRONTIER · T${currentProblem.sourceTier}`}
                </span>
                {liveStreak >= 3 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                    <Flame className="h-3 w-3" />
                    ×{liveCombo} {liveStreak >= 10 ? "OVERDRIVE" : "COMBO"}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <span>{results.filter((r) => r.isCorrect).length}/{results.length}</span>
                {audioMode && (
                  <button
                    type="button"
                    onClick={() => speakMathText(currentProblem.prompt)}
                    className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Replay
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPhase("setup")}
                  className="text-slate-400 hover:text-rose-600"
                >
                  Quit
                </button>
              </div>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-amber-500 transition-all"
                style={{ width: `${((qIdx + (feedback ? 1 : 0)) / deck.length) * 100}%` }}
              />
            </div>

            {currentProblem.kind === "dual" && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2.5 dark:border-indigo-800/70 dark:bg-indigo-950/35">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Secondary Behavioral / Palace Task
                </div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {currentProblem.cuePrompt}
                </p>
                <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-200">
                  {currentProblem.cueQuestion}
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {currentProblem.cueOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setCueChoice(opt)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition ${
                        cueChoice === opt
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-indigo-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-indigo-800 dark:bg-slate-900 dark:text-slate-200"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Main Math Display */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-9 text-center dark:border-slate-800 dark:bg-slate-950">
              {promptHidden ? (
                <div className="space-y-1.5">
                  <div className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-purple-400">
                    Held on Mental Screen
                  </div>
                  <div className="text-3xl font-bold text-slate-300 dark:text-slate-700">
                    •••••
                  </div>
                </div>
              ) : (
                <div className="font-mono text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-slate-950 dark:text-white">
                  {currentProblem.prompt}
                </div>
              )}

              {activeSteps && !feedback && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200">
                  Step {stepIdx + 1}/{activeSteps.length}: {activeSteps[stepIdx].label}
                </div>
              )}
            </div>

            {currentProblem.kind === "choice" && (!activeSteps || isFinalStep) ? (
              <div className="space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {currentProblem.options.map((day, idx) => (
                    <button
                      key={day}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => recordAnswer(day)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                        feedback && day === currentProblem.answer
                          ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                          : feedback && feedback.userAnswer === day && !feedback.isCorrect
                            ? "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
                            : "border-slate-200 bg-white text-slate-800 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      }`}
                    >
                      <span>{day}</span>
                      <kbd className="font-mono text-[10px] text-slate-400">{idx}</kbd>
                    </button>
                  ))}
                </div>
                <div className="text-center font-mono text-[10px] text-slate-400">
                  Tip: press keys 0 (Sunday) – 6 (Saturday) for rapid input
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (feedback) nextQuestion();
                  else if (inputVal.trim() && (currentProblem.kind !== "dual" || cueChoice)) {
                    recordAnswer(inputVal);
                  }
                }}
                className="flex flex-wrap items-center gap-3"
              >
                <input
                  ref={inputRef}
                  type="text"
                  disabled={Boolean(feedback)}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={
                    activeSteps && !isFinalStep
                      ? `Step ${stepIdx + 1} value...`
                      : "Type answer & press Enter..."
                  }
                  className="flex-1 min-w-[200px] rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold text-slate-950 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {!feedback ? (
                  <button
                    type="submit"
                    disabled={!inputVal.trim() || (currentProblem.kind === "dual" && !cueChoice)}
                    className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition"
                  >
                    {activeSteps && !isFinalStep ? "Next Step" : "Check"}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-violet-600"
                  >
                    {qIdx + 1 < deck.length ? "Next →" : "See Results"}
                  </button>
                )}
              </form>
            )}

            {feedback && (
              <div
                className={`rounded-xl border p-4 space-y-1.5 ${
                  feedback.isCorrect
                    ? "border-emerald-300 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40"
                    : "border-rose-300 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-bold uppercase ${
                      feedback.isCorrect
                        ? "text-emerald-800 dark:text-emerald-300"
                        : "text-rose-800 dark:text-rose-300"
                    }`}
                  >
                    {feedback.isCorrect
                      ? "Correct"
                      : `Missed — Answer: ${feedback.correctAnswer}${
                          feedback.cueAnswer ? ` | Cue: ${feedback.cueAnswer}` : ""
                        }`}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-slate-500">
                    <Clock className="h-3 w-3" />
                    {formatMs(feedback.latencyMs)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {feedback.explanation}
                </p>
                {currentProblem.kind === "choice" && (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="mt-2 rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white dark:bg-violet-600"
                  >
                    {qIdx + 1 < deck.length ? "Next Date →" : "See Results"}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {phase === "summary" && summary && (
          <div className="mx-auto max-w-2xl space-y-5 text-center">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-bold uppercase ${
                summary.gatePassed
                  ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                  : "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
              }`}
            >
              {summary.isTargeted
                ? "Weak-Spot Drill Complete"
                : summary.gatePassed
                  ? summary.tier < 5
                    ? `Gate Cleared — Tier ${summary.tier + 1} Unlocked`
                    : "Capstone Sprint Cleared"
                  : "Sprint Complete — Keep Sharpening"}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Accuracy", val: `${summary.accuracyPct}%`, sub: `${summary.correct}/${summary.total}` },
                { label: "Avg Speed", val: formatMs(summary.avgLatencyMs), sub: "per problem" },
                { label: "Best Streak", val: summary.streakCount, sub: `×${getComboMultiplier(summary.streakCount)} mult` },
                { label: "XP Earned", val: `+${summary.xpEarned}`, sub: "Daily quest tracked" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="font-mono text-[10px] uppercase text-slate-500">{s.label}</div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950 dark:text-white">
                    {s.val}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => (summary.isTargeted ? startWeakestDrill() : startSprint(summary.tier))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Run Again
              </button>
              {!summary.isTargeted && summary.gatePassed && summary.tier < 5 && (
                <button
                  type="button"
                  onClick={() => startSprint(summary.tier + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  Start Tier {summary.tier + 1} →
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Micro-Skill Bottleneck Heatmap */}
      {heatmapRows.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Micro-Skill Bottleneck Heatmap
              </h3>
            </div>
            <button
              type="button"
              onClick={startWeakestDrill}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <Target className="h-3.5 w-3.5" />
              Drill Weakest 10
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {heatmapRows.map((row) => (
              <div
                key={row.tag}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="min-w-0">
                  <div className="truncate font-semibold text-slate-900 dark:text-white">
                    {row.label}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                    {row.attempts} reps · {formatMs(row.avgMs)} avg
                  </div>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    row.accPct >= 90
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : row.accPct >= 75
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                  }`}
                >
                  {row.accPct}%
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function FlashAnzanSubMode({ state, updateMentalism, onOpenMethod }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [digits, setDigits] = useState(2);
  const [count, setCount] = useState(6);
  const [cadenceMs, setCadenceMs] = useState(1100);
  const [allowSubtract, setAllowSubtract] = useState(false);
  const [speakNums, setSpeakNums] = useState(false);

  const [phase, setPhase] = useState("setup"); // setup | countdown | streaming | input | result
  const [stream, setStream] = useState(null);
  const [countdownVal, setCountdownVal] = useState(3);
  const [flashIdx, setFlashIdx] = useState(-1);
  const [blankBeat, setBlankBeat] = useState(false);
  const [userSum, setUserSum] = useState("");
  const [lastResult, setLastResult] = useState(null);

  const startAnzan = () => {
    const next = generateFlashAnzanStream({ digits, count, allowSubtract });
    setStream(next);
    setUserSum("");
    setLastResult(null);
    setCountdownVal(3);
    setFlashIdx(-1);
    setPhase("countdown");
  };

  useEffect(() => {
    if (phase !== "countdown") return undefined;
    if (countdownVal <= 0) {
      setFlashIdx(0);
      setPhase("streaming");
      return undefined;
    }
    const t = setTimeout(() => setCountdownVal((v) => v - 1), 650);
    return () => clearTimeout(t);
  }, [phase, countdownVal]);

  useEffect(() => {
    if (phase !== "streaming" || !stream) return undefined;
    if (flashIdx >= stream.numbers.length) {
      setPhase("input");
      return undefined;
    }
    const val = stream.numbers[flashIdx];
    setBlankBeat(false);
    if (soundEnabled) playAnzanTick(flashIdx);
    if (speakNums) speakMathText(val < 0 ? `minus ${Math.abs(val)}` : String(val), 1.15);

    const blankTimer = setTimeout(() => setBlankBeat(true), Math.max(180, cadenceMs - 160));
    const nextTimer = setTimeout(() => setFlashIdx((i) => i + 1), cadenceMs);
    return () => {
      clearTimeout(blankTimer);
      clearTimeout(nextTimer);
    };
  }, [phase, flashIdx, stream, cadenceMs, soundEnabled, speakNums]);

  const checkAnzan = (e) => {
    e.preventDefault();
    if (!stream) return;
    const correct = userSum.trim() === stream.answer;
    if (soundEnabled) {
      if (correct) playCelebrationChord();
      else playMissThud();
    }
    const rec = {
      digits,
      count,
      cadenceMs,
      correct,
      userSum: userSum.trim(),
      answer: stream.answer,
      date: new Date().toISOString(),
    };
    setLastResult(rec);
    setPhase("result");

    awardMentalismProgress(updateMentalism, {
      xpGain: correct ? 50 + digits * 20 + count * 8 : 10,
      questId: "math",
      patchState: (prev) => ({
        ...prev,
        flashAnzanBests: [rec, ...(prev.flashAnzanBests || [])].slice(0, 20),
      }),
    });
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {phase === "setup" && (
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="text-center space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-violet-700 dark:text-violet-400">
                Mental Abacus · Visuospatial Working Memory
              </div>
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
                Flash Anzan Running Sum
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Maintain a live running total as numbers flash past on your Mental Screen.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenMethod?.("flash-anzan")}
                  className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  Method Guide (MM01)
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Digits</span>
                  <strong>{digits}d</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  value={digits}
                  onChange={(e) => setDigits(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
              </label>
              <label className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Stream Length</span>
                  <strong>{count} nums</strong>
                </div>
                <input
                  type="range"
                  min={4}
                  max={15}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
              </label>
              <label className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Cadence</span>
                  <strong>{(cadenceMs / 1000).toFixed(1)}s</strong>
                </div>
                <input
                  type="range"
                  min={400}
                  max={1800}
                  step={100}
                  value={cadenceMs}
                  onChange={(e) => setCadenceMs(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={allowSubtract}
                  onChange={(e) => setAllowSubtract(e.target.checked)}
                  className="rounded text-violet-600"
                />
                Include Subtractions (−)
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={speakNums}
                  onChange={(e) => setSpeakNums(e.target.checked)}
                  className="rounded text-violet-600"
                />
                Spoken Audio Readout
              </label>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={startAnzan}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-500"
              >
                <Zap className="h-4 w-4" />
                Launch Flash Stream
              </button>
            </div>
          </div>
        )}

        {phase === "countdown" && (
          <div className="py-12 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Clear Mental Screen
            </div>
            <div className="mt-2 font-mono text-6xl font-bold tabular-nums text-slate-950 dark:text-white">
              {countdownVal}
            </div>
          </div>
        )}

        {phase === "streaming" && stream && (
          <div className="py-10 text-center space-y-3">
            <div className="font-mono text-xs tabular-nums text-slate-400">
              {Math.min(flashIdx + 1, stream.numbers.length)} / {stream.numbers.length}
            </div>
            <div
              className={`font-mono text-6xl sm:text-7xl font-bold tabular-nums transition-opacity duration-75 ${
                blankBeat
                  ? "opacity-0"
                  : stream.numbers[flashIdx] < 0
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-slate-950 dark:text-white"
              }`}
            >
              {stream.numbers[flashIdx] > 0 && flashIdx > 0
                ? `+${stream.numbers[flashIdx]}`
                : stream.numbers[flashIdx]}
            </div>
          </div>
        )}

        {phase === "input" && (
          <form onSubmit={checkAnzan} className="mx-auto max-w-md space-y-4 text-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Final Running Total?
            </h3>
            <input
              autoFocus
              type="text"
              inputMode="numeric"
              value={userSum}
              onChange={(e) => setUserSum(e.target.value)}
              placeholder="Enter final sum..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-center font-mono text-2xl font-bold text-slate-950 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <button
              type="submit"
              disabled={!userSum.trim()}
              className="w-full rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-40"
            >
              Verify Total
            </button>
          </form>
        )}

        {phase === "result" && stream && lastResult && (
          <div className="mx-auto max-w-2xl space-y-5">
            <div
              className={`rounded-xl border p-4 text-center ${
                lastResult.correct
                  ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40"
                  : "border-rose-300 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/40"
              }`}
            >
              <div className="font-mono text-xs font-bold uppercase">
                {lastResult.correct ? "Exact Hit!" : "Drift Detected"}
              </div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                You: {lastResult.userSum} · Actual: {lastResult.answer}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-mono text-[10px] uppercase text-slate-500 dark:bg-slate-950">
                  <tr>
                    <th className="px-3 py-2">Beat</th>
                    <th className="px-3 py-2">Flash</th>
                    <th className="px-3 py-2">Running Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums dark:divide-slate-800">
                  {stream.steps.map((s) => (
                    <tr key={s.index}>
                      <td className="px-3 py-1.5 text-slate-400">#{s.index + 1}</td>
                      <td className={`px-3 py-1.5 font-bold ${s.value < 0 ? "text-rose-600" : "text-slate-900 dark:text-white"}`}>
                        {s.value > 0 && s.index > 0 ? `+${s.value}` : s.value}
                      </td>
                      <td className="px-3 py-1.5 text-violet-700 dark:text-violet-400">
                        {s.runningTotal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={startAnzan}
                className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
              >
                Next Stream
              </button>
              <button
                type="button"
                onClick={() => setPhase("setup")}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                Adjust Settings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BlitzSubMode({
  state,
  updateMentalism,
  initialMode = "complements",
  onOpenMethod,
}) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const blitzBests = state?.blitzBests || {};
  const validModes = BLITZ_MODES.map((b) => b.id);

  const [mode, setMode] = useState(
    validModes.includes(initialMode) ? initialMode : "complements"
  );
  const [phase, setPhase] = useState("setup"); // setup | active | summary
  const [timeLeft, setTimeLeft] = useState(60);
  const [problem, setProblem] = useState(null);
  const [inputVal, setInputVal] = useState("");
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastFlash, setLastFlash] = useState(null);
  const [audioMode, setAudioMode] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (validModes.includes(initialMode)) {
      setMode(initialMode);
      setPhase("setup");
    }
  }, [initialMode]);

  useEffect(() => {
    if (phase === "active" && audioMode && problem?.prompt) {
      speakMathText(problem.prompt, 1.1);
    } else if (phase !== "active") {
      stopMathSpeech();
    }
  }, [phase, audioMode, problem]);

  useEffect(() => () => stopMathSpeech(), []);

  const startBlitz = (nextMode = mode) => {
    setMode(nextMode);
    setProblem(generateBlitzProblem(nextMode));
    setInputVal("");
    setScore(0);
    setAttempts(0);
    setStreak(0);
    setLastFlash(null);
    setTimeLeft(60);
    setPhase("active");
    setTimeout(() => inputRef.current?.focus(), 30);
  };

  useEffect(() => {
    if (phase !== "active") return undefined;
    if (timeLeft <= 0) {
      setPhase("summary");
      const acc = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
      if (soundEnabled) playCelebrationChord();
      awardMentalismProgress(updateMentalism, {
        xpGain: score * 15 + 30,
        questId: "math",
        patchState: (prev) => {
          const prevBest = prev.blitzBests?.[mode];
          if (prevBest && prevBest.score >= score) return prev;
          return {
            ...prev,
            blitzBests: {
              ...prev.blitzBests,
              [mode]: { score, accuracy: acc, date: new Date().toISOString() },
            },
          };
        },
      });
      return undefined;
    }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, timeLeft, score, attempts, mode, soundEnabled, updateMentalism]);

  const submitBlitz = (val) => {
    if (!problem || phase !== "active") return;
    const clean = String(val || "").trim();
    if (!clean) return;
    const ok = clean.toLowerCase() === problem.answer.toLowerCase();
    setAttempts((a) => a + 1);
    if (ok) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      setLastFlash({ ok: true, text: `✓ ${problem.answer}` });
      if (soundEnabled) playHitChime(Math.min(7, streak + 1));
    } else {
      setStreak(0);
      setLastFlash({ ok: false, text: `✗ ${problem.answer}` });
      if (soundEnabled) playMissThud();
    }
    setInputVal("");
    setProblem(generateBlitzProblem(mode));
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  // Hotkeys: 0-6 strictly for Calendar weekday blitz; 1-4 for 4-option choice blitzes (divdec, estimation)
  useEffect(() => {
    if (phase !== "active" || problem?.kind !== "choice") return undefined;
    const onKey = (e) => {
      if (mode === "calendar") {
        if (/^[0-6]$/.test(e.key) && DAYS_OF_WEEK[Number(e.key)]) {
          e.preventDefault();
          submitBlitz(DAYS_OF_WEEK[Number(e.key)]);
        }
      } else if (/^[1-4]$/.test(e.key)) {
        const opt = problem.options?.[Number(e.key) - 1];
        if (opt !== undefined) {
          e.preventDefault();
          submitBlitz(opt);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {BLITZ_MODES.map((bm) => {
          const best = blitzBests[bm.id];
          const active = mode === bm.id;
          return (
            <button
              key={bm.id}
              type="button"
              onClick={() => {
                setMode(bm.id);
                setPhase("setup");
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-violet-500 bg-violet-50/80 shadow-sm dark:border-violet-400 dark:bg-violet-950/40"
                  : "border-slate-200 bg-white hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-violet-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  {bm.icon}
                </span>
                {best && (
                  <span className="font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400">
                    Best: {best.score}
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                {bm.title}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {bm.desc}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {phase === "setup" && (
          <div className="mx-auto max-w-xl space-y-4 text-center">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
              {BLITZ_MODES.find((b) => b.id === mode)?.title}
            </h2>
            {mode === "cuberoot" && (
              <div className="flex flex-wrap justify-center gap-1.5 font-mono text-[10px]">
                {CUBE_REF.map((r) => (
                  <span
                    key={r.n}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                  >
                    {r.n}³={r.c}
                  </span>
                ))}
                <span className="w-full pt-1 text-slate-500">
                  Last-digit swap: 2↔8, 3↔7 (all others stay the same!)
                </span>
              </div>
            )}
            {mode === "squareroot" && (
              <div className="flex flex-wrap justify-center gap-1.5 font-mono text-[10px]">
                {SQ_MID_REF.map((r) => (
                  <span
                    key={r.n}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                  >
                    {r.n}²={r.s.toLocaleString("en-US")}
                  </span>
                ))}
                <span className="w-full pt-1 text-slate-500">
                  Bracket hundreds → last-digit pair (1/9, 2/8, 3/7, 4/6) → compare to x5² midpoint!
                </span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startBlitz(mode)}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500"
              >
                <Clock className="h-4 w-4" />
                Start 60-Second Blitz
              </button>
              <button
                type="button"
                onClick={() => setAudioMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-3 text-xs font-semibold transition ${
                  audioMode
                    ? "border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <Volume2 className="h-4 w-4" />
                Spoken Audio
              </button>
              <button
                type="button"
                onClick={() => onOpenMethod?.(mode)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
              >
                <HelpCircle className="h-4 w-4" />
                Method Card
              </button>
            </div>
          </div>
        )}

        {phase === "active" && problem && (
          <div className="mx-auto max-w-xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-sm">
              <span className={`font-bold tabular-nums ${timeLeft <= 10 ? "text-rose-600" : "text-violet-700 dark:text-violet-300"}`}>
                {timeLeft}s
              </span>
              <span className="tabular-nums text-slate-700 dark:text-slate-200">
                Score: <strong>{score}</strong> / {attempts}
              </span>
              <div className="flex items-center gap-2">
                {lastFlash && (
                  <span className={`text-xs font-bold ${lastFlash.ok ? "text-emerald-600" : "text-rose-600"}`}>
                    {lastFlash.text}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setAudioMode((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                    audioMode
                      ? "border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                  aria-label="Toggle auto spoken audio"
                >
                  <Volume2 className="h-3 w-3" />
                  {audioMode ? "Audio On" : "Audio"}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenMethod?.(mode)}
                  className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  <HelpCircle className="h-3 w-3" />
                  Method
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-slate-50 py-10 text-center space-y-2 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => speakMathText(problem.prompt, 1.05)}
                className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-slate-600 hover:border-violet-400 hover:text-violet-700 transition dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-500"
                aria-label="Read problem aloud"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
              {problem.patternTag && (
                <div className="inline-block rounded-full border border-violet-200 bg-violet-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                  {problem.patternTag}
                </div>
              )}
              <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums text-slate-950 dark:text-white px-4">
                {problem.prompt}
              </div>
            </div>

            {problem.kind === "choice" ? (
              <div className="space-y-2">
                <div className={`grid gap-2 ${mode === "calendar" ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}>
                  {problem.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => submitBlitz(opt)}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <span>{opt}</span>
                      <kbd className="font-mono text-[10px] text-slate-400">
                        {mode === "calendar" ? idx : idx + 1}
                      </kbd>
                    </button>
                  ))}
                </div>
                <div className="text-center font-mono text-[10px] text-slate-400">
                  {mode === "calendar"
                    ? "Hotkeys: 0 (Sunday) – 6 (Saturday)"
                    : "Hotkeys: press 1–4 for instant selection"}
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitBlitz(inputVal);
                }}
                className="flex gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Answer + Enter..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  Go
                </button>
              </form>
            )}
          </div>
        )}

        {phase === "summary" && (
          <div className="mx-auto max-w-md space-y-4 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-violet-600">
              Time!
            </div>
            <div className="font-mono text-5xl font-bold tabular-nums text-slate-950 dark:text-white">
              {score}
            </div>
            <p className="text-xs text-slate-500">
              {attempts > 0 ? Math.round((score / attempts) * 100) : 0}% accuracy across {attempts} attempts
            </p>
            <button
              type="button"
              onClick={() => startBlitz(mode)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const VALID_SUB_MODES = ["curriculum", "sprints", "labs", "anzan", "blitz"];

export default function MathForgePanel({
  state,
  updateMentalism,
  initialSubMode = "curriculum",
  initialLessonId = "MM00",
  onSwitchEngineTab,
}) {
  const [subMode, setSubMode] = useState(
    VALID_SUB_MODES.includes(initialSubMode) ? initialSubMode : "curriculum"
  );
  const [lessonId, setLessonId] = useState(initialLessonId || "MM00");
  const [sprintPreset, setSprintPreset] = useState({ tier: 1, guidedSteps: false });
  const [blitzPreset, setBlitzPreset] = useState("complements");
  const [labPreset, setLabPreset] = useState("strategy");
  const [methodKey, setMethodKey] = useState(null);

  useEffect(() => {
    if (VALID_SUB_MODES.includes(initialSubMode)) setSubMode(initialSubMode);
  }, [initialSubMode]);

  useEffect(() => {
    if (initialLessonId) setLessonId(initialLessonId);
  }, [initialLessonId]);

  const handleLaunchPractice = (target = {}) => {
    if (target.engineTab) {
      onSwitchEngineTab?.(target.engineTab);
      return;
    }
    if (target.subMode === "sprints") {
      setSprintPreset({
        tier: target.tier || 1,
        guidedSteps: Boolean(target.guidedSteps),
      });
      setSubMode("sprints");
      return;
    }
    if (target.subMode === "blitz") {
      setBlitzPreset(target.blitzMode || "complements");
      setSubMode("blitz");
      return;
    }
    if (target.subMode === "labs") {
      setLabPreset(target.labMode || "strategy");
      setSubMode("labs");
      return;
    }
    if (target.subMode === "anzan") {
      setSubMode("anzan");
      return;
    }
    if (target.subMode === "curriculum") {
      if (target.lessonId) setLessonId(target.lessonId);
      setSubMode("curriculum");
    }
  };

  const handleOpenLesson = (moduleId) => {
    setLessonId(moduleId);
    setSubMode("curriculum");
  };

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Mental Math modes"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900/80"
      >
        {[
          { id: "curriculum", label: "Curriculum (MM00–MM08)", icon: GraduationCap },
          { id: "sprints", label: "Mastery Sprints (T1–T5)", icon: Calculator },
          { id: "labs", label: "Practice Labs (5)", icon: Compass },
          { id: "anzan", label: "Flash Anzan", icon: Zap },
          { id: "blitz", label: "60s Speed Blitzes (8)", icon: Clock },
        ].map((item) => {
          const Icon = item.icon;
          const active = subMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubMode(item.id)}
              className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </div>

      {subMode === "curriculum" && (
        <MathCurriculumPanel
          state={state}
          updateMentalism={updateMentalism}
          selectedModuleId={lessonId}
          onSelectModule={setLessonId}
          onLaunchPractice={handleLaunchPractice}
        />
      )}
      {subMode === "sprints" && (
        <SprintsSubMode
          state={state}
          updateMentalism={updateMentalism}
          initialTier={sprintPreset.tier}
          initialGuidedSteps={sprintPreset.guidedSteps}
          onOpenMethod={setMethodKey}
        />
      )}
      {subMode === "labs" && (
        <MathPracticeLabsPanel
          state={state}
          updateMentalism={updateMentalism}
          initialLab={labPreset}
          onOpenMethod={setMethodKey}
        />
      )}
      {subMode === "anzan" && (
        <FlashAnzanSubMode
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={setMethodKey}
        />
      )}
      {subMode === "blitz" && (
        <BlitzSubMode
          state={state}
          updateMentalism={updateMentalism}
          initialMode={blitzPreset}
          onOpenMethod={setMethodKey}
        />
      )}

      <MathMethodDrawer
        cardKey={methodKey}
        open={Boolean(methodKey)}
        onClose={() => setMethodKey(null)}
        onOpenLesson={handleOpenLesson}
      />
    </div>
  );
}

