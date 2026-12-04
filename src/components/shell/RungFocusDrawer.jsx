"use client";
import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  Pin,
  Sparkles,
  X,
} from "lucide-react";
import { BELT_LIST, getBeltWeekData } from "../../lib/rungs";
import { useWorkstation } from "../../context/WorkstationContext";

export default function RungFocusDrawer() {
  const {
    rungDrawerOpen,
    setRungDrawerOpen,
    rungContext,
    setRungContext,
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const activeBeltId = rungContext.belt || "white";
  const weekData = useMemo(
    () => getBeltWeekData(activeBeltId, rungContext.weekId),
    [activeBeltId, rungContext.weekId]
  );

  const belt = weekData.beltId;
  const weekId = weekData.weekId;
  const parts = weekData.parts || [];
  const partIndex = Math.min(rungContext.partIndex ?? 0, Math.max(0, parts.length - 1));
  const activePart = parts[partIndex] || parts[0];
  const rungs = activePart?.rungs || [];
  const rungIndex = Math.min(rungContext.rungIndex ?? 0, Math.max(0, rungs.length - 1));
  const currentRung = rungs[rungIndex] || rungs[0];

  const noteKey = `${belt}:${weekId}:${partIndex}:${rungIndex}`;
  const noteVal = personalState?.rungNotes?.[noteKey] || "";
  const isPinned =
    authenticated &&
    (personalState?.pinnedSeed?.belt || "white") === belt &&
    personalState?.pinnedSeed?.weekId === weekId &&
    (personalState?.pinnedSeed?.partIndex ?? 0) === partIndex &&
    (personalState?.pinnedSeed?.rungIndex ?? 0) === rungIndex;

  useEffect(() => {
    if (!rungDrawerOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setRungDrawerOpen(false);
      } else if (
        e.key === "ArrowLeft" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        setRungContext((prev) => ({
          ...prev,
          rungIndex: Math.max(0, (prev.rungIndex || 0) - 1),
        }));
      } else if (
        e.key === "ArrowRight" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        setRungContext((prev) => ({
          ...prev,
          rungIndex: Math.min(Math.max(0, rungs.length - 1), (prev.rungIndex || 0) + 1),
        }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rungDrawerOpen, rungs.length, setRungContext, setRungDrawerOpen]);

  if (!rungDrawerOpen) return null;

  const handlePinSeed = () => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      pinnedSeed: { belt, weekId, partIndex, rungIndex },
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm"
      onClick={() => setRungDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                9-Rung Contemplation Studio · All 4 Belts (648 Rungs)
              </div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Chanting &amp; Meditation Seed
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setRungDrawerOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Belt + Week + Part Selector */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-3 space-y-2.5 dark:border-slate-800 dark:bg-slate-900/50">
          {/* 4 Belt Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {BELT_LIST.map((b) => {
              const active = belt === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() =>
                    setRungContext({
                      belt: b.id,
                      weekId: b.weekIds[0],
                      partIndex: 0,
                      rungIndex: 0,
                    })
                  }
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                    active
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
            <span className="ml-auto font-mono text-[10px] text-slate-400">
              {weekData.beltMeta.theme}
            </span>
          </div>

          {/* Week Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {weekData.beltMeta.weekIds.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() =>
                  setRungContext({ belt, weekId: w, partIndex: 0, rungIndex: 0 })
                }
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                  weekId === w
                    ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                {w}
              </button>
            ))}
            <span className="ml-auto text-xs text-slate-500 truncate max-w-[190px]">
              {weekData.weekTitle}
            </span>
          </div>

          {/* Part Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            {parts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  setRungContext((prev) => ({
                    ...prev,
                    belt,
                    weekId,
                    partIndex: idx,
                    rungIndex: 0,
                  }))
                }
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  partIndex === idx
                    ? "border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                }`}
              >
                {p.dayLabel}
              </button>
            ))}
            <Link
              href={`/dojo/${belt}?week=${weekId}`}
              onClick={() => setRungDrawerOpen(false)}
              className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-blue-600 hover:underline dark:text-blue-400"
            >
              Read {weekId}
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Rung 0..8 Progress Strip */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Rung Progression (0 → {Math.max(0, rungs.length - 1)})
              </span>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Rung {rungIndex} of {Math.max(0, rungs.length - 1)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {rungs.map((r, idx) => {
                const k = `${belt}:${weekId}:${partIndex}:${idx}`;
                const hasNote = Boolean(personalState?.rungNotes?.[k]?.trim());
                const active = idx === rungIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setRungContext((prev) => ({
                        ...prev,
                        belt,
                        weekId,
                        partIndex,
                        rungIndex: idx,
                      }))
                    }
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-semibold transition ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    }`}
                  >
                    {idx}
                    {hasNote && (
                      <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-500 dark:border-slate-950" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Contemplation Card */}
          {currentRung && (
            <div className="rounded-2xl border border-indigo-200 bg-gradient-to-b from-indigo-50/50 to-white p-6 space-y-4 dark:border-indigo-900/60 dark:from-indigo-950/30 dark:to-slate-900">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {weekData.beltMeta.label} Belt · {weekId} · {activePart?.title}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {currentRung.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handlePinSeed}
                  className={`shrink-0 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                    isPinned
                      ? "border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                      : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  <Pin className="h-3 w-3" />
                  {isPinned ? "Pinned Seed" : "Pin Seed"}
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                {currentRung.md}
              </p>
            </div>
          )}

          {/* Reflection Box (Passcode Gated) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Personal Integration Note ({belt} · {weekId})
              </label>
              {authenticated && (
                <span className="font-mono text-[10px] text-teal-600 dark:text-teal-400">
                  Auto-saved behind passcode
                </span>
              )}
            </div>

            {authenticated ? (
              <textarea
                rows={5}
                value={noteVal}
                onChange={(e) => {
                  const val = e.target.value;
                  updatePersonalState((prev) => ({
                    ...prev,
                    rungNotes: {
                      ...prev.rungNotes,
                      [noteKey]: val,
                    },
                  }));
                }}
                placeholder="Write your episode, observation, or post-chanting clarity here..."
                className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center space-y-3 dark:border-slate-700 dark:bg-slate-900/50">
                <Lock className="mx-auto h-5 w-5 text-slate-400" />
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Personal reflections are hidden in Read-Only mode. Unlock with your
                  passcode to write, save, and pin seeds across devices.
                </p>
                <button
                  type="button"
                  onClick={() => setPasscodeModalOpen(true)}
                  className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-blue-600"
                >
                  Unlock Personal Notes
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Prev / Next */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            disabled={rungIndex <= 0}
            onClick={() =>
              setRungContext((prev) => ({
                ...prev,
                belt,
                weekId,
                partIndex,
                rungIndex: Math.max(0, rungIndex - 1),
              }))
            }
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev Rung
          </button>
          <span className="font-mono text-[10px] text-slate-400">← / → Keys</span>
          <button
            type="button"
            disabled={rungIndex >= rungs.length - 1}
            onClick={() =>
              setRungContext((prev) => ({
                ...prev,
                belt,
                weekId,
                partIndex,
                rungIndex: Math.min(rungs.length - 1, rungIndex + 1),
              }))
            }
            className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-40"
          >
            Next Rung
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
