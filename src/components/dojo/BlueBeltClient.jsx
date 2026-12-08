"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Sparkles } from "lucide-react";
import blueBeltData from "../../data/dojo/blueBelt.json";
import { BLUE_WEEK_PAIRINGS } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { BlueBeltModel } from "../pictorial/BlueBeltModels";
import { OrigBlockRenderer, ProseMarkdown, RichInline } from "../shared/RichMarkdown";
import {
  BlueBeltFridayWorkshop,
  BlueBeltThursdayLab,
  BlueDialectSwitcher,
} from "./BlueBeltLabs";
import { DOJO_EXTENDED_PARTS } from "../../data/dojo/chaseHughesIntegration";
import {
  BlueBeltQuadrantPanel,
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
  { id: "B1", label: "B1 · Baseline" },
  { id: "B2", label: "B2 · Currency" },
  { id: "B3", label: "B3 · Hidden Need" },
  { id: "B4", label: "B4 · 3 Tracks" },
  { id: "B5", label: "B5 · Empathy" },
  { id: "B6", label: "B6 · Go First" },
  { id: "GRID", label: "Read & Bond Grid" },
  { id: "CAP", label: "Capstone" },
];

const BASE_DAY_TABS = [
  { id: "Mon", label: "Part 1 · Mon" },
  { id: "Tue", label: "Part 2 · Tue" },
  { id: "Wed", label: "Part 3 · Wed" },
  { id: "Thu", label: "Thu · Lab" },
  { id: "Fri", label: "Fri · Deliverable" },
  { id: "Sat", label: "Synthesis & Research" },
];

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

  const paramWeek = searchParams.get("week");
  const paramDay = searchParams.get("day");

  const isValidDay = (d) =>
    BASE_DAY_TABS.some((x) => x.id === d) || /^P[45]$/.test(d || "");

  const [activeTab, setActiveTab] = useState(
    paramWeek && TABS.some((t) => t.id === paramWeek) ? paramWeek : "B1"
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
    router.replace(`/dojo/blue?week=${tabId}`, { scroll: true });
  };

  const selectDayAndScroll = (dayId) => {
    setActiveDay(dayId);
    setTimeout(() => {
      lessonTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 20);
  };

  const isWeek = /^B[1-6]$/.test(activeTab);
  const weekData = isWeek
    ? (blueBeltData.weeks || []).find((w) => w.id === activeTab)
    : null;
  const pairing = isWeek ? BLUE_WEEK_PAIRINGS[activeTab] : null;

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
  const origDeepPart = isPartDay
    ? weekData?.orig?.deepened?.parts?.[partIndex]
    : null;

  const partNoteKey = `blue:${activeTab}:${effectiveDay}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  const roadmapItems = isWeek
    ? [
        ...(weekData?.assembly || []).slice(0, 3).map((a, idx) => ({
          id: ["Mon", "Tue", "Wed"][idx] || "Mon",
          label: `${a.day} · ${a.step}`,
          summary: a.ingredient,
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
          label: `${a.day} · ${a.step}`,
          summary: a.ingredient,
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
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Blue Belt Architecture (v4.4 Native)
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              “{blueBeltData.beltMeta?.question || "What is happening in them, and do they feel met?"}”
            </h2>
            <OrigBlockRenderer blocks={blueBeltData.blueIntro?.teaches} glossaryTerms={glossaryTerms} />
            {Array.isArray(blueBeltData.blueIntro?.bring) && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  What You Bring From White Belt
                </div>
                <OrigBlockRenderer blocks={blueBeltData.blueIntro.bring} glossaryTerms={glossaryTerms} />
              </div>
            )}
            {Array.isArray(blueBeltData.blueIntro?.edges) && (
              <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Blue Belt Growing Edges
                </div>
                <OrigBlockRenderer blocks={blueBeltData.blueIntro.edges} glossaryTerms={glossaryTerms} />
              </div>
            )}
          </div>
          <BlueDialectSwitcher />
        </div>
      )}

      {/* WEEK VIEW */}
      {isWeek && weekData && (
        <div className="space-y-5">
          {/* Compact Week Hero Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-semibold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                {weekData.id} · Week {weekData.num}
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
              onSelectDay={setActiveDay}
            />
          </div>

          <div ref={lessonTopRef} className="scroll-mt-16 space-y-4">
            <DojoDayTabBar
              dayTabs={dayTabs}
              activeDay={effectiveDay}
              onSelectDay={setActiveDay}
            />
            <BlueBeltModel weekId={activeTab} />
          </div>

          {/* Mon / Tue / Wed Parts */}
          {currentPart && (
            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      {currentPart.day} · {currentPart.author}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {currentPart.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openRungFocus({
                        belt: "blue",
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
                  officeLabel="Office Dojo Transfer"
                  personalLabel="Personal Dojo Transfer"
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

                {/* Personal Part Note (Passcode Gated) */}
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
              </article>
            </div>
          )}

          {activeExtendedPart && (
            <ExtendedPartView
              beltId="blue"
              weekId={activeTab}
              part={activeExtendedPart}
            />
          )}

          {effectiveDay === "Thu" && (
            <div className="space-y-6">
              <BlueBeltThursdayLab weekId={activeTab} />
              <DojoLabEnhancementPanel weekId={activeTab} />
            </div>
          )}
          {effectiveDay === "Fri" && <BlueBeltFridayWorkshop weekId={activeTab} />}

          {effectiveDay === "Sat" && weekData.orig?.deepened && (
            <div className="space-y-6">
              {weekData.orig.deepened.connect && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
                    Synthesis · Connect &amp; Argue
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {weekData.orig.deepened.connect.title}
                  </h3>
                  <OrigBlockRenderer
                    blocks={weekData.orig.deepened.connect.blocks}
                    glossaryTerms={glossaryTerms}
                  />
                </div>
              )}

              {weekData.orig.deepened.research && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700">
                    Research Further
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {weekData.orig.deepened.research.title}
                  </h3>
                  <OrigBlockRenderer
                    blocks={weekData.orig.deepened.research.blocks}
                    glossaryTerms={glossaryTerms}
                  />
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
