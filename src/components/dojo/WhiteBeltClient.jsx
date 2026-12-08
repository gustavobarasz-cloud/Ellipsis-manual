"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronDown, Printer, Sparkles } from "lucide-react";
import whiteBeltData from "../../data/dojo/whiteBelt.json";
import { WHITE_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { WhiteBeltModel } from "../pictorial/WhiteBeltModels";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import { WhiteBeltFridayWorkshop, WhiteBeltThursdayLab } from "./WhiteBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import { DojoLabEnhancementPanel, ExtendedPartView } from "./ExtendedPartView";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "W1", label: "W1 · Body" },
  { id: "W2", label: "W2 · Fallbacks" },
  { id: "W3", label: "W3 · Hooks" },
  { id: "W4", label: "W4 · Triage" },
  { id: "W5", label: "W5 · Clean No" },
  { id: "W6", label: "W6 · Hold Line" },
  { id: "GUARD", label: "Guard Grid" },
  { id: "CAP", label: "Capstone" },
];

const BASE_DAY_TABS = [
  { id: "Mon", label: "Part 1 · Mon" },
  { id: "Tue", label: "Part 2 · Tue" },
  { id: "Wed", label: "Part 3 · Wed" },
  { id: "Thu", label: "Thu · Lab" },
  { id: "Fri", label: "Fri · Workshop" },
  { id: "Sat", label: "Synthesis & Research" },
];

export default function WhiteBeltClient() {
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

  const isValidDay = (d) =>
    BASE_DAY_TABS.some((x) => x.id === d) || /^P[45]$/.test(d || "");

  const [activeTab, setActiveTab] = useState(
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "W1"
  );
  const [activeDay, setActiveDay] = useState(
    paramDay && isValidDay(paramDay) ? paramDay : "Mon"
  );

  useEffect(() => {
    if (paramWeek && TABS.some((t) => t.id === paramWeek)) {
      setActiveTab(paramWeek);
    }
    if (paramDay && isValidDay(paramDay)) {
      setActiveDay(paramDay);
    }
  }, [paramWeek, paramDay]);

  const chooseTab = (tabId) => {
    setActiveTab(tabId);
    setActiveDay("Mon");
    router.replace(`/dojo/white?week=${tabId}`, { scroll: true });
  };

  const orig = whiteBeltData.orig || {};
  const weeks = whiteBeltData.weeks || {};
  const isWeek = /^W[1-6]$/.test(activeTab);
  const weekData = isWeek ? weeks[activeTab] : null;
  const origWeek = isWeek ? orig.modules?.[activeTab] : null;
  const pairing = isWeek ? WHITE_WEEK_PAIRINGS[activeTab] : null;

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
      : "Mon";

  const partIndex = effectiveDay === "Tue" ? 1 : effectiveDay === "Wed" ? 2 : 0;
  const currentPart = weekData?.parts?.[effectiveDay];
  const origPart = origWeek?.deepened?.parts?.[partIndex];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Breadcrumb + Header */}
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
            White Belt: Guard &amp; Regulate
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            openRungFocus({
              belt: "white",
              weekId: isWeek ? activeTab : "W1",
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

      {/* Horizontal Week / Section Nav */}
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

      {/* OVERVIEW TAB */}
      {activeTab === "INTRO" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
              White Belt Architecture
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{orig.belt?.question}”
            </h2>
            <OrigBlockRenderer blocks={orig.whiteIntro?.teaches} />
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono font-bold text-slate-700 mb-1 dark:text-slate-200">
                  TWO DOJOS, ONE INTEGRATED SKILL
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <RichInline text={orig.whiteIntro?.twoDojos} />
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono font-bold text-slate-700 mb-1 dark:text-slate-200">
                  WEEKLY RHYTHM
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <RichInline text={orig.whiteIntro?.rhythm} />
                </p>
              </div>
            </div>
            {Array.isArray(orig.whiteIntro?.bring) && orig.whiteIntro.bring.length > 0 && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  What You Bring
                </div>
                <OrigBlockRenderer blocks={orig.whiteIntro.bring} />
              </div>
            )}
            {Array.isArray(orig.whiteIntro?.edges) && orig.whiteIntro.edges.length > 0 && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Your Growing Edges
                </div>
                <OrigBlockRenderer blocks={orig.whiteIntro.edges} />
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Ten Core Operating Rules
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {(orig.rules || []).map((r) => (
                <div
                  key={r.n}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="font-mono font-bold text-teal-700 dark:text-teal-300">
                    {r.n}. {r.name}
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    <RichInline text={r.md} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* WEEK VIEWS (W1-W6) */}
      {isWeek && weekData && (
        <div className="space-y-6">
          {/* Week Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded border border-teal-200 bg-teal-50 px-2 py-0.5 font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                    {weekData.code}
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
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {weekData.title}
                </h2>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Core Question: “{weekData.question}”
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
              <span className="font-mono font-semibold text-slate-500 uppercase mr-2">
                Deliverable:
              </span>
              {weekData.deliverable}
            </div>

            {/* Assembly Strip */}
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
                    {a.txt}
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
                    {a.txt}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pictorial Philosophy Model for this Week */}
          <WhiteBeltModel weekId={activeTab} />

          {/* Day / Section Sub-Tabs */}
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

          {/* Mon / Tue / Wed Parts */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Deepened Curriculum · {activeTab} · {activeDay}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {currentPart.author}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openRungFocus({
                        belt: "white",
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

                {currentPart.audit && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                    {currentPart.audit}
                  </div>
                )}

                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                  {(currentPart.l1_bullets || []).map((b, bi) => (
                    <li
                      key={bi}
                      className="rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <RichInline text={b} />
                    </li>
                  ))}
                </ul>

                {currentPart.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                          {currentPart.table.head.map((h, hi) => (
                            <th
                              key={hi}
                              className="px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {currentPart.table.rows.map((row, ri) => (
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

                {currentPart.rule && (
                  <div className="rounded-xl border-l-4 border border-teal-200 border-l-teal-600 bg-teal-50/60 px-4 py-3 text-xs text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 mb-1 dark:text-teal-400">
                      Operational Rule
                    </div>
                    <RichInline text={currentPart.rule} />
                  </div>
                )}

                <div className="grid gap-3 md:grid-cols-2 text-xs">
                  {currentPart.office && (
                    <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/30">
                      <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
                        Office Dojo Transfer
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichInline text={currentPart.office} />
                      </p>
                    </div>
                  )}
                  {currentPart.personal && (
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
                      <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                        Personal Dojo Transfer
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichInline text={currentPart.personal} />
                      </p>
                    </div>
                  )}
                </div>

                {currentPart.non && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                    <span className="font-mono text-[10px] font-bold uppercase text-rose-700 mr-2 dark:text-rose-300">
                      Common Trap / Non-Example:
                    </span>
                    <RichInline text={currentPart.non} />
                  </div>
                )}

                {currentPart.l3_title && (
                  <details className="rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
                    <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center justify-between">
                      <span>{currentPart.l3_title}</span>
                      <ChevronDown className="h-4 w-4" />
                    </summary>
                    <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600 leading-relaxed dark:border-slate-800 dark:text-slate-300">
                      <RichInline text={currentPart.l3_body} />
                    </div>
                  </details>
                )}

                {origPart?.pre && (
                  <details className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                    <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                      <span>Canonical Lens Cards &amp; Evidence Table ({origPart.title})</span>
                      <ChevronDown className="h-4 w-4" />
                    </summary>
                    <div className="border-t border-slate-200 p-4 dark:border-slate-800">
                      <OrigBlockRenderer blocks={origPart.pre} />
                    </div>
                  </details>
                )}
              </article>
            </div>
          )}

          {activeExtendedPart && (
            <ExtendedPartView
              beltId="white"
              weekId={activeTab}
              part={activeExtendedPart}
            />
          )}

          {effectiveDay === "Thu" && (
            <div className="space-y-6">
              <WhiteBeltThursdayLab weekId={activeTab} />
              <DojoLabEnhancementPanel weekId={activeTab} />
            </div>
          )}
          {effectiveDay === "Fri" && <WhiteBeltFridayWorkshop weekId={activeTab} />}

          {effectiveDay === "Sat" && origWeek?.deepened && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                  Synthesis · Connect &amp; Argue
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {origWeek.deepened.connect?.title}
                </h3>
                <OrigBlockRenderer blocks={origWeek.deepened.connect?.blocks} />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                  Research Further
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {origWeek.deepened.research?.title}
                </h3>
                <OrigBlockRenderer blocks={origWeek.deepened.research?.blocks} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* GUARD GRID VIEW */}
      {activeTab === "GUARD" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
              Torbert Developmental Action Logics
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Guard Stages &amp; Fallback Profiles
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {(orig.guardStages || []).map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-2 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {st.n}
                    </span>
                    {st.edge && (
                      <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                        Growing Edge
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-[10px] text-slate-500">
                    <span>Power: {st.pw}</span>
                    <span>·</span>
                    <span>Defense: {st.dm}</span>
                  </div>
                  {Array.isArray(st.guard) && st.guard.length > 0 && (
                    <ul className="space-y-1 border-t border-slate-200/70 pt-2 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {st.guard.map((line, li) => (
                        <li key={li}>• {line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Personal Guard Marks
            </h3>
            {!authenticated ? (
              <button
                type="button"
                onClick={() => setPasscodeModalOpen(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                Unlock Personal Notes to Edit Guard Marks
              </button>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                {[
                  ["homeBase", "My Home Base Stage"],
                  ["fallback", "Primary Fallback Under Pressure"],
                  ["edge", "Current Growing Edge"],
                ].map(([k, lbl]) => (
                  <div key={k}>
                    <label className="block font-mono text-[10px] text-slate-500 mb-1">
                      {lbl}
                    </label>
                    <input
                      value={personalState?.whiteBelt?.guardMarks?.[k] || ""}
                      onChange={(e) =>
                        updatePersonalState((prev) => ({
                          ...prev,
                          whiteBelt: {
                            ...prev.whiteBelt,
                            guardMarks: {
                              ...prev.whiteBelt.guardMarks,
                              [k]: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CAPSTONE VIEW */}
      {activeTab === "CAP" && orig.capstone && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                  White Belt Capstone
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  Three Observable Belt Tests
                </h2>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Field Brief
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{orig.capstone.intro}</p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Done</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Test</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Setting</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">
                      Observable Pass Criteria
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {orig.capstone.tests.map((t, i) => {
                    const checked = Boolean(
                      personalState?.whiteBelt?.capstone?.officialTests?.[i]
                    );
                    return (
                      <tr key={i}>
                        <td className="p-3">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              if (!authenticated) {
                                setPasscodeModalOpen(true);
                                return;
                              }
                              updatePersonalState((prev) => {
                                const arr = [
                                  ...(prev.whiteBelt.capstone.officialTests || [
                                    false,
                                    false,
                                    false,
                                  ]),
                                ];
                                arr[i] = e.target.checked;
                                return {
                                  ...prev,
                                  whiteBelt: {
                                    ...prev.whiteBelt,
                                    capstone: {
                                      ...prev.whiteBelt.capstone,
                                      officialTests: arr,
                                    },
                                  },
                                };
                              });
                            }}
                            className="h-4 w-4 accent-teal-600"
                          />
                        </td>
                        <td className="p-3 font-semibold">{t.name}</td>
                        <td className="p-3 text-slate-500">{t.setting}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{t.pass}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
              <b>Test 1 Counterpart Brief:</b> {orig.capstone.counterpartNote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
