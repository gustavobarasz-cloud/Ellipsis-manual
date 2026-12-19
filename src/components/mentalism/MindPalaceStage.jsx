"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CloudFog,
  Compass,
  Eye,
  HelpCircle,
  MapPin,
  RotateCcw,
} from "lucide-react";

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

export default function MindPalaceStage({
  module,
  state,
  updateMentalism,
  initialFogMode = false,
}) {
  const [fogMode, setFogMode] = useState(initialFogMode);
  const [selectedId, setSelectedId] = useState(module.hotspots?.[0]?.id || null);
  const [revealedIds, setRevealedIds] = useState({});
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSelectedId(module.hotspots?.[0]?.id || null);
    setRevealedIds({});
    setImgFailed(false);
  }, [module.id]);

  useEffect(() => {
    if (initialFogMode) setFogMode(true);
  }, [initialFogMode, module.id]);

  const hotspots = module.hotspots || [];
  const anchors = state?.anchors || {};
  const recalledLoci = state?.recalledLoci || {};
  const selected = hotspots.find((h) => h.id === selectedId) || hotspots[0];
  const recalledCount = hotspots.filter((h) => recalledLoci[h.id]).length;

  const setAnchor = (locusId, val) => {
    updateMentalism((prev) => ({
      ...prev,
      anchors: { ...prev.anchors, [locusId]: val },
    }));
  };

  const toggleRecalled = (locusId) => {
    updateMentalism((prev) => ({
      ...prev,
      recalledLoci: { ...prev.recalledLoci, [locusId]: !prev.recalledLoci?.[locusId] },
    }));
  };

  const resetRoomRecall = () => {
    updateMentalism((prev) => {
      const nextRecalled = { ...prev.recalledLoci };
      for (const h of hotspots) delete nextRecalled[h.id];
      return { ...prev, recalledLoci: nextRecalled };
    });
    setRevealedIds({});
  };

  const isSelectedHidden =
    fogMode && selected && !recalledLoci[selected.id] && !revealedIds[selected.id];

  return (
    <section
      data-read-aloud-ignore="true"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 sm:px-5 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <Compass className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2.5D Mind Palace · {module.id}
            </div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {module.roomName}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {recalledCount} / {hotspots.length} Recalled
          </span>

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
        </div>
      </div>

      {/* Stage Viewport */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
        {!imgFailed ? (
          <img
            src={module.stageBg}
            alt={`${module.roomName} — ${module.id} Mind Palace stage`}
            className={`h-full w-full object-cover transition duration-500 ${
              fogMode ? "brightness-[0.38] saturate-50 blur-[1.5px]" : ""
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
              ? "bg-gradient-to-t from-slate-950/80 via-violet-950/45 to-slate-950/60 opacity-100"
              : "bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/15 opacity-100"
          }`}
        />

        {/* Interactive Hotspot Pins */}
        {hotspots.map((spot, idx) => {
          const isSelected = selected?.id === spot.id;
          const isRecalled = Boolean(recalledLoci[spot.id]);
          const isHidden = fogMode && !isRecalled && !revealedIds[spot.id];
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
            </button>
          );
        })}

        {/* Corner Caption */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-sm">
          <span>{fogMode ? "FOG RECALL — Click silhouettes to retrieve" : "EXPLORE — Click any locus pin"}</span>
        </div>
      </div>

      {/* Selected Locus Detail Card */}
      {selected && (
        <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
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
                      : "Retrieve the concept name and causal rule before revealing."}
                  </p>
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
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selected.mnemonicCue}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isSelectedHidden && (
                <button
                  type="button"
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [selected.id]: true }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Reveal Concept
                </button>
              )}
              <button
                type="button"
                onClick={() => toggleRecalled(selected.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  recalledLoci[selected.id]
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                    : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {recalledLoci[selected.id] ? "Recalled" : "Mark Recalled"}
              </button>
            </div>
          </div>

          {/* 1-Line Personal Rapscallion Anchor Input */}
          <div className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <label className="flex flex-col sm:flex-row sm:items-center gap-2">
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
            </label>
          </div>
        </div>
      )}
    </section>
  );
}
