"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CloudFog,
  Compass,
  Eye,
  Shuffle,
  Sparkles,
} from "lucide-react";
import mentalismData from "../../data/mentalism.json";
import {
  FSRS_RATINGS,
  formatIntervalLabel,
  getDueLociQueue,
  getRoomRetrievabilitySummary,
  reviewLocusFSRS,
} from "../../lib/mentalismFSRS";
import { playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";

const MODULE_IDS = [
  "CM00", "CM01", "CM02", "CM03", "CM04", "CM05",
  "CM06", "CM07", "CM08", "CM09", "CM10", "CM11", "CM12",
];

const FSRS_BTN_TONE = {
  rose: "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200",
  amber: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200",
  teal: "border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200",
  emerald: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200",
};

function buildAllLoci() {
  const out = [];
  for (const modId of MODULE_IDS) {
    const mod = mentalismData.modules[modId];
    if (!mod) continue;
    (mod.hotspots || []).forEach((spot, idx) => {
      out.push({
        ...spot,
        moduleId: modId,
        roomName: mod.roomName,
        stageBg: mod.stageAssets?.bg || mod.stageBg,
        locusNumber: idx + 1,
      });
    });
  }
  return out;
}

export default function GrandPalaceTourPanel({ state, updateMentalism }) {
  const [mode, setMode] = useState("queue"); // queue | forward | reverse | blitz
  const [cursor, setCursor] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [typedRecall, setTypedRecall] = useState("");
  const [lastMsg, setLastMsg] = useState("");

  // Random-Access Blitz state
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzDeck, setBlitzDeck] = useState([]);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzPicked, setBlitzPicked] = useState(null);

  const fsrsLoci = state?.fsrsLoci || {};
  const anchors = state?.anchors || {};
  const soundEnabled = state?.game?.soundEnabled !== false;

  const allLoci = useMemo(() => buildAllLoci(), []);
  const dueData = useMemo(
    () => getDueLociQueue(allLoci, fsrsLoci),
    [allLoci, fsrsLoci]
  );

  const activeList = useMemo(() => {
    if (mode === "queue") return dueData.queue;
    if (mode === "reverse") return [...allLoci].reverse();
    return allLoci;
  }, [mode, dueData.queue, allLoci]);

  const activeLocus = activeList[Math.min(cursor, Math.max(0, activeList.length - 1))] || null;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setCursor(0);
    setRevealed(false);
    setTypedRecall("");
    setLastMsg("");
    if (nextMode === "blitz") {
      const shuffled = [...allLoci].sort(() => Math.random() - 0.5).slice(0, 10);
      const deck = shuffled.map((target) => {
        const distractors = allLoci
          .filter((l) => l.id !== target.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3);
        const options = [target, ...distractors].sort(() => Math.random() - 0.5);
        return { target, options };
      });
      setBlitzDeck(deck);
      setBlitzIdx(0);
      setBlitzScore(0);
      setBlitzPicked(null);
    }
  };

  const handleGrade = (rating) => {
    if (!activeLocus) return;
    const nextMem = reviewLocusFSRS(fsrsLoci[activeLocus.id], rating);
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
        fsrsLoci: { ...prev.fsrsLoci, [activeLocus.id]: nextMem },
        recalledLoci: { ...prev.recalledLoci, [activeLocus.id]: rating >= 2 },
      }),
    });

    setLastMsg(`${activeLocus.id} → next in ${formatIntervalLabel(nextMem.stabilityDays)} (+${xp} XP)`);
    setRevealed(false);
    setTypedRecall("");
    if (mode !== "queue" && cursor + 1 < activeList.length) {
      setCursor((c) => c + 1);
    }
  };

  const activeBlitz = blitzDeck[blitzIdx] || null;
  const pickBlitzOption = (opt) => {
    if (blitzPicked || !activeBlitz) return;
    setBlitzPicked(opt.id);
    const ok = opt.id === activeBlitz.target.id;
    if (ok) {
      setBlitzScore((s) => s + 1);
      if (soundEnabled) playHitChime(Math.min(6, blitzScore + 1));
    } else if (soundEnabled) {
      playMissThud();
    }
  };

  const nextBlitz = () => {
    if (blitzIdx + 1 < blitzDeck.length) {
      setBlitzIdx((i) => i + 1);
      setBlitzPicked(null);
    } else {
      awardMentalismProgress(updateMentalism, {
        xpGain: blitzScore * 20 + 40,
        questId: "palace",
      });
      setBlitzIdx(blitzDeck.length);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "queue", label: `Due FSRS Queue (${dueData.dueTodayCount})`, icon: CloudFog },
            { id: "forward", label: "Walk Forward (1→52)", icon: ArrowRight },
            { id: "reverse", label: "Walk Reverse (52→1)", icon: ArrowLeft },
            { id: "blitz", label: "Random-Access Blitz", icon: Shuffle },
          ].map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => switchMode(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="font-mono text-xs text-slate-500 tabular-nums">
          Avg Retention: <strong>{dueData.avgRetrievabilityPct}%</strong> ({dueData.reviewedCount}/52 graded)
        </div>
      </div>

      {/* Queue / Forward / Reverse Stage */}
      {mode !== "blitz" && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {!activeLocus ? (
            <div className="p-10 text-center space-y-2">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                All 52 Loci Are Fresh!
              </h3>
              <p className="text-xs text-slate-500">
                Try a Forward Walk, Reverse Walk, or Random-Access Blitz to test speed.
              </p>
            </div>
          ) : (
            <>
              <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-slate-900">
                <img
                  src={activeLocus.stageBg}
                  alt={activeLocus.roomName}
                  className="h-full w-full object-cover brightness-[0.42] saturate-50 blur-[1px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-violet-950/35 to-slate-950/60" />
                <div
                  style={{ left: `${activeLocus.xPct}%`, top: `${activeLocus.yPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border-2 border-violet-300 bg-violet-600 px-3 py-1.5 font-mono text-xs font-bold text-white ring-8 ring-violet-400/25 shadow-xl"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeLocus.id}
                </div>
                <div className="absolute top-3 left-3 rounded-lg bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                  {activeLocus.moduleId} · {activeLocus.roomName}
                </div>
                <div className="absolute top-3 right-3 rounded-lg bg-black/65 px-2.5 py-1 font-mono text-[11px] tabular-nums text-violet-200 backdrop-blur-sm">
                  {cursor + 1} / {activeList.length}
                </div>
              </div>

              <div className="p-5 space-y-4">
                {lastMsg && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                    {lastMsg}
                  </div>
                )}

                {!revealed ? (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-400 font-mono">
                      Anchor Landmark: {activeLocus.visualAnchor}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      What concept &amp; rule lives at {activeLocus.id}?
                    </h3>
                    {anchors[activeLocus.id] && (
                      <p className="text-xs italic text-slate-500">
                        Rapscallion hint: “{anchors[activeLocus.id]}”
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        value={typedRecall}
                        onChange={(e) => setTypedRecall(e.target.value)}
                        placeholder="Type from memory (optional)..."
                        className="flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Reveal Concept
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="font-mono text-[10px] font-bold uppercase text-violet-700 dark:text-violet-400">
                        {activeLocus.id} · {activeLocus.visualAnchor}
                      </div>
                      <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                        {activeLocus.conceptLabel}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {activeLocus.mnemonicCue}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                      {FSRS_RATINGS.map((r) => (
                        <button
                          key={r.rating}
                          type="button"
                          onClick={() => handleGrade(r.rating)}
                          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${FSRS_BTN_TONE[r.tone]}`}
                        >
                          {r.label}{" "}
                          <span className="ml-1 font-mono text-[9px] opacity-75">
                            {r.hint}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {mode !== "queue" && (
                  <div className="flex justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      disabled={cursor === 0}
                      onClick={() => {
                        setCursor((c) => Math.max(0, c - 1));
                        setRevealed(false);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                    >
                      ← Previous Locus
                    </button>
                    <button
                      type="button"
                      disabled={cursor + 1 >= activeList.length}
                      onClick={() => {
                        setCursor((c) => Math.min(activeList.length - 1, c + 1));
                        setRevealed(false);
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                    >
                      Next Locus →
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Random-Access Blitz */}
      {mode === "blitz" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
          {activeBlitz ? (
            <>
              <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                <span>Random-Access {blitzIdx + 1} / {blitzDeck.length}</span>
                <span>Score: {blitzScore}</span>
              </div>
              <div className="text-center space-y-2 py-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-violet-700 dark:text-violet-400">
                  Which room &amp; locus houses this concept?
                </div>
                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  {activeBlitz.target.conceptLabel}
                </h3>
                <p className="mx-auto max-w-xl text-xs text-slate-500">
                  {activeBlitz.target.mnemonicCue}
                </p>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {activeBlitz.options.map((opt) => {
                  const isPicked = blitzPicked === opt.id;
                  const isRight = opt.id === activeBlitz.target.id;
                  const cls = !blitzPicked
                    ? "border-slate-200 bg-slate-50 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950"
                    : isRight
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                      : isPicked
                        ? "border-rose-500 bg-rose-50 dark:bg-rose-950/40"
                        : "border-slate-200 opacity-50 dark:border-slate-800";
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => pickBlitzOption(opt)}
                      className={`rounded-xl border p-3.5 text-left transition ${cls}`}
                    >
                      <div className="font-mono text-xs font-bold text-violet-700 dark:text-violet-400">
                        {opt.id}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {opt.roomName}
                      </div>
                      <div className="text-xs text-slate-500">{opt.visualAnchor}</div>
                    </button>
                  );
                })}
              </div>
              {blitzPicked && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={nextBlitz}
                    className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
                  >
                    {blitzIdx + 1 < blitzDeck.length ? "Next Jump →" : "Finish Blitz"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-6 text-center space-y-3">
              <div className="font-mono text-4xl font-bold text-violet-700 dark:text-violet-300">
                {blitzScore} / {blitzDeck.length}
              </div>
              <p className="text-xs text-slate-500">Random-Access Blitz complete! XP awarded.</p>
              <button
                type="button"
                onClick={() => switchMode("blitz")}
                className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
              >
                Run Another 10-Jump Blitz
              </button>
            </div>
          )}
        </div>
      )}

      {/* 13-Room Heat Grid */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Compass className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          52-Locus Grand Palace Map
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULE_IDS.map((modId) => {
            const mod = mentalismData.modules[modId];
            const sum = getRoomRetrievabilitySummary(mod.hotspots || [], fsrsLoci);
            const ring =
              sum.status === "strong"
                ? "border-emerald-300 bg-emerald-50/50 dark:border-emerald-700/60 dark:bg-emerald-950/20"
                : sum.status === "overdue"
                  ? "border-amber-300 bg-amber-50/50 dark:border-amber-700/60 dark:bg-amber-950/20"
                  : sum.status === "fading"
                    ? "border-violet-300 bg-violet-50/50 dark:border-violet-700/60 dark:bg-violet-950/20"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";
            return (
              <Link
                key={modId}
                href={`/mentalism?module=${modId}&fog=1`}
                className={`rounded-xl border p-3 transition hover:shadow-sm ${ring}`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-bold text-violet-700 dark:text-violet-400">{modId}</span>
                  <span className="tabular-nums text-slate-500">
                    {sum.reviewedCount}/{sum.totalCount} · {sum.avgRetrievabilityPct}%
                  </span>
                </div>
                <div className="mt-1 truncate text-xs font-semibold text-slate-900 dark:text-white">
                  {mod.roomName}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
