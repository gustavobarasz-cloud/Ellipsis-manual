"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronDown, Lock, Sparkles } from "lucide-react";
import blackBeltData from "../../data/dojo/blackBelt.json";
import { BLACK_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { BlackBeltModel } from "../pictorial/BlackBeltModels";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import {
  BlackBeltCodexExplorer,
  BlackBeltWeekLab,
  BlackDialectSwitcher,
  DropRopeTrainerWidget,
} from "./BlackBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import {
  BlackBeltEpistemicReference,
  DojoLabEnhancementPanel,
  ExtendedPartView,
} from "./ExtendedPartView";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "Bk1", label: "Bk1 · Room Read" },
  { id: "Bk2", label: "Bk2 · Downshift" },
  { id: "Bk3", label: "Bk3 · Bridge Self" },
  { id: "Bk4", label: "Bk4 · Frame Shift" },
  { id: "Bk5", label: "Bk5 · Drop Rope" },
  { id: "Bk6", label: "Bk6 · Deadlocks" },
  { id: "CODEX", label: "Master Codex (29)" },
  { id: "SEAMS", label: "Seams & Drop-Rope" },
  { id: "EPISTEMIC", label: "Epistemic Audits" },
  { id: "GRID", label: "Steer & Guard Grid" },
  { id: "CAP", label: "Capstone Gauntlet" },
];

const BASE_DAY_TABS = [
  { id: "P1", label: "Part 1" },
  { id: "P2", label: "Part 2" },
  { id: "P3", label: "Part 3" },
  { id: "Lab", label: "Drills & Lab" },
  { id: "Sat", label: "Synthesis & Research" },
];

export default function BlackBeltClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    authenticated,
    personalState,
    updatePersonalState,
    openRungFocus,
    setPasscodeModalOpen,
  } = useWorkstation();

  const paramWeek = searchParams.get("week");
  const paramDay = searchParams.get("day");

  const normalizeDay = (d) => {
    if (d === "Mon") return "P1";
    if (d === "Tue") return "P2";
    if (d === "Wed") return "P3";
    return d;
  };
  const isValidDay = (d) => {
    const norm = normalizeDay(d);
    return BASE_DAY_TABS.some((x) => x.id === norm) || /^P[45]$/.test(norm || "");
  };

  const [activeTab, setActiveTab] = useState(
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "Bk1"
  );
  const [activeDay, setActiveDay] = useState(
    paramDay && isValidDay(paramDay) ? normalizeDay(paramDay) : "P1"
  );

  useEffect(() => {
    if (paramWeek && TABS.some((t) => t.id === paramWeek)) {
      setActiveTab(paramWeek);
    }
    if (paramDay && isValidDay(paramDay)) {
      setActiveDay(normalizeDay(paramDay));
    }
  }, [paramWeek, paramDay]);

  const chooseTab = (tabId) => {
    setActiveTab(tabId);
    setActiveDay("P1");
    router.replace(`/dojo/black?week=${tabId}`, { scroll: true });
  };

  const isWeek = /^Bk[1-6]$/.test(activeTab);
  const weekData = isWeek
    ? (blackBeltData.weeks || []).find((w) => w.id === activeTab)
    : null;
  const pairing = isWeek ? BLACK_WEEK_PAIRINGS[activeTab] : null;

  const extendedParts = isWeek ? DOJO_EXTENDED_PARTS[activeTab] || [] : [];
  const dayTabs = [
    ...BASE_DAY_TABS.slice(0, 3),
    ...extendedParts.map((ep) => ({ id: ep.id, label: ep.tabLabel })),
    ...BASE_DAY_TABS.slice(3),
  ];
  const activeExtendedPart =
    extendedParts.find((ep) => ep.id === activeDay) || null;
  const effectiveDay =
    activeExtendedPart || BASE_DAY_TABS.some((d) => d.id === activeDay)
      ? activeDay
      : "P1";

  const partIndex = effectiveDay === "P2" ? 1 : effectiveDay === "P3" ? 2 : 0;
  const isPartDay = ["P1", "P2", "P3"].includes(effectiveDay);
  const currentPart = isPartDay ? weekData?.parts?.[partIndex] : null;

  const partNoteKey = `black:${activeTab}:${effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            href="/dojo"
            className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Dojo Belts
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Black Belt: Systems &amp; Bridges
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            openRungFocus({
              belt: "black",
              weekId: isWeek ? activeTab : "Bk1",
              partIndex,
              rungIndex: 0,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Open 9-Rung Contemplation Card
        </button>
      </div>

      {/* Horizontal Nav */}
      <div className="no-print flex gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {TABS.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => chooseTab(t.id)}
              className={`shrink-0 rounded-t-lg border border-b-0 px-3.5 py-2 font-mono text-xs transition ${
                active
                  ? "border-slate-200 bg-white font-semibold text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {activeTab === "INTRO" && blackBeltData.orientation && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Black Belt Architecture (v3 162-Rung + v4.3 Merged)
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{blackBeltData.orientation.question}”
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
              {blackBeltData.orientation.preview}
            </p>
            <OrigBlockRenderer blocks={blackBeltData.orientation.teaches} />
            {Array.isArray(blackBeltData.orientation.theoryItems) && (
              <div className="border-t border-slate-200 pt-4 space-y-2.5 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {blackBeltData.orientation.theoryHeading}
                </div>
                {blackBeltData.orientation.theoryItems.map((item, idx) => (
                  <p key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <RichInline text={item} />
                  </p>
                ))}
              </div>
            )}
            {Array.isArray(blackBeltData.orientation.bring) && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  What You Bring
                </div>
                <OrigBlockRenderer blocks={blackBeltData.orientation.bring} />
              </div>
            )}
            {Array.isArray(blackBeltData.orientation.edges) && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Black Belt Growing Edges
                </div>
                <OrigBlockRenderer blocks={blackBeltData.orientation.edges} />
              </div>
            )}
          </div>

          {blackBeltData.sanctuaryL4Pairing && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6 space-y-3 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                Sanctuary Layer 4 Pairing · {blackBeltData.sanctuaryL4Pairing.name}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                {blackBeltData.sanctuaryL4Pairing.intro}
              </p>
              <Link
                href="/sanctuary/L4"
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                Open Sanctuary Layer 4 →
              </Link>
            </div>
          )}

          <BlackDialectSwitcher />
        </div>
      )}

      {/* WEEK VIEW */}
      {isWeek && weekData && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded border border-slate-300 bg-slate-900 px-2 py-0.5 font-semibold text-white dark:border-slate-700">
                    {weekData.id} · {weekData.short}
                  </span>
                  {pairing?.sanctuaryModule && (
                    <Link
                      href={`/sanctuary/${pairing.sanctuaryId}`}
                      className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                    >
                      Sanctuary {pairing.sanctuaryModule} ↗
                    </Link>
                  )}
                  <Link
                    href={`/dojo/post-mortems?week=${activeTab}`}
                    className="rounded border border-teal-200 bg-teal-50/70 px-2 py-0.5 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                  >
                    + Log Post-Mortem ↗
                  </Link>
                  {activeTab === "Bk5" && (
                    <button
                      type="button"
                      onClick={() => chooseTab("EPISTEMIC")}
                      className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                    >
                      Epistemic Audits (Extreme EM Claims) ↗
                    </button>
                  )}
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {weekData.title}
                </h2>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  {weekData.lead}
                </p>
              </div>
            </div>

            {weekData.guardrail && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                <span className="font-mono font-bold uppercase text-amber-700 mr-2 dark:text-amber-400">
                  Guardrail:
                </span>
                <RichInline text={weekData.guardrail} />
              </div>
            )}

            <div className={`grid gap-2 ${extendedParts.length > 0 ? "sm:grid-cols-3 lg:grid-cols-6" : "sm:grid-cols-5"}`}>
              {(weekData.assembly || []).slice(0, 3).map((a, idx) => (
                <div
                  key={`base-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="font-mono font-bold text-blue-700 dark:text-blue-300">
                    {a.day}
                  </div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-400 leading-snug">
                    {a.task}
                  </div>
                </div>
              ))}
              {extendedParts.map((ep) => (
                <div
                  key={ep.id}
                  className="rounded-xl border border-blue-200 bg-blue-50/50 p-2.5 text-[11px] dark:border-blue-900/60 dark:bg-blue-950/30"
                >
                  <div className="font-mono font-bold text-blue-800 dark:text-blue-300">
                    {ep.tabLabel}
                  </div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-300 leading-snug">
                    {ep.assemblySummary}
                  </div>
                </div>
              ))}
              {(weekData.assembly || []).slice(3).map((a, idx) => (
                <div
                  key={`tail-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="font-mono font-bold text-blue-700 dark:text-blue-300">
                    {a.day}
                  </div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-400 leading-snug">
                    {a.task}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <BlackBeltModel weekId={activeTab} />

          {/* Day Sub-Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {dayTabs.map((dt) => (
              <button
                key={dt.id}
                type="button"
                onClick={() => setActiveDay(dt.id)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition ${
                  effectiveDay === dt.id
                    ? "border-blue-600 bg-blue-600 font-semibold text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {dt.label}
              </button>
            ))}
          </div>

          {/* Part 1 / 2 / 3 */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {activeTab} · Part {currentPart.n || partIndex + 1}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {currentPart.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openRungFocus({
                        belt: "black",
                        weekId: activeTab,
                        partIndex,
                        rungIndex: 0,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Contemplate Part {partIndex + 1} · 9 Rungs
                  </button>
                </div>

                {currentPart.layer1 && (
                  <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                    <RichInline text={currentPart.layer1} />
                  </p>
                )}

                {currentPart.layer1Table?.headers && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                          {currentPart.layer1Table.headers.map((h, hi) => (
                            <th key={hi} className="px-3.5 py-2.5 font-mono text-[10px] uppercase text-slate-500">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {(currentPart.layer1Table.rows || []).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-3.5 py-2.5 align-top ${
                                  ci === 0
                                    ? "font-semibold text-slate-900 dark:text-slate-100"
                                    : "text-slate-600 dark:text-slate-300"
                                }`}
                              >
                                <RichInline text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {currentPart.layer2 && (
                  <div className="space-y-3">
                    {currentPart.layer2.plain && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                        <span className="font-mono text-[10px] font-bold uppercase text-slate-500 block mb-1">
                          Execution Mechanism
                        </span>
                        <RichInline text={currentPart.layer2.plain} />
                      </div>
                    )}
                    <div className="grid gap-3 md:grid-cols-2 text-xs">
                      {currentPart.layer2.office && (
                        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                          <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
                            Office Dojo Transfer
                          </div>
                          <RichInline text={currentPart.layer2.office} />
                        </div>
                      )}
                      {currentPart.layer2.personal && (
                        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
                          <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                            Personal Dojo Transfer
                          </div>
                          <RichInline text={currentPart.layer2.personal} />
                        </div>
                      )}
                    </div>
                    {currentPart.layer2.nonExample && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                        <span className="font-mono text-[10px] font-bold uppercase text-rose-700 mr-2 dark:text-rose-300">
                          Non-Example / Trap:
                        </span>
                        <RichInline text={currentPart.layer2.nonExample} />
                      </div>
                    )}
                    {currentPart.layer2.rule && (
                      <div className="rounded-xl border-l-4 border border-teal-200 border-l-teal-600 bg-teal-50/60 px-4 py-3 text-xs text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 mb-1 dark:text-teal-400">
                          Operational Rule
                        </div>
                        <RichInline text={currentPart.layer2.rule} />
                      </div>
                    )}
                  </div>
                )}

                {currentPart.layer3 && (
                  <details className="rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
                    <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center justify-between">
                      <span>Layer 3 · Developmental &amp; Cross-Cultural Deepening</span>
                      <ChevronDown className="h-4 w-4" />
                    </summary>
                    <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600 leading-relaxed dark:border-slate-800 dark:text-slate-300">
                      <RichInline text={currentPart.layer3} />
                    </div>
                  </details>
                )}

                {(currentPart.notes || currentPart.sourceTable) && (
                  <details className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                    <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                      <span>Canonical Source Notes &amp; Reference Table ({currentPart.tableHeading || currentPart.title})</span>
                      <ChevronDown className="h-4 w-4" />
                    </summary>
                    <div className="border-t border-slate-200 p-4 space-y-3 text-xs dark:border-slate-800">
                      {Array.isArray(currentPart.notes) &&
                        currentPart.notes.map((n, ni) => (
                          <p key={ni} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <RichInline text={n} />
                          </p>
                        ))}
                      {currentPart.sourceTable?.headers && (
                        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                                {currentPart.sourceTable.headers.map((h, hi) => (
                                  <th key={hi} className="px-3.5 py-2 font-mono text-[10px] uppercase text-slate-500">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {(currentPart.sourceTable.rows || []).map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-3.5 py-2 align-top">
                                      <RichInline text={cell} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </details>
                )}

                {/* Personal Part Note */}
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Personal Systems Log ({activeTab} · {activeDay})
                  </label>
                  {authenticated ? (
                    <textarea
                      rows={3}
                      value={partNoteVal}
                      onChange={(e) =>
                        updatePersonalState((prev) => ({
                          ...prev,
                          partNotes: { ...prev.partNotes, [partNoteKey]: e.target.value },
                        }))
                      }
                      placeholder="Log room observations, brokerage downshifts, or systemic reframes..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPasscodeModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                    >
                      <Lock className="h-3 w-3" />
                      Unlock Personal Notes to Log Observations
                    </button>
                  )}
                </div>
              </article>
            </div>
          )}

          {activeExtendedPart && (
            <ExtendedPartView
              beltId="black"
              weekId={activeTab}
              part={activeExtendedPart}
            />
          )}

          {effectiveDay === "Lab" && (
            <div className="space-y-6">
              <BlackBeltWeekLab weekData={weekData} />
              <DojoLabEnhancementPanel weekId={activeTab} />
            </div>
          )}

          {effectiveDay === "Sat" && (
            <div className="space-y-6">
              {weekData.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · {weekData.connect.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {weekData.connect.intro}
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                          {(weekData.connect.headers || []).map((h, i) => (
                            <th key={i} className="px-3.5 py-2.5 font-mono text-[10px] uppercase text-slate-500">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {(weekData.connect.rows || []).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3.5 py-2.5 align-top">
                                <RichInline text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {(weekData.connect.paras || []).map((p, pi) => (
                      <p key={pi} className="leading-relaxed">
                        <RichInline text={p} />
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {weekData.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further · {weekData.research.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {weekData.research.intro}
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                          {(weekData.research.headers || []).map((h, i) => (
                            <th key={i} className="px-3.5 py-2.5 font-mono text-[10px] uppercase text-slate-500">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {(weekData.research.rows || []).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3.5 py-2.5 align-top">
                                <RichInline text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MASTER CODEX (29) */}
      {activeTab === "CODEX" && <BlackBeltCodexExplorer />}

      {/* SEAMS & DROP-THE-ROPE */}
      {activeTab === "SEAMS" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
                v4.3 Cross-Module Tensions ({(blackBeltData.seams || []).length})
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Seven Cross-Module Seams &amp; Resolutions
              </h2>
            </div>
            <div className="space-y-3">
              {(blackBeltData.seams || []).map((s, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {idx + 1}. {s.title}
                  </div>
                  <div className="text-rose-800 dark:text-rose-300 leading-relaxed">
                    <strong>Tension:</strong> <RichInline text={s.tension} />
                  </div>
                  <div className="text-teal-900 dark:text-teal-300 leading-relaxed">
                    <strong>Synthesis:</strong> <RichInline text={s.resolution} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <DropRopeTrainerWidget />
        </div>
      )}

      {/* EPISTEMIC AUDITS (BLACK BELT EXTREME CHAPTERS) */}
      {activeTab === "EPISTEMIC" && <BlackBeltEpistemicReference />}

      {/* STEER & GUARD GRID */}
      {activeTab === "GRID" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
            Torbert Action Logics · Steer · Guard · Bridges (v4.3 Merged)
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Complete Systems &amp; Bridges Developmental Grid
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(blackBeltData.gridStages || []).map((st, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-2.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {st.t || st.n}
                  </span>
                  {st.edge && (
                    <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                      Edge Stage
                    </span>
                  )}
                </div>
                <div className="font-mono text-[10px] text-slate-500">
                  DMIS: {st.dm}
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
                      STEER
                    </div>
                    {(st.steer || []).map((line, li) => (
                      <div key={li}>• {line}</div>
                    ))}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold text-teal-700 dark:text-teal-300">
                      GUARD
                    </div>
                    {(st.guard || []).map((line, li) => (
                      <div key={li}>• {line}</div>
                    ))}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                      BRIDGES
                    </div>
                    {(st.bridges || []).map((line, li) => (
                      <div key={li}>• {line}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CAPSTONE GAUNTLET */}
      {activeTab === "CAP" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-600">
              Black Belt Final Gauntlet
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Five Live &amp; Rehearsed Black Belt Tests
            </h2>
            {blackBeltData.capstone?.intro && (
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {blackBeltData.capstone.intro}
              </p>
            )}
          </div>

          <div className="space-y-3">
            {(blackBeltData.gauntletCriteria || []).map((g) => {
              const checked = Boolean(
                personalState?.blackBelt?.gauntletChecks?.[g.id]
              );
              return (
                <div
                  key={g.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (!authenticated) {
                        setPasscodeModalOpen(true);
                        return;
                      }
                      updatePersonalState((prev) => ({
                        ...prev,
                        blackBelt: {
                          ...prev.blackBelt,
                          gauntletChecks: {
                            ...prev.blackBelt.gauntletChecks,
                            [g.id]: e.target.checked,
                          },
                        },
                      }));
                    }}
                    className="mt-0.5 h-4 w-4 accent-slate-900"
                  />
                  <div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                      {g.title}
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{g.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {blackBeltData.capstone?.extra?.map((ex, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                {ex.title}
              </div>
              <OrigBlockRenderer blocks={ex.blocks} />
            </div>
          ))}

          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase text-slate-500">
              Black Belt Gauntlet Debrief ({blackBeltData.capstone?.debriefPrompt})
            </label>
            {authenticated ? (
              <textarea
                rows={4}
                value={personalState?.blackBelt?.capstoneDebrief || ""}
                onChange={(e) =>
                  updatePersonalState((prev) => ({
                    ...prev,
                    blackBelt: {
                      ...prev.blackBelt,
                      capstoneDebrief: e.target.value,
                    },
                  }))
                }
                placeholder="Write your final Systems & Bridges reflection..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPasscodeModalOpen(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                Unlock Personal Notes to Save Debrief
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
