"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Printer, Sparkles } from "lucide-react";
import whiteBeltData from "../../data/dojo/whiteBelt.json";
import { useWorkstation } from "../../context/WorkstationContext";
import { WhiteBeltModel } from "../pictorial/WhiteBeltModels";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import {
  WhiteBeltFridayWorkshop,
  WhiteBeltPartPractice,
  getWhitePracticeSummary,
} from "./WhiteBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import { WHITE_OVERVIEW, WHITE_PART_ESSAYS } from "../../data/dojo/whiteBeltEssays";
import { ExtendedPartView, useMergedGlossaryTerms } from "./ExtendedPartView";
import { EssayBody } from "./EssayBody";
import { WHITE_REBUILD } from "../../data/dojo/whiteBeltRebuild";
import { WHITE_PART_DIAGRAMS } from "../../data/dojo/whiteBeltRebuild/diagrams";
import { WhiteP4Labs, getWhiteP4LabSummary } from "./WhiteP4Labs";
import { InlineRungStepper, PartModeToggle } from "./PartPracticeWidgets";
import W1PracticeSwitcher from "./W1PracticeSwitcher";
import {
  DojoDayTabBar,
  DojoPartPager,
  EditorialAccordion,
  EditorialCallout,
  EditorialTransfers,
} from "./DojoWeekControls";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "W1", label: "Module 1 · Body" },
  { id: "W2", label: "Module 2 · Fallbacks" },
  { id: "W3", label: "Module 3 · Hooks" },
  { id: "W4", label: "Module 4 · Triage" },
  { id: "W5", label: "Module 5 · Clean No" },
  { id: "W6", label: "Module 6 · Hold Line" },
  { id: "GUARD", label: "Guard Grid" },
  { id: "CAP", label: "Capstone" },
];

const WHITE_PART_LABELS = {
  W1: {
    P1: "Part 1 · Countdown Cue",
    P2: "Part 2 · Affect Naming",
    P3: "Part 3 · Breath & Pause",
  },
  W2: {
    P1: "Part 1 · Action Logics",
    P2: "Part 2 · Stage Distribution",
    P3: "Part 3 · Inner Experience",
  },
  W3: {
    P1: "Part 1 · Six Needs",
    P2: "Part 2 · 5 Vulnerabilities",
    P3: "Part 3 · Immunity Map",
  },
  W4: {
    P1: "Part 1 · Conversational Style",
    P2: "Part 2 · Power & Blind Spot",
    P3: "Part 3 · Tactics Triage",
  },
  W5: {
    P1: "Part 1 · Right to Refuse",
    P2: "Part 2 · Refusal Wording",
    P3: "Part 3 · No Ladder",
  },
  W6: {
    P1: "Part 1 · 6-Move Escalation",
    P2: "Part 2 · Fogging & Record",
    P3: "Part 3 · Stress Inoculation",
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

const cleanPartLabel = (label = "") => label.replace(/\s*\([^)]*\)\s*$/, "").trim();

// "Part 1 · José Silva & Peter Gollwitzer: A Countdown as a Trained Cue" -> "Part 1: A Countdown as a Trained Cue"
const partHeading = (authorLine = "", fallback = "") => {
  const num = (authorLine.match(/^Part\s+(\d+)/) || fallback.match(/^Part\s+(\d+)/) || [])[1];
  const idx = authorLine.indexOf(":");
  const title = idx >= 0 ? authorLine.slice(idx + 1).trim() : fallback.replace(/^Part\s+\d+\s*·\s*/, "");
  return num ? `Part ${num}: ${title}` : title;
};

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

  const paramWeek = searchParams.get("module") || searchParams.get("week");
  const paramDay = searchParams.get("part") || searchParams.get("day");
  const paramMode = searchParams.get("mode");

  const [activeTab, setActiveTab] = useState(
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "W1"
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
    router.replace(`/dojo/white?week=${tabId}`, { scroll: true });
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

  const orig = whiteBeltData.orig || {};
  const weeks = whiteBeltData.weeks || {};
  const isWeek = /^W[1-6]$/.test(activeTab);
  const rebuild = isWeek ? WHITE_REBUILD[activeTab] || {} : {};
  const weekData = isWeek && weeks[activeTab]
    ? { ...weeks[activeTab], ...(rebuild.module || {}) }
    : null;
  const origWeekBase = isWeek ? orig.modules?.[activeTab] : null;
  const origWeek = origWeekBase
    ? {
        ...origWeekBase,
        ...(rebuild.module?.lead ? { lead: rebuild.module.lead } : {}),
        ...(rebuild.apply
          ? {
              name: rebuild.apply.title || origWeekBase.name,
              drill: rebuild.apply.drill ?? origWeekBase.drill,
              office: rebuild.apply.office ?? origWeekBase.office,
              personal: rebuild.apply.personal ?? origWeekBase.personal,
              teaching: null,
            }
          : {}),
      }
    : null;
  const moduleNum = isWeek ? activeTab.slice(1) : "";
  const moduleLabel = isWeek ? `Module ${moduleNum}` : "";

  const partLabels = {
    ...(WHITE_PART_LABELS[activeTab] || { P1: "Part 1", P2: "Part 2", P3: "Part 3" }),
    ...(rebuild.partLabels || {}),
  };
  const extendedParts = isWeek ? DOJO_EXTENDED_PARTS[activeTab] || [] : [];
  const dayTabs = [
    { id: "P1", label: partLabels.P1 },
    { id: "P2", label: partLabels.P2 },
    { id: "P3", label: partLabels.P3 },
    ...extendedParts.map((ep) => ({
      id: ep.id,
      label: partLabels[ep.id] || cleanPartLabel(ep.tabLabel),
    })),
    { id: "Apply", label: "Apply & Synthesis" },
  ];

  const validPartIds = new Set(dayTabs.map((d) => d.id));
  const effectiveDay = validPartIds.has(activeDay) ? activeDay : "P1";
  const activeExtendedPart =
    extendedParts.find((ep) => ep.id === effectiveDay) || null;

  const isCorePart = ["P1", "P2", "P3"].includes(effectiveDay);
  const partIndex = effectiveDay === "P2" ? 1 : effectiveDay === "P3" ? 2 : 0;
  const legacyDayKey =
    effectiveDay === "P1" ? "Mon" : effectiveDay === "P2" ? "Tue" : "Wed";

  const currentPart = isCorePart ? weekData?.parts?.[legacyDayKey] : null;
  const partEssay = isCorePart ? WHITE_PART_ESSAYS?.[activeTab]?.[effectiveDay] || null : null;
  const origPart = isCorePart ? origWeek?.deepened?.parts?.[partIndex] : null;

  const partNoteKey = `white:${activeTab}:${isCorePart ? legacyDayKey : effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const practiceSummary = isCorePart
    ? getWhitePracticeSummary(activeTab, effectiveDay)
    : "";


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
            All Belts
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
          Open 9-Rung Studio
        </button>
      </div>

      {/* Horizontal Module / Section Nav */}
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
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
              {WHITE_OVERVIEW.eyebrow}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              “{WHITE_OVERVIEW.question}”
            </h2>
          </div>
          <ReadAloudSection
            id="white:overview"
            title={WHITE_OVERVIEW.question}
            subtitle="White Belt · Overview"
          >
            <EssayBody sections={WHITE_OVERVIEW.sections} glossaryTerms={glossaryTerms} />
          </ReadAloudSection>
          <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => chooseTab("W1")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-teal-500"
            >
              Start Module 1
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      )}

      {/* MODULE VIEWS (W1-W6) */}
      {isWeek && weekData && (
        <div className="space-y-5">
          {/* Compact Module Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
                White Belt
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white mt-0.5">
                {moduleLabel}: {weekData.title}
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
          </div>

          {/* Unified Part Sub-Tab Bar */}
          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar
              dayTabs={dayTabs}
              activeDay={effectiveDay}
              onSelectDay={selectPart}
            />

            {/* Collapsible Pictorial Model directly above Part */}
            <WhiteBeltModel weekId={activeTab} />
          </div>

          {/* Core Parts (P1 / P2 / P3) */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {moduleLabel} · {weekData.title}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {partEssay?.title || partHeading(currentPart.author, partLabels[effectiveDay])}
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
                      id={`white:${activeTab}:${effectiveDay}`}
                      contentKey={`white:${activeTab}:${effectiveDay}:${Boolean(partEssay)}`}
                      title={partEssay?.title || partHeading(currentPart.author, partLabels[effectiveDay])}
                      subtitle={`White Belt · ${moduleLabel} · ${weekData.title}`}
                      className="space-y-6"
                    >
                      {partEssay ? (
                        <EssayBody
                          sections={partEssay.sections}
                          glossaryTerms={glossaryTerms}
                          diagram={WHITE_PART_DIAGRAMS?.[activeTab]?.[effectiveDay] || null}
                        />
                      ) : (
                      <>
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
                        officeLabel="At Work"
                        personalLabel="In Your Personal Life"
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
                      </>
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
                ) : activeTab === "W1" ? (
                  <W1PracticeSwitcher
                    partId={effectiveDay}
                    workshopLabel={
                      effectiveDay === "P2"
                        ? "Word Lab"
                        : effectiveDay === "P1"
                          ? "Friday Workshop"
                          : "Impulse Lab"
                    }
                    workshopContent={
                      <WhiteBeltPartPractice
                        weekId={activeTab}
                        partId={effectiveDay}
                        onOpenGuardGrid={() => chooseTab("GUARD")}
                      />
                    }
                    stepsContent={
                      <>
                        <InlineRungStepper
                          belt="white"
                          weekId={activeTab}
                          partIndex={partIndex}
                        />
                        <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            Personal Field Notes ({moduleLabel} · Part {partIndex + 1})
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
                      </>
                    }
                  />
                ) : (
                  <div className="space-y-6">
                    <WhiteBeltPartPractice
                      weekId={activeTab}
                      partId={effectiveDay}
                      onOpenGuardGrid={() => chooseTab("GUARD")}
                    />

                    <InlineRungStepper
                      belt="white"
                      weekId={activeTab}
                      partIndex={partIndex}
                    />

                    {/* Personal Part Note */}
                    <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Personal Field Notes ({moduleLabel} · Part {partIndex + 1})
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
                  </div>
                )}
              </article>
            </div>
          )}

          {/* Extended Parts (P4 / P5) */}
          {activeExtendedPart && (
            <ExtendedPartView
              beltId="white"
              weekId={activeTab}
              part={activeExtendedPart}
              essay={rebuild.essays?.[activeExtendedPart.id] || null}
              practiceOverride={activeExtendedPart.id === "P4" ? rebuild.p4Practice || null : null}
              extraPractice={
                activeExtendedPart.id === "P4" ? (
                  <WhiteBeltPartPractice
                    weekId={activeTab}
                    partId="P4"
                    onOpenGuardGrid={() => chooseTab("GUARD")}
                  />
                ) : null
              }
              extraPracticeSummary={
                activeExtendedPart.id === "P4" ? getWhitePracticeSummary(activeTab, "P4") : ""
              }
              practiceExtra={activeExtendedPart.id === "P4" ? <WhiteP4Labs weekId={activeTab} /> : null}
              practiceExtraSummary={activeExtendedPart.id === "P4" ? getWhiteP4LabSummary(activeTab) : ""}
              diagram={WHITE_PART_DIAGRAMS?.[activeTab]?.[activeExtendedPart.id] || null}
              initialMode={partMode}
              moduleLabel={`${moduleLabel} · ${weekData.title}`}
              practiceOverrideView={
                activeTab === "W1" && activeExtendedPart.id === "P4" ? (
                  <W1PracticeSwitcher
                    partId="P4"
                    workshopLabel="Calibration Lab"
                    workshopContent={<WhiteP4Labs weekId="W1" />}
                    stepsLabel="Checklist & Notes"
                    stepsContent={
                      <>
                        {(rebuild.p4Practice || []).map((d, di) => {
                          const drillKey = `white:W1:P4:drill${di}`;
                          const drillDone = Boolean(personalState?.completedDrills?.[drillKey]);
                          return (
                            <div
                              key={di}
                              className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 space-y-1.5 dark:border-teal-900 dark:bg-teal-950/30"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                  {d.title}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!authenticated) {
                                      setPasscodeModalOpen(true);
                                      return;
                                    }
                                    updatePersonalState((prev) => ({
                                      ...prev,
                                      completedDrills: {
                                        ...prev.completedDrills,
                                        [drillKey]: !drillDone,
                                      },
                                    }));
                                  }}
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                                    drillDone
                                      ? "border-teal-400 bg-teal-600 text-white"
                                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                  }`}
                                >
                                  {authenticated ? (
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                  ) : (
                                    <Lock className="h-3 w-3" />
                                  )}
                                  {drillDone
                                    ? "Done"
                                    : authenticated
                                      ? "Mark done"
                                      : "Unlock to track"}
                                </button>
                              </div>
                              <p className="text-[14px] leading-6 text-slate-700 dark:text-slate-300">
                                <RichInline text={d.task} glossaryTerms={glossaryTerms} />
                              </p>
                            </div>
                          );
                        })}
                        <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                          <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            Personal Field Notes ({moduleLabel} · Part 4)
                          </label>
                          {authenticated ? (
                            <textarea
                              rows={3}
                              value={personalState?.partNotes?.["white:W1:P4"] || ""}
                              onChange={(e) =>
                                updatePersonalState((prev) => ({
                                  ...prev,
                                  partNotes: {
                                    ...prev.partNotes,
                                    "white:W1:P4": e.target.value,
                                  },
                                }))
                              }
                              placeholder="Log live observations, calibration notes, or book drills..."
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
                      </>
                    }
                  />
                ) : null
              }
            />
          )}

          {/* Apply & Synthesis */}
          {effectiveDay === "Apply" && (
            <div className="space-y-6">
              <WhiteBeltFridayWorkshop weekId={activeTab} />

              {origWeek && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
                      {moduleLabel} · Field Assignments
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
                      officeLabel="At Work"
                      personalLabel="In Your Personal Life"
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

              {rebuild.apply?.sections && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    {moduleLabel} · Putting it together
                  </div>
                  <ReadAloudSection
                    id={`white:${activeTab}:apply`}
                    contentKey={`white:${activeTab}:apply`}
                    title={`${moduleLabel} · Putting it together`}
                    subtitle={`White Belt · ${weekData.title}`}
                    compact
                  >
                    <EssayBody sections={rebuild.apply.sections} glossaryTerms={glossaryTerms} />
                  </ReadAloudSection>
                </div>
              )}

              {!rebuild.apply && origWeek?.deepened?.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · Connect &amp; Argue
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {origWeek.deepened.connect.title}
                  </h3>
                  <ReadAloudSection
                    id={`white:${activeTab}:apply:connect`}
                    contentKey={`white:${activeTab}:apply:connect`}
                    title={origWeek.deepened.connect.title}
                    subtitle={`White Belt · ${moduleLabel} · Connect & Argue`}
                    compact
                  >
                    <OrigBlockRenderer
                      blocks={origWeek.deepened.connect.blocks}
                      glossaryTerms={glossaryTerms}
                    />
                  </ReadAloudSection>
                </div>
              )}

              {!rebuild.apply && origWeek?.deepened?.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {origWeek.deepened.research.title}
                  </h3>
                  <ReadAloudSection
                    id={`white:${activeTab}:apply:research`}
                    contentKey={`white:${activeTab}:apply:research`}
                    title={origWeek.deepened.research.title}
                    subtitle={`White Belt · ${moduleLabel} · Research Further`}
                    compact
                  >
                    <OrigBlockRenderer
                      blocks={origWeek.deepened.research.blocks}
                      glossaryTerms={glossaryTerms}
                    />
                  </ReadAloudSection>
                </div>
              )}
            </div>
          )}

          {/* Next steps for this part */}
          <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Next steps
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              <Link
                href={`/dojo/post-mortems?week=${activeTab}`}
                className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-1.5 font-medium text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
              >
                Log a post-mortem ↗
              </Link>
            </div>
          </div>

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
              Action Logics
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
