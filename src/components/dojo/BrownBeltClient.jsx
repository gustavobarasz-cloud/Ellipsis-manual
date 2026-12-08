"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Sparkles } from "lucide-react";
import brownBeltData from "../../data/dojo/brownBelt.json";
import { BROWN_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { BrownBeltModel } from "../pictorial/BrownBeltModels";
import { ProseMarkdown, RichInline } from "../shared/RichMarkdown";
import {
  BrownBeltFridayWorkshop,
  BrownBeltThursdayLab,
  BrownDialectDesk,
} from "./BrownBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import {
  DojoLabEnhancementPanel,
  ExtendedPartView,
  useMergedGlossaryTerms,
} from "./ExtendedPartView";
import {
  DojoDayTabBar,
  DojoPartPager,
  DojoWeekRoadmapToggle,
  EditorialAccordion,
  EditorialCallout,
} from "./DojoWeekControls";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "Br1", label: "Br1 · Face & Ask" },
  { id: "Br2", label: "Br2 · Two Tracks" },
  { id: "Br3", label: "Br3 · Bilingual" },
  { id: "Br4", label: "Br4 · Reveal" },
  { id: "Br5", label: "Br5 · Steer" },
  { id: "Br6", label: "Br6 · Repair" },
  { id: "DIALECTS", label: "Dialect Desk" },
  { id: "CAP", label: "Golden Thread" },
];

const BASE_DAY_TABS = [
  { id: "Mon", label: "Part 1 · Mon" },
  { id: "Tue", label: "Part 2 · Tue" },
  { id: "Wed", label: "Part 3 · Wed" },
  { id: "Thu", label: "Thu · Lab" },
  { id: "Fri", label: "Fri · Deliverable" },
  { id: "Sat", label: "Synthesis & Research" },
];

export default function BrownBeltClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const lessonTopRef = useRef(null);
  const glossaryTerms = useMergedGlossaryTerms();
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
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "Br1"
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
    router.replace(`/dojo/brown?week=${tabId}`, { scroll: true });
  };

  const selectDayAndScroll = (dayId) => {
    setActiveDay(dayId);
    setTimeout(() => {
      lessonTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
  };

  const isWeek = /^Br[1-6]$/.test(activeTab);
  const weekData = isWeek
    ? (brownBeltData.weeks || []).find((w) => w.id === activeTab)
    : null;
  const pairing = isWeek ? BROWN_WEEK_PAIRINGS[activeTab] : null;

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
  const isPartDay = ["Mon", "Tue", "Wed"].includes(effectiveDay);
  const currentPart = isPartDay ? weekData?.parts?.[partIndex] : null;
  const deep = currentPart?.deep || null;

  const partNoteKey = `brown:${activeTab}:${effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const roadmapItems = isWeek
    ? [
        ...(weekData?.map || []).slice(0, 3).map((item, idx) => ({
          id: ["Mon", "Tue", "Wed"][idx] || "Mon",
          label: BASE_DAY_TABS[idx]?.label || `Part ${idx + 1}`,
          summary: item,
          isExtended: false,
        })),
        ...extendedParts.map((ep) => ({
          id: ep.id,
          label: ep.tabLabel,
          summary: ep.assemblySummary,
          isExtended: true,
        })),
        ...(weekData?.map || []).slice(3).map((item, idx) => ({
          id: idx === 0 ? "Thu" : "Fri",
          label: idx === 0 ? "Thu · Lab" : "Fri · Deliverable",
          summary: item,
          isExtended: false,
        })),
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-7 space-y-5">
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
            Brown Belt: Word, Reveal &amp; Steer
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            openRungFocus({
              belt: "brown",
              weekId: isWeek ? activeTab : "Br1",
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
      {activeTab === "INTRO" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Brown Belt Architecture (v4.3 Native)
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “What reality are my words building?”
            </h2>
            <p className="text-[15px] text-slate-600 leading-7 dark:text-slate-300">
              White Belt steadied the body. Blue Belt read the person accurately and let them
              feel met. Brown Belt trains linguistic craft: wrapping asks so dignity survives
              without swallowing your proposal, splitting Message from Metamessage, holding
              bilingual register across English / Rioplatense / Spanish, compressing 45-second
              self-disclosure, steering processes aloud, and repairing micro-ruptures cleanly
              without &ldquo;but&rdquo;.
            </p>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 text-xs">
              {(brownBeltData.weeks || []).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => chooseTab(w.id)}
                  className="text-left rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-amber-300 transition dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    {w.id} · {w.deliv}
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                    {w.title}
                  </div>
                  <div className="mt-1 text-slate-500 leading-relaxed">{w.q}</div>
                </button>
              ))}
            </div>
          </div>
          <BrownDialectDesk />
        </div>
      )}

      {/* WEEK VIEW */}
      {isWeek && weekData && (
        <div className="space-y-5">
          {/* Compact Week Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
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
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {weekData.title}
              </h2>
              <p className="text-sm font-medium text-slate-600 mt-1 dark:text-slate-300">
                Core Question: “{weekData.q}”
              </p>
            </div>

            {weekData.golden && (
              <EditorialCallout tone="amber" label="Golden Thread">
                {weekData.golden}
              </EditorialCallout>
            )}

            <DojoWeekRoadmapToggle
              items={roadmapItems}
              activeDay={effectiveDay}
              onSelectDay={setActiveDay}
            />
          </div>

          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar
              dayTabs={dayTabs}
              activeDay={effectiveDay}
              onSelectDay={setActiveDay}
            />
            <BrownBeltModel weekId={activeTab} />
          </div>

          {/* Mon / Tue / Wed Parts */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
                      {currentPart.day} · {deep?.author || currentPart.title}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {currentPart.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openRungFocus({
                        belt: "brown",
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

                {/* Deepened Layer 1 Mechanism & Evidence Table */}
                {deep?.l1Mechanism && (
                  <div className="space-y-2.5">
                    {deep.l1Title && (
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                        {deep.l1Title}
                      </div>
                    )}
                    <ProseMarkdown
                      markdown={deep.l1Mechanism}
                      glossaryTerms={glossaryTerms}
                    />
                  </div>
                )}

                {deep?.l1Head && deep?.l1Rows && (
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {deep.l1Head.map((h, hi) => (
                            <th
                              key={hi}
                              className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {deep.l1Rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-3 py-2.5 align-top leading-relaxed ${
                                  ci === 0
                                    ? "font-semibold text-slate-900 dark:text-slate-100"
                                    : "text-slate-600 dark:text-slate-300"
                                }`}
                              >
                                <RichInline text={cell} glossaryTerms={glossaryTerms} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Deepened Layer 2 Execution Mechanism & Worked Examples */}
                {deep?.l2Mechanism && (
                  <div className="space-y-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Execution Mechanism
                    </div>
                    <ProseMarkdown
                      markdown={deep.l2Mechanism}
                      glossaryTerms={glossaryTerms}
                    />
                  </div>
                )}

                {Array.isArray(deep?.l2Examples) && deep.l2Examples.length > 0 && (
                  <div className="space-y-3.5">
                    {deep.l2Examples.map(([lbl, body, tone], ei) => {
                      const calloutTone =
                        tone === "non" ? "rose" : tone === "brown" ? "teal" : "indigo";
                      return (
                        <EditorialCallout key={ei} tone={calloutTone} label={lbl}>
                          <RichInline text={body} glossaryTerms={glossaryTerms} />
                        </EditorialCallout>
                      );
                    })}
                  </div>
                )}

                {deep?.decisionRule && (
                  <EditorialCallout tone="teal" label="Operational Decision Rule">
                    <RichInline text={deep.decisionRule} glossaryTerms={glossaryTerms} />
                  </EditorialCallout>
                )}

                {deep?.handoff && (
                  <div className="text-xs text-slate-500 italic">
                    <b>Module Handoff:</b>{" "}
                    <RichInline text={deep.handoff} glossaryTerms={glossaryTerms} />
                  </div>
                )}

                {deep?.l3Title && (
                  <EditorialAccordion title={deep.l3Title} badge="Layer 3">
                    <RichInline text={deep.l3Body} glossaryTerms={glossaryTerms} />
                  </EditorialAccordion>
                )}

                {(currentPart.head || currentPart.notes) && (
                  <EditorialAccordion
                    title={`Canonical Reference Table (${currentPart.tableTitle || currentPart.title})`}
                    badge="Source Table"
                    badgeClassName="border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <div className="space-y-3">
                      {Array.isArray(currentPart.notes) &&
                        currentPart.notes.map((n, ni) => (
                          <p key={ni} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            <RichInline text={n} glossaryTerms={glossaryTerms} />
                          </p>
                        ))}
                      {currentPart.head && currentPart.rows && (
                        <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                          <table className="w-full border-collapse text-left text-[13px]">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                                {currentPart.head.map((h, hi) => (
                                  <th
                                    key={hi}
                                    className="px-3 py-2.5 font-mono text-[10px] uppercase text-slate-500"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {currentPart.rows.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-3 py-2.5 align-top leading-relaxed">
                                      <RichInline text={cell} glossaryTerms={glossaryTerms} />
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {currentPart.guard && (
                        <div className="text-xs text-slate-500">{currentPart.guard}</div>
                      )}
                    </div>
                  </EditorialAccordion>
                )}

                {/* Personal Part Note */}
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Personal Field Notes ({activeTab} · {effectiveDay})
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
                      placeholder="Write live rewrites, bilingual footing shifts, or steering notes..."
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
              beltId="brown"
              weekId={activeTab}
              part={activeExtendedPart}
            />
          )}

          {effectiveDay === "Thu" && (
            <div className="space-y-6">
              <BrownBeltThursdayLab weekId={activeTab} />
              <DojoLabEnhancementPanel weekId={activeTab} />
            </div>
          )}
          {effectiveDay === "Fri" && <BrownBeltFridayWorkshop weekId={activeTab} />}

          {effectiveDay === "Sat" && (
            <div className="space-y-6">
              {weekData.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · Connect &amp; Argue
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    {weekData.connect.intro}
                  </p>
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {(weekData.connect.head || []).map((h, i) => (
                            <th key={i} className="px-3 py-2.5 font-mono text-[10px] uppercase text-slate-500">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {(weekData.connect.rows || []).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2.5 align-top leading-relaxed">
                                <RichInline text={cell} glossaryTerms={glossaryTerms} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {(weekData.connect.notes || []).map((n, ni) => (
                      <p key={ni} className="leading-relaxed">
                        <RichInline text={n} glossaryTerms={glossaryTerms} />
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {weekData.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    {weekData.research.intro}
                  </p>
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {(weekData.research.head || []).map((h, i) => (
                            <th key={i} className="px-3 py-2.5 font-mono text-[10px] uppercase text-slate-500">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {(weekData.research.rows || []).map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2.5 align-top leading-relaxed">
                                <RichInline text={cell} glossaryTerms={glossaryTerms} />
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

          <DojoPartPager
            dayTabs={dayTabs}
            activeDay={effectiveDay}
            onSelectDay={selectDayAndScroll}
          />
        </div>
      )}

      {/* DIALECT DESK */}
      {activeTab === "DIALECTS" && <BrownDialectDesk />}

      {/* GOLDEN THREAD CAPSTONE */}
      {activeTab === "CAP" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700">
              Brown Belt Golden Thread · Executive Promotion Battle Card
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Connecting All 6 Brown Belt Deliverables Into Live Authority
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            {(brownBeltData.weeks || []).map((w) => {
              const checked = Boolean(
                personalState?.brownBelt?.capstoneChecks?.[w.id]
              );
              return (
                <div
                  key={w.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3 dark:border-slate-800 dark:bg-slate-950"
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
                        brownBelt: {
                          ...prev.brownBelt,
                          capstoneChecks: {
                            ...prev.brownBelt.capstoneChecks,
                            [w.id]: e.target.checked,
                          },
                        },
                      }));
                    }}
                    className="mt-1 h-4 w-4 accent-amber-600"
                  />
                  <div>
                    <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {w.id} · {w.deliv}
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{w.golden}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 pt-2">
            <label className="block font-mono text-[10px] uppercase text-slate-500">
              Brown Belt Capstone Debrief
            </label>
            {authenticated ? (
              <textarea
                rows={4}
                value={personalState?.brownBelt?.capstoneDebrief || ""}
                onChange={(e) =>
                  updatePersonalState((prev) => ({
                    ...prev,
                    brownBelt: {
                      ...prev.brownBelt,
                      capstoneDebrief: e.target.value,
                    },
                  }))
                }
                placeholder="Record your live Promotion Ask outcome, bilingual wins, and rupture-to-repair reflection..."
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
