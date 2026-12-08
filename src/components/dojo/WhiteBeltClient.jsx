"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Printer, Sparkles } from "lucide-react";
import whiteBeltData from "../../data/dojo/whiteBelt.json";
import { WHITE_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { WhiteBeltModel } from "../pictorial/WhiteBeltModels";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import { WhiteBeltFridayWorkshop, WhiteBeltThursdayLab } from "./WhiteBeltLabs";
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
  EditorialTransfers,
} from "./DojoWeekControls";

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

  const selectDayAndScroll = (dayId) => {
    setActiveDay(dayId);
    setTimeout(() => {
      lessonTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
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

  const partNoteKey = `white:${activeTab}:${effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const roadmapItems = isWeek
    ? [
        ...(weekData?.assembly || []).slice(0, 3).map((a, idx) => ({
          id: ["Mon", "Tue", "Wed"][idx] || "Mon",
          label: a.day,
          summary: a.txt,
          isExtended: false,
        })),
        ...extendedParts.map((ep) => ({
          id: ep.id,
          label: ep.tabLabel,
          summary: ep.assemblySummary,
          isExtended: true,
        })),
        ...(weekData?.assembly || []).slice(3).map((a, idx) => ({
          id: idx === 0 ? "Thu" : "Fri",
          label: a.day,
          summary: a.txt,
          isExtended: false,
        })),
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-7 space-y-5">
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
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
              White Belt Architecture
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{orig.belt?.question}”
            </h2>
            <OrigBlockRenderer blocks={orig.whiteIntro?.teaches} glossaryTerms={glossaryTerms} />
            <EditorialTransfers
              office={orig.whiteIntro?.twoDojos}
              personal={orig.whiteIntro?.rhythm}
              officeLabel="Two Dojos, One Integrated Skill"
              personalLabel="Weekly Rhythm"
              glossaryTerms={glossaryTerms}
            />
            {Array.isArray(orig.whiteIntro?.bring) && orig.whiteIntro.bring.length > 0 && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  What You Bring
                </div>
                <OrigBlockRenderer blocks={orig.whiteIntro.bring} glossaryTerms={glossaryTerms} />
              </div>
            )}
            {Array.isArray(orig.whiteIntro?.edges) && orig.whiteIntro.edges.length > 0 && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Your Growing Edges
                </div>
                <OrigBlockRenderer blocks={orig.whiteIntro.edges} glossaryTerms={glossaryTerms} />
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Ten Core Operating Rules
            </h3>
            <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {(orig.rules || []).map((r) => (
                <div
                  key={r.n}
                  className="border-l-2 border-teal-500/70 pl-3.5 py-0.5 text-sm dark:border-teal-400/70"
                >
                  <div className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                    {r.n}. {r.name}
                  </div>
                  <p className="mt-1 text-slate-600 leading-relaxed dark:text-slate-300">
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
        <div className="space-y-5">
          {/* Compact Week Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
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

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {weekData.title}
              </h2>
              <p className="text-sm font-medium text-slate-600 mt-1 dark:text-slate-300">
                Core Question: “{weekData.question}”
              </p>
              {origWeek?.lead && (
                <p className="text-sm text-slate-600 leading-relaxed mt-2 dark:text-slate-300">
                  <RichInline text={origWeek.lead} glossaryTerms={glossaryTerms} />
                </p>
              )}
            </div>

            <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="font-mono font-bold text-slate-500 uppercase mr-2">
                Deliverable:
              </span>
              {weekData.deliverable}
            </div>

            <DojoWeekRoadmapToggle
              items={roadmapItems}
              activeDay={effectiveDay}
              onSelectDay={setActiveDay}
            />
          </div>

          {/* Unified Day Tab Bar (anchors reading view right above fold) */}
          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar
              dayTabs={dayTabs}
              activeDay={effectiveDay}
              onSelectDay={setActiveDay}
            />

            {/* Collapsible Pictorial Model (1-tap bar on mobile so text starts right away) */}
            <WhiteBeltModel weekId={activeTab} />
          </div>

          {/* Mon / Tue / Wed Parts */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Deepened Curriculum · {activeTab} · {effectiveDay}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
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
                  <EditorialCallout tone="slate" label="Source Audit">
                    <RichInline text={currentPart.audit} glossaryTerms={glossaryTerms} />
                  </EditorialCallout>
                )}

                <div className="space-y-4 text-[15px] text-slate-700 leading-7 dark:text-slate-300">
                  {(currentPart.l1_bullets || []).map((b, bi) => (
                    <p key={bi}>
                      <RichInline text={b} glossaryTerms={glossaryTerms} />
                    </p>
                  ))}
                </div>

                {currentPart.table && (
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {currentPart.table.head.map((h, hi) => (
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
                        {currentPart.table.rows.map((row, ri) => (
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

                {currentPart.rule && (
                  <EditorialCallout tone="teal" label="Operational Rule">
                    <RichInline text={currentPart.rule} glossaryTerms={glossaryTerms} />
                  </EditorialCallout>
                )}

                <EditorialTransfers
                  office={currentPart.office}
                  personal={currentPart.personal}
                  officeLabel="Office Dojo Transfer"
                  personalLabel="Personal Dojo Transfer"
                  glossaryTerms={glossaryTerms}
                />

                {currentPart.non && (
                  <EditorialCallout tone="rose" label="Common Trap / Non-Example">
                    <RichInline text={currentPart.non} glossaryTerms={glossaryTerms} />
                  </EditorialCallout>
                )}

                {currentPart.handoff && (
                  <div className="text-xs text-slate-500 italic">
                    <b>Module Handoff:</b>{" "}
                    <RichInline text={currentPart.handoff} glossaryTerms={glossaryTerms} />
                  </div>
                )}

                {currentPart.l3_title && (
                  <EditorialAccordion title={currentPart.l3_title} badge="Layer 3">
                    <RichInline text={currentPart.l3_body} glossaryTerms={glossaryTerms} />
                  </EditorialAccordion>
                )}

                {origPart?.pre && (
                  <EditorialAccordion
                    title={`Canonical Lens Cards & Evidence Table (${origPart.title})`}
                    badge="Source Lens"
                    badgeClassName="border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <OrigBlockRenderer blocks={origPart.pre} glossaryTerms={glossaryTerms} />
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
                      placeholder="Log live tell signals, 3-2-1 resets, or boundary experiments..."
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

          {effectiveDay === "Fri" && (
            <div className="space-y-6">
              <WhiteBeltFridayWorkshop weekId={activeTab} />

              {origWeek && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
                      {activeTab} · Source Practice Brief &amp; Canonical Notes
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {origWeek.name || weekData.title}
                    </h3>
                  </div>

                  {origWeek.drill && (
                    <EditorialCallout tone="teal" label="Daily Practice Drill">
                      <RichInline text={origWeek.drill} glossaryTerms={glossaryTerms} />
                    </EditorialCallout>
                  )}

                  {(origWeek.office || origWeek.personal) && (
                    <EditorialTransfers
                      office={origWeek.office}
                      personal={origWeek.personal}
                      officeLabel="Office Dojo Assignment"
                      personalLabel="Personal Dojo Assignment"
                      glossaryTerms={glossaryTerms}
                    />
                  )}

                  {Array.isArray(origWeek.teaching) && origWeek.teaching.length > 0 && (
                    <EditorialAccordion
                      title="Canonical Teaching Notes & Evidence"
                      badge="Source Prose"
                    >
                      <OrigBlockRenderer
                        blocks={origWeek.teaching}
                        glossaryTerms={glossaryTerms}
                      />
                    </EditorialAccordion>
                  )}
                </div>
              )}
            </div>
          )}

          {effectiveDay === "Sat" && origWeek?.deepened && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                  Synthesis · Connect &amp; Argue
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {origWeek.deepened.connect?.title}
                </h3>
                <OrigBlockRenderer
                  blocks={origWeek.deepened.connect?.blocks}
                  glossaryTerms={glossaryTerms}
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                  Research Further
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {origWeek.deepened.research?.title}
                </h3>
                <OrigBlockRenderer
                  blocks={origWeek.deepened.research?.blocks}
                  glossaryTerms={glossaryTerms}
                />
              </div>
            </div>
          )}

          {/* Bottom Part Pager */}
          <DojoPartPager
            dayTabs={dayTabs}
            activeDay={effectiveDay}
            onSelectDay={selectDayAndScroll}
          />
        </div>
      )}

      {/* GUARD GRID VIEW */}
      {activeTab === "GUARD" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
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

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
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
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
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
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
              {orig.capstone.intro}
            </p>

            <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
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

            <EditorialCallout tone="indigo" label="Test 1 Counterpart Brief">
              {orig.capstone.counterpartNote}
            </EditorialCallout>
          </div>
        </div>
      )}
    </div>
  );
}
