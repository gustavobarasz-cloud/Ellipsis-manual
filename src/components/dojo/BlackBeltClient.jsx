"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, Printer, Sparkles } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { ExtendedPartView, useMergedGlossaryTerms } from "./ExtendedPartView";
import { EssayBody } from "./EssayBody";
import { BLACK_REBUILD } from "../../data/dojo/blackBeltRebuild";
import { BLACK_PART_DIAGRAMS } from "../../data/dojo/blackBeltRebuild/diagrams";
import {
  BLACK_OVERVIEW,
  BLACK_TOOLKIT,
  BLACK_CAPSTONE,
} from "../../data/dojo/blackBeltRebuild/belt";
import { BlackPartTools, BlackToolkit, getBlackToolsSummary } from "./BlackTools";
import { BlackBeltCodexExplorer } from "./BlackBeltLabs";
import { BlackBeltModel } from "../pictorial/BlackBeltModels";

// Pictorial models are shown only for modules whose model matches the rebuilt essays.
const MODEL_READY = new Set(["Bk1", "Bk2", "Bk3", "Bk4", "Bk5", "Bk6"]);
import { InlineRungStepper, PartModeToggle } from "./PartPracticeWidgets";
import {
  DojoDayTabBar,
  DojoPartPager,
  EditorialCallout,
  EditorialTransfers,
} from "./DojoWeekControls";

const TABS = [
  { id: "INTRO", label: "Overview" },
  { id: "Bk1", label: "Module 1 · The Room" },
  { id: "Bk2", label: "Module 2 · The Broker" },
  { id: "Bk3", label: "Module 3 · Name the Pattern" },
  { id: "Bk4", label: "Module 4 · The Full Codex" },
  { id: "Bk5", label: "Module 5 · Deadlock" },
  { id: "Bk6", label: "Module 6 · Live" },
  { id: "TOOLKIT", label: "Toolkit" },
  { id: "CODEX", label: "The Codex" },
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
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "INTRO"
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
  const rebuild = isWeek ? BLACK_REBUILD[activeTab] || null : null;
  const mod = rebuild?.module || null;
  const moduleNum = isWeek ? activeTab.slice(2) : "";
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
  const partNoteKey = `black:${activeTab}:${isCorePart ? legacyDayKey : effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";
  const practiceSummary = isCorePart ? getBlackToolsSummary(activeTab, effectiveDay) || "Practice steps" : "";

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
            Black Belt: Integrate Under Real Stakes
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
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
              {BLACK_OVERVIEW.eyebrow}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              “{BLACK_OVERVIEW.question}”
            </h2>
          </div>
          <ReadAloudSection id="black:overview" title={BLACK_OVERVIEW.question} subtitle="Black Belt · Overview">
            <EssayBody sections={BLACK_OVERVIEW.sections} glossaryTerms={glossaryTerms} />
          </ReadAloudSection>
          <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => chooseTab("Bk1")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-slate-700"
            >
              Start Module 1
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      )}

      {/* MODULE VIEWS (Bk1-Bk6) */}
      {isWeek && mod && (
        <div className="space-y-5">
          {/* Compact Module Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
                Black Belt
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
            {MODEL_READY.has(activeTab) && <BlackBeltModel weekId={activeTab} />}
          </div>

          {/* Core Parts (P1 / P2 / P3) */}
          {isCorePart && partEssay && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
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
                      id={`black:${activeTab}:${effectiveDay}`}
                      contentKey={`black:${activeTab}:${effectiveDay}:essay`}
                      title={partEssay.title}
                      subtitle={`Black Belt · ${moduleLabel} · ${mod.title}`}
                      className="space-y-6"
                    >
                      <EssayBody
                        sections={partEssay.sections}
                        glossaryTerms={glossaryTerms}
                        diagram={BLACK_PART_DIAGRAMS?.[activeTab]?.[effectiveDay] || null}
                      />
                    </ReadAloudSection>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <span className="font-mono text-[11px] text-slate-500">
                        Practice for this part: {practiceSummary}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPartMode("practice")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-slate-700"
                      >
                        Switch to Practice
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <BlackPartTools weekId={activeTab} partId={effectiveDay} onOpenCodex={() => chooseTab("CODEX")} />

                    <InlineRungStepper belt="black" weekId={activeTab} partIndex={partIndex} />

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
                          placeholder="Log the room, the pattern you saw, the move you made and what happened..."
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
              beltId="black"
              weekId={activeTab}
              part={p4Part}
              essay={p4Essay}
              practiceOverride={rebuild?.p4Practice || null}
              practiceExtra={<BlackPartTools weekId={activeTab} partId="P4" onOpenCodex={() => chooseTab("CODEX")} />}
              practiceExtraSummary={getBlackToolsSummary(activeTab, "P4")}
              diagram={BLACK_PART_DIAGRAMS?.[activeTab]?.P4 || null}
              initialMode={partMode}
              moduleLabel={`${moduleLabel} · ${mod.title}`}
            />
          )}

          {/* Apply & Synthesis */}
          {effectiveDay === "Apply" && apply && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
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
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700">
                    {moduleLabel} · Putting it together
                  </div>
                  <ReadAloudSection
                    id={`black:${activeTab}:apply`}
                    contentKey={`black:${activeTab}:apply`}
                    title={`${moduleLabel} · Putting it together`}
                    subtitle={`Black Belt · ${mod.title}`}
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
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 font-medium text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Log a post-mortem ↗
              </Link>
              <button
                type="button"
                onClick={() => chooseTab("TOOLKIT")}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                Open the Toolkit
              </button>
            </div>
          </div>

          {/* Bottom Part Pager */}
          <DojoPartPager dayTabs={dayTabs} activeDay={effectiveDay} onSelectDay={selectDayAndScroll} />
        </div>
      )}

      {/* TOOLKIT VIEW */}
      {activeTab === "TOOLKIT" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Belt Deliverable
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{BLACK_TOOLKIT.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
              <RichInline text={BLACK_TOOLKIT.intro} glossaryTerms={glossaryTerms} />
            </p>
          </div>
          <BlackToolkit rebuild={BLACK_REBUILD} />
        </div>
      )}

      {/* CODEX VIEW */}
      {activeTab === "CODEX" && <BlackBeltCodexExplorer />}

      {/* CAPSTONE VIEW */}
      {activeTab === "CAP" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700">
                  Black Belt Capstone
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Five Observable Belt Tests</h2>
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
            <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">{BLACK_CAPSTONE.intro}</p>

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
                  {BLACK_CAPSTONE.tests.map((t) => {
                    const checked = Boolean(personalState?.blackBelt?.capstoneChecks?.[t.id]);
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
                                blackBelt: {
                                  ...prev.blackBelt,
                                  capstoneChecks: {
                                    ...(prev.blackBelt?.capstoneChecks || {}),
                                    [t.id]: e.target.checked,
                                  },
                                },
                              }));
                            }}
                            className="h-4 w-4 accent-slate-800"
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

            {BLACK_CAPSTONE.artifacts && (
              <EditorialCallout tone="indigo" label="What you carry forward">
                <RichInline text={BLACK_CAPSTONE.artifacts} glossaryTerms={glossaryTerms} />
              </EditorialCallout>
            )}

            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Capstone Debrief
              </label>
              {BLACK_CAPSTONE.debriefPrompt && (
                <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">{BLACK_CAPSTONE.debriefPrompt}</p>
              )}
              {authenticated ? (
                <textarea
                  rows={4}
                  value={personalState?.blackBelt?.capstoneDebrief || ""}
                  onChange={(e) =>
                    updatePersonalState((prev) => ({
                      ...prev,
                      blackBelt: { ...prev.blackBelt, capstoneDebrief: e.target.value },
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

            {BLACK_CAPSTONE.ready && (
              <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                <RichInline text={BLACK_CAPSTONE.ready} glossaryTerms={glossaryTerms} />
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
