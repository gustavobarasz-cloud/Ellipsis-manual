"use client";
import React, { useState } from "react";
import { Brain, CheckCircle2, Link2, Play, RotateCcw } from "lucide-react";
import { generateSpeedNumbers, generateTierProblem, getMajorHint } from "../../lib/mentalismForge";
import { playCelebrationChord, playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";

export default function PaoMathBridgePanel({ state, updateMentalism }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const paoTable = state?.paoTable || {};
  const best = state?.paoBridgeBest || { maxDigits: 0, perfectRuns: 0 };

  const [digitsLen, setDigitsLen] = useState(6); // 4 | 6
  const [showHint, setShowHint] = useState(true);
  const [phase, setPhase] = useState("setup"); // setup | park | math | recall | result

  const [targetDigits, setTargetDigits] = useState("");
  const [mathDeck, setMathDeck] = useState([]);
  const [mathIdx, setMathIdx] = useState(0);
  const [mathInput, setMathInput] = useState("");
  const [mathCorrect, setMathCorrect] = useState(0);
  const [recalledDigits, setRecalledDigits] = useState("");
  const [digitsExact, setDigitsExact] = useState(false);

  const startBridge = () => {
    const digits = generateSpeedNumbers(digitsLen);
    const interferenceCount = digitsLen === 6 ? 4 : 3;
    const deck = Array.from({ length: interferenceCount }, (_, i) =>
      generateTierProblem(i % 2 === 0 ? 1 : 2)
    );
    setTargetDigits(digits);
    setMathDeck(deck);
    setMathIdx(0);
    setMathInput("");
    setMathCorrect(0);
    setRecalledDigits("");
    setDigitsExact(false);
    setPhase("park");
  };

  const submitMath = (e) => {
    e.preventDefault();
    const cur = mathDeck[mathIdx];
    if (!cur || !mathInput.trim()) return;
    const ok = mathInput.trim() === cur.answer;
    if (ok) {
      setMathCorrect((c) => c + 1);
      if (soundEnabled) playHitChime(Math.min(6, mathIdx + 2));
    } else if (soundEnabled) {
      playMissThud();
    }
    setMathInput("");
    if (mathIdx + 1 < mathDeck.length) {
      setMathIdx((i) => i + 1);
    } else {
      setPhase("recall");
    }
  };

  const submitRecall = (e) => {
    e.preventDefault();
    const clean = recalledDigits.replace(/\D/g, "");
    const exact = clean === targetDigits;
    setDigitsExact(exact);
    if (soundEnabled) {
      if (exact) playCelebrationChord();
      else playMissThud();
    }

    const perfect = exact && mathCorrect === mathDeck.length;
    awardMentalismProgress(updateMentalism, {
      xpGain: (exact ? 80 : 15) + mathCorrect * 15 + (perfect ? 60 : 0),
      questId: "transfer",
      patchState: (prev) => ({
        ...prev,
        paoBridgeBest: {
          maxDigits: exact
            ? Math.max(prev.paoBridgeBest?.maxDigits || 0, digitsLen)
            : prev.paoBridgeBest?.maxDigits || 0,
          perfectRuns:
            (prev.paoBridgeBest?.perfectRuns || 0) + (perfect ? 1 : 0),
        },
      }),
    });
    setPhase("result");
  };

  const pairChunks = targetDigits.match(/.{1,2}/g) || [];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/50 p-6 sm:p-8 shadow-sm dark:border-violet-900/60 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20">
        {phase === "setup" && (
          <div className="mx-auto max-w-xl space-y-5 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3 py-1 font-mono text-[11px] font-bold text-violet-800 dark:border-violet-800 dark:bg-slate-950 dark:text-violet-300">
              <Link2 className="h-3.5 w-3.5" />
              Cross-Lab Bridge · Arthur Benjamin × Method of Loci
            </div>
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
              PAO-Parked Working Memory Bridge
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Encode a 4- or 6-digit number as a single PAO image (or Major System word) on your Mental Screen, complete rapid math interference to flush phonological memory, then decode the parked number back cleanly.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-950">
                {[4, 6].map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setDigitsLen(len)}
                    className={`rounded-lg px-3 py-1.5 font-mono font-bold ${
                      digitsLen === len
                        ? "bg-violet-600 text-white"
                        : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {len}-Digit {len === 6 ? "(Full PAO)" : "(Warm-Up)"}
                  </button>
                ))}
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showHint}
                  onChange={(e) => setShowHint(e.target.checked)}
                  className="rounded text-violet-600"
                />
                Show PAO / Major Hints
              </label>
            </div>
            {best.maxDigits > 0 && (
              <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                Record: {best.maxDigits}-digit recall · {best.perfectRuns} perfect bridge run(s)
              </div>
            )}
            <button
              type="button"
              onClick={startBridge}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 shadow-sm"
            >
              <Play className="h-4 w-4" />
              Start Bridge Trial
            </button>
          </div>
        )}

        {phase === "park" && (
          <div className="mx-auto max-w-xl space-y-5 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-violet-700 dark:text-violet-400">
              Step 1 · Park These Digits in One Kinetic Scene
            </div>
            <div className="rounded-2xl border border-violet-300 bg-white py-7 font-mono text-4xl sm:text-5xl font-bold tracking-[0.25em] tabular-nums text-slate-950 dark:border-violet-700 dark:bg-slate-950 dark:text-white">
              {pairChunks.join(" ")}
            </div>
            {showHint && (
              <div className="grid gap-2 sm:grid-cols-3 text-xs">
                {pairChunks.map((code, idx) => {
                  const role = idx === 0 ? "Person" : idx === 1 ? "Action" : "Object";
                  const saved = paoTable[code];
                  const val =
                    idx === 0 ? saved?.person : idx === 1 ? saved?.action : saved?.object;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="font-mono text-[10px] font-bold text-violet-700 dark:text-violet-400">
                        {code} · {role}
                      </div>
                      <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                        {val || `Major: ${getMajorHint(code)}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <button
              type="button"
              onClick={() => setPhase("math")}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Parked on Mental Screen — Start Math Interference →
            </button>
          </div>
        )}

        {phase === "math" && mathDeck[mathIdx] && (
          <form onSubmit={submitMath} className="mx-auto max-w-lg space-y-5 text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Step 2 · Math Interference {mathIdx + 1} / {mathDeck.length}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white py-9 font-mono text-4xl font-bold tabular-nums text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
              {mathDeck[mathIdx].prompt}
            </div>
            <div className="flex gap-2">
              <input
                autoFocus
                type="text"
                inputMode="numeric"
                value={mathInput}
                onChange={(e) => setMathInput(e.target.value)}
                placeholder="Answer + Enter..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="submit"
                className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
              >
                Next
              </button>
            </div>
          </form>
        )}

        {phase === "recall" && (
          <form onSubmit={submitRecall} className="mx-auto max-w-lg space-y-5 text-center">
            <Brain className="mx-auto h-8 w-8 text-violet-600 dark:text-violet-400" />
            <div className="font-mono text-xs uppercase tracking-widest text-violet-700 dark:text-violet-400">
              Step 3 · Decode Your Parked Scene
            </div>
            <input
              autoFocus
              type="text"
              inputMode="numeric"
              value={recalledDigits}
              onChange={(e) => setRecalledDigits(e.target.value)}
              placeholder={`Enter all ${digitsLen} parked digits...`}
              className="w-full rounded-xl border border-violet-300 bg-white px-4 py-3 text-center font-mono text-2xl font-bold tracking-[0.25em] dark:border-violet-700 dark:bg-slate-950"
            />
            <button
              type="submit"
              disabled={!recalledDigits.trim()}
              className="w-full rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              Decode &amp; Verify
            </button>
          </form>
        )}

        {phase === "result" && (
          <div className="mx-auto max-w-lg space-y-4 text-center">
            <CheckCircle2
              className={`mx-auto h-10 w-10 ${
                digitsExact ? "text-emerald-500" : "text-amber-500"
              }`}
            />
            <h3 className="text-xl font-bold text-slate-950 dark:text-white">
              {digitsExact ? "Parked Number Preserved!" : "Partial Interference Drift"}
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] uppercase text-slate-500">Parked Digits</div>
                <div className="mt-1 font-mono text-lg font-bold tracking-widest">
                  {targetDigits}
                </div>
                <div className="text-[11px] text-slate-500">
                  You typed: {recalledDigits || "—"}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] uppercase text-slate-500">Math Interference</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                  {mathCorrect} / {mathDeck.length}
                </div>
                <div className="text-[11px] text-slate-500">Solved mid-hold</div>
              </div>
            </div>
            <button
              type="button"
              onClick={startBridge}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Run Another Bridge
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
