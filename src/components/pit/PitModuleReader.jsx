"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Lock,
} from "lucide-react";
import { ENTITY_STYLES, VERDICT_STYLES } from "../../data/entityStyles";
import { getStageForModule } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { ModuleSimulator } from "../simulators/SimulatorRegistry";
import { RichInline } from "../shared/RichMarkdown";
import PitModuleAddendum from "./PitModuleAddendum";

function CalibrationLabCard({ lab }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("worked");
  if (!lab) return null;

  return (
    <div className="my-4 rounded-xl border border-blue-200 bg-blue-50/30 overflow-hidden dark:border-blue-900/60 dark:bg-blue-950/20">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50/70 transition dark:hover:bg-blue-950/40"
      >
        <div>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Layer 2 Calibration Lab · {lab.hookId}
          </div>
          <div className="text-xs font-medium text-slate-900 mt-0.5 dark:text-slate-100">
            {lab.operationalFocus}
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-blue-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300">
          {open ? "HIDE LAB" : "OPEN LAB"}
        </span>
      </button>

      {open && (
        <div className="border-t border-blue-200/70 bg-white p-4 space-y-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab("worked")}
              className={`rounded-lg border px-3 py-1 font-mono text-[11px] ${
                tab === "worked"
                  ? "border-teal-300 bg-teal-50 font-semibold text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              }`}
            >
              True Signal (Worked Example)
            </button>
            <button
              type="button"
              onClick={() => setTab("deceptive")}
              className={`rounded-lg border px-3 py-1 font-mono text-[11px] ${
                tab === "deceptive"
                  ? "border-rose-300 bg-rose-50 font-semibold text-rose-700 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              }`}
            >
              False Positive Trap (Non-Example)
            </button>
          </div>

          {tab === "worked" ? (
            <div className="space-y-2.5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] text-slate-500 uppercase">
                  Setting: {lab.workedExample.setting}
                </div>
                <p className="mt-1 text-slate-800 leading-relaxed dark:text-slate-200">
                  {lab.workedExample.sceneMarkdown}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {Object.entries({
                  Baseline: lab.workedExample.ctaLoop.baseline,
                  "Deviation / Cluster": lab.workedExample.ctaLoop.deviationOrCluster,
                  "Internal Driver Hypothesis":
                    lab.workedExample.ctaLoop.internalDriverHypothesis,
                  "Tactical Probe / Actuator":
                    lab.workedExample.ctaLoop.tacticalProbeOrActuator,
                }).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="font-mono text-[10px] font-bold text-teal-700 uppercase dark:text-teal-400">
                      {k}
                    </div>
                    <div className="mt-0.5 text-slate-700 leading-relaxed dark:text-slate-300">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-2.5 dark:border-teal-800 dark:bg-teal-950/40">
                <span className="font-mono text-[10px] font-bold text-teal-800 uppercase dark:text-teal-300">
                  Feedback &amp; Next Move:{" "}
                </span>
                <span className="text-slate-800 dark:text-slate-200">
                  {lab.workedExample.ctaLoop.observableFeedbackAndNextMove}
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="font-mono text-[10px] text-slate-500 uppercase">
                  Setting: {lab.deceptiveNonExample.setting}
                </div>
                <p className="mt-1 text-slate-800 leading-relaxed dark:text-slate-200">
                  {lab.deceptiveNonExample.mirrorSceneMarkdown}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900 dark:bg-amber-950/30">
                  <div className="font-mono text-[10px] font-bold text-amber-800 uppercase dark:text-amber-300">
                    Benign Root Cause
                  </div>
                  <div className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {lab.deceptiveNonExample.benignRootCause}
                  </div>
                </div>
                <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-2.5 dark:border-blue-900 dark:bg-blue-950/30">
                  <div className="font-mono text-[10px] font-bold text-blue-800 uppercase dark:text-blue-300">
                    Disconfirming Cue
                  </div>
                  <div className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {lab.deceptiveNonExample.disconfirmingCue}
                  </div>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 dark:border-rose-900 dark:bg-rose-950/30">
                  <div className="font-mono text-[10px] font-bold text-rose-700 uppercase dark:text-rose-300">
                    False Positive Cost
                  </div>
                  <div className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {lab.deceptiveNonExample.falsePositiveCost}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RichProseWithHooks({ markdown, calibrationLabs, glossaryTerms }) {
  if (!markdown) return null;
  const blocks = markdown.split(/\n\n+/);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      {blocks.map((block, i) => {
        const hookMatches = [...block.matchAll(/\[L2-HOOK:([^\]]+)\]/g)].map(
          (m) => m[1]
        );
        const cleanBlock = block.replace(/\[L2-HOOK:[^\]]+\]/g, "").trim();
        const lines = cleanBlock.split("\n");

        return (
          <div key={i}>
            <div className="space-y-2">
              {lines.map((line, j) => {
                if (line.startsWith("### ")) {
                  return (
                    <h4
                      key={j}
                      className="mt-4 mb-1 font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300"
                    >
                      {line.slice(4)}
                    </h4>
                  );
                }
                if (line.startsWith("- ") || /^\d+\.\s/.test(line)) {
                  return (
                    <div
                      key={j}
                      className="pl-3.5 border-l-2 border-slate-200 py-0.5 dark:border-slate-700"
                    >
                      <RichInline text={line} glossaryTerms={glossaryTerms} />
                    </div>
                  );
                }
                return (
                  <p key={j} className="leading-relaxed">
                    <RichInline text={line} glossaryTerms={glossaryTerms} />
                  </p>
                );
              })}
            </div>
            {hookMatches.map((hId) => (
              <CalibrationLabCard key={hId} lab={calibrationLabs?.[hId]} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function EpistemicClaimRow({ claim, drawer }) {
  const [open, setOpen] = useState(false);
  const tierColors = {
    T1: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
    T2: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
    T3: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
  };
  const vStyle = drawer ? VERDICT_STYLES[drawer.verdict] : null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 flex-1">
          <span
            className={`mt-0.5 shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
              tierColors[claim.tier] || "border-slate-200 text-slate-600"
            }`}
          >
            {claim.tier}
          </span>
          <div>
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              {claim.claimSummary}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 dark:text-slate-400">
              {claim.rationale}
            </div>
          </div>
        </div>
        {drawer && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="shrink-0 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            {open ? "HIDE L3 AUDIT" : "L3 SCIENCE DRAWER"}
          </button>
        )}
      </div>

      {open && drawer && (
        <div className="mt-2 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-2 text-xs dark:border-indigo-900 dark:bg-slate-950">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {drawer.topicTitle}
            </span>
            {vStyle && (
              <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${vStyle.badge}`}>
                {vStyle.label}
              </span>
            )}
          </div>
          <p className="text-slate-700 leading-relaxed dark:text-slate-300">
            <RichInline text={drawer.externalScienceMarkdown} />
          </p>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-[11px] dark:border-slate-800 dark:bg-slate-900">
            <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
              OPERATIONAL TRANSLATION:{" "}
            </span>
            <span className="text-slate-700 dark:text-slate-200">
              {drawer.operationalTranslation}
            </span>
          </div>
          {drawer.keyReferences?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {drawer.keyReferences.map((ref) => (
                <span
                  key={ref}
                  className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  {ref}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const SECTIONS = [
  ["sec-sim", "Simulator"],
  ["sec-mental", "1 · Mental Model"],
  ["sec-cross", "2 · 6MX vs Ellipsis"],
  ["sec-mech", "3 · Mechanics & L2"],
  ["sec-loops", "4 · CTA Loops"],
  ["sec-epistemic", "5 · Epistemic Audit"],
  ["sec-drill", "6 · Field Drill"],
  ["sec-pit", "7 · Pit Addendum"],
];

export default function PitModuleReader({
  moduleData,
  prevModule,
  nextModule,
  masterGlossary,
}) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [showDrillSolution, setShowDrillSolution] = useState(false);
  const [localDraft, setLocalDraft] = useState("");

  const p1 = moduleData.pass1;
  const p2 = moduleData.pass2;
  const stage = getStageForModule(moduleData.id);
  const cross = p1.crossTextReconciliation;
  const auditPatches = p2.layer1Audit?.causalGapPatches || [];
  const driftFlags = p2.layer1Audit?.ontologyDriftFlags || [];

  const allGlossaryTerms = useMemo(
    () => Object.values(masterGlossary || {}),
    [masterGlossary]
  );

  const isDone = Boolean(personalState?.completedDrills?.[moduleData.id]);
  const drillDraft = authenticated
    ? personalState?.drillDrafts?.[moduleData.id] || ""
    : localDraft;

  const toggleDrillDone = () => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      completedDrills: {
        ...prev.completedDrills,
        [moduleData.id]: !prev.completedDrills?.[moduleData.id],
      },
    }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* MAIN READING COLUMN */}
        <article className="lg:col-span-9 space-y-8 pb-16 min-w-0">
          {/* Top Breadcrumb + Module Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <Link
              href="/pit"
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 12 Pit Modules
            </Link>
            <div className="flex items-center gap-2">
              {prevModule && (
                <Link
                  href={`/pit/${prevModule.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  ← {prevModule.id}
                </Link>
              )}
              {nextModule && (
                <Link
                  href={`/pit/${nextModule.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {nextModule.id} →
                </Link>
              )}
            </div>
          </div>

          {/* MODULE HEADER */}
          <header className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                {moduleData.tierId} · {moduleData.id}
              </span>
              <span className="rounded border border-teal-200 bg-teal-50 px-2.5 py-0.5 font-medium text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                {moduleData.buildStage}
              </span>
              <Link
                href={stage.dojoHref}
                className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Paired: {stage.beltName} ↗
              </Link>
              <Link
                href={`/sanctuary/${stage.sanctuaryLayerId}`}
                className="rounded border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
              >
                Sanctuary {stage.sanctuaryLayerId} ↗
              </Link>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                {moduleData.title}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {moduleData.canonicalFocus}
              </p>
            </div>

            {/* Prerequisites & Unlocks */}
            <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs font-mono dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">PREREQS:</span>
                {p1.dependencies.prerequisites.length === 0 ? (
                  <span className="text-slate-500">Entry Module</span>
                ) : (
                  p1.dependencies.prerequisites.map((id) => (
                    <Link
                      key={id}
                      href={`/pit/${id}`}
                      className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-slate-700 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {id}
                    </Link>
                  ))
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400">UNLOCKS:</span>
                {p1.dependencies.unlocks.length === 0 ? (
                  <span className="text-teal-700 dark:text-teal-300">Full Pipeline</span>
                ) : (
                  p1.dependencies.unlocks.map((id) => (
                    <Link
                      key={id}
                      href={`/pit/${id}`}
                      className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
                    >
                      {id}
                    </Link>
                  ))
                )}
              </div>
            </div>

            {/* Canonical Term Badges */}
            <div className="flex flex-wrap gap-1.5">
              {p1.canonicalTermIds.map((slug) => {
                const entry = masterGlossary[slug];
                if (!entry) return null;
                const st = ENTITY_STYLES[entry.entityType] || {};
                return (
                  <Link
                    key={slug}
                    href={`/glossary?q=${encodeURIComponent(entry.canonicalTerm)}`}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition hover:opacity-85 ${
                      st.badge || "border-slate-200 text-slate-700"
                    }`}
                  >
                    {entry.canonicalTerm}
                  </Link>
                );
              })}
            </div>
          </header>

          {/* INTERACTIVE SIMULATOR */}
          <section id="sec-sim">
            <ModuleSimulator
              moduleId={moduleData.id}
              diagramSpec={p1.appSeed.visualDiagram}
            />
          </section>

          {/* 1. MENTAL MODEL */}
          <section id="sec-mental" className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              1 · Overarching Mental Model · {p1.mentalModel.structuralMetaphorName}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <RichProseWithHooks
                markdown={p1.mentalModel.proseMarkdown}
                calibrationLabs={p2.calibrationLabs}
                glossaryTerms={allGlossaryTerms}
              />
            </div>
          </section>

          {/* 2. CROSS-TEXT RECONCILIATION (Previously hidden!) */}
          {cross && (
            <section id="sec-cross" className="space-y-3">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                2 · Cross-Text Synthesis (6MX vs. The Ellipsis Manual)
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm text-xs dark:border-slate-800 dark:bg-slate-900">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-mono text-[10px] font-bold text-slate-500 uppercase mb-1">
                      Six-Minute X-Ray Chapters
                    </div>
                    <div className="text-slate-800 dark:text-slate-200">
                      {(cross.sixMinuteXRayChapters || []).join(" · ")}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                    <div className="font-mono text-[10px] font-bold text-slate-500 uppercase mb-1">
                      Ellipsis Manual Chapters
                    </div>
                    <div className="text-slate-800 dark:text-slate-200">
                      {(cross.ellipsisManualChapters || []).join(" · ")}
                    </div>
                  </div>
                </div>

                {cross.convergences?.length > 0 && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 space-y-1 dark:border-teal-900 dark:bg-teal-950/30">
                    <div className="font-mono text-[10px] font-bold uppercase text-teal-800 dark:text-teal-300">
                      Where Both Texts Converge
                    </div>
                    {cross.convergences.map((c, idx) => (
                      <p key={idx} className="text-slate-700 leading-relaxed dark:text-slate-300">
                        {c}
                      </p>
                    ))}
                  </div>
                )}

                {cross.extensions?.length > 0 && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 space-y-1 dark:border-blue-900 dark:bg-blue-950/30">
                    <div className="font-mono text-[10px] font-bold uppercase text-blue-800 dark:text-blue-300">
                      How They Extend Each Other
                    </div>
                    {cross.extensions.map((e, idx) => (
                      <p key={idx} className="text-slate-700 leading-relaxed dark:text-slate-300">
                        {e}
                      </p>
                    ))}
                  </div>
                )}

                {cross.tensionsOrContradictions?.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 space-y-1 dark:border-amber-900 dark:bg-amber-950/30">
                    <div className="font-mono text-[10px] font-bold uppercase text-amber-800 dark:text-amber-300">
                      Tensions &amp; Reconciliations
                    </div>
                    {cross.tensionsOrContradictions.map((t, idx) => (
                      <p key={idx} className="text-slate-700 leading-relaxed dark:text-slate-300">
                        {t}
                      </p>
                    ))}
                  </div>
                )}

                {cross.synonymResolutions?.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] font-bold uppercase text-slate-500">
                      Canonical Synonym Resolutions
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cross.synonymResolutions.map((sr, idx) => (
                        <Link
                          key={idx}
                          href={`/glossary?q=${encodeURIComponent(
                            masterGlossary[sr.canonicalTermId]?.canonicalTerm ||
                              sr.canonicalTermId
                          )}`}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950"
                        >
                          <span className="text-slate-500">
                            6MX “{sr.sixMXLabel}” + EM “{sr.ellipsisLabel}” →{" "}
                          </span>
                          <span className="font-semibold text-blue-700 dark:text-blue-300">
                            {masterGlossary[sr.canonicalTermId]?.canonicalTerm ||
                              sr.canonicalTermId}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 3. GRANULAR MECHANICS & INLINE L2 LABS */}
          <section id="sec-mech" className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              3 · Granular Mechanics &amp; Inline Calibration Labs
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <RichProseWithHooks
                markdown={p1.granularMechanics.causalChainsMarkdown}
                calibrationLabs={p2.calibrationLabs}
                glossaryTerms={allGlossaryTerms}
              />
            </div>
          </section>

          {/* 4. SENSOR-TO-ACTUATOR CTA LOOPS */}
          <section id="sec-loops" className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
              4 · Sensor-to-Actuator Loops
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {p1.granularMechanics.sensorToActuatorLoops.map((loop) => (
                <div
                  key={loop.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {loop.title}
                  </div>
                  <div>
                    <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                      SENSOR:{" "}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {loop.sensorInput}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                      INTERPRETER:{" "}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {loop.interpreterHypothesis}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                      ACTUATOR:{" "}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {loop.actuatorCalibration}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">
                      FEEDBACK:{" "}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {loop.feedbackSignal}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. EPISTEMIC AUDIT + LAYER 1 SURGICAL PATCHES */}
          <section id="sec-epistemic" className="space-y-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              5 · Epistemic Audit &amp; External Science Drawers (T1 / T2 / T3)
            </div>
            <div className="space-y-2.5">
              {p1.epistemicAudit.gradedClaims.map((claim) => (
                <EpistemicClaimRow
                  key={claim.id}
                  claim={claim}
                  drawer={
                    claim.linkedL3HookId
                      ? p2.epistemicDrawers[claim.linkedL3HookId]
                      : null
                  }
                />
              ))}
            </div>

            {auditPatches.length > 0 && (
              <details className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <summary className="cursor-pointer px-4 py-3 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-between">
                  <span>
                    Layer 1 Causal Gap Patches &amp; Ontology Audit ({auditPatches.length} merged)
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </summary>
                <div className="border-t border-slate-200 p-4 space-y-3 text-xs dark:border-slate-800">
                  {auditPatches.map((patch) => (
                    <div
                      key={patch.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
                        {patch.id} · {patch.targetSection}
                      </div>
                      <div className="text-rose-700 dark:text-rose-300">
                        <b>Weak Joint Diagnosis:</b> {patch.diagnosis}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichInline text={patch.surgicalRepairMarkdown} />
                      </div>
                    </div>
                  ))}
                  {driftFlags.length > 0 && (
                    <div className="text-[11px] font-mono text-slate-500 pt-1">
                      Ontology standardization: {driftFlags.join(" · ")}
                    </div>
                  )}
                </div>
              </details>
            )}
          </section>

          {/* 6. INTERACTIVE FIELD CALIBRATION DRILL */}
          <section
            id="sec-drill"
            className="rounded-2xl border border-teal-200 bg-teal-50/40 p-6 space-y-4 dark:border-teal-900/60 dark:bg-teal-950/20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-800 dark:text-teal-300">
                6 · Field Calibration Drill
              </div>
              <button
                type="button"
                onClick={toggleDrillDone}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  isDone
                    ? "border-teal-400 bg-teal-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                {authenticated ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Lock className="h-3.5 w-3.5" />
                )}
                {isDone ? "Completed" : authenticated ? "Mark Drill Complete" : "Unlock to Save Progress"}
              </button>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed dark:text-slate-200">
              {p1.appSeed.fieldCalibrationDrill.scenarioPrompt}
            </p>

            {/* Target Skill Terms */}
            {p1.appSeed.fieldCalibrationDrill.targetSkillTermIds?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase text-slate-500 mr-1">
                  Target Skills:
                </span>
                {p1.appSeed.fieldCalibrationDrill.targetSkillTermIds.map((slug) => {
                  const term = masterGlossary[slug];
                  return (
                    <Link
                      key={slug}
                      href={`/glossary?q=${encodeURIComponent(term?.canonicalTerm || slug)}`}
                      className="rounded-md border border-teal-200 bg-white px-2 py-0.5 font-mono text-[11px] text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
                    >
                      {term?.canonicalTerm || slug}
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
              <strong className="font-mono">DECEPTIVE RED HERRING: </strong>
              {p1.appSeed.fieldCalibrationDrill.deceptiveRedHerring}
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Draft Your Hypothesis &amp; Next Move Before Revealing
              </label>
              <textarea
                rows={3}
                value={drillDraft}
                onChange={(e) => {
                  const val = e.target.value;
                  if (authenticated) {
                    updatePersonalState((prev) => ({
                      ...prev,
                      drillDrafts: { ...prev.drillDrafts, [moduleData.id]: val },
                    }));
                  } else {
                    setLocalDraft(val);
                  }
                }}
                placeholder="Write what you notice, your competing hypotheses, and your cleanest probe..."
                className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowDrillSolution((v) => !v)}
              className="rounded-xl border border-teal-300 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-teal-800 hover:bg-teal-50 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-300"
            >
              {showDrillSolution
                ? "Hide Ideal Operator Response"
                : "Reveal Ideal Operator Response"}
            </button>

            {showDrillSolution && (
              <div className="rounded-xl border border-teal-300 bg-white p-4 text-xs text-slate-800 leading-relaxed dark:border-teal-800 dark:bg-slate-900 dark:text-slate-200">
                {p1.appSeed.fieldCalibrationDrill.idealOperatorResponse}
              </div>
            )}
          </section>

          {/* 7. THE PIT OPERATIONAL ADDENDUM */}
          <PitModuleAddendum key={moduleData.id} moduleId={moduleData.id} />

          {/* Bottom Module Navigation */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-6 text-xs font-mono dark:border-slate-800">
            {prevModule ? (
              <Link
                href={`/pit/${prevModule.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {prevModule.id}: {prevModule.title}
              </Link>
            ) : (
              <span />
            )}
            {nextModule && (
              <Link
                href={`/pit/${nextModule.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 dark:bg-blue-600"
              >
                {nextModule.id}: {nextModule.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </article>

        {/* STICKY RIGHT JUMP RAIL (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              In This Module
            </div>
            <nav className="space-y-1 text-xs">
              {SECTIONS.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="block rounded-lg px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 hover:text-blue-700 transition dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-300"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
}
