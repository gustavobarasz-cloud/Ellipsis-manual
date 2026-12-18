"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { CalibrationLabCard, BlueBeltQuadrantPanel } from "./ExtendedPartView";
import { BLUE_PART_TOOLS } from "../../data/dojo/blueBeltRebuild/tools";
import { BLUE_QUADRANT_PANEL } from "../../data/dojo/blueBeltRebuild/belt";

const LoaderBox = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs font-mono text-slate-400 dark:border-slate-800 dark:bg-slate-900">
    Loading interactive lab...
  </div>
);

const M03Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M03Simulator),
  { ssr: false, loading: LoaderBox }
);
const M04Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M04Simulator),
  { ssr: false, loading: LoaderBox }
);
const M05Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M05Simulator),
  { ssr: false, loading: LoaderBox }
);

// Each interactive tool sits in the one part whose essay it practises (no repeats).
const BLUE_PART_SIMULATOR = {
  B1: { P4: () => <M03Simulator /> },
  B2: { P2: () => <M04Simulator /> },
  B4: { P1: () => <M05Simulator view="read" /> },
  B6: { P1: () => <BlueBeltQuadrantPanel data={BLUE_QUADRANT_PANEL} showSource={false} /> },
};

export function getBlueToolsSummary(weekId, partId) {
  const t = BLUE_PART_TOOLS?.[weekId]?.[partId] || {};
  const out = [];
  if (BLUE_PART_SIMULATOR?.[weekId]?.[partId]) out.push("Interactive Lab");
  if (t.drill) out.push("Reading Drill");
  if (t.labs?.length) out.push(t.labs.length > 1 ? "Practice Labs" : "Practice Lab");
  if (t.fieldDrills?.length) out.push("Field Drills");
  return out.join(" · ");
}

function BlueReadingDrill({ drill }) {
  const [picks, setPicks] = useState({});
  const items = drill.items || [];
  const answered = Object.keys(picks).length;
  const correct = items.reduce((n, it, i) => (picks[i] === it.answer ? n + 1 : n), 0);

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-blue-900/60 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
          Reading Drill
        </div>
        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">{drill.title}</h4>
        {drill.intro && (
          <p className="mt-1 text-xs text-slate-600 leading-relaxed dark:text-slate-400">{drill.intro}</p>
        )}
      </div>

      <ol className="space-y-4">
        {items.map((it, i) => {
          const pick = picks[i];
          const done = pick !== undefined;
          return (
            <li
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-sm text-slate-800 leading-relaxed dark:text-slate-200">
                <span className="mr-1.5 font-mono text-[11px] text-slate-400">{i + 1}.</span>
                {it.scene}
              </p>
              <div className="grid gap-2">
                {it.options.map((opt, oi) => {
                  const isAnswer = oi === it.answer;
                  const isPick = oi === pick;
                  let cls =
                    "border-slate-200 bg-white text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";
                  if (done && isAnswer)
                    cls =
                      "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200";
                  else if (done && isPick)
                    cls =
                      "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200";
                  else if (done) cls = "border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900";
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={done}
                      onClick={() => setPicks((p) => ({ ...p, [i]: oi }))}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {done && (
                <p className="border-t border-slate-200 pt-2.5 text-xs text-slate-600 leading-relaxed dark:border-slate-800 dark:text-slate-300">
                  <b className="text-slate-900 dark:text-slate-100">
                    {pick === it.answer ? "Right. " : "Not quite. "}
                  </b>
                  {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800">
        <span>
          {answered} of {items.length} answered · {correct} right
        </span>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setPicks({})}
            className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}

export function BluePartTools({ weekId, partId }) {
  const t = BLUE_PART_TOOLS?.[weekId]?.[partId] || {};
  const Sim = BLUE_PART_SIMULATOR?.[weekId]?.[partId];
  const labs = t.labs || [];
  const fieldDrills = t.fieldDrills || [];
  if (!Sim && !t.drill && !labs.length && !fieldDrills.length) return null;

  return (
    <div className="space-y-5">
      {Sim && <Sim />}
      {t.drill && <BlueReadingDrill drill={t.drill} />}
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
              Each lab gives a worked case and a look-alike that would fool a hurried reader. Open both before you decide what you would have read.
            </p>
          </div>
          <div className="space-y-3">
            {labs.map((lab) => (
              <CalibrationLabCard key={lab.hookId} lab={lab} />
            ))}
          </div>
        </div>
      )}
      {fieldDrills.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Field Drills
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fieldDrills.map((d) => (
              <div
                key={d.id || d.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{d.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">{d.task}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
