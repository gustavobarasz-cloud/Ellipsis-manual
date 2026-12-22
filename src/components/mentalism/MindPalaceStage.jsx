"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CloudFog,
  Compass,
  Eye,
  HelpCircle,
  MapPin,
  RotateCcw,
  Route,
  Sparkles,
} from "lucide-react";
import {
  FSRS_RATINGS,
  computeRetrievability,
  formatIntervalLabel,
  reviewLocusFSRS,
} from "../../lib/mentalismFSRS";
import { playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";
import { RichInline } from "../shared/RichMarkdown";

function IsometricStageFallback({ roomName }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-violet-50 to-indigo-100 dark:from-slate-900 dark:via-violet-950/60 dark:to-slate-950">
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full opacity-60"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wing3Floor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#312e81" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <polygon points="320,85 520,185 320,285 120,185" fill="url(#wing3Floor)" stroke="#7c3aed" strokeOpacity="0.35" strokeWidth="2" />
        <polygon points="120,185 320,285 320,315 120,215" fill="#6d28d9" fillOpacity="0.18" stroke="#7c3aed" strokeOpacity="0.25" />
        <polygon points="520,185 320,285 320,315 520,215" fill="#4c1d95" fillOpacity="0.22" stroke="#7c3aed" strokeOpacity="0.25" />
        <polygon points="210,120 270,150 210,180 150,150" fill="#a78bfa" fillOpacity="0.2" stroke="#7c3aed" strokeOpacity="0.4" />
        <polygon points="430,120 490,150 430,180 370,150" fill="#a78bfa" fillOpacity="0.2" stroke="#7c3aed" strokeOpacity="0.4" />
        <polygon points="320,60 390,95 320,130 250,95" fill="#c4b5fd" fillOpacity="0.22" stroke="#7c3aed" strokeOpacity="0.45" />
      </svg>
      <div className="pointer-events-none absolute bottom-4 font-mono text-xs uppercase tracking-widest text-violet-700/70 dark:text-violet-300/70">
        {roomName}
      </div>
    </div>
  );
}

function evaluateVividness(text = "") {
  const clean = String(text || "").trim();
  if (!clean) return { score: 0, label: "Empty", tone: "slate" };
  let score = 0;
  if (clean.length >= 18) score += 1;
  if (/\b(crash|spin|fling|shout|shatter|leap|slam|dance|sprint|pour|melt|explode|burn|bounce|slice|swing|clang|whisper|scream|glow|spark|freeze)\w*/i.test(clean)) {
    score += 1;
  }
  if (/\b(giant|tiny|loud|bright|red|gold|silver|ice|fire|neon|glass|brass|velvet|thunder|electric|smoke|cracked|wet|heavy)\b/i.test(clean)) {
    score += 1;
  }
  if (score >= 3) return { score: 3, label: "Kinetic!", tone: "emerald" };
  if (score === 2) return { score: 2, label: "Vivid", tone: "violet" };
  return { score: 1, label: "Static — add motion", tone: "amber" };
}

function checkRecallMatch(typed, spot) {
  const q = String(typed || "").trim().toLowerCase();
  if (q.length < 3) return null;
  const hay = `${spot.conceptLabel} ${spot.conceptTermId || ""} ${spot.mnemonicCue}`.toLowerCase();
  const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
  if (tokens.length === 0) return null;
  const hits = tokens.filter((t) => hay.includes(t)).length;
  return hits / tokens.length >= 0.5;
}

const FSRS_BTN_TONE = {
  rose: "border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200",
  amber: "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200",
  teal: "border-teal-300 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200",
  emerald: "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200",
};

const PALACE_OPEN_STORAGE_KEY = "bi_mind_palace_open_v1";

export default function MindPalaceStage({
  module,
  state,
  updateMentalism,
  initialFogMode = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [fogMode, setFogMode] = useState(initialFogMode);
  const [showRoute, setShowRoute] = useState(true);
  const [selectedId, setSelectedId] = useState(module.hotspots?.[0]?.id || null);
  const [revealedIds, setRevealedIds] = useState({});
  const [typedRecall, setTypedRecall] = useState("");
  const [recallFeedback, setRecallFeedback] = useState(null);
  const [lastGradedMsg, setLastGradedMsg] = useState("");
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (initialFogMode) {
      setIsOpen(true);
      return;
    }
    try {
      if (window.localStorage.getItem(PALACE_OPEN_STORAGE_KEY) === "1") {
        setIsOpen(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [initialFogMode]);

  const setPalaceOpen = (next) => {
    setIsOpen(next);
    try {
      window.localStorage.setItem(PALACE_OPEN_STORAGE_KEY, next ? "1" : "0");
    } catch {
      // Ignore storage access errors
    }
  };

  const togglePalace = () => setPalaceOpen(!isOpen);

  useEffect(() => {
    setSelectedId(module.hotspots?.[0]?.id || null);
    setRevealedIds({});
    setTypedRecall("");
    setRecallFeedback(null);
    setLastGradedMsg("");
    setImgFailed(false);
  }, [module.id]);

  useEffect(() => {
    setTypedRecall("");
    setRecallFeedback(null);
    setLastGradedMsg("");
  }, [selectedId]);

  useEffect(() => {
    if (initialFogMode) setFogMode(true);
  }, [initialFogMode, module.id]);

  const hotspots = module.hotspots || [];
  const anchors = state?.anchors || {};
  const recalledLoci = state?.recalledLoci || {};
  const fsrsLoci = state?.fsrsLoci || {};
  const soundEnabled = state?.game?.soundEnabled !== false;
  const selected = hotspots.find((h) => h.id === selectedId) || hotspots[0];
  const recalledCount = hotspots.filter((h) => recalledLoci[h.id]).length;

  const selectedMem = selected ? fsrsLoci[selected.id] : null;
  const selectedR = selectedMem ? Math.round(computeRetrievability(selectedMem) * 100) : null;
  const vividness = selected ? evaluateVividness(anchors[selected.id] || "") : null;

  const setAnchor = (locusId, val) => {
    updateMentalism((prev) => ({
      ...prev,
      anchors: { ...prev.anchors, [locusId]: val },
    }));
  };

  const appendAnchorChip = (locusId, phrase) => {
    const cur = (anchors[locusId] || "").trim();
    setAnchor(locusId, cur ? `${cur} ${phrase}` : phrase);
  };

  const gradeLocusFSRS = (locusId, rating) => {
    const nextMem = reviewLocusFSRS(fsrsLoci[locusId], rating);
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
        fsrsLoci: { ...prev.fsrsLoci, [locusId]: nextMem },
        recalledLoci: { ...prev.recalledLoci, [locusId]: rating >= 2 },
      }),
    });

    setRevealedIds((prev) => ({ ...prev, [locusId]: true }));
    setLastGradedMsg(
      `Scheduled next review in ${formatIntervalLabel(nextMem.stabilityDays)} (+${xp} XP)`
    );
  };

  const resetRoomRecall = () => {
    updateMentalism((prev) => {
      const nextRecalled = { ...prev.recalledLoci };
      for (const h of hotspots) delete nextRecalled[h.id];
      return { ...prev, recalledLoci: nextRecalled };
    });
    setRevealedIds({});
    setLastGradedMsg("");
  };

  const handleCheckTyped = (e) => {
    e.preventDefault();
    if (!selected) return;
    const ok = checkRecallMatch(typedRecall, selected);
    setRecallFeedback(ok);
    setRevealedIds((prev) => ({ ...prev, [selected.id]: true }));
    if (soundEnabled) {
      if (ok) playHitChime(3);
      else playMissThud();
    }
  };

  const isSelectedHidden =
    fogMode && selected && !recalledLoci[selected.id] && !revealedIds[selected.id];

  // SVG route coordinates connecting L1 -> L2 -> L3 -> L4
  const routePoints = hotspots.map((h) => `${h.xPct},${h.yPct}`).join(" ");

  return (
    <section
      data-read-aloud-ignore="true"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Header Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 ${
          isOpen ? "border-b border-slate-200 dark:border-slate-800" : ""
        }`}
      >
        <button
          type="button"
          onClick={togglePalace}
          aria-expanded={isOpen}
          aria-controls={`mind-palace-body-${module.id}`}
          className="group flex items-center gap-2.5 text-left"
        >
          <Compass className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2.5D Mind Palace · {module.id}
            </div>
            <h2 className="text-sm font-bold text-slate-900 group-hover:text-violet-700 transition dark:text-white dark:group-hover:text-violet-300">
              {module.roomName}
            </h2>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {recalledCount} / {hotspots.length} Solid
          </span>

          {isOpen && (
            <>
              <button
                type="button"
                onClick={() => setShowRoute((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                  showRoute
                    ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300"
                    : "border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                }`}
                title="Toggle L1 → L4 spatial walk route"
              >
                <Route className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Route</span>
              </button>

              <button
                type="button"
                onClick={() => setFogMode((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  fogMode
                    ? "border-violet-400 bg-violet-600 text-white hover:bg-violet-500"
                    : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-600"
                }`}
              >
                {fogMode ? (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    Exit Fog Recall
                  </>
                ) : (
                  <>
                    <CloudFog className="h-3.5 w-3.5" />
                    Fog Recall Mode
                  </>
                )}
              </button>

              {fogMode && recalledCount > 0 && (
                <button
                  type="button"
                  onClick={resetRoomRecall}
                  className="rounded-xl border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                  title="Reset recall lights for this room"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          )}

          <button
            type="button"
            onClick={togglePalace}
            aria-expanded={isOpen}
            aria-controls={`mind-palace-body-${module.id}`}
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
              isOpen
                ? "border-slate-200 bg-white text-slate-500 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-violet-300"
                : "border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/60"
            }`}
            title={isOpen ? "Hide Mind Palace" : "Open Mind Palace"}
          >
            <span>{isOpen ? "Hide" : "Open Palace"}</span>
            {isOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
      <div id={`mind-palace-body-${module.id}`}>
      {/* Stage Viewport */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        {!imgFailed ? (
          <img
            src={module.stageAssets?.bg || module.stageBg}
            alt={`${module.roomName} — ${module.id} Mind Palace stage`}
            className={`h-full w-full object-cover transition duration-500 ${
              fogMode ? "brightness-[0.36] saturate-50 blur-[1.5px]" : ""
            }`}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <IsometricStageFallback roomName={module.roomName} />
        )}

        {/* Fog Veil */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            fogMode
              ? "bg-gradient-to-t from-slate-950/85 via-violet-950/45 to-slate-950/60"
              : "bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/10"
          }`}
        />

        {/* Spatial Route Overlay (L1 -> L2 -> L3 -> L4) */}
        {showRoute && hotspots.length >= 2 && (
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polyline
              points={routePoints}
              fill="none"
              stroke={fogMode ? "#c4b5fd" : "#f5f3ff"}
              strokeOpacity={fogMode ? "0.45" : "0.75"}
              strokeWidth="0.65"
              strokeDasharray="1.8 1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Interactive Hotspot Pins */}
        {hotspots.map((spot, idx) => {
          const isSelected = selected?.id === spot.id;
          const isRecalled = Boolean(recalledLoci[spot.id]);
          const isHidden = fogMode && !isRecalled && !revealedIds[spot.id];
          const mem = fsrsLoci[spot.id];
          const rPct = mem?.lastReviewedAt
            ? Math.round(computeRetrievability(mem) * 100)
            : null;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setSelectedId(spot.id)}
              style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1.5 shadow-xl transition ${
                isRecalled
                  ? "border-emerald-300 bg-emerald-600/95 text-white ring-4 ring-emerald-400/35"
                  : isHidden
                    ? "border-slate-300/70 bg-slate-900/90 text-slate-200 hover:border-violet-300"
                    : spot.isAudit
                      ? "border-rose-200 bg-rose-600/95 text-white ring-4 ring-rose-500/30"
                      : "border-violet-200 bg-violet-600/95 text-white ring-4 ring-violet-400/30"
              } ${isSelected ? "scale-110 z-20" : "hover:scale-105 z-10"}`}
              aria-label={`Select locus ${spot.id}`}
            >
              {isRecalled ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : isHidden ? (
                <HelpCircle className="h-3.5 w-3.5" />
              ) : (
                <MapPin className="h-3.5 w-3.5" />
              )}
              <span className="font-mono text-[11px] font-bold">
                {isHidden ? `?` : `L${idx + 1}`}
              </span>
              {!isHidden && (
                <span className="hidden md:inline max-w-[140px] truncate pr-0.5 text-[11px] font-medium">
                  {spot.visualAnchor}
                </span>
              )}
              {rPct !== null && !isHidden && (
                <span className="rounded bg-black/30 px-1 font-mono text-[9px] tabular-nums">
                  {rPct}%
                </span>
              )}
            </button>
          );
        })}

        {/* Corner Caption */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-sm">
          <span>
            {fogMode
              ? "FOG RECALL — Type to retrieve, then grade with FSRS"
              : "EXPLORE — Follow the L1 → L4 spatial path"}
          </span>
        </div>
      </div>

      {/* Selected Locus Detail Card */}
      {selected && (
        <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-violet-200 bg-violet-100 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-800 dark:border-violet-800 dark:bg-violet-950/70 dark:text-violet-300">
                  {selected.id}
                </span>
                {selected.isAudit && (
                  <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                    Audit / Failure Mode
                  </span>
                )}
                {selectedR !== null && (
                  <span className="rounded border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                    FSRS: {selectedR}% · Next {formatIntervalLabel(selectedMem?.stabilityDays)}
                  </span>
                )}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {selected.visualAnchor}
                </span>
              </div>

              {isSelectedHidden ? (
                <div className="space-y-2 pt-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Recall Challenge: What lives at {selected.visualAnchor}?
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {anchors[selected.id]
                      ? `Your Anchor Hint: "${anchors[selected.id]}"`
                      : "Type the concept name or causal rule below before revealing."}
                  </p>
                  <form onSubmit={handleCheckTyped} className="flex flex-wrap gap-2 pt-1">
                    <input
                      type="text"
                      value={typedRecall}
                      onChange={(e) => setTypedRecall(e.target.value)}
                      placeholder="Type the concept from memory..."
                      className="min-w-[210px] flex-1 rounded-lg border border-violet-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-violet-500 focus:outline-none dark:border-violet-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      Check &amp; Reveal
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [selected.id]: true }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Just Reveal
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-y-1 pt-0.5">
                  <h3 className="flex flex-wrap items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                    <span>{selected.conceptLabel}</span>
                    {selected.conceptTermId && (
                      <Link
                        href={`/glossary?q=${encodeURIComponent(selected.conceptTermId.replace(/-/g, " "))}`}
                        className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        Glossary →
                      </Link>
                    )}
                    {recallFeedback === true && (
                      <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                        Recall Match!
                      </span>
                    )}
                    {recallFeedback === false && (
                      <span className="rounded bg-rose-100 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-800 dark:bg-rose-900/60 dark:text-rose-200">
                        Review Below
                      </span>
                    )}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichInline text={selected.mnemonicCue} />
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* 4-Button FSRS Confidence Grading Bar */}
          {!isSelectedHidden && (
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
              <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                FSRS Grade:
              </span>
              {FSRS_RATINGS.map((r) => (
                <button
                  key={r.rating}
                  type="button"
                  onClick={() => gradeLocusFSRS(selected.id, r.rating)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${FSRS_BTN_TONE[r.tone]}`}
                >
                  <span>{r.label}</span>
                  <span className="ml-1.5 font-mono text-[9px] opacity-75">
                    {r.hint}
                  </span>
                </button>
              ))}
              {lastGradedMsg && (
                <span className="ml-auto font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {lastGradedMsg}
                </span>
              )}
            </div>
          )}

          {/* 1-Line Personal Rapscallion Anchor + Kinetic Vividness Chips */}
          <div className="border-t border-slate-200/80 pt-3 space-y-2 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                Personal Anchor (“Rapscallion”):
              </span>
              <input
                type="text"
                value={anchors[selected.id] || ""}
                onChange={(e) => setAnchor(selected.id, e.target.value)}
                placeholder="Write a 1-line vivid action or personal memory pinned to this locus..."
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {vividness && (
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    vividness.tone === "emerald"
                      ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : vividness.tone === "violet"
                        ? "border-violet-300 bg-violet-100 text-violet-800 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-300"
                        : vividness.tone === "amber"
                          ? "border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                          : "border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800"
                  }`}
                >
                  {vividness.label}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                <Sparkles className="h-3 w-3" />
                Nudge:
              </span>
              {[
                { label: "+ Motion", phrase: "crashing across" },
                { label: "+ Sound/Texture", phrase: "with loud glass" },
                { label: "+ Exaggerated", phrase: "giant glowing" },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => appendAnchorChip(selected.id, chip.phrase)}
                  className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      </div>
      )}
    </section>
  );
}
