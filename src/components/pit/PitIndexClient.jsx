"use client";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileWarning,
  GitBranch,
  Shield,
  ShieldAlert,
} from "lucide-react";
import { getStageForModule } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";

export default function PitIndexClient({ tiers, modules, stats }) {
  const { authenticated, personalState } = useWorkstation();
  const completed = personalState?.completedDrills || {};
  const drillsDone = authenticated
    ? Object.values(completed).filter(Boolean).length
    : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <Shield className="h-3.5 w-3.5" />
            The Pit · Ellipsis Manual + 6MX Tactical Literacy
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            12-Module Behavioral Intelligence Pipeline
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
            Camera-grade telemetry, authority presence, FATE &amp; 6MX profiling, covert syntax defense, and asymmetric counter-play.
          </p>
        </div>

        {/* Sub-view Quick Links */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <Link
            href="/pit/codex"
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            6-Field Codex ({stats.codexCount})
          </Link>
          <Link
            href="/pit/dag"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
          >
            <GitBranch className="h-3.5 w-3.5" />
            12-Module DAG
          </Link>
          <Link
            href="/pit/post-mortems"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <FileWarning className="h-3.5 w-3.5" />
            Post-Mortems
          </Link>
        </div>
      </div>

      {/* Epistemic Telemetry Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            MODULES &amp; DRILLS
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-950 tabular-nums dark:text-white">
            {authenticated ? `${drillsDone} / ${stats.moduleCount}` : `${stats.moduleCount} Modules`}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            GRADED CLAIMS (T1 / T2 / T3)
          </div>
          <div className="mt-1 font-mono text-xl font-bold tabular-nums">
            <span className="text-teal-700 dark:text-teal-300">{stats.claims.T1}</span>
            {" / "}
            <span className="text-amber-700 dark:text-amber-300">{stats.claims.T2}</span>
            {" / "}
            <span className="text-rose-700 dark:text-rose-300">{stats.claims.T3}</span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            L2 CALIBRATION LABS
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums dark:text-blue-400">
            {stats.l2Count}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            L3 EPISTEMIC DRAWERS
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-indigo-700 tabular-nums dark:text-indigo-400">
            {stats.l3Count}
          </div>
        </div>
      </div>

      {/* 6 Tiers / 12 Modules */}
      <div className="space-y-5">
        {tiers.map((tier) => (
          <section
            key={tier.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  {tier.id}
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {tier.title}
                </h2>
              </div>
              {tier.description && (
                <span className="text-xs text-slate-500 max-w-md">{tier.description}</span>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {tier.moduleIds.map((mId) => {
                const mod = modules[mId];
                if (!mod) return null;
                const stage = getStageForModule(mId);
                const done = authenticated && Boolean(completed[mId]);

                return (
                  <Link
                    key={mId}
                    href={`/pit/${mId}`}
                    className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3 hover:border-blue-300 hover:bg-white transition dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-700"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-bold text-blue-700 dark:text-blue-300">
                          {mod.id} · {mod.buildStage}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-500">
                          {done && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                          )}
                          {stage.beltName}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition dark:text-slate-100 dark:group-hover:text-blue-300">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-400">
                        {mod.canonicalFocus}
                      </p>
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 pt-1">
                      <span>
                        {Object.keys(mod.pass2?.calibrationLabs || {}).length} L2 Labs ·{" "}
                        {Object.keys(mod.pass2?.epistemicDrawers || {}).length} L3 Drawers
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400">
                        Study <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
