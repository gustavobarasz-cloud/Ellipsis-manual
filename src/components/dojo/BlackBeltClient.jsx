"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Sparkles } from "lucide-react";
import blackBeltData from "../../data/dojo/blackBelt.json";
import { BLACK_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { BlackBeltModel } from "../pictorial/BlackBeltModels";
import { OrigBlockRenderer, ProseMarkdown, RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import {
  BlackBeltCodexExplorer,
  BlackBeltPartPractice,
  BlackBeltWeekLab,
  BlackDialectSwitcher,
  DropRopeTrainerWidget,
  getBlackPracticeSummary,
} from "./BlackBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import {
  BlackBeltEpistemicReference,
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

const BLACK_PART_LABELS = {
  Bk1: {
    P1: "Part 1 · Room DMIS",
    P2: "Part 2 · Schein's 3 Levels",
    P3: "Part 3 · Psych Safety",
  },
  Bk2: {
    P1: "Part 1 · Tribes Effect",
    P2: "Part 2 · High/Low Context",
    P3: "Part 3 · Broker's Position",
  },
  Bk3: {
    P1: "Part 1 · Marginality",
    P2: "Part 2 · Third-Culture Lens",
    P3: "Part 3 · Bicultural Self",
  },
  Bk4: {
    P1: "Part 1 · Triangles",
    P2: "Part 2 · Triple-Loop Learning",
    P3: "Part 3 · 2nd-Order Change",
  },
  Bk5: {
    P1: "Part 1 · Cialdini Principles",
    P2: "Part 2 · Inoculation",
    P3: "Part 3 · Recognition Types",
  },
  Bk6: {
    P1: "Part 1 · Holding Env.",
    P2: "Part 2 · Walk-Away Line",
    P3: "Part 3 · What Is Sacred",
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

export default function BlackBeltClient() {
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
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "Bk1"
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
    router.replace(`/dojo/black?week=${tabId}`, { scroll: true });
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

  const isWeek = /^Bk[1-6]$/.test(activeTab);
  const weekData = isWeek
    ? (blackBeltData.weeks || []).find((w) => w.id === activeTab)
    : null;
  const pairing = isWeek ? BLACK_WEEK_PAIRINGS[activeTab] : null;

  const partLabels = BLACK_PART_LABELS[activeTab] || {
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
  const currentPart = isPartDay ? weekData?.parts?.[partIndex] : null;

  const partNoteKey = `black:${activeTab}:${effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const practiceSummary = isPartDay
    ? getBlackPracticeSummary(activeTab, effectiveDay)
    : "";

  const roadmapItems = isWeek
    ? [
        ...(weekData?.assembly || []).slice(0, 3).map((a, idx) => {
          const pId = ["P1", "P2", "P3"][idx] || "P1";
          return {
            key: `base-${idx}`,
            id: pId,
            label: partLabels[pId] || a.day,
            summary: a.task,
            isExtended: false,
          };
        }),
        ...extendedParts.map((ep) => ({
          key: ep.id,
          id: ep.id,
          label: ep.tabLabel,
          summary: ep.assemblySummary,
          isExtended: true,
        })),
        {
          key: "apply",
          id: "Apply",
          label: "Apply & Synthesis",
          summary:
            weekData?.deliverableName ||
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
      {activeTab === "INTRO" && blackBeltData.orientation && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Black Belt Architecture (v3 162-Rung + v4.3 Merged)
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{blackBeltData.orientation.question}”
            </h2>
            <ReadAloudSection
              id="black:overview"
              title={blackBeltData.orientation.question}
              subtitle="Black Belt · Overview"
              className="space-y-5"
            >
              <p className="text-[15px] text-slate-600 leading-7 dark:text-slate-300">
                {blackBeltData.orientation.preview}
              </p>
              <OrigBlockRenderer
                blocks={blackBeltData.orientation.teaches}
                glossaryTerms={glossaryTerms}
              />
              {Array.isArray(blackBeltData.orientation.theoryItems) && (
                <div className="border-t border-slate-200 pt-4 space-y-2.5 dark:border-slate-800">
                  <div
                    data-speak-block="heading"
                    className="font-mono text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    {blackBeltData.orientation.theoryHeading}
                  </div>
                  {blackBeltData.orientation.theoryItems.map((item, idx) => (
                    <p key={idx} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichInline text={item} glossaryTerms={glossaryTerms} />
                    </p>
                  ))}
                </div>
              )}
              {Array.isArray(blackBeltData.orientation.bring) && (
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <div
                    data-speak-block="heading"
                    className="font-mono text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    What You Bring
                  </div>
                  <OrigBlockRenderer
                    blocks={blackBeltData.orientation.bring}
                    glossaryTerms={glossaryTerms}
                  />
                </div>
              )}
              {Array.isArray(blackBeltData.orientation.edges) && (
                <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                  <div
                    data-speak-block="heading"
                    className="font-mono text-[10px] uppercase tracking-wider text-slate-500"
                  >
                    Black Belt Growing Edges
                  </div>
                  <OrigBlockRenderer
                    blocks={blackBeltData.orientation.edges}
                    glossaryTerms={glossaryTerms}
                  />
                </div>
              )}
            </ReadAloudSection>
          </div>

          {blackBeltData.sanctuaryL4Pairing && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 sm:p-6 space-y-3 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                Sanctuary Layer 4 Pairing · {blackBeltData.sanctuaryL4Pairing.name}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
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

      {/* MODULE VIEW */}
      {isWeek && weekData && (
        <div className="space-y-5">
          {/* Compact Module Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-slate-300 bg-slate-900 px-2 py-0.5 font-semibold text-white dark:border-slate-700">
                Module {weekData.id} · {weekData.short}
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

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {weekData.title}
              </h2>
              <p className="text-sm font-medium text-slate-600 mt-1 dark:text-slate-300">
                {weekData.lead}
              </p>
            </div>

            {weekData.guardrail && (
              <EditorialCallout tone="amber" label="Guardrail">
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
            <BlackBeltModel weekId={activeTab} />
          </div>

          {/* Core Parts (P1 / P2 / P3) */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {activeTab} · {partLabels[effectiveDay]}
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
                      id={`black:${activeTab}:${effectiveDay}`}
                      contentKey={`black:${activeTab}:${effectiveDay}`}
                      title={currentPart.title}
                      subtitle={`Black Belt · ${activeTab} · ${partLabels[effectiveDay]}`}
                      className="space-y-6"
                    >
                      {currentPart.layer1 && (
                        <ProseMarkdown
                          markdown={currentPart.layer1}
                          glossaryTerms={glossaryTerms}
                        />
                      )}

                      {currentPart.layer1Table?.headers && (
                        <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                          <table className="w-full border-collapse text-left text-[13px]">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                                {currentPart.layer1Table.headers.map((h, hi) => (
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
                              {(currentPart.layer1Table.rows || []).map((row, ri) => (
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

                      {currentPart.layer2 && (
                        <div className="space-y-5">
                          {currentPart.layer2.plain && (
                            <div className="space-y-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                              <div
                                data-speak-block="heading"
                                className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500"
                              >
                                Execution Mechanism
                              </div>
                              <ProseMarkdown
                                markdown={currentPart.layer2.plain}
                                glossaryTerms={glossaryTerms}
                              />
                            </div>
                          )}

                          <EditorialTransfers
                            office={currentPart.layer2.office}
                            personal={currentPart.layer2.personal}
                            officeLabel="At Work Transfer"
                            personalLabel="Personal Life Transfer"
                            glossaryTerms={glossaryTerms}
                          />

                          {currentPart.layer2.nonExample && (
                            <EditorialCallout tone="rose" label="Non-Example / Trap">
                              <RichInline
                                text={currentPart.layer2.nonExample}
                                glossaryTerms={glossaryTerms}
                              />
                            </EditorialCallout>
                          )}

                          {currentPart.layer2.rule && (
                            <EditorialCallout tone="teal" label="Operational Rule">
                              <RichInline
                                text={currentPart.layer2.rule}
                                glossaryTerms={glossaryTerms}
                              />
                            </EditorialCallout>
                          )}
                        </div>
                      )}

                      {currentPart.closingNote && (
                        <div className="text-xs text-slate-500 italic">
                          <RichInline text={currentPart.closingNote} glossaryTerms={glossaryTerms} />
                        </div>
                      )}

                      {currentPart.layer3 && (
                        <EditorialAccordion
                          title="Layer 3 · Developmental & Cross-Cultural Deepening"
                          badge="Layer 3"
                        >
                          <RichInline text={currentPart.layer3} glossaryTerms={glossaryTerms} />
                        </EditorialAccordion>
                      )}

                      {(currentPart.notes || currentPart.sourceTable) && (
                        <EditorialAccordion
                          title={`Canonical Source Notes & Reference Table (${currentPart.tableHeading || currentPart.title})`}
                          badge="Source Table"
                          badgeClassName="border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          <div className="space-y-3">
                            {Array.isArray(currentPart.notes) &&
                              currentPart.notes.length > 0 && (
                                <OrigBlockRenderer
                                  blocks={currentPart.notes}
                                  glossaryTerms={glossaryTerms}
                                />
                              )}
                            {currentPart.sourceTable?.headers && (
                              <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                                <table className="w-full border-collapse text-left text-[13px]">
                                  <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                                      {currentPart.sourceTable.headers.map((h, hi) => (
                                        <th
                                          key={hi}
                                          className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500"
                                        >
                                          {h}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {(currentPart.sourceTable.rows || []).map((row, ri) => (
                                      <tr key={ri}>
                                        {row.map((cell, ci) => (
                                          <td
                                            key={ci}
                                            className="px-3 py-2 align-top leading-relaxed"
                                          >
                                            <RichInline
                                              text={cell}
                                              glossaryTerms={glossaryTerms}
                                            />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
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
                    <BlackBeltPartPractice
                      weekId={activeTab}
                      partId={effectiveDay}
                      onOpenCodex={() => chooseTab("CODEX")}
                    />

                    <InlineRungStepper
                      belt="black"
                      weekId={activeTab}
                      partIndex={partIndex}
                    />

                    {/* Personal Part Note */}
                    <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Personal Systems Log ({activeTab} · Part {partIndex + 1})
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
                  </div>
                )}
              </article>
            </div>
          )}

          {/* Extended Parts (Bk5 P4 / Bk6 P4) */}
          {activeExtendedPart && (
            <ExtendedPartView
              beltId="black"
              weekId={activeTab}
              part={activeExtendedPart}
              initialMode={partMode}
            />
          )}

          {/* Apply & Synthesis */}
          {effectiveDay === "Apply" && (
            <div className="space-y-6">
              <BlackBeltWeekLab weekData={weekData} />

              {weekData.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · {weekData.connect.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    {weekData.connect.intro}
                  </p>
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {(weekData.connect.headers || []).map((h, i) => (
                            <th
                              key={i}
                              className="px-3 py-2.5 font-mono text-[10px] uppercase text-slate-500"
                            >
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
                    {(weekData.connect.paras || []).map((p, pi) => (
                      <p key={pi} className="leading-relaxed">
                        <RichInline text={p} glossaryTerms={glossaryTerms} />
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {weekData.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further · {weekData.research.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                    {weekData.research.intro}
                  </p>
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {(weekData.research.headers || []).map((h, i) => (
                            <th
                              key={i}
                              className="px-3 py-2.5 font-mono text-[10px] uppercase text-slate-500"
                            >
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

      {/* MASTER CODEX (29) */}
      {activeTab === "CODEX" && <BlackBeltCodexExplorer />}

      {/* SEAMS & DROP-THE-ROPE */}
      {activeTab === "SEAMS" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
                v4.3 Cross-Module Tensions ({(blackBeltData.seams || []).length})
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Seven Cross-Module Seams &amp; Resolutions
              </h2>
            </div>
            <div className="space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
              {(blackBeltData.seams || []).map((s, idx) => (
                <div key={idx} className="pt-4 first:pt-0 space-y-2 text-sm">
                  <div className="font-semibold text-base text-slate-900 dark:text-slate-100">
                    {idx + 1}. {s.title}
                  </div>
                  <div className="border-l-2 border-rose-400 pl-3.5 text-rose-800 dark:text-rose-300 leading-relaxed">
                    <strong>Tension:</strong> <RichInline text={s.tension} />
                  </div>
                  <div className="border-l-2 border-teal-500 pl-3.5 text-teal-900 dark:text-teal-300 leading-relaxed">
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
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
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
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-600">
              Black Belt Final Gauntlet
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Five Live &amp; Rehearsed Black Belt Tests
            </h2>
            {blackBeltData.capstone?.intro && (
              <p className="mt-1 text-sm text-slate-600 leading-relaxed dark:text-slate-300">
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
              className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800"
            >
              <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                {ex.title}
              </div>
              <OrigBlockRenderer blocks={ex.blocks} glossaryTerms={glossaryTerms} />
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
