"use client";
import React, { useState } from "react";
import Link from "next/link";
import { PIT_MODULE_ADDENDA, PIT_STAGES } from "../../data/pitAddendum";

export default function PitModuleAddendum({ moduleId }) {
  const addendum = PIT_MODULE_ADDENDA[moduleId];
  const [activeTab, setActiveTab] = useState("counterplay");

  if (!addendum) return null;
  const stage = PIT_STAGES[addendum.pitStage] || PIT_STAGES.white;

  return (
    <section
      id="sec-pit"
      className="rounded-2xl border border-rose-200 bg-white overflow-hidden shadow-sm dark:border-rose-900/60 dark:bg-slate-900"
    >
      {/* Pit Addendum Header */}
      <div className="border-b border-slate-200 bg-rose-50/40 px-5 py-4 flex flex-wrap items-start justify-between gap-3 dark:border-slate-800 dark:bg-rose-950/20">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
            <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 text-rose-700 font-bold dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
              7 · THE PIT OPERATIONAL ADDENDUM
            </span>
            <span className={`rounded border px-2 py-0.5 font-medium ${stage.accent}`}>
              {stage.label}
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
              {addendum.status}
            </span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed max-w-2xl pt-0.5 dark:text-slate-300">
            {addendum.operationalThesis}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[11px]">
          <Link
            href={`/pit/codex?q=${encodeURIComponent(addendum.codexIds?.[0] || "")}`}
            className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-amber-800 font-medium hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
          >
            View Codex ({addendum.codexIds?.join(", ")})
          </Link>
          <Link
            href={`/pit/post-mortems?module=${moduleId}`}
            className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-teal-800 font-semibold hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
          >
            + Log Post-Mortem
          </Link>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50/70 px-5 py-2.5 font-mono text-[11px] dark:border-slate-800 dark:bg-slate-950">
        {[
          ["counterplay", `Live-Room Counter-Play (${addendum.liveRoomCounterPlay.length})`],
          ["synthesis", `Cross-Corpus Synthesis (${addendum.crossCorpusSynthesis.length})`],
          ["shadow", `Operator's Shadow (${addendum.operatorShadow.length})`],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`rounded-lg border px-3 py-1 transition ${
              activeTab === key
                ? "border-rose-300 bg-rose-50 text-rose-800 font-semibold dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="p-5 space-y-3 text-xs">
        {activeTab === "counterplay" &&
          addendum.liveRoomCounterPlay.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] text-slate-500 uppercase">
                  {item.setting}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                  SIGNAL:{" "}
                </span>
                <span className="text-slate-700 leading-relaxed dark:text-slate-300">
                  {item.signal}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-blue-700 dark:text-blue-400">
                  COUNTER-MOVE:{" "}
                </span>
                <span className="text-slate-800 leading-relaxed dark:text-slate-200">
                  {item.counterMove}
                </span>
              </div>
              <div className="rounded-lg border border-teal-200 bg-teal-50/80 p-2.5 text-teal-900 font-mono text-[11px] dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200">
                <span className="text-teal-700 uppercase font-bold dark:text-teal-400">
                  BREAK-LINE:{" "}
                </span>
                {item.breakLine}
              </div>
            </div>
          ))}

        {activeTab === "synthesis" &&
          addendum.crossCorpusSynthesis.map((syn, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                {syn.author}
              </div>
              <p className="text-slate-700 leading-relaxed dark:text-slate-300">
                {syn.insight}
              </p>
            </div>
          ))}

        {activeTab === "shadow" &&
          addendum.operatorShadow.map((sh, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-2 dark:border-rose-900/60 dark:bg-rose-950/30"
            >
              <div className="font-mono text-xs font-bold text-rose-700 dark:text-rose-300">
                TRAP · {sh.trap}
              </div>
              <p className="text-slate-700 leading-relaxed dark:text-slate-300">
                {sh.mechanism}
              </p>
              <div className="rounded-lg border border-teal-200 bg-teal-50/80 p-2.5 text-teal-900 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200">
                <span className="font-mono text-[10px] uppercase text-teal-700 font-bold dark:text-teal-400">
                  CALIBRATION:{" "}
                </span>
                {sh.calibration}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
