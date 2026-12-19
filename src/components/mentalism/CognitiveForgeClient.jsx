"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Brain,
  Calculator,
  CheckCircle2,
  Clock,
  CloudFog,
  Eye,
  EyeOff,
  Lock,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  Unlock,
  Users,
} from "lucide-react";
import mentalismData from "../../data/mentalism.json";
import {
  MATH_FORGE_TIERS,
  NAMES_FACES_DECK,
  PAO_STARTER_PRESETS,
  RULE_OF_FIVE_INTERVALS,
  evaluateSprintGate,
  generateSprintDeck,
  getPalaceReviewStatus,
} from "../../lib/mentalismForge";
import MentalismShell from "./MentalismShell";
import { useMentalismState } from "./useMentalismState";

const SPRINT_COUNT = 20;
const CHALKBOARD_HIDE_MS = 2500;
const MODULE_IDS = [
  "CM00",
  "CM01",
  "CM02",
  "CM03",
  "CM04",
  "CM05",
  "CM06",
  "CM07",
  "CM08",
  "CM09",
  "CM10",
  "CM11",
  "CM12",
];

function formatMs(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return "0.0s";
  return `${(ms / 1000).toFixed(2)}s`;
}

function MathForgePanel({ state, updateMentalism }) {
  const mathForge = state?.mathForge || {
    unlockedTier: 1,
    bestByTier: {},
    history: [],
  };

  const [selectedTier, setSelectedTier] = useState(1);
  const [practiceAny, setPracticeAny] = useState(false);
  const [chalkboardMode, setChalkboardMode] = useState(false);

  const [phase, setPhase] = useState("setup"); // setup | active | summary
  const [deck, setDeck] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [cueChoice, setCueChoice] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [promptHidden, setPromptHidden] = useState(false);
  const [summary, setSummary] = useState(null);

  const qStartRef = useRef(0);
  const inputRef = useRef(null);

  const currentProblem = deck[qIdx] || null;

  useEffect(() => {
    if (phase !== "active" || !currentProblem || feedback) {
      setPromptHidden(false);
      return undefined;
    }
    qStartRef.current = Date.now();
    if (!chalkboardMode) {
      setPromptHidden(false);
      return undefined;
    }
    setPromptHidden(false);
    const timer = setTimeout(() => {
      setPromptHidden(true);
    }, CHALKBOARD_HIDE_MS);
    return () => clearTimeout(timer);
  }, [phase, qIdx, currentProblem, chalkboardMode, feedback]);

  useEffect(() => {
    if (phase === "active" && !feedback) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [phase, qIdx, feedback]);

  const startSprint = (tier = selectedTier) => {
    const newDeck = generateSprintDeck(tier, SPRINT_COUNT);
    setSelectedTier(tier);
    setDeck(newDeck);
    setQIdx(0);
    setInputVal("");
    setCueChoice(null);
    setFeedback(null);
    setResults([]);
    setSummary(null);
    setPhase("active");
    qStartRef.current = Date.now();
  };

  const recordAnswer = (answerVal, pickedCue = cueChoice) => {
    if (!currentProblem || feedback) return;
    const elapsedMs = Math.max(100, Date.now() - qStartRef.current);
    const cleanAns = String(answerVal || "").trim();
    let isCorrect = false;

    if (currentProblem.kind === "choice") {
      isCorrect = cleanAns.toLowerCase() === currentProblem.answer.toLowerCase();
    } else if (currentProblem.kind === "dual") {
      const mathOk = cleanAns === currentProblem.answer;
      const cueOk = pickedCue === currentProblem.cueAnswer;
      isCorrect = mathOk && cueOk;
    } else {
      isCorrect = cleanAns === currentProblem.answer;
    }

    const entry = {
      id: currentProblem.id,
      prompt: currentProblem.prompt,
      userAnswer: cleanAns,
      correctAnswer: currentProblem.answer,
      cueChoice: pickedCue,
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
      setInputVal("");
      setCueChoice(null);
      setFeedback(null);
      return;
    }

    // Finish sprint & save telemetry
    const total = results.length;
    const correct = results.filter((r) => r.isCorrect).length;
    const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgLatencyMs =
      total > 0
        ? Math.round(results.reduce((sum, r) => sum + r.latencyMs, 0) / total)
        : 0;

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

    const gate = evaluateSprintGate(selectedTier, accuracyPct, avgLatencyMs);
    const nextUnlocked = gate.passed
      ? Math.min(5, Math.max(mathForge.unlockedTier || 1, selectedTier + 1))
      : mathForge.unlockedTier || 1;

    const sprintRecord = {
      tier: selectedTier,
      accuracyPct,
      avgLatencyMs,
      streakCount: bestStreak,
      unlockedTier: nextUnlocked,
      chalkboardMode,
      gatePassed: gate.passed,
      completedAt: new Date().toISOString(),
    };

    setSummary({ ...sprintRecord, gate, correct, total });
    setPhase("summary");

    updateMentalism((prev) => {
      const prevMf = prev.mathForge || { unlockedTier: 1, bestByTier: {}, history: [] };
      const prevBest = prevMf.bestByTier?.[selectedTier];
      const isBetter =
        !prevBest ||
        accuracyPct > prevBest.accuracyPct ||
        (accuracyPct === prevBest.accuracyPct && avgLatencyMs < prevBest.avgLatencyMs);
      return {
        ...prev,
        mathForge: {
          unlockedTier: Math.max(prevMf.unlockedTier || 1, nextUnlocked),
          bestByTier: isBetter
            ? { ...prevMf.bestByTier, [selectedTier]: sprintRecord }
            : prevMf.bestByTier,
          history: [sprintRecord, ...(prevMf.history || [])].slice(0, 20),
        },
      };
    });
  };

  const liveCorrect = results.filter((r) => r.isCorrect).length;
  const liveStreak = (() => {
    let s = 0;
    for (let i = results.length - 1; i >= 0; i--) {
      if (results[i].isCorrect) s += 1;
      else break;
    }
    return s;
  })();

  return (
    <div className="space-y-6">
      {/* Tier Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {MATH_FORGE_TIERS.map((spec) => {
          const unlocked =
            practiceAny || spec.tier <= (mathForge.unlockedTier || 1);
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
                <div className="mt-2 pt-2 border-t border-slate-200/70 font-mono text-[10px] tabular-nums text-emerald-700 dark:border-slate-700 dark:text-emerald-400">
                  Best: {best.accuracyPct}% · {formatMs(best.avgLatencyMs)}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setChalkboardMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              chalkboardMode
                ? "border-purple-400 bg-purple-100 text-purple-900 dark:border-purple-500/60 dark:bg-purple-950/60 dark:text-purple-200"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {chalkboardMode ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            Visuospatial Chalkboard (2.5s Hide)
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={practiceAny}
              onChange={(e) => setPracticeAny(e.target.checked)}
              className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
            Practice Any Tier
          </label>
        </div>

        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          20 problems ·{" "}
          {selectedTier === 1
            ? "100% Tier 1"
            : "75% frontier / 25% anti-decay"}
        </div>
      </div>

      {/* Sprint Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {phase === "setup" && (
          <div className="mx-auto max-w-xl text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 font-mono text-[11px] font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
              Tier {selectedTier} ·{" "}
              {MATH_FORGE_TIERS[selectedTier - 1].title}
            </div>
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
              {MATH_FORGE_TIERS[selectedTier - 1].subtitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Complete 20 problems cleanly to pass the Fluency Gate (
              <strong>{MATH_FORGE_TIERS[selectedTier - 1].gateLabel}</strong>).
              {chalkboardMode
                ? " Chalkboard Mode is active: each prompt hides after 2.5 seconds so you hold digits on your Mental Screen."
                : ""}
            </p>
            <button
              type="button"
              onClick={() => startSprint(selectedTier)}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 transition"
            >
              <Play className="h-4 w-4" />
              Start 20-Problem Sprint
            </button>
          </div>
        )}

        {phase === "active" && currentProblem && (
          <div className="mx-auto max-w-2xl space-y-5">
            {/* Progress Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tabular-nums dark:text-white">
                  {qIdx + 1} / {deck.length}
                </span>
                {currentProblem.isReview ? (
                  <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    ANTI-DECAY · T{currentProblem.sourceTier}
                  </span>
                ) : (
                  <span className="rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-800 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                    FRONTIER · T{currentProblem.sourceTier}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 tabular-nums">
                <span>Score: {liveCorrect}/{results.length}</span>
                <span>Streak: {liveStreak}</span>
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
                className="h-full rounded-full bg-violet-600 transition-all"
                style={{ width: `${((qIdx + (feedback ? 1 : 0)) / deck.length) * 100}%` }}
              />
            </div>

            {/* Tier 5 Dual-Task Cue */}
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

            {/* Main Math Prompt */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-950">
              {promptHidden ? (
                <div className="space-y-2">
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
            </div>

            {/* Answer Controls */}
            {currentProblem.kind === "choice" ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {currentProblem.options.map((day) => (
                  <button
                    key={day}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => recordAnswer(day)}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                      feedback && day === currentProblem.answer
                        ? "border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
                        : feedback && feedback.userAnswer === day && !feedback.isCorrect
                          ? "border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
                          : "border-slate-200 bg-white text-slate-800 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (feedback) {
                    nextQuestion();
                  } else if (
                    inputVal.trim() &&
                    (currentProblem.kind !== "dual" || cueChoice)
                  ) {
                    recordAnswer(inputVal);
                  }
                }}
                className="flex flex-wrap items-center gap-3"
              >
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="numeric"
                  disabled={Boolean(feedback)}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Type answer & press Enter..."
                  className="flex-1 min-w-[200px] rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold text-slate-950 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {!feedback ? (
                  <button
                    type="submit"
                    disabled={
                      !inputVal.trim() ||
                      (currentProblem.kind === "dual" && !cueChoice)
                    }
                    className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-40 transition"
                  >
                    Check
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-500 transition"
                  >
                    {qIdx + 1 < deck.length ? "Next →" : "See Results"}
                  </button>
                )}
              </form>
            )}

            {/* Instant Feedback */}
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
                  <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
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
                    className="mt-2 rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-violet-600"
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
              {summary.gatePassed
                ? summary.tier < 5
                  ? `Gate Cleared — Tier ${summary.tier + 1} Unlocked`
                  : "Capstone Sprint Cleared"
                : "Sprint Complete — Keep Sharpening"}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] uppercase text-slate-500">
                  Accuracy
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {summary.accuracyPct}%
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  {summary.correct}/{summary.total}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] uppercase text-slate-500">
                  Avg Latency
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {formatMs(summary.avgLatencyMs)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] uppercase text-slate-500">
                  Best Streak
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                  {summary.streakCount}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => startSprint(summary.tier)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Run Again
              </button>
              {summary.gatePassed && summary.tier < 5 && (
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
    </div>
  );
}

function MemoryForgePanel({ state, updateMentalism }) {
  const [subTool, setSubTool] = useState("pao"); // pao | names | decay

  // --- PAO Builder & 6-Digit Flash ---
  const [paoQuery, setPaoQuery] = useState("");
  const [flashDigits, setFlashDigits] = useState("");
  const [flashHidden, setFlashHidden] = useState(false);
  const [flashRecall, setFlashRecall] = useState({ p: "", a: "", o: "" });
  const [flashChecked, setFlashChecked] = useState(false);

  const paoTable = state?.paoTable || {};
  const filledPaoCount = Object.values(paoTable).filter(
    (e) => e?.person?.trim() || e?.action?.trim() || e?.object?.trim()
  ).length;

  const paoRows = useMemo(() => {
    const q = paoQuery.trim().toLowerCase();
    return Array.from({ length: 100 }, (_, i) => {
      const code = String(i).padStart(2, "0");
      const entry = paoTable[code] || { person: "", action: "", object: "" };
      return { code, ...entry };
    }).filter((r) => {
      if (!q) return true;
      return (
        r.code.includes(q) ||
        (r.person || "").toLowerCase().includes(q) ||
        (r.action || "").toLowerCase().includes(q) ||
        (r.object || "").toLowerCase().includes(q)
      );
    });
  }, [paoTable, paoQuery]);

  const setPaoCell = (code, field, val) => {
    updateMentalism((prev) => ({
      ...prev,
      paoTable: {
        ...prev.paoTable,
        [code]: {
          ...(prev.paoTable?.[code] || { person: "", action: "", object: "" }),
          [field]: val,
        },
      },
    }));
  };

  const loadStarterPresets = () => {
    updateMentalism((prev) => {
      const next = { ...prev.paoTable };
      for (const [code, preset] of Object.entries(PAO_STARTER_PRESETS)) {
        const cur = next[code];
        if (!cur || (!cur.person && !cur.action && !cur.object)) {
          next[code] = { ...preset };
        }
      }
      return { ...prev, paoTable: next };
    });
  };

  const triggerSixDigitFlash = () => {
    const populatedCodes = Object.keys(paoTable).filter(
      (k) => paoTable[k]?.person || paoTable[k]?.action || paoTable[k]?.object
    );
    const pick = () =>
      populatedCodes.length >= 3
        ? populatedCodes[Math.floor(Math.random() * populatedCodes.length)]
        : String(Math.floor(Math.random() * 100)).padStart(2, "0");
    const digits = `${pick()}${pick()}${pick()}`;
    setFlashDigits(digits);
    setFlashHidden(false);
    setFlashChecked(false);
    setFlashRecall({ p: "", a: "", o: "" });
    setTimeout(() => setFlashHidden(true), 2500);
  };

  // --- Names & Faces 3-Second Sprint ---
  const [nfPhase, setNfPhase] = useState("encode"); // encode | recall | score
  const [nfIdx, setNfIdx] = useState(0);
  const [nfPuns, setNfPuns] = useState({});
  const [nfGuesses, setNfGuesses] = useState({});
  const [nfTimerActive, setNfTimerActive] = useState(false);
  const [nfShuffled, setNfShuffled] = useState([]);

  useEffect(() => {
    if (nfPhase !== "encode" || !nfTimerActive) return undefined;
    const t = setTimeout(() => {
      if (nfIdx + 1 < NAMES_FACES_DECK.length) {
        setNfIdx((i) => i + 1);
      } else {
        setNfTimerActive(false);
        startNamesRecall();
      }
    }, 3000);
    return () => clearTimeout(t);
  }, [nfPhase, nfTimerActive, nfIdx]);

  const startNamesRecall = () => {
    const shuffled = [...NAMES_FACES_DECK].sort(() => Math.random() - 0.5);
    setNfShuffled(shuffled);
    setNfGuesses({});
    setNfTimerActive(false);
    setNfPhase("recall");
  };

  const nfScore = nfShuffled.filter(
    (card) =>
      (nfGuesses[card.id] || "").trim().toLowerCase() ===
      card.name.toLowerCase()
  ).length;

  // --- Rule-of-Five Decay Tracker ---
  const palaceDecay = state?.palaceDecay || {};
  const togglePalaceReview = (modId, intervalIdx) => {
    updateMentalism((prev) => {
      const existing = prev.palaceDecay?.[modId] || {
        reviews: [false, false, false, false, false],
        lastReviewedAt: null,
      };
      const reviews = [...(existing.reviews || [false, false, false, false, false])];
      reviews[intervalIdx] = !reviews[intervalIdx];
      return {
        ...prev,
        palaceDecay: {
          ...prev.palaceDecay,
          [modId]: {
            reviews,
            lastReviewedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const activeNfCard = NAMES_FACES_DECK[nfIdx];

  return (
    <div className="space-y-5">
      {/* Sub-tool switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "pao", label: "00–99 PAO Builder", icon: Sparkles },
          { id: "names", label: "Names & Faces Sprint", icon: Users },
          { id: "decay", label: "Rule-of-Five Decay Tracker", icon: CloudFog },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTool(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 1. PAO Builder & 6-Digit Flash */}
      {subTool === "pao" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5 space-y-3 dark:border-violet-900/60 dark:bg-violet-950/25">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  6-Digit PAO Flash Drill
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Flashes three 2-digit pairs for 2.5s — combine Person (pairs 1–2), Action (3–4), and Object (5–6).
                </p>
              </div>
              <button
                type="button"
                onClick={triggerSixDigitFlash}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <Play className="h-3.5 w-3.5" />
                Flash 6 Digits
              </button>
            </div>

            {flashDigits && (
              <div className="space-y-3 pt-2">
                <div className="rounded-xl border border-violet-200 bg-white py-4 text-center font-mono text-3xl font-bold tracking-[0.25em] tabular-nums text-slate-950 dark:border-violet-800 dark:bg-slate-950 dark:text-white">
                  {flashHidden && !flashChecked
                    ? "•• •• ••"
                    : `${flashDigits.slice(0, 2)} ${flashDigits.slice(2, 4)} ${flashDigits.slice(4, 6)}`}
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <input
                    type="text"
                    placeholder={`Person (${flashHidden ? "??" : flashDigits.slice(0, 2)})`}
                    value={flashRecall.p}
                    onChange={(e) => setFlashRecall((r) => ({ ...r, p: e.target.value }))}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    placeholder={`Action (${flashHidden ? "??" : flashDigits.slice(2, 4)})`}
                    value={flashRecall.a}
                    onChange={(e) => setFlashRecall((r) => ({ ...r, a: e.target.value }))}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    placeholder={`Object (${flashHidden ? "??" : flashDigits.slice(4, 6)})`}
                    value={flashRecall.o}
                    onChange={(e) => setFlashRecall((r) => ({ ...r, o: e.target.value }))}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFlashChecked(true)}
                    className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-violet-600"
                  >
                    Reveal &amp; Compare
                  </button>
                  {flashChecked && (
                    <span className="text-xs text-slate-700 dark:text-slate-300">
                      Table:{" "}
                      <strong>
                        {paoTable[flashDigits.slice(0, 2)]?.person || "(blank)"}
                      </strong>{" "}
                      →{" "}
                      <strong>
                        {paoTable[flashDigits.slice(2, 4)]?.action || "(blank)"}
                      </strong>{" "}
                      →{" "}
                      <strong>
                        {paoTable[flashDigits.slice(4, 6)]?.object || "(blank)"}
                      </strong>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  00–99 PAO Compression Table ({filledPaoCount} / 100 Filled)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Every entry saves automatically. Seed 10 starter hooks or build your own personal cast.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={paoQuery}
                    onChange={(e) => setPaoQuery(e.target.value)}
                    placeholder="Filter 00–99..."
                    className="w-40 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                <button
                  type="button"
                  onClick={loadStarterPresets}
                  className="rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  Load 10 Starter Hooks
                </button>
              </div>
            </div>

            <div className="max-h-[420px] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950">
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="w-14 px-3 py-2 font-mono text-[10px] uppercase text-slate-500">
                      ##
                    </th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">
                      Person
                    </th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">
                      Action
                    </th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">
                      Object
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paoRows.map((row) => (
                    <tr key={row.code}>
                      <td className="px-3 py-1.5 font-mono font-bold tabular-nums text-violet-700 dark:text-violet-400">
                        {row.code}
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.person || ""}
                          onChange={(e) => setPaoCell(row.code, "person", e.target.value)}
                          placeholder="Person..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.action || ""}
                          onChange={(e) => setPaoCell(row.code, "action", e.target.value)}
                          placeholder="Action..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.object || ""}
                          onChange={(e) => setPaoCell(row.code, "object", e.target.value)}
                          placeholder="Object..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. Names & Faces 3-Second Sprint */}
      {subTool === "names" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
          {nfPhase === "encode" && activeNfCard && (
            <div className="mx-auto max-w-lg space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                <span>
                  Card {nfIdx + 1} / {NAMES_FACES_DECK.length}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={nfTimerActive}
                    onChange={(e) => setNfTimerActive(e.target.checked)}
                    className="rounded border-slate-300 text-violet-600"
                  />
                  Auto 3s Advance
                </label>
              </div>

              <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center space-y-3 dark:border-slate-800 dark:bg-slate-950">
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-3xl text-2xl font-bold text-white shadow-md"
                  style={{ backgroundColor: activeNfCard.color }}
                >
                  {activeNfCard.initials}
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-950 dark:text-white">
                    {activeNfCard.name}
                  </div>
                  <div className="text-xs font-medium text-violet-700 dark:text-violet-400">
                    {activeNfCard.role}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Landmark cue: {activeNfCard.hint}
                  </div>
                </div>
              </div>

              <input
                type="text"
                value={nfPuns[activeNfCard.id] || ""}
                onChange={(e) =>
                  setNfPuns((prev) => ({
                    ...prev,
                    [activeNfCard.id]: e.target.value,
                  }))
                }
                placeholder="1-line kinetic facial pun (e.g., Clara's crystal clarinet on her glasses)..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={nfIdx === 0}
                  onClick={() => setNfIdx((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
                >
                  ← Prev
                </button>
                {nfIdx + 1 < NAMES_FACES_DECK.length ? (
                  <button
                    type="button"
                    onClick={() => setNfIdx((i) => i + 1)}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                  >
                    Next Card →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startNamesRecall}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    Start Shuffled Recall →
                  </button>
                )}
              </div>
            </div>
          )}

          {nfPhase === "recall" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Recall All 10 Names (Shuffled)
                </h3>
                <button
                  type="button"
                  onClick={() => setNfPhase("score")}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  Score Recall
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {nfShuffled.map((card) => (
                  <div
                    key={card.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ backgroundColor: card.color }}
                    >
                      ?
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="text-[11px] text-slate-500">
                        {card.role} · {card.hint}
                      </div>
                      <input
                        type="text"
                        value={nfGuesses[card.id] || ""}
                        onChange={(e) =>
                          setNfGuesses((prev) => ({
                            ...prev,
                            [card.id]: e.target.value,
                          }))
                        }
                        placeholder="Full name..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {nfPhase === "score" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Recall Score: {nfScore} / {nfShuffled.length}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Compare your guesses against the kinetic puns you bound.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setNfIdx(0);
                    setNfPhase("encode");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Run Again
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {nfShuffled.map((card) => {
                  const ok =
                    (nfGuesses[card.id] || "").trim().toLowerCase() ===
                    card.name.toLowerCase();
                  return (
                    <div
                      key={card.id}
                      className={`rounded-xl border p-3 text-xs ${
                        ok
                          ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/35"
                          : "border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/35"
                      }`}
                    >
                      <div className="font-bold text-slate-900 dark:text-white">
                        {card.name}{" "}
                        <span className="font-normal text-slate-500">
                          ({ok ? "matched" : `you wrote: "${nfGuesses[card.id] || "—"}"`})
                        </span>
                      </div>
                      {nfPuns[card.id] && (
                        <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                          Pun: {nfPuns[card.id]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Rule-of-Five Palace Decay Tracker */}
      {subTool === "decay" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-mono text-[10px] uppercase text-slate-500">
                  Palace Room
                </th>
                {RULE_OF_FIVE_INTERVALS.map((iv) => (
                  <th
                    key={iv.index}
                    className="px-3 py-3 text-center font-mono text-[10px] uppercase text-slate-500"
                  >
                    {iv.shortLabel}
                  </th>
                ))}
                <th className="px-4 py-3 font-mono text-[10px] uppercase text-slate-500">
                  Status
                </th>
                <th className="px-4 py-3 text-right font-mono text-[10px] uppercase text-slate-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MODULE_IDS.map((modId) => {
                const mod = mentalismData.modules[modId];
                const roomState = palaceDecay[modId] || {
                  reviews: [false, false, false, false, false],
                };
                const status = getPalaceReviewStatus(roomState);
                return (
                  <tr
                    key={modId}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-violet-700 dark:text-violet-400">
                          {modId}
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {mod.roomName}
                        </span>
                      </div>
                    </td>
                    {RULE_OF_FIVE_INTERVALS.map((iv) => {
                      const done = Boolean(roomState.reviews?.[iv.index]);
                      return (
                        <td key={iv.index} className="px-3 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => togglePalaceReview(modId, iv.index)}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-lg border transition ${
                              done
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : "border-slate-300 bg-white hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950"
                            }`}
                            aria-label={`Toggle ${modId} ${iv.label} review`}
                          >
                            {done && <CheckCircle2 className="h-3.5 w-3.5" />}
                          </button>
                        </td>
                      );
                    })}
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          status.completedCount === 5
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : status.due
                              ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {status.dueInLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/mentalism?module=${modId}&fog=1`}
                        className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                      >
                        <CloudFog className="h-3 w-3" />
                        Fog Pass
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function CognitiveForgeClient() {
  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const [subTab, setSubTab] = useState("math"); // math | memory

  return (
    <MentalismShell
      activeTab="forge"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="space-y-1">
            <div className="font-mono text-[11px] uppercase tracking-widest text-violet-700 dark:text-violet-400">
              Wing 3 · Distraction-Free Trainer
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              The Cognitive Forge
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Left-to-right mental calculation (Tiers 1–5) paired with your 00–99 PAO Builder, Names &amp; Faces Sprint, and Rule-of-Five Palace Decay Tracker.
            </p>
          </div>

          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setSubTab("math")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                subTab === "math"
                  ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400"
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Math Forge (Tiers 1–5)
            </button>
            <button
              type="button"
              onClick={() => setSubTab("memory")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                subTab === "memory"
                  ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400"
              }`}
            >
              <Brain className="h-3.5 w-3.5" />
              Memory Forge
            </button>
          </div>
        </header>

        {subTab === "math" ? (
          <MathForgePanel state={state} updateMentalism={updateMentalism} />
        ) : (
          <MemoryForgePanel state={state} updateMentalism={updateMentalism} />
        )}
      </div>
    </MentalismShell>
  );
}
