"use client";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Compass,
  Feather,
  Layers,
  Lock,
  Search,
  Sparkles,
  Unlock,
} from "lucide-react";
import { ENCYCLOPEDIA_WINGS, MASTERY_STAGES } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { getRungEntry } from "../../lib/rungs";
import { SANCTUARY_STAGES } from "../../data/sanctuaryRebuild";

const WING_ICONS = {
  dojo: Compass,
  sanctuary: Feather,
  mentalism: Brain,
  "power-dynamics": Layers,
};

const WING_STYLE = {
  teal: "border-teal-200 hover:border-teal-300 dark:border-teal-900/60",
  indigo: "border-indigo-200 hover:border-indigo-300 dark:border-indigo-900/60",
  violet: "border-violet-200 hover:border-violet-300 dark:border-violet-900/60",
  amber: "border-amber-200 hover:border-amber-300 dark:border-amber-900/60",
};

const WING_BADGE = {
  teal: "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800",
  indigo: "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  violet: "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
  amber: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
};

export default function AtlasHomeClient({ telemetry }) {
  const {
    authenticated,
    personalState,
    setCommandOpen,
    setPasscodeModalOpen,
    openRungFocus,
  } = useWorkstation();

  const pinned = personalState?.pinnedSeed || {
    belt: "white",
    weekId: "W1",
    partIndex: 0,
    rungIndex: 0,
  };

  const pinnedEntry = getRungEntry(
    pinned.belt || "white",
    pinned.weekId || "W1",
    pinned.partIndex ?? 0,
    pinned.rungIndex ?? 0
  );
  const pinnedRung = pinnedEntry.rung;

  const drillsCompleted = Object.values(
    personalState?.completedDrills || {}
  ).filter(Boolean).length;
  const postMortemsCount = (personalState?.postMortems || []).length;
  const rungsWritten = Object.values(personalState?.rungNotes || {}).filter(
    (v) => v && v.trim().length > 0
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* HERO */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <span>Personal Communication &amp; Human Dynamics Atlas</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-blue-600 dark:text-blue-400 tabular-nums">
                {telemetry.weeks} Modules · {telemetry.codexCount} Codex · {telemetry.glossaryTerms} Terms · {telemetry.rungs} Rungs
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Visual Mastery Across Pressure, Craft &amp; Presence
            </h1>
            <p className="text-base text-slate-600 leading-relaxed dark:text-slate-300">
              An executive encyclopedia built for visual thinking: embodied communication
              craft united with <em>Six-Minute X-Ray</em>, <em>The Ellipsis Manual</em>, and{" "}
              <em>Training Planner 1</em> inside <strong>Communication Mastery</strong>, the closeness
              track in <strong>The Sanctuary</strong>, the{" "}
              <strong>Mentalist Curriculum &amp; Engine</strong> (Mental Math, Memory Palace &amp; {telemetry.mentalismModules || 13} Mind Palace rooms), and the{" "}
              <strong>Power Studio &amp; Nine-Room Salon</strong>.
            </p>
          </div>
        </div>

        {/* Search + Status Bar */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="flex flex-1 min-w-[260px] items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-500 shadow-sm hover:border-blue-300 transition dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
          >
            <span className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-slate-400" />
              Search Belts, Sanctuary, Mentalist Curriculum, Mental Math, Memory Palace, Power Studio, or {telemetry.glossaryTerms} terms...
            </span>
            <kbd className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-700 dark:bg-slate-800">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/study-plan"
            className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-100/80 transition dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-950"
          >
            <Compass className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Study Plan Key</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setPasscodeModalOpen(true)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${
              authenticated
                ? "border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            }`}
          >
            {authenticated ? (
              <>
                <Unlock className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span>Personal Sync Active</span>
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 text-slate-400" />
                <span>Unlock Personal Notes</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* PINNED 9-RUNG PRACTICE SEED (Chanting / Meditation Companion) */}
      <section className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/70 via-white to-teal-50/40 p-5 sm:p-6 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-teal-950/20">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {authenticated ? "Pinned Contemplation Seed" : "Contemplation Practice Seed"} ·{" "}
                {pinnedEntry.beltLabel} · {pinnedEntry.weekId} · Part {pinnedEntry.partIndex + 1} · Rung {pinnedEntry.rungIndex}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {pinnedRung?.name || "Arrive (Rung 0)"} — {pinnedEntry.partTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
              {pinnedRung?.md}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => openRungFocus(pinned)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition shadow-sm"
            >
              Open 9-Rung Focus Card
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/dojo/${pinnedEntry.beltId}?week=${pinnedEntry.weekId}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Read {pinnedEntry.weekId} Lesson
            </Link>
          </div>
        </div>

        {authenticated && (
          <div className="mt-4 pt-3 border-t border-indigo-200/60 flex flex-wrap gap-6 font-mono text-xs text-slate-600 dark:border-indigo-900/50 dark:text-slate-300">
            <div>
              9-Rung Notes:{" "}
              <strong className="text-indigo-700 tabular-nums dark:text-indigo-300">
                {rungsWritten} / {telemetry.rungs}
              </strong>
            </div>
            <div>
              Field Drills:{" "}
              <strong className="text-blue-700 tabular-nums dark:text-blue-300">
                {drillsCompleted}
              </strong>
            </div>
            <div>
              Post-Mortems:{" "}
              <Link
                href="/dojo/post-mortems"
                className="font-bold text-teal-700 tabular-nums hover:underline dark:text-teal-300"
              >
                {postMortemsCount}
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* ENCYCLOPEDIA WINGS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
              Encyclopedia Architecture
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Wings &amp; Future Shelves
            </h2>
          </div>
          <Link
            href="/glossary"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Explore {telemetry.glossaryTerms} Canonical Terms →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ENCYCLOPEDIA_WINGS.map((wing) => {
            const Icon = WING_ICONS[wing.id] || Compass;
            const cardInner = (
              <div
                className={`h-full rounded-2xl border bg-white p-6 transition shadow-sm flex flex-col justify-between gap-4 dark:bg-slate-900 ${
                  WING_STYLE[wing.accent]
                } ${wing.href ? "hover:shadow-md" : "opacity-80"}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        WING_BADGE[wing.accent]
                      }`}
                    >
                      {wing.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {wing.name}
                    </h3>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {wing.subtitle}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    {wing.description}
                  </p>
                </div>

                {wing.href ? (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Enter {wing.name} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                ) : (
                  <div className="font-mono text-[11px] text-slate-400">
                    Add data shelf under src/lib/shelves.js when ready
                  </div>
                )}
              </div>
            );

            return wing.href ? (
              <Link key={wing.id} href={wing.href} className="block">
                {cardInner}
              </Link>
            ) : (
              <div key={wing.id}>{cardInner}</div>
            );
          })}
        </div>
      </section>

      {/* 4-STAGE MASTERY MATRIX */}
      <section className="space-y-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            The two tracks
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Four belts, and four Sanctuary stages
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Stage &amp; Belt
                </th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Core Pocket Check
                </th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Communication Mastery (Craft + 6MX &amp; Ellipsis)
                </th>
                <th className="px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  The Sanctuary
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MASTERY_STAGES.map((stage, stageIdx) => {
                const sanc = SANCTUARY_STAGES[stageIdx];
                return (
                <tr
                  key={stage.id}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                >
                  <td className="px-4 py-3.5 align-top">
                    <div className="font-mono text-[10px] text-slate-400">
                      STAGE {stage.stageNumber}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {stage.beltName}
                    </div>
                    <div className="text-slate-500">{stage.theme}</div>
                  </td>
                  <td className="px-4 py-3.5 align-top italic text-slate-600 dark:text-slate-300">
                    “{stage.pocketQuestion}”
                  </td>
                  <td className="px-4 py-3.5 align-top space-y-2 max-w-md">
                    <Link
                      href={stage.dojoHref}
                      className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 font-mono font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                    >
                      {stage.dojoStatus} →
                    </Link>
                    {stage.integratedSummary && (
                      <p className="text-slate-600 leading-relaxed dark:text-slate-400">
                        {stage.integratedSummary}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {(stage.integratedTags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    {sanc && (
                      <Link
                        href={`/sanctuary/${sanc.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-medium text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
                      >
                        Stage {sanc.n} · {sanc.data?.stage?.title} →
                      </Link>
                    )}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
