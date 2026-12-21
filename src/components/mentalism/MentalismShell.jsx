"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Brain,
  Cloud,
  Compass,
  DoorOpen,
  Eraser,
  HardDrive,
  Layers,
  NotebookPen,
  Sparkles,
  X,
} from "lucide-react";

const SCRATCHPAD_SLOTS = [
  { key: "l1", code: "L1", label: "Name Hook", placeholder: "Kinetic visual pun / sound-alike anchor..." },
  { key: "l2", code: "L2", label: "Baseline", placeholder: "Observed posture, tempo, vocal & lower-body baseline..." },
  { key: "l3", code: "L3", label: "Active LAB Driver", placeholder: "Toward/Away · Internal/External · Options/Procedures · General/Specific" },
  { key: "l4", code: "L4", label: "Unspoken Tension", placeholder: "Negative space, omission, or squelched expression..." },
  { key: "l5", code: "L5", label: "Next Callback", placeholder: "Low-cost probe, story bridge, or next callback..." },
];

export default function MentalismShell({
  activeTab = "curriculum",
  state,
  updateMentalism,
  persistenceMode = "local",
  children,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const scratchpad = state?.scratchpad || { l1: "", l2: "", l3: "", l4: "", l5: "" };
  const filledCount = SCRATCHPAD_SLOTS.filter(
    (s) => (scratchpad[s.key] || "").trim().length > 0
  ).length;

  const setSlot = (key, value) => {
    updateMentalism((prev) => ({
      ...prev,
      scratchpad: { ...prev.scratchpad, [key]: value },
    }));
  };

  const clearAll = () => {
    updateMentalism((prev) => ({
      ...prev,
      scratchpad: { l1: "", l2: "", l3: "", l4: "", l5: "" },
    }));
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      {/* Wing 3 Sub-Navigation */}
      <div className="no-print border-b border-slate-200 bg-white/80 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-300">
              <Brain className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Wing 3 · Cognitive Mentalism
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-violet-800 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-300">
                  13 Rooms · Forge · Salon
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Perceptual Acuity · Cognitive Forge · Power Studio &amp; Nine-Room Salon
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="flex flex-wrap items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900">
              <Link
                href="/mentalism"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "curriculum"
                    ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                13-Room Curriculum
              </Link>
              <Link
                href="/mentalism/forge"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "forge"
                    ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Cognitive Forge
              </Link>
              <Link
                href="/mentalism/power-studio"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "power-studio"
                    ? "bg-white text-amber-700 shadow-sm dark:bg-slate-800 dark:text-amber-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                Power Studio
              </Link>
              <Link
                href="/mentalism/salon"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "salon"
                    ? "bg-white text-amber-700 shadow-sm dark:bg-slate-800 dark:text-amber-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <DoorOpen className="h-3.5 w-3.5" />
                Nine-Room Salon
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-100 transition dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-900/60"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span>Scratchpad</span>
              <span className="rounded-full bg-violet-200/80 px-1.5 py-0.2 font-mono text-[10px] tabular-nums text-violet-900 dark:bg-violet-900 dark:text-violet-200">
                {filledCount}/5
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Page Content */}
      <div>{children}</div>

      {/* Subtle Floating Trigger (positioned above ReadAloudPlayer) */}
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="no-print fixed bottom-20 right-4 sm:right-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-violet-300 bg-white/95 px-3.5 py-2 text-xs font-semibold text-violet-800 shadow-lg backdrop-blur-sm hover:bg-violet-50 transition dark:border-violet-700 dark:bg-slate-900/95 dark:text-violet-200 dark:hover:bg-violet-950"
          title="Open 5-Locus Live Scratchpad"
        >
          <NotebookPen className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">5-Locus</span>
          <span className="font-mono text-[10px] tabular-nums opacity-80">
            {filledCount}/5
          </span>
        </button>
      )}

      {/* Slide-Over 5-Locus Live Scratchpad Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-violet-700 dark:text-violet-400">
                  <NotebookPen className="h-3 w-3" />
                  Live Cognitive Buffer
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  5-Locus Live Scratchpad
                </h2>
                <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {persistenceMode === "cloud" ? (
                    <>
                      <Cloud className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                      Synced to Personal Cloud
                    </>
                  ) : persistenceMode === "personal" ? (
                    <>
                      <HardDrive className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                      Saved to Personal Profile (Local)
                    </>
                  ) : (
                    <>
                      <HardDrive className="h-3 w-3 text-slate-400" />
                      Saved Locally (Unlock for Cloud Sync)
                    </>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                aria-label="Close scratchpad"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {SCRATCHPAD_SLOTS.map((slot) => (
                <label key={slot.key} className="block space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                      {slot.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {slot.label}
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={scratchpad[slot.key] || ""}
                    onChange={(e) => setSlot(slot.key, e.target.value)}
                    placeholder={slot.placeholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-950"
                  />
                </label>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 dark:border-slate-800">
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-rose-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
