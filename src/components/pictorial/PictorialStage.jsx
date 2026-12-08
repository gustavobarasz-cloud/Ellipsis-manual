"use client";
import React, { useState } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";

const STATUS_BADGE = {
  equilibrium:
    "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
  tension:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  break:
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
  calm:
    "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
};

export default function PictorialStage({
  code,
  title,
  statusTone = "equilibrium", // equilibrium | tension | break | calm
  statusLabel,
  phases,
  activePhase,
  onSelectPhase,
  onReset,
  scene,
  readout,
  controls,
  defaultOpen,
}) {
  const inferredOpen =
    typeof defaultOpen === "boolean"
      ? defaultOpen
      : Boolean(
          code &&
            (String(code).startsWith("L") || String(code).startsWith("SANCTUARY"))
        );
  const [open, setOpen] = useState(inferredOpen);

  const currentPhaseObj =
    phases?.find((p) => p.id === activePhase) || phases?.[0] || null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Compact Interactive Header Bar */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        className={`flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-5 py-3 cursor-pointer select-none hover:bg-slate-50/70 transition dark:hover:bg-slate-800/40 ${
          open ? "border-b border-slate-200 dark:border-slate-800" : ""
        }`}
      >
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {code} · Interactive Pictorial Model
          </div>
          <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100 truncate">
            {title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`hidden sm:inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${
              STATUS_BADGE[statusTone] || STATUS_BADGE.equilibrium
            }`}
          >
            {statusLabel}
          </span>
          {open && onReset && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReset();
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              title="Reset to calibrated equilibrium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {open ? "Hide Model" : "Play Model"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </span>
        </div>
      </div>

      {open && (
        <>
          {/* 4-Step Storyboard Tabs */}
          {phases && phases.length > 0 && (
            <div className="border-b border-slate-200 bg-slate-50/70 px-4 sm:px-5 py-3 space-y-2 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {phases.map((ph, idx) => {
                  const active = ph.id === activePhase;
                  return (
                    <button
                      key={ph.id}
                      type="button"
                      onClick={() => onSelectPhase(ph.id)}
                      className={`rounded-lg border px-2.5 py-1.5 text-left transition ${
                        active
                          ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                      }`}
                    >
                      <div
                        className={`font-mono text-[10px] uppercase ${
                          active ? "text-slate-300 dark:text-blue-100" : "text-slate-400"
                        }`}
                      >
                        {idx + 1}. {ph.step}
                      </div>
                      <div className="text-xs font-medium truncate">{ph.label}</div>
                    </button>
                  );
                })}
              </div>
              {currentPhaseObj && (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {currentPhaseObj.caption}
                </p>
              )}
            </div>
          )}

          {/* Split Precision Canvas: 8 cols scene + 4 cols linked readout & control */}
          <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="lg:col-span-8 p-4 sm:p-5 bg-slate-50/40 dark:bg-slate-950/40 flex items-center justify-center">
              {scene}
            </div>
            <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col justify-between gap-4 bg-white dark:bg-slate-900">
              <div>{readout}</div>
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                {controls}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
