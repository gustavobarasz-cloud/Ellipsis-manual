"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Printer, Sparkles } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { BlueBeltModel } from "../pictorial/BlueBeltModels";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { ExtendedPartView, useMergedGlossaryTerms, BlueBeltQuadrantPanel } from "./ExtendedPartView";
import { EssayBody } from "./EssayBody";
import { BLUE_REBUILD } from "../../data/dojo/blueBeltRebuild";
import { BLUE_PART_DIAGRAMS } from "../../data/dojo/blueBeltRebuild/diagrams";
import {
  BLUE_OVERVIEW,
  BLUE_READ_GRID,
  BLUE_CAPSTONE,
  BLUE_QUADRANT_PANEL,
} from "../../data/dojo/blueBeltRebuild/belt";
import { BluePartTools, getBlueToolsSummary } from "./BlueTools";
import { InlineRungStepper, PartModeToggle } from "./PartPracticeWidgets";
import {
  DojoDayTabBar,
  DojoPartPager,
  EditorialCallout,
  EditorialTransfers,
} from "./DojoWeekControls";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "B1", label: "Module 1 · Baseline" },
  { id: "B2", label: "Module 2 · Body" },
  { id: "B3", label: "Module 3 · Voice" },
  { id: "B4", label: "Module 4 · Needs" },
  { id: "B5", label: "Module 5 · Interests" },
  { id: "B6", label: "Module 6 · Profile" },
  { id: "GRID", label: "Read Grid" },
  { id: "CAP", label: "Capstone" },
];

const normalizePartParam = (d) => {
  if (!d) return null;
  if (d === "Mon" || d === "P1") return "P1";
  if (d === "Tue" || d === "P2") return "P2";
  if (d === "Wed" || d === "P3") return "P3";
  if (d === "P4" || d === "P5") return "P4";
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
  const [activeDay, setActiveDay] = useState(normalizePartParam(paramDay) || "P1");
  const [partMode, setPartMode] = useState(paramMode === "practice" ? "practice" : "read");

  useEffect(() => {
    if (paramWeek && TABS.some((t) => t.id === paramWeek)) {
      setActiveTab(paramWeek);
    }
    const norm = normalizePartParam(paramDay);
    if (norm) setActiveDay(norm);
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
  const rebuild = isWeek ? BLUE_REBUILD[activeTab] || null : null;
  const mod = rebuild?.module || null;
  const moduleNum = isWeek ? activeTab.slice(1) : "";
  const moduleLabel = isWeek ? `Module ${moduleNum}` : "";
  const partLabels = rebuild?.partLabels || {};

  const dayTabs = [
    { id: "P1", label: partLabels.P1 || "Part 1" },
    { id: "P2", label: partLabels.P2 || "Part 2" },
    { id: "P3", label: partLabels.P3 || "Part 3" },
    { id: "P4", label: partLabels.P4 || "Part 4" },
    { id: "Apply", label: "Apply & Synthesis" },
  ];

  const validPartIds = new Set(dayTabs.map((d) => d.id));
  const effectiveDay = validPartIds.has(activeDay) ? activeDay : "P1";
  const isCorePart = ["P1", "P2", "P3"].includes(effectiveDay);
  const partIndex = effectiveDay === "P2" ? 1 : effectiveDay === "P3" ? 2 : 0;
  const legacyDayKey = effectiveDay === "P1" ? "Mon" : effectiveDay === "P2" ? "Tue" : "Wed";

  const partEssay = isCorePart ? rebuild?.essays?.[effectiveDay] || null : null;
  const partNoteKey = `blue:${activeTab}:${isCorePart ? legacyDayKey : effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";
  const practiceSummary = isCorePart ? getBlueToolsSummary(activeTab, effectiveDay) || "Practice steps" : "";

  const p4Essay = rebuild?.essays?.P4 || null;
  const p4Part = p4Essay ? { id: "P4", title: p4Essay.title, tabLabel: partLabels.P4 } : null;
  const apply = rebuild?.apply || null;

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
            Blue Belt: Read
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
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
              {BLUE_OVERVIEW.eyebrow}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              “{BLUE_OVERVIEW.question}”
            </h2>
          </div>
          <ReadAloudSection id="blue:overview" title={BLUE_OVERVIEW.question} subtitle="Blue Belt · Overview">
            <EssayBody sections={BLUE_OVERVIEW.sections} glossaryTerms={glossaryTerms} />
          </ReadAloudSection>
          <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => chooseTab("B1")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-blue-500"
            >
              Start Module 1
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      )}

      {/* MODULE VIEWS (B1-B6) */}
      {isWeek && mod && (
        <div className="space-y-5">
          {/* Compact Module Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
                Blue Belt
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white mt-0.5">
                {moduleLabel}: {mod.title}
              </h2>
              <p className="text-sm font-medium text-slate-600 mt-1 dark:text-slate-300">
                Core Question: “{mod.question}”
              </p>
              {mod.lead && (
                <p className="text-sm text-slate-600 leading-relaxed mt-2 dark:text-slate-300">
                  <RichInline text={mod.lead} glossaryTerms={glossaryTerms} />
                </p>
              )}
            </div>
            {mod.deliverable && (
              <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <span className="font-mono font-bold text-slate-500 uppercase mr-2">Deliverable:</span>
                {mod.deliverable}
              </div>
            )}
          </div>

          {/* Unified Part Sub-Tab Bar */}
          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar dayTabs={dayTabs} activeDay={effectiveDay} onSelectDay={selectPart} />
            <BlueBeltModel weekId={activeTab} />
          </div>

          {/* Core Parts (P1 / P2 / P3) */}
          {isCorePart && partEssay && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {moduleLabel} · {mod.title}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {partEssay.title}
                    </h3>
                  </div>
                </div>

                <PartModeToggle mode={partMode} onChange={setPartMode} practiceSummary={practiceSummary} />

                {partMode === "read" ? (
                  <div className="space-y-6">
                    <ReadAloudSection
                      id={`blue:${activeTab}:${effectiveDay}`}
                      contentKey={`blue:${activeTab}:${effectiveDay}:essay`}
                      title={partEssay.title}
                      subtitle={`Blue Belt · ${moduleLabel} · ${mod.title}`}
                      className="space-y-6"
                    >
                      <EssayBody
                        sections={partEssay.sections}
                        glossaryTerms={glossaryTerms}
                        diagram={BLUE_PART_DIAGRAMS?.[activeTab]?.[effectiveDay] || null}
                      />
                    </ReadAloudSection>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <span className="font-mono text-[11px] text-slate-500">
                        Practice for this part: {practiceSummary}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPartMode("practice")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-blue-500"
                      >
                        Switch to Practice
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <BluePartTools weekId={activeTab} partId={effectiveDay} />

                    <InlineRungStepper belt="blue" weekId={activeTab} partIndex={partIndex} />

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
                          placeholder="Log baselines, clusters and the stimulus that produced them..."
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

          {/* Part 4 */}
          {effectiveDay === "P4" && p4Part && (
            <ExtendedPartView
              beltId="blue"
              weekId={activeTab}
              part={p4Part}
              essay={p4Essay}
              practiceOverride={rebuild?.p4Practice || null}
              practiceExtra={<BluePartTools weekId={activeTab} partId="P4" />}
              practiceExtraSummary={getBlueToolsSummary(activeTab, "P4")}
              diagram={BLUE_PART_DIAGRAMS?.[activeTab]?.P4 || null}
              initialMode={partMode}
              moduleLabel={`${moduleLabel} · ${mod.title}`}
            />
          )}

          {/* Apply & Synthesis */}
          {effectiveDay === "Apply" && apply && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
                    {moduleLabel} · Field Assignments
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {apply.title || mod.title}
                  </h3>
                </div>

                {apply.drill && (
                  <EditorialCallout tone="teal" label="Daily Practice Drill">
                    <RichInline text={apply.drill} glossaryTerms={glossaryTerms} />
                  </EditorialCallout>
                )}

                {(apply.office || apply.personal) && (
                  <EditorialTransfers
                    office={apply.office}
                    personal={apply.personal}
                    officeLabel="At Work"
                    personalLabel="In Your Personal Life"
                    glossaryTerms={glossaryTerms}
                  />
                )}
              </div>

              {apply.sections && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700">
                    {moduleLabel} · Putting it together
                  </div>
                  <ReadAloudSection
                    id={`blue:${activeTab}:apply`}
                    contentKey={`blue:${activeTab}:apply`}
                    title={`${moduleLabel} · Putting it together`}
                    subtitle={`Blue Belt · ${mod.title}`}
                    compact
                  >
                    <EssayBody sections={apply.sections} glossaryTerms={glossaryTerms} />
                  </ReadAloudSection>
                </div>
              )}
            </div>
          )}

          {/* Next steps */}
          <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Next steps</div>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              <Link
                href={`/dojo/post-mortems?week=${activeTab}`}
                className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-1.5 font-medium text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
              >
                Log a post-mortem ↗
              </Link>
              <button
                type="button"
                onClick={() => chooseTab("GRID")}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                Open the Read Grid
              </button>
            </div>
          </div>

          {/* Bottom Part Pager */}
          <DojoPartPager dayTabs={dayTabs} activeDay={effectiveDay} onSelectDay={selectDayAndScroll} />
        </div>
      )}

      {/* READ GRID VIEW */}
      {activeTab === "GRID" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">Action Logics</div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              How Each Stage Reads Others
            </h2>
            {BLUE_READ_GRID.intro && (
              <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                <RichInline text={BLUE_READ_GRID.intro} glossaryTerms={glossaryTerms} />
              </p>
            )}
            <div className="grid gap-3 md:grid-cols-2">
              {BLUE_READ_GRID.stages.map((st) => (
                <div
                  key={st.n}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-2 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="font-mono font-bold text-slate-900 dark:text-slate-100">{st.n}</div>
                  <dl className="space-y-1.5 text-slate-600 leading-relaxed dark:text-slate-300">
                    {[
                      ["Reads", st.reads],
                      ["Catches", st.strength],
                      ["Misses", st.shadow],
                      ["Ask", st.inner?.replace(/^Inner (question|sentence):\s*/i, "")],
                      ["Practice", st.move],
                    ]
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <div key={k}>
                          <dt className="inline font-mono text-[10px] uppercase tracking-wider text-slate-500 mr-1.5">
                            {k}:
                          </dt>
                          <dd className="inline">{v}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Personal Read Marks</h3>
            {!authenticated ? (
              <button
                type="button"
                onClick={() => setPasscodeModalOpen(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                Unlock Personal Notes to Edit Read Marks
              </button>
            ) : (
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                {[
                  ["homeBase", "My Home Base Row"],
                  ["fallback", "Where I Go Under Pressure"],
                  ["edge", "The Row I Sometimes Reach"],
                ].map(([k, lbl]) => (
                  <div key={k}>
                    <label className="block font-mono text-[10px] text-slate-500 mb-1">{lbl}</label>
                    <input
                      value={personalState?.blueBelt?.readMarks?.[k] || ""}
                      onChange={(e) =>
                        updatePersonalState((prev) => ({
                          ...prev,
                          blueBelt: {
                            ...prev.blueBelt,
                            readMarks: { ...(prev.blueBelt?.readMarks || {}), [k]: e.target.value },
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

          <BlueBeltQuadrantPanel data={BLUE_QUADRANT_PANEL} showSource={false} />
        </div>
      )}

      {/* CAPSTONE VIEW */}
      {activeTab === "CAP" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700">
                  Blue Belt Capstone
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Three Observable Belt Tests</h2>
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
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">{BLUE_CAPSTONE.intro}</p>

            <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Done</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Test</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Setting</th>
                    <th className="p-3 font-mono text-[10px] uppercase text-slate-500">Observable Pass Criteria</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {BLUE_CAPSTONE.tests.map((t) => {
                    const checked = Boolean(personalState?.blueBelt?.capstoneChecks?.[t.id]);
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
                                    ...(prev.blueBelt?.capstoneChecks || {}),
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

            {BLUE_CAPSTONE.artifacts && (
              <EditorialCallout tone="indigo" label="What you carry forward">
                <RichInline text={BLUE_CAPSTONE.artifacts} glossaryTerms={glossaryTerms} />
              </EditorialCallout>
            )}

            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Capstone Debrief
              </label>
              {BLUE_CAPSTONE.debriefPrompt && (
                <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">{BLUE_CAPSTONE.debriefPrompt}</p>
              )}
              {authenticated ? (
                <textarea
                  rows={4}
                  value={personalState?.blueBelt?.capstoneDebrief || ""}
                  onChange={(e) =>
                    updatePersonalState((prev) => ({
                      ...prev,
                      blueBelt: { ...prev.blueBelt, capstoneDebrief: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPasscodeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  <Lock className="h-3 w-3" />
                  Unlock Personal Notes to Write the Debrief
                </button>
              )}
            </div>

            {BLUE_CAPSTONE.ready && (
              <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                <RichInline text={BLUE_CAPSTONE.ready} glossaryTerms={glossaryTerms} />
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
