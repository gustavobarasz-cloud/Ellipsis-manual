"use client";
import React, { useEffect, useState } from "react";
import {
  Brain,
  Calendar,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Grid3x3,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  DAYS_OF_WEEK,
  MAGIC_SQUARE_BASE_34,
  generateCalendarAnchorProblem,
  generateDefensiveAuditProblem,
  generateMagicSquareChallenge,
  generatePao3DigitSquareProblem,
  generateStrategySelectorProblem,
  getMajorHint,
  verifyMagicSquare,
} from "../../lib/mentalismForge";
import {
  playCelebrationChord,
  playHitChime,
  playMissThud,
  speakMathText,
  stopMathSpeech,
} from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";

const LAB_DEFS = [
  { id: "strategy", title: "Strategy Selector", desc: "Pick the fastest weapon first, then solve", icon: Compass, banner: "/assets/mentalism/math/lab-strategy.jpg", moduleId: "MM03" },
  { id: "defensive", title: "Defensive Error-Catcher", desc: "3-gate audit: Mag · Last Digit · Mod-9", icon: ShieldCheck, banner: "/assets/mentalism/math/lab-defensive.jpg", moduleId: "MM05" },
  { id: "calendar-anchors", title: "Calendar Anchors", desc: "Month dates & Year Doomsday isolated", icon: Calendar, banner: "/assets/mentalism/math/lab-calendar-anchors.jpg", moduleId: "MM06" },
  { id: "magic-square", title: "4×4 Magic Square", desc: "Benjamin's any-sum stage stunt trainer", icon: Grid3x3, banner: "/assets/mentalism/math/lab-magic-square.jpg", moduleId: "MM07" },
  { id: "pao-3d-square", title: "3d Square × PAO", desc: "Park leading digits visually, add d²", icon: Brain, banner: "/assets/mentalism/math/lab-pao-3d-square.jpg", moduleId: "MM08" },
];

function MethodBtn({ labId, onOpenMethod }) {
  return (
    <button
      type="button"
      onClick={() => onOpenMethod?.(labId)}
      className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
    >
      <HelpCircle className="h-3.5 w-3.5" />
      Method
    </button>
  );
}

function PromptSpeakBtn({ text, label = "Read problem aloud" }) {
  return (
    <button
      type="button"
      onClick={() => speakMathText(text)}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 transition dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-500"
      aria-label={label}
      title={label}
    >
      <Volume2 className="h-3.5 w-3.5" />
    </button>
  );
}

function LabHeaderBanner({ lab, onOpenMethod, audioMode, onToggleAudio }) {
  const [imgErr, setImgErr] = useState(false);
  useEffect(() => setImgErr(false), [lab.banner]);
  const Icon = lab.icon;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-950 px-5 py-4 text-white dark:border-slate-800">
      {!imgErr && (
        <img
          src={lab.banner}
          alt={lab.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          onError={() => setImgErr(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-violet-950/55" />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/25 border border-violet-300/30 text-amber-300">
            <Icon className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-300">
              Practice Lab · {lab.moduleId}
            </div>
            <h3 className="text-base font-bold">{lab.title}</h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAudio}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
              audioMode
                ? "border-emerald-400/80 bg-emerald-500/25 text-emerald-100"
                : "border-white/20 bg-slate-900/60 text-slate-200 hover:border-emerald-400/60"
            }`}
            aria-label={audioMode ? "Turn off Spoken Audio" : "Turn on Spoken Audio"}
          >
            <Volume2 className="h-3.5 w-3.5" />
            Spoken Audio
          </button>
          <MethodBtn labId={lab.id} onOpenMethod={onOpenMethod} />
        </div>
      </div>
    </div>
  );
}

function StrategySelectorLab({ state, updateMentalism, onOpenMethod, audioMode, onToggleAudio }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [prob, setProb] = useState(() => generateStrategySelectorProblem());
  const [phase, setPhase] = useState("pick"); // pick | solve | done
  const [pickedStrat, setPickedStrat] = useState(null);
  const [stratCorrect, setStratCorrect] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [solveCorrect, setSolveCorrect] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (audioMode && prob?.prompt) {
      speakMathText(prob.prompt);
    }
  }, [audioMode, prob]);

  const loadNext = () => {
    setProb(generateStrategySelectorProblem());
    setPhase("pick");
    setPickedStrat(null);
    setStratCorrect(false);
    setInputVal("");
    setSolveCorrect(false);
  };

  const pickStrategy = (opt) => {
    const ok = opt === prob.correctStrategy;
    setPickedStrat(opt);
    setStratCorrect(ok);
    if (soundEnabled) {
      if (ok) playHitChime(3);
      else playMissThud();
    }
    setPhase("solve");
  };

  const submitSolve = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    const ok = inputVal.trim() === prob.answer;
    setSolveCorrect(ok);
    const bothOk = ok && stratCorrect;
    setStreak((s) => (bothOk ? s + 1 : 0));
    if (soundEnabled) {
      if (ok) playHitChime(bothOk ? 6 : 4);
      else playMissThud();
    }
    setPhase("done");
    awardMentalismProgress(updateMentalism, {
      xpGain: bothOk ? 35 : ok ? 20 : 5,
      questId: "math",
      patchState: (prev) => {
        const curBest = prev.mathCurriculum?.labBests?.strategy || { solved: 0, bestStreak: 0 };
        return {
          ...prev,
          mathCurriculum: {
            ...prev.mathCurriculum,
            labBests: {
              ...(prev.mathCurriculum?.labBests || {}),
              strategy: {
                solved: curBest.solved + (bothOk ? 1 : 0),
                bestStreak: Math.max(curBest.bestStreak, bothOk ? streak + 1 : streak),
              },
            },
          },
        };
      },
    });
  };

  const labDef = LAB_DEFS.find((l) => l.id === "strategy");
  return (
    <div className="space-y-4">
      <LabHeaderBanner
        lab={labDef}
        onOpenMethod={onOpenMethod}
        audioMode={audioMode}
        onToggleAudio={onToggleAudio}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between font-mono text-xs text-slate-500">
          <span>
            {phase === "pick"
              ? "Phase 1 · Pick the fastest mental weapon"
              : phase === "solve"
                ? `Phase 2 · Solve using ${prob.correctStrategy}`
                : "Result"}
          </span>
          <span className="tabular-nums font-bold text-violet-700 dark:text-violet-300">
            Perfect Streak: {streak}
          </span>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 py-8 px-12 text-center font-mono text-4xl font-bold tabular-nums text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
          <div className="absolute right-3 top-3">
            <PromptSpeakBtn text={prob.prompt} />
          </div>
          {prob.prompt}
        </div>

        {phase === "pick" && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {prob.strategyOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => pickStrategy(opt)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-xs sm:text-sm font-semibold text-slate-800 hover:border-violet-400 hover:bg-violet-50/50 transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-violet-500"
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {phase === "solve" && (
          <div className="space-y-4">
            <div
              className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                stratCorrect
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200"
                  : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
              }`}
            >
              {stratCorrect
                ? `Sharp eye! Best weapon: ${prob.correctStrategy}.`
                : `You picked "${pickedStrat}". Fastest weapon here is ${prob.correctStrategy}.`}
              <div className="mt-1 font-mono text-[11px] opacity-90">{prob.steps[0]}</div>
            </div>
            <form onSubmit={submitSolve} className="flex gap-2">
              <input
                autoFocus
                type="text"
                inputMode="numeric"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type exact product..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="submit"
                className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500"
              >
                Check
              </button>
            </form>
          </div>
        )}

        {phase === "done" && (
          <div className="space-y-3">
            <div
              className={`rounded-xl border p-4 space-y-1.5 ${
                solveCorrect
                  ? "border-emerald-300 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40"
                  : "border-rose-300 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/40"
              }`}
            >
              <div className="font-mono text-xs font-bold uppercase">
                {solveCorrect ? "Exact Product!" : `Missed — Answer: ${prob.answer}`}
                {" · "}
                Strategy: {stratCorrect ? "Hit" : prob.correctStrategy}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">{prob.explanation}</p>
            </div>
            <button
              type="button"
              onClick={loadNext}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Next Problem →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DefensiveAuditLab({ state, updateMentalism, onOpenMethod, audioMode, onToggleAudio }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [prob, setProb] = useState(() => generateDefensiveAuditProblem());
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (audioMode && prob?.prompt) {
      speakMathText(prob.prompt);
    }
  }, [audioMode, prob]);

  const submit = (opt) => {
    if (picked) return;
    const ok = opt === prob.verdict;
    setPicked(opt);
    setAttempts((a) => a + 1);
    if (ok) {
      setScore((s) => s + 1);
      if (soundEnabled) playHitChime(5);
    } else if (soundEnabled) {
      playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: ok ? 25 : 5,
      questId: "math",
      patchState: (prev) => {
        const cur = prev.mathCurriculum?.labBests?.defensive || { hits: 0 };
        return {
          ...prev,
          mathCurriculum: {
            ...prev.mathCurriculum,
            labBests: {
              ...(prev.mathCurriculum?.labBests || {}),
              defensive: { hits: cur.hits + (ok ? 1 : 0) },
            },
          },
        };
      },
    });
  };

  const next = () => {
    setProb(generateDefensiveAuditProblem());
    setPicked(null);
  };

  const labDef = LAB_DEFS.find((l) => l.id === "defensive");
  return (
    <div className="space-y-4">
      <LabHeaderBanner
        lab={labDef}
        onOpenMethod={onOpenMethod}
        audioMode={audioMode}
        onToggleAudio={onToggleAudio}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between font-mono text-xs text-slate-500">
          <span>Audit this claim using the 3 Defensive Gates</span>
          <span className="tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
            Score: {score} / {attempts}
          </span>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 py-8 px-12 text-center font-mono text-3xl sm:text-4xl font-bold tabular-nums text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
          <div className="absolute right-3 top-3">
            <PromptSpeakBtn text={prob.prompt} />
          </div>
          {prob.prompt}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {prob.options.map((opt) => {
            const selected = picked === opt;
            const right = opt === prob.verdict;
            let cls =
              "border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";
            if (picked && right) {
              cls = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200";
            } else if (picked && selected && !right) {
              cls = "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200";
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => submit(opt)}
                className={`rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="space-y-3">
            <div
              className={`rounded-xl border p-4 text-xs leading-relaxed ${
                picked === prob.verdict
                  ? "border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
              }`}
            >
              <strong>{picked === prob.verdict ? "Caught!" : `Verdict: ${prob.verdict}.`}</strong>{" "}
              {prob.explanation}
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Next Audit →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CalendarAnchorsLab({ state, updateMentalism, onOpenMethod, audioMode, onToggleAudio }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [focus, setFocus] = useState("mixed"); // month | year | mixed
  const [prob, setProb] = useState(() => generateCalendarAnchorProblem("mixed"));
  const [picked, setPicked] = useState(null);
  const [hits, setHits] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (audioMode && prob?.prompt) {
      speakMathText(prob.prompt);
    }
  }, [audioMode, prob]);

  const loadNew = (nextFocus = focus) => {
    setFocus(nextFocus);
    setProb(generateCalendarAnchorProblem(nextFocus));
    setPicked(null);
  };

  const submit = (opt) => {
    if (picked) return;
    const ok = String(opt) === String(prob.answer);
    setPicked(String(opt));
    setTotal((t) => t + 1);
    if (ok) {
      setHits((h) => h + 1);
      if (soundEnabled) playHitChime(4);
    } else if (soundEnabled) {
      playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: ok ? 20 : 5,
      questId: "math",
      patchState: (prev) => {
        const cur = prev.mathCurriculum?.labBests?.calendarAnchors || { hits: 0 };
        return {
          ...prev,
          mathCurriculum: {
            ...prev.mathCurriculum,
            labBests: {
              ...(prev.mathCurriculum?.labBests || {}),
              calendarAnchors: { hits: cur.hits + (ok ? 1 : 0) },
            },
          },
        };
      },
    });
  };

  useEffect(() => {
    if (picked || prob.mode !== "year") return undefined;
    const onKey = (e) => {
      if (/^[0-6]$/.test(e.key) && DAYS_OF_WEEK[Number(e.key)]) {
        e.preventDefault();
        submit(DAYS_OF_WEEK[Number(e.key)]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const labDef = LAB_DEFS.find((l) => l.id === "calendar-anchors");
  return (
    <div className="space-y-4">
      <LabHeaderBanner
        lab={labDef}
        onOpenMethod={onOpenMethod}
        audioMode={audioMode}
        onToggleAudio={onToggleAudio}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-950">
            {[
              { id: "mixed", label: "Mixed" },
              { id: "month", label: "Month Anchors" },
              { id: "year", label: "Year Doomsday" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => loadNew(item.id)}
                className={`rounded-lg px-3 py-1 font-mono text-[11px] font-bold ${
                  focus === item.id ? "bg-violet-600 text-white" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs tabular-nums font-bold text-violet-700 dark:text-violet-300">
            {hits} / {total}
          </span>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 py-8 px-12 text-center space-y-1 dark:border-slate-800 dark:bg-slate-950">
          <div className="absolute right-3 top-3">
            <PromptSpeakBtn text={prob.prompt} />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-violet-600 dark:text-violet-400">
            {prob.mode === "month" ? "Month Anchor Drill" : "Year Doomsday Drill (Keys 0–6)"}
          </div>
          <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
            {prob.prompt}
          </div>
        </div>

        <div className={`grid gap-2 ${prob.mode === "year" ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-4"}`}>
          {prob.options.map((opt, idx) => {
            const selected = picked === String(opt);
            const right = String(opt) === String(prob.answer);
            let cls =
              "border-slate-200 bg-white text-slate-800 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";
            if (picked && right) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200";
            else if (picked && selected && !right) cls = "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200";
            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(picked)}
                onClick={() => submit(opt)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition ${cls}`}
              >
                <span>{prob.mode === "month" ? `The ${opt}th` : opt}</span>
                {prob.mode === "year" && <kbd className="font-mono text-[10px] text-slate-400">{idx}</kbd>}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="space-y-3">
            <div
              className={`rounded-xl border p-4 text-xs leading-relaxed ${
                picked === String(prob.answer)
                  ? "border-emerald-300 bg-emerald-50/80 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
              }`}
            >
              <strong>{picked === String(prob.answer) ? "Correct!" : `Answer: ${prob.answer}.`}</strong>{" "}
              {prob.explanation}
            </div>
            <button
              type="button"
              onClick={() => loadNew(focus)}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Next Anchor →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MagicSquareBuilderLab({ state, updateMentalism, onOpenMethod, audioMode, onToggleAudio }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [challenge, setChallenge] = useState(() => generateMagicSquareChallenge(67));
  const [customTarget, setCustomTarget] = useState("67");
  const [qInput, setQInput] = useState("");
  const [q2Input, setQ2Input] = useState("");
  const [magicUnlocked, setMagicUnlocked] = useState(false);
  const [grid, setGrid] = useState(() => Array.from({ length: 4 }, () => ["", "", "", ""]));
  const [peekBase, setPeekBase] = useState(true);
  const [solved, setSolved] = useState(false);

  const check = verifyMagicSquare(grid, challenge.targetSum);
  const spokenTarget = `Build a 4 by 4 magic square summing to ${challenge.targetSum}`;

  useEffect(() => {
    if (audioMode) {
      speakMathText(spokenTarget);
    }
  }, [audioMode, spokenTarget]);

  const loadChallenge = (target = null) => {
    const next = generateMagicSquareChallenge(target);
    setChallenge(next);
    setCustomTarget(String(next.targetSum));
    setQInput("");
    setQ2Input("");
    setMagicUnlocked(false);
    setGrid(Array.from({ length: 4 }, () => ["", "", "", ""]));
    setSolved(false);
  };

  const verifyMagicPair = (e) => {
    e.preventDefault();
    const ok = Number(qInput) === challenge.magicA && Number(q2Input) === challenge.magicB;
    if (ok) {
      setMagicUnlocked(true);
      if (soundEnabled) playHitChime(4);
    } else if (soundEnabled) {
      playMissThud();
    }
  };

  const setCell = (r, c, val) => {
    const clean = val.replace(/[^0-9]/g, "");
    const nextGrid = grid.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? clean : cell))
    );
    setGrid(nextGrid);
    const res = verifyMagicSquare(nextGrid, challenge.targetSum);
    if (res.valid && !solved) {
      setSolved(true);
      if (soundEnabled) playCelebrationChord();
      awardMentalismProgress(updateMentalism, {
        xpGain: 100,
        questId: "math",
        patchState: (prev) => {
          const cur = prev.mathCurriculum?.labBests?.magicSquare || { cleared: 0 };
          return {
            ...prev,
            mathCurriculum: {
              ...prev.mathCurriculum,
              labBests: {
                ...(prev.mathCurriculum?.labBests || {}),
                magicSquare: { cleared: cur.cleared + 1 },
              },
            },
          };
        },
      });
    }
  };

  const autoFillHint = () => {
    setGrid(challenge.solution.map((row) => row.map((v) => String(v))));
    setSolved(true);
  };

  const labDef = LAB_DEFS.find((l) => l.id === "magic-square");
  return (
    <div className="space-y-4">
      <LabHeaderBanner
        lab={labDef}
        onOpenMethod={onOpenMethod}
        audioMode={audioMode}
        onToggleAudio={onToggleAudio}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-500">Target Sum (N):</span>
            <input
              type="number"
              min={34}
              max={120}
              value={customTarget}
              onChange={(e) => setCustomTarget(e.target.value)}
              className="w-20 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-sm font-bold dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="button"
              onClick={() => loadChallenge(Number(customTarget) || 67)}
              className="rounded-lg border border-violet-300 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800 dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200"
            >
              Set N
            </button>
            <button
              type="button"
              onClick={() => loadChallenge(null)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3 w-3" />
              Random
            </button>
            <PromptSpeakBtn text={spokenTarget} label="Read target sum aloud" />
          </div>
          <button
            type="button"
            onClick={() => setPeekBase((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
          >
            {peekBase ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {peekBase ? "Hide Base-34" : "Peek Base-34"}
          </button>
        </div>

        {/* Step 1: Compute q and q2 */}
        <form
          onSubmit={verifyMagicPair}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center gap-3 dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Step 1 · ({challenge.targetSum} − 34) ÷ 4:
          </div>
          <label className="inline-flex items-center gap-1.5 text-xs font-mono">
            q (1–12):
            <input
              type="text"
              inputMode="numeric"
              value={qInput}
              onChange={(e) => setQInput(e.target.value)}
              className="w-14 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-mono">
            q2 (13–16):
            <input
              type="text"
              inputMode="numeric"
              value={q2Input}
              onChange={(e) => setQ2Input(e.target.value)}
              className="w-14 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
          <button
            type="submit"
            className="rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            Check Magic Pair
          </button>
          {magicUnlocked && (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Locked (+{challenge.magicA} / +{challenge.magicB})
            </span>
          )}
        </form>

        {/* Step 2: 4×4 Interactive Grid + Optional Base-34 */}
        <div className={`grid gap-6 ${peekBase ? "lg:grid-cols-2" : "grid-cols-1 max-w-md mx-auto"}`}>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Your Square (Target: {challenge.targetSum})</span>
              <span>{check.passedGroups} / {check.totalGroups} groups hit</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {grid.map((row, r) =>
                row.map((val, c) => {
                  const baseVal = MAGIC_SQUARE_BASE_34[r][c];
                  const isBoosted = baseVal >= 13;
                  const exactMatch = Number(val) === challenge.solution[r][c] && val !== "";
                  return (
                    <input
                      key={`${r}-${c}`}
                      type="text"
                      inputMode="numeric"
                      value={val}
                      onChange={(e) => setCell(r, c, e.target.value)}
                      placeholder={peekBase ? `${baseVal}${isBoosted ? "*" : ""}` : "?"}
                      className={`h-14 w-full rounded-xl border text-center font-mono text-lg font-bold transition focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                        exactMatch
                          ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200"
                          : isBoosted && peekBase
                            ? "border-amber-300 bg-amber-50/40 text-slate-900 dark:border-amber-700/70 dark:bg-amber-950/20 dark:text-white"
                            : "border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      }`}
                    />
                  );
                })
              )}
            </div>
          </div>

          {peekBase && (
            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-500">
                Base-34 Eyeshot Card (Gold cells = 13–16 → add q2)
              </div>
              <div className="grid grid-cols-4 gap-2">
                {MAGIC_SQUARE_BASE_34.map((row, r) =>
                  row.map((baseVal, c) => {
                    const isBoosted = baseVal >= 13;
                    return (
                      <div
                        key={`b-${r}-${c}`}
                        className={`flex h-14 items-center justify-center rounded-xl border font-mono text-base font-bold ${
                          isBoosted
                            ? "border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-200"
                            : "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        {baseVal}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Live 16-Group Sum Verification Strip */}
        <div className="flex flex-wrap gap-1.5">
          {check.groups.map((g) => (
            <span
              key={g.label}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                g.ok
                  ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              }`}
            >
              {g.label}: {g.sum ?? "—"}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {solved ? (
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200">
              <Sparkles className="h-4 w-4" />
              All 16 pan-magic groups hit {challenge.targetSum}! (+100 XP)
            </div>
          ) : (
            <span className="text-[11px] text-slate-500">{challenge.explanation}</span>
          )}
          {!solved && (
            <button
              type="button"
              onClick={autoFillHint}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              Reveal Solution
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Pao3DigitSquareLab({ state, updateMentalism, onOpenMethod, audioMode, onToggleAudio }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const paoTable = state?.paoTable || {};
  const [prob, setProb] = useState(() => generatePao3DigitSquareProblem());
  const [step, setStep] = useState(1); // 1: baseProduct | 2: dSq | 3: final | 4: done
  const [inputVal, setInputVal] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [solvedCount, setSolvedCount] = useState(0);

  useEffect(() => {
    if (audioMode && prob?.a != null) {
      speakMathText(`Square ${prob.a}`);
    }
  }, [audioMode, prob]);

  const pairChunks = prob.parkDigits.match(/.{1,2}/g) || [prob.parkDigits];

  const nextProb = () => {
    setProb(generatePao3DigitSquareProblem());
    setStep(1);
    setInputVal("");
    setErrorMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = inputVal.replace(/,/g, "").trim();
    if (!clean) return;
    setErrorMsg("");
    if (step === 1) {
      if (Number(clean) === prob.baseProduct) {
        if (soundEnabled) playHitChime(3);
        setStep(2);
        setInputVal("");
      } else {
        if (soundEnabled) playMissThud();
        setErrorMsg(`Hint: ${prob.roundBase} × ${prob.other} = ${prob.roundBase / 100} × ${prob.other} × 100.`);
      }
      return;
    }
    if (step === 2) {
      if (Number(clean) === prob.dSq) {
        if (soundEnabled) playHitChime(5);
        setStep(3);
        setInputVal("");
      } else {
        if (soundEnabled) playMissThud();
        setErrorMsg(`Compute d² = ${prob.d}².`);
      }
      return;
    }
    if (step === 3) {
      if (clean === prob.answer) {
        if (soundEnabled) playCelebrationChord();
        setStep(4);
        setSolvedCount((c) => c + 1);
        awardMentalismProgress(updateMentalism, {
          xpGain: 65,
          questId: "math",
          patchState: (prev) => {
            const cur = prev.mathCurriculum?.labBests?.pao3dSquare || { solved: 0 };
            return {
              ...prev,
              mathCurriculum: {
                ...prev.mathCurriculum,
                labBests: {
                  ...(prev.mathCurriculum?.labBests || {}),
                  pao3dSquare: { solved: cur.solved + 1 },
                },
              },
            };
          },
        });
      } else {
        if (soundEnabled) playMissThud();
        setErrorMsg(`Recall parked ${prob.baseProduct.toLocaleString("en-US")} + ${prob.dSq}.`);
      }
    }
  };

  const labDef = LAB_DEFS.find((l) => l.id === "pao-3d-square");
  return (
    <div className="space-y-4">
      <LabHeaderBanner
        lab={labDef}
        onOpenMethod={onOpenMethod}
        audioMode={audioMode}
        onToggleAudio={onToggleAudio}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between font-mono text-xs text-slate-500">
          <span>Step {Math.min(step, 3)} / 3 · PAO-Parked 3-Digit Square</span>
          <span className="font-bold text-violet-700 dark:text-violet-300">Cleared: {solvedCount}</span>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-slate-50 py-8 text-center space-y-1 dark:border-slate-800 dark:bg-slate-950">
          <div className="absolute right-3 top-3">
            <PromptSpeakBtn text={`Square ${prob.a}`} />
          </div>
          <div className="font-mono text-5xl font-bold tabular-nums text-slate-950 dark:text-white">
            {prob.a}²
          </div>
          <div className="font-mono text-xs text-slate-500">
            Nearest hundred: {prob.roundBase} (d = {prob.d}) → pair ({prob.roundBase} × {prob.other}) + {prob.d}²
          </div>
        </div>

        {step >= 2 && step < 4 && (
          <div className="rounded-xl border border-violet-300 bg-violet-50/70 p-4 space-y-2.5 dark:border-violet-800 dark:bg-violet-950/40">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-800 dark:text-violet-300">
              Park "{prob.parkDigits}" Visually on Your Mental Screen (Thousands Chunk)
            </div>
            <div className="flex flex-wrap gap-2">
              {pairChunks.map((code, idx) => {
                const padded = code.padStart(2, "0").slice(-2);
                const saved = paoTable[padded];
                return (
                  <div
                    key={idx}
                    className="rounded-lg border border-violet-200 bg-white px-3 py-1.5 text-xs dark:border-violet-700 dark:bg-slate-950"
                  >
                    <span className="font-mono font-bold text-violet-700 dark:text-violet-300">{code}</span>
                    <span className="ml-2 text-slate-600 dark:text-slate-300">
                      {saved?.person ? `${saved.person} (${saved.object || "PAO"})` : `Major: ${getMajorHint(padded)}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {step < 4 ? (
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {step === 1
                ? `Step 1: Compute base product ${prob.roundBase} × ${prob.other}`
                : step === 2
                  ? `Step 2: Ignore the parked image — compute d² (${prob.d}²)`
                  : `Step 3: Retrieve your parked image (${prob.parkDigits}00) + ${prob.dSq} = final square`}
            </div>
            <div className="flex gap-2">
              <input
                autoFocus
                type="text"
                inputMode="numeric"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={
                  step === 1 ? "e.g. 98400" : step === 2 ? `e.g. ${prob.dSq}` : "Full 5–6 digit square..."
                }
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="submit"
                className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-500"
              >
                {step === 3 ? "Combine" : "Lock"}
              </button>
            </div>
            {errorMsg && <p className="text-xs font-medium text-amber-700 dark:text-amber-400">{errorMsg}</p>}
          </form>
        ) : (
          <div className="space-y-3 text-center">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-950/40">
              <div className="font-mono text-xs font-bold uppercase text-emerald-800 dark:text-emerald-300">
                Exact 3-Digit Square! (+65 XP)
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-950 dark:text-white">
                {prob.a}² = {Number(prob.answer).toLocaleString("en-US")}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{prob.explanation}</p>
            </div>
            <button
              type="button"
              onClick={nextProb}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <Play className="h-3.5 w-3.5" />
              Next 3-Digit Square
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MathPracticeLabsPanel({
  state,
  updateMentalism,
  initialLab = "strategy",
  onOpenMethod,
}) {
  const validIds = LAB_DEFS.map((l) => l.id);
  const [activeLab, setActiveLab] = useState(
    validIds.includes(initialLab) ? initialLab : "strategy"
  );
  const [audioMode, setAudioMode] = useState(false);

  useEffect(() => {
    if (validIds.includes(initialLab)) setActiveLab(initialLab);
  }, [initialLab]);

  useEffect(() => {
    stopMathSpeech();
  }, [activeLab]);

  useEffect(() => () => stopMathSpeech(), []);

  const toggleAudio = () => {
    setAudioMode((v) => {
      if (v) stopMathSpeech();
      return !v;
    });
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {LAB_DEFS.map((lab) => {
          const Icon = lab.icon;
          const active = activeLab === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                active
                  ? "border-violet-500 bg-violet-50/90 shadow-sm dark:border-violet-400 dark:bg-violet-950/45"
                  : "border-slate-200 bg-white hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <span className="font-mono text-[9px] font-bold text-slate-400">{lab.moduleId}</span>
              </div>
              <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">{lab.title}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                {lab.desc}
              </div>
            </button>
          );
        })}
      </div>

      {activeLab === "strategy" && (
        <StrategySelectorLab
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={onOpenMethod}
          audioMode={audioMode}
          onToggleAudio={toggleAudio}
        />
      )}
      {activeLab === "defensive" && (
        <DefensiveAuditLab
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={onOpenMethod}
          audioMode={audioMode}
          onToggleAudio={toggleAudio}
        />
      )}
      {activeLab === "calendar-anchors" && (
        <CalendarAnchorsLab
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={onOpenMethod}
          audioMode={audioMode}
          onToggleAudio={toggleAudio}
        />
      )}
      {activeLab === "magic-square" && (
        <MagicSquareBuilderLab
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={onOpenMethod}
          audioMode={audioMode}
          onToggleAudio={toggleAudio}
        />
      )}
      {activeLab === "pao-3d-square" && (
        <Pao3DigitSquareLab
          state={state}
          updateMentalism={updateMentalism}
          onOpenMethod={onOpenMethod}
          audioMode={audioMode}
          onToggleAudio={toggleAudio}
        />
      )}
    </div>
  );
}
