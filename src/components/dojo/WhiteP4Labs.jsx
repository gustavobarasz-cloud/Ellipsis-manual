"use client";
import React from "react";
import dynamic from "next/dynamic";
import { CalibrationLabCard } from "./ExtendedPartView";
import { WHITE_P4_LABS } from "../../data/dojo/whiteBeltRebuild/labs";

const LoaderBox = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs font-mono text-slate-400 dark:border-slate-800 dark:bg-slate-900">
    Loading interactive lab...
  </div>
);

const M01Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M01Simulator),
  { ssr: false, loading: LoaderBox }
);
const M02Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M02Simulator),
  { ssr: false, loading: LoaderBox }
);

// Which interactive lab belongs to which module's Part 4 (no repeats).
const WHITE_P4_SIMULATOR = {
  W1: () => <M01Simulator view="zero" />,
  W4: () => <M01Simulator view="lenses" />,
  W5: () => <M02Simulator />,
};

export function getWhiteP4LabSummary(weekId) {
  const parts = [];
  if (WHITE_P4_SIMULATOR[weekId]) parts.push("Interactive Lab");
  const n = WHITE_P4_LABS[weekId]?.labs?.length || 0;
  if (n) parts.push(n > 1 ? "Practice Labs" : "Practice Lab");
  return parts.join(" · ");
}

export function WhiteP4Labs({ weekId }) {
  const Sim = WHITE_P4_SIMULATOR[weekId];
  const labs = WHITE_P4_LABS[weekId]?.labs || [];
  if (!Sim && !labs.length) return null;
  return (
    <div className="space-y-5">
      {Sim && <Sim />}
      {labs.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Real signal or look-alike ({labs.length})
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              The same moment, read two ways
            </h4>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Each lab gives a worked case and a look-alike that would fool a hurried reader. Open both before you decide what you would have done.
            </p>
          </div>
          <div className="space-y-3">
            {labs.map((lab) => (
              <CalibrationLabCard key={lab.hookId} lab={lab} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
