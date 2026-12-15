"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Sparkles } from "lucide-react";
import blueBeltData from "../../data/dojo/blueBelt.json";
import { BLUE_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { BlueBeltModel } from "../pictorial/BlueBeltModels";
import { OrigBlockRenderer, ProseMarkdown, RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import {
  BlueBeltFridayWorkshop,
  BlueBeltPartPractice,
  BlueDialectSwitcher,
  getBluePracticeSummary,
} from "./BlueBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import {
  BlueBeltQuadrantPanel,
  ExtendedPartView,
  useMergedGlossaryTerms,
} from "./ExtendedPartView";
import { InlineRungStepper, PartModeToggle } from "./PartPracticeWidgets";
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
  { id: "B1", label: "B1 · Baseline" },
  { id: "B2", label: "B2 · Currency" },
  { id: "B3", label: "B3 · Hidden Need" },
  { id: "B4", label: "B4 · 3 Tracks" },
  { id: "B5", label: "B5 · Empathy" },
  { id: "B6", label: "B6 · Go First" },
  { id: "GRID", label: "Read & Bond Grid" },
  { id: "CAP", label: "Capstone" },
];

const BLUE_PART_LABELS = {
  B1: {
    P1: "Part 1 · Baseline & Cluster",
    P2: "Part 2 · Cue Accuracy",
    P3: "Part 3 · Display Rules",
  },
  B2: {
    P1: "Part 1 · Reading Currency",
    P2: "Part 2 · Testing Reads",
    P3: "Part 3 · Empathic Check-Back",
  },
  B3: {
    P1: "Part 1 · Five Core Concerns",
    P2: "Part 2 · Hidden Interests",
    P3: "Part 3 · Needs as Fears",
  },
  B4: {
    P1: "Part 1 · 3 Conversations",
    P2: "Part 2 · Deep Questions",
    P3: "Part 3 · Reflective Loop",
  },
  B5: {
    P1: "Part 1 · Labels & Audit",
    P2: "Part 2 · Empathy Across Diff.",
    P3: "Part 3 · Empathy vs. Compassion",
  },
  B6: {
    P1: "Part 1 · Warmth & Competence",
    P2: "Part 2 · Liking Gap",
    P3: "Part 3 · Escalating Ping",
  },
};

const normalizePartParam = (d) => {
  if (!d) return null;
  if (d === "Mon" || d === "P1") return "P1";
  if (d === "Tue" || d === "P2") return "P2";
  if (d === "Wed" || d === "P3") return "P3";
  if (d === "P4" || d === "P5") return d;
  if (d === "Thu" || d === "Fri" || d === "Sat" || d === "Lab" || d === "Apply") {
    return "Apply";
  }
  return null;
};

export default function BlueBeltClient() {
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

  const paramWeek = searchParams.get("module") || searchParams.get("week");
  const paramDay = searchParams.get("part") || searchParams.get("day");
  const paramMode = searchParams.get("mode");

  const [activeTab, setActiveTab] = useState(
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "B1"
  );
  const [activeDay, setActiveDay] = useState(
    normalizePartParam(paramDay) || "P1"
  );
  const [partMode, setPartMode] = useState(
    paramMode === "practice" ? "practice" : "read"
  );

  useEffect(() => {
    if (paramWeek && TABS.some((t) => t.id === paramWeek)) {
      setActiveTab(paramWeek);
    }
    const norm = normalizePartParam(paramDay);
    if (norm) {
      setActiveDay(norm);
    }
    setPartMode(paramMode === "practice" ? "practice" : "read");
  }, [paramWeek, paramDay, paramMode]);

  const chooseTab = (tabId) => {
    setActiveTab(tabId);
    setActiveDay("P1");
    setPartMode("read");
    router.replace(`/dojo/blue?week=${tabId}`, { scroll: true });
  };

  const selectPart = (partId) => {
    setActiveDay(partId);
    setPartMode("read");
  };

  const selectDayAndScroll = (dayId) => {
    selectPart(dayId);
    setTimeout(() => {
      lessonTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
  };

  const isWeek = /^B[1-6]$/.test(activeTab);
  const weekData = isWeek
    ? (blueBeltData.weeks || []).find((w) => w.id === activeTab)
    : null;
  const pairing = isWeek ? BLUE_WEEK_PAIRINGS[activeTab] : null;

  const partLabels = BLUE_PART_LABELS[activeTab] || {
    P1: "Part 1",
    P2: "Part 2",
    P3: "Part 3",
  };
  const extendedParts = isWeek ? DOJO_EXTENDED_PARTS[activeTab] || [] : [];
  const dayTabs = [
    { id: "P1", label: partLabels.P1 },
    { id: "P2", label: partLabels.P2 },
    { id: "P3", label: partLabels.P3 },
    ...extendedParts.map((ep) => ({ id: ep.id, label: ep.tabLabel })),
    { id: "Apply", label: "Apply & Synthesis" },
  ];

  const validPartIds = new Set(dayTabs.map((d) => d.id));
  const effectiveDay = validPartIds.has(activeDay) ? activeDay : "P1";
  const activeExtendedPart =
    extendedParts.find((ep) => ep.id === effectiveDay) || null;

  const isPartDay = ["P1", "P2", "P3"].includes(effectiveDay);
  const partIndex = effectiveDay === "P2" ? 1 : effectiveDay === "P3" ? 2 : 0;
  const legacyDayKey =
    effectiveDay === "P1" ? "Mon" : effectiveDay === "P2" ? "Tue" : "Wed";

  const currentPart = isPartDay ? weekData?.parts?.[partIndex] : null;
  const origDeepPart = isPartDay
    ? weekData?.orig?.deepened?.parts?.[partIndex]
    : null;

  const partNoteKey = `blue:${activeTab}:${isPartDay ? legacyDayKey : effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const practiceSummary = isPartDay
    ? getBluePracticeSummary(activeTab, effectiveDay)
    : "";

  const roadmapItems = isWeek
    ? [
        ...(weekData?.assembly || []).slice(0, 3).map((a, idx) => {
          const pId = ["P1", "P2", "P3"][idx] || "P1";
          return {
            id: pId,
            label: `${partLabels[pId] || `Part ${idx + 1}`} · ${a.step}`,
            summary: a.ingredient,
            isExtended: false,
          };
        }),
        ...extendedParts.map((ep) => ({
          id: ep.id,
          label: ep.tabLabel,
          summary: ep.assemblySummary,
          isExtended: true,
        })),
        {
          id: "Apply",
          label: "Apply & Synthesis",
          summary:
            weekData?.orig?.deliverable?.name ||
            "Module deliverable, Connect & Argue, and Research",
          isExtended: false,
        },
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
            All Belts
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Blue Belt: Read &amp; Bond
          </h1>
        </div>
        <button
          type="button"
          onClick={() =>
            openRungFocus({
              belt: "blue",
              weekId: isWeek ? activeTab : "B1",
              partIndex,
              rungIndex: 0,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Open 9-Rung Studio
        </button>
      </div>

      {/* Horizontal Module Nav */}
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
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Blue Belt Architecture (v4.4 Native)
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{blueBeltData.beltMeta?.question || "What is happening in them, and do they feel met?"}”
            </h2>
            <ReadAloudSection
              id="blue:overview"
              title={blueBeltData.beltMeta?.question || "Blue Belt Overview"}
              subtitle="Blue Belt · Overview"
              className="space-y-5"
            >
              <OrigBlockRenderer blocks={blueBeltData.blueIntro?.teaches} glossaryTerms={glossaryTerms} />
              {Array.isArray(blueBeltData.blueIntro?.bring) && (
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <div
                    data-speak-block="heading"
                    className="font-mono text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    What You Bring From White Belt
                  </div>
                  <OrigBlockRenderer blocks={blueBeltData.blueIntro.bring} glossaryTerms={glossaryTerms} />
                </div>
              )}
              {Array.isArray(blueBeltData.blueIntro?.edges) && (
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <div
                    data-speak-block="heading"
                    className="font-mono text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    Blue Belt Growing Edges
                  </div>
                  <OrigBlockRenderer blocks={blueBeltData.blueIntro.edges} glossaryTerms={glossaryTerms} />
                </div>
              )}
            </ReadAloudSection>
          </div>
          <BlueDialectSwitcher />
        </div>
      )}

      {/* MODULE VIEW */}
      {isWeek && weekData && (
        <div className="space-y-5">
          {/* Compact Module Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-semibold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                {weekData.id} · Module {weekData.num}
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
                {weekData.subtitle}
              </p>
            </div>

            {weekData.guardrail && (
              <EditorialCallout tone="amber" label="Safety Guardrail">
                <RichInline text={weekData.guardrail} glossaryTerms={glossaryTerms} />
              </EditorialCallout>
            )}

            <DojoWeekRoadmapToggle
              items={roadmapItems}
              activeDay={effectiveDay}
              onSelectDay={selectPart}
            />
          </div>

          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar
              dayTabs={dayTabs}
              activeDay={effectiveDay}
              onSelectDay={selectPart}
            />
            <BlueBeltModel weekId={activeTab} />
          </div>

          {/* Core Parts (P1 / P2 / P3) */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {activeTab} · {partLabels[effectiveDay]} · {currentPart.author}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {currentPart.title}
                    </h3>
                  </div>
                </div>

                <PartModeToggle
                  mode={partMode}
                  onChange={setPartMode}
                  practiceSummary={practiceSummary}
                />

                {partMode === "read" ? (
                  <div className="space-y-6">
                    <ReadAloudSection
                      id={`blue:${activeTab}:${effectiveDay}`}
                      contentKey={`blue:${activeTab}:${effectiveDay}`}
                      title={currentPart.title}
                      subtitle={`Blue Belt · ${activeTab} · ${partLabels[effectiveDay]}`}
                      className="space-y-6"
                    >
                      {currentPart.lens && (
                        <EditorialCallout tone="slate" label="Empirical Lens">
                          <RichInline text={currentPart.lens} glossaryTerms={glossaryTerms} />
                        </EditorialCallout>
                      )}

                      {currentPart.mechanism && (
                        <ProseMarkdown
                          markdown={currentPart.mechanism}
                          glossaryTerms={glossaryTerms}
                        />
                      )}

                      {currentPart.tableHead && currentPart.tableRows && (
                        <div className="space-y-2">
                          {currentPart.tableTitle && (
                            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {currentPart.tableTitle}
                            </div>
                          )}
                          <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                            <table className="w-full border-collapse text-left text-[13px]">
                              <thead>
                                <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                                  {currentPart.tableHead.map((h, hi) => (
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
                                {currentPart.tableRows.map((row, ri) => (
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
                        </div>
                      )}

                      <EditorialTransfers
                        office={currentPart.officeEx}
                        personal={currentPart.personalEx}
                        officeLabel="At Work Transfer"
                        personalLabel="Personal Life Transfer"
                        glossaryTerms={glossaryTerms}
                      />

                      {currentPart.nonEx && (
                        <EditorialCallout tone="rose" label="Common Trap / Non-Example">
                          <RichInline text={currentPart.nonEx} glossaryTerms={glossaryTerms} />
                        </EditorialCallout>
                      )}

                      {currentPart.decisionRule && (
                        <EditorialCallout tone="teal" label="Operational Decision Rule">
                          <RichInline text={currentPart.decisionRule} glossaryTerms={glossaryTerms} />
                        </EditorialCallout>
                      )}

                      {currentPart.handoff && (
                        <div className="text-xs text-slate-500 italic">
                          <b>Module Handoff:</b>{" "}
                          <RichInline text={currentPart.handoff} glossaryTerms={glossaryTerms} />
                        </div>
                      )}

                      {currentPart.deepNote?.body && (
                        <EditorialCallout tone="amber" label={currentPart.deepNote.label}>
                          <RichInline text={currentPart.deepNote.body} glossaryTerms={glossaryTerms} />
                        </EditorialCallout>
                      )}

                      {currentPart.layer3Title && (
                        <EditorialAccordion title={currentPart.layer3Title} badge="Layer 3">
                          <RichInline text={currentPart.layer3Body} glossaryTerms={glossaryTerms} />
                        </EditorialAccordion>
                      )}

                      {Array.isArray(origDeepPart?.pre) && origDeepPart.pre.length > 0 && (
                        <EditorialAccordion
                          title="Canonical Lens Cards & Source Tables"
                          badge="Source Lens"
                          badgeClassName="border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          <OrigBlockRenderer blocks={origDeepPart.pre} glossaryTerms={glossaryTerms} />
                        </EditorialAccordion>
                      )}
                    </ReadAloudSection>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <span className="font-mono text-[11px] text-slate-500">
                        Practice for this part: {practiceSummary}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPartMode("practice")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-teal-500"
                      >
                        Switch to Practice
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <BlueBeltPartPractice weekId={activeTab} partId={effectiveDay} />

                    <InlineRungStepper
                      belt="blue"
                      weekId={activeTab}
                      partIndex={partIndex}
                    />

                    {/* Personal Part Note */}
                    <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Personal Field Notes ({activeTab} · Part {partIndex + 1})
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
                          placeholder="Log real baseline cards, currency observations, or check-back experiments..."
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
                  </div>
                )}
              </article>
            </div>
          )}

          {/* Extended Part (P4) */}
          {activeExtendedPart && (
            <ExtendedPartView
              beltId="blue"
              weekId={activeTab}
              part={activeExtendedPart}
              initialMode={partMode}
            />
          )}

          {/* Apply & Synthesis */}
          {effectiveDay === "Apply" && (
            <div className="space-y-6">
              <BlueBeltFridayWorkshop weekId={activeTab} />

              {weekData.orig?.deepened?.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · Connect &amp; Argue
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {weekData.orig.deepened.connect.title}
                  </h3>
                  <ReadAloudSection
                    id={`blue:${activeTab}:apply:connect`}
                    contentKey={`blue:${activeTab}:apply:connect`}
                    title={weekData.orig.deepened.connect.title}
                    subtitle={`Blue Belt · ${activeTab} · Connect & Argue`}
                    compact
                  >
                    <OrigBlockRenderer
                      blocks={weekData.orig.deepened.connect.blocks}
                      glossaryTerms={glossaryTerms}
                    />
                  </ReadAloudSection>
                </div>
              )}

              {weekData.orig?.deepened?.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {weekData.orig.deepened.research.title}
                  </h3>
                  <ReadAloudSection
                    id={`blue:${activeTab}:apply:research`}
                    contentKey={`blue:${activeTab}:apply:research`}
                    title={weekData.orig.deepened.research.title}
                    subtitle={`Blue Belt · ${activeTab} · Research Further`}
                    compact
                  >
                    <OrigBlockRenderer
                      blocks={weekData.orig.deepened.research.blocks}
                      glossaryTerms={glossaryTerms}
                    />
                  </ReadAloudSection>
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

      {/* READ & BOND GRID + 6MX QUADRANT & COMPASS */}
      {activeTab === "GRID" && (
        <div className="space-y-6">
          <BlueBeltQuadrantPanel />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
              Torbert Action Logics · Blue Belt Extension
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Read &amp; Bond Developmental Grid
            </h2>
            {typeof blueBeltData.gridUse === "string" && (
              <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                <RichInline text={blueBeltData.gridUse} glossaryTerms={glossaryTerms} />
              </p>
            )}
            {blueBeltData.gridUse && typeof blueBeltData.gridUse === "object" && (
              <div className="space-y-4">
                {blueBeltData.gridUse.intro && (
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    <RichInline text={blueBeltData.gridUse.intro} glossaryTerms={glossaryTerms} />
                  </p>
                )}
                <EditorialAccordion title="How to Use This Grid & Key Cautions" badge="Usage Guide">
                  <div className="space-y-5">
                    {Array.isArray(blueBeltData.gridUse.uses) &&
                      blueBeltData.gridUse.uses.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                            Four Ways to Use the Grid
                          </div>
                          <OrigBlockRenderer
                            blocks={blueBeltData.gridUse.uses}
                            glossaryTerms={glossaryTerms}
                          />
                        </div>
                      )}
                    {Array.isArray(blueBeltData.gridUse.cautions) &&
                      blueBeltData.gridUse.cautions.length > 0 && (
                        <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                            Three Cautions
                          </div>
                          <OrigBlockRenderer
                            blocks={blueBeltData.gridUse.cautions}
                            glossaryTerms={glossaryTerms}
                          />
                        </div>
                      )}
                    {blueBeltData.gridUse.preconvNote && (
                      <EditorialCallout
                        tone="slate"
                        label="Note on the Opportunist / Pre-Conventional Row"
                      >
                        <RichInline
                          text={blueBeltData.gridUse.preconvNote}
                          glossaryTerms={glossaryTerms}
                        />
                      </EditorialCallout>
                    )}
                  </div>
                </EditorialAccordion>
              </div>
            )}
            <div className="grid gap-3 md:grid-cols-2">
              {(blueBeltData.gridStages || []).map((st, idx) => (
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
                  <div className="grid gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    {Array.isArray(st.read) && (
                      <div>
                        <div className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
                          READ
                        </div>
                        <ul className="space-y-0.5 text-slate-600 dark:text-slate-300">
                          {st.read.map((r, ri) => (
                            <li key={ri}>• {r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {Array.isArray(st.bond) && (
                      <div>
                        <div className="font-mono text-[10px] font-bold text-teal-700 dark:text-teal-300">
                          BOND
                        </div>
                        <ul className="space-y-0.5 text-slate-600 dark:text-slate-300">
                          {st.bond.map((b, bi) => (
                            <li key={bi}>• {b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CAPSTONE */}
      {activeTab === "CAP" && blueBeltData.capstone && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
              Blue Belt Capstone
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Three Observable Blue Belt Tests
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed dark:text-slate-300">
              {blueBeltData.capstone.intro}
            </p>
          </div>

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
                {(blueBeltData.capstone.tests || []).map((t) => {
                  const checked = Boolean(
                    personalState?.blueBelt?.capstoneChecks?.[t.id]
                  );
                  return (
                    <tr key={t.id}>
                      <td className="p-3">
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
                              blueBelt: {
                                ...prev.blueBelt,
                                capstoneChecks: {
                                  ...prev.blueBelt.capstoneChecks,
                                  [t.id]: e.target.checked,
                                },
                              },
                            }));
                          }}
                          className="h-4 w-4 accent-blue-600"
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

          <EditorialCallout tone="teal" label="Readiness & Artifacts">
            <div className="space-y-1.5">
              <div>
                <RichInline text={blueBeltData.capstone.ready} />
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                <b>Artifacts Carried Forward:</b> {blueBeltData.capstone.artifacts}
              </div>
            </div>
          </EditorialCallout>

          <div className="space-y-2">
            <label className="block font-mono text-[10px] uppercase text-slate-500">
              Capstone Debrief ({blueBeltData.capstone.debriefPrompt})
            </label>
            {authenticated ? (
              <textarea
                rows={4}
                value={personalState?.blueBelt?.capstoneDebrief || ""}
                onChange={(e) =>
                  updatePersonalState((prev) => ({
                    ...prev,
                    blueBelt: {
                      ...prev.blueBelt,
                      capstoneDebrief: e.target.value,
                    },
                  }))
                }
                placeholder="Write your post-test Blue Belt debrief..."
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
