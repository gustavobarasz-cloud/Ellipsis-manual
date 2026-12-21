"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Cloud,
  Compass,
  Cpu,
  DoorOpen,
  Eraser,
  HardDrive,
  Layers,
  NotebookPen,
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

  const isPowerWing = activeTab === "power-studio" || activeTab === "salon";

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
      {/* Layer 2: Context-Aware Wing Sub-Navigation */}
      <div className="no-print sm:sticky sm:top-14 sm:z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-4 sm:px-6 py-2.5 overflow-x-auto">
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                  isPowerWing
                    ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300"
                    : "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-300"
                }`}
              >
                {isPowerWing ? (
                  <Compass className="h-3.5 w-3.5" />
                ) : (
                  <Brain className="h-3.5 w-3.5" />
                )}
              </span>
              <span className="hidden sm:inline text-sm font-bold tracking-tight whitespace-nowrap text-slate-900 dark:text-white">
                {isPowerWing ? "Power Studio" : "Mentalism"}
              </span>
            </div>

            <nav
              className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 shrink-0 dark:border-slate-800 dark:bg-slate-900"
              aria-label={isPowerWing ? "Power Studio sections" : "Mentalism sections"}
            >
              {isPowerWing ? (
                <>
                  <Link
                    href="/mentalism/power-studio"
                    className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                      activeTab === "power-studio"
                        ? "bg-white text-amber-700 shadow-sm dark:bg-slate-800 dark:text-amber-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" />
                    Power Studio Curriculum
                  </Link>
                  <Link
                    href="/mentalism/salon"
                    className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                      activeTab === "salon"
                        ? "bg-white text-amber-700 shadow-sm dark:bg-slate-800 dark:text-amber-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    }`}
                  >
                    <DoorOpen className="h-3.5 w-3.5 shrink-0" />
                    Nine-Room Salon
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/mentalism"
                    className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                      activeTab === "curriculum"
                        ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5 shrink-0" />
                    Mentalist Curriculum
                  </Link>
                  <Link
                    href="/mentalism/forge"
                    className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                      activeTab === "forge"
                        ? "bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    }`}
                  >
                    <Cpu className="h-3.5 w-3.5 shrink-0" />
                    Mentalist Engine
                  </Link>
                </>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={isPowerWing ? "/mentalism/forge" : "/mentalism/salon"}
              className="hidden md:inline-flex whitespace-nowrap items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
            >
              <span>{isPowerWing ? "Mentalist Engine" : "Power Studio"}</span>
              <ArrowRight className="h-3 w-3 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-800 hover:bg-violet-100 transition dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-900/60"
              title="Open 5-Locus Live Scratchpad"
            >
              <NotebookPen className="h-3.5 w-3.5 shrink-0" />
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
