"use client";
import React, { useEffect, useState } from "react";
import { Heart, RotateCcw, ShieldAlert, Skull, Swords, Trophy } from "lucide-react";
import { BOSS_ENCOUNTERS } from "../../lib/mentalismGame";
import { generateBossDeck } from "../../lib/mentalismForge";
import { playCelebrationChord, playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";

const ACCENT_RING = {
  amber: "from-amber-900/90 via-slate-900 to-amber-950/90 border-amber-500/50",
  violet: "from-violet-900/90 via-slate-900 to-indigo-950/90 border-violet-500/50",
  emerald: "from-emerald-900/90 via-slate-900 to-teal-950/90 border-emerald-500/50",
};

function BossCard({ boss, cleared, onStart }) {
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setImgErr(false);
  }, [boss.backdropPath]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div
        className={`relative h-40 overflow-hidden border-b bg-gradient-to-br ${ACCENT_RING[boss.accent] || ACCENT_RING.violet}`}
      >
        {!imgErr && (
          <img
            src={boss.backdropPath}
            alt={boss.title}
            className="h-full w-full object-cover opacity-75"
            onError={() => setImgErr(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300">
              +{boss.xpReward} XP · {boss.hearts} Shields
            </div>
            <h3 className="text-base font-bold text-white">{boss.title}</h3>
          </div>
          {cleared && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
              <Trophy className="h-3 w-3" />
              Cleared
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {boss.subtitle}
        </p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-mono text-[10px] text-slate-400">{boss.stages}</span>
          <button
            type="button"
            onClick={() => onStart(boss)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <Swords className="h-3.5 w-3.5" />
            {cleared ? "Rematch" : "Challenge"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BossGauntletPanel({ state, updateMentalism }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const bossClears = state?.bossClears || {};

  const [activeBoss, setActiveBoss] = useState(null);
  const [deck, setDeck] = useState([]);
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [inputVal, setInputVal] = useState("");
  const [cueChoice, setCueChoice] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [outcome, setOutcome] = useState(null); // victory | defeat
  const [activeBackdropErr, setActiveBackdropErr] = useState(false);

  useEffect(() => {
    setActiveBackdropErr(false);
  }, [activeBoss?.backdropPath]);

  const startBoss = (boss) => {
    setActiveBoss(boss);
    setDeck(generateBossDeck(boss.id));
    setIdx(0);
    setHearts(boss.hearts || 3);
    setInputVal("");
    setCueChoice(null);
    setFeedback(null);
    setOutcome(null);
  };

  const cur = deck[idx] || null;
  const bossHpPct = deck.length > 0 ? Math.max(0, Math.round(((deck.length - idx) / deck.length) * 100)) : 100;

  const submitAnswer = (ans, pickedCue = cueChoice) => {
    if (!cur || feedback || outcome) return;
    const clean = String(ans || "").trim();
    let ok = false;
    if (cur.kind === "choice") {
      ok = clean.toLowerCase() === cur.answer.toLowerCase();
    } else if (cur.kind === "dual") {
      ok = clean === cur.answer && pickedCue === cur.cueAnswer;
    } else {
      ok = clean === cur.answer;
    }

    const nextHearts = ok ? hearts : hearts - 1;
    if (soundEnabled) {
      if (ok) playHitChime(Math.min(7, idx + 2));
      else playMissThud();
    }
    setHearts(nextHearts);
    setFeedback({ ok, expected: cur.answer, cueExpected: cur.cueAnswer, explanation: cur.explanation });

    if (nextHearts <= 0) {
      setOutcome("defeat");
    } else if (idx + 1 >= deck.length) {
      setOutcome("victory");
      if (soundEnabled) playCelebrationChord();
      awardMentalismProgress(updateMentalism, {
        xpGain: activeBoss.xpReward,
        questId: "transfer",
        patchState: (prev) => ({
          ...prev,
          bossClears: {
            ...prev.bossClears,
            [activeBoss.id]: {
              bestHearts: Math.max(
                prev.bossClears?.[activeBoss.id]?.bestHearts || 0,
                nextHearts
              ),
              clearedAt: new Date().toISOString(),
            },
          },
        }),
      });
    }
  };

  const nextStage = () => {
    setIdx((i) => i + 1);
    setInputVal("");
    setCueChoice(null);
    setFeedback(null);
  };

  if (!activeBoss) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Swords className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Boss Gauntlet — 3-Shield Multi-Discipline Trials
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Clear all 9 consecutive stages with at least 1 shield standing to unlock the Gauntlet Sovereign seal and massive XP bonuses.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {BOSS_ENCOUNTERS.map((boss) => (
            <BossCard
              key={boss.id}
              boss={boss}
              cleared={Boolean(bossClears[boss.id])}
              onStart={startBoss}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="relative overflow-hidden border-b border-slate-200 bg-slate-950 px-5 py-4 text-white dark:border-slate-800">
        {!activeBackdropErr && activeBoss.backdropPath && (
          <img
            src={activeBoss.backdropPath}
            alt={activeBoss.title}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            onError={() => setActiveBackdropErr(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/85" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              Boss Encounter · Stage {Math.min(idx + 1, deck.length)} / {deck.length}
            </div>
            <h2 className="text-lg font-bold">{activeBoss.title}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1" aria-label={`${hearts} shields left`}>
              {Array.from({ length: activeBoss.hearts }).map((_, i) => (
                <Heart
                  key={i}
                  className={`h-5 w-5 ${
                    i < hearts ? "fill-rose-500 text-rose-500" : "text-slate-700"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveBoss(null)}
              className="rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:bg-slate-800"
            >
              Retreat
            </button>
          </div>
        </div>
      </div>

      {/* Boss HP bar */}
      <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-violet-600 transition-all duration-300"
          style={{ width: `${outcome === "victory" ? 0 : bossHpPct}%` }}
        />
      </div>

      <div className="p-6 sm:p-8">
        {outcome === "victory" && (
          <div className="mx-auto max-w-md space-y-4 text-center">
            <Trophy className="mx-auto h-12 w-12 text-amber-500" />
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
              Boss Defeated!
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You conquered <strong>{activeBoss.title}</strong> with {hearts} shield(s) remaining and earned <strong>+{activeBoss.xpReward} XP</strong>.
            </p>
            <button
              type="button"
              onClick={() => setActiveBoss(null)}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white"
            >
              Return to Gauntlet
            </button>
          </div>
        )}

        {outcome === "defeat" && (
          <div className="mx-auto max-w-md space-y-4 text-center">
            <Skull className="mx-auto h-12 w-12 text-rose-500" />
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">
              Shields Shattered
            </h3>
            <p className="text-xs text-slate-500">{feedback?.explanation}</p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => startBoss(activeBoss)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry Boss
              </button>
              <button
                type="button"
                onClick={() => setActiveBoss(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold dark:border-slate-700"
              >
                Exit
              </button>
            </div>
          </div>
        )}

        {!outcome && cur && (
          <div className="mx-auto max-w-xl space-y-5">
            {cur.kind === "dual" && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2 dark:border-indigo-800 dark:bg-indigo-950/35">
                <p className="text-xs font-medium text-slate-900 dark:text-white">{cur.cuePrompt}</p>
                <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">{cur.cueQuestion}</div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {cur.cueOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setCueChoice(opt)}
                      className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold ${
                        cueChoice === opt
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-indigo-200 bg-white dark:border-indigo-800 dark:bg-slate-900"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-slate-50 py-10 text-center font-mono text-3xl sm:text-4xl font-bold tabular-nums text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
              {cur.prompt}
            </div>

            {cur.kind === "choice" ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {cur.options.map((day) => (
                  <button
                    key={day}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => submitAnswer(day)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900"
                  >
                    {day}
                  </button>
                ))}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (feedback) nextStage();
                  else if (inputVal.trim() && (cur.kind !== "dual" || cueChoice)) {
                    submitAnswer(inputVal);
                  }
                }}
                className="flex gap-2"
              >
                <input
                  autoFocus
                  type="text"
                  disabled={Boolean(feedback)}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Strike answer + Enter..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg font-bold dark:border-slate-700 dark:bg-slate-950"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  {feedback ? "Next Stage →" : "Strike"}
                </button>
              </form>
            )}

            {feedback && (
              <div
                className={`rounded-xl border p-4 text-xs ${
                  feedback.ok
                    ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/35"
                    : "border-rose-300 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/35"
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono font-bold uppercase">
                  {!feedback.ok && <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />}
                  {feedback.ok ? "Direct Hit!" : `Shield Cracked — Expected: ${feedback.expected}`}
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{feedback.explanation}</p>
                {cur.kind === "choice" && (
                  <button
                    type="button"
                    onClick={nextStage}
                    className="mt-2 rounded-lg bg-slate-900 px-4 py-1.5 font-semibold text-white dark:bg-violet-600"
                  >
                    Next Stage →
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
