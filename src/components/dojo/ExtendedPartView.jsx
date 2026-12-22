"use client";
import { EssayBody } from "./EssayBody";
import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Lock, ShieldAlert } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { ProseMarkdown, RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import {
  EditorialAccordion,
  EditorialCallout,
  EditorialTransfers,
} from "./DojoWeekControls";
import { PartModeToggle } from "./PartPracticeWidgets";
import { ModuleSimulator } from "../simulators/SimulatorRegistry";
import { loadDefaultCurriculum } from "../../data/loadCurriculum";
import { VERDICT_STYLES } from "../../data/entityStyles";
import {
  BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE,
  BLUE_BELT_INTEGRATION_PANEL,
  DOJO_WEEK_LAB_ENHANCEMENTS,
  NEW_GLOSSARY_TERMS,
} from "../../data/dojo/chaseHughesIntegration";

const EPISTEMIC_TIER_BADGE = {
  T1: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
  T2: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  T3: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
  MIXED:
    "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
};

export function useMergedGlossaryTerms() {
  return useMemo(() => {
    const db = loadDefaultCurriculum();
    return Object.values({
      ...(db.masterGlossary || {}),
      ...NEW_GLOSSARY_TERMS,
    });
  }, []);
}

export function SourceModuleReading({ moduleIds = [], glossaryTerms = null }) {
  const curriculumDb = useMemo(() => loadDefaultCurriculum(), []);
  const fallbackTerms = useMergedGlossaryTerms();
  const terms = glossaryTerms || fallbackTerms;

  const modules = useMemo(
    () =>
      (moduleIds || [])
        .map((id) => curriculumDb.modules?.[id])
        .filter(Boolean),
    [moduleIds, curriculumDb]
  );

  if (modules.length === 0) return null;

  return (
    <div className="space-y-6 border-t border-slate-200 pt-5 dark:border-slate-800">
      {modules.map((mod) => {
        const mm = mod.pass1?.mentalModel;
        const chains = mod.pass1?.granularMechanics?.causalChainsMarkdown;
        const loops = mod.pass1?.granularMechanics?.sensorToActuatorLoops || [];
        const recon = mod.pass1?.crossTextReconciliation;
        const drawers = Object.values(mod.pass2?.epistemicDrawers || {});

        const renderLabHook = (hookId) => {
          const lab = mod.pass2?.calibrationLabs?.[hookId];
          return lab ? <CalibrationLabCard key={hookId} lab={lab} /> : null;
        };

        return (
          <div key={mod.id} className="space-y-5">
            {mm?.proseMarkdown && (
              <section className="space-y-2.5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">
                  Core Mental Model · {mod.title}
                </div>
                {mm.structuralMetaphorName && (
                  <h4 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                    {mm.structuralMetaphorName}
                  </h4>
                )}
                <ProseMarkdown
                  markdown={mm.proseMarkdown}
                  glossaryTerms={terms}
                  renderHook={renderLabHook}
                />
              </section>
            )}

            {(chains || loops.length > 0) && (
              <EditorialAccordion
                title={`Deep Mechanics & Causal Loops (${mod.title})`}
                badge="Mechanics"
                badgeClassName="border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
              >
                <div className="space-y-5">
                  {chains && (
                    <ProseMarkdown
                      markdown={chains}
                      glossaryTerms={terms}
                      renderHook={renderLabHook}
                    />
                  )}
                  {loops.length > 0 && (
                    <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Live Sensor → Actuator Loops ({loops.length})
                      </div>
                      {loops.map((lp) => (
                        <div
                          key={lp.id}
                          className="border-l-2 border-blue-500/70 pl-4 space-y-1.5 text-sm dark:border-blue-400/70"
                        >
                          <div className="font-semibold text-slate-900 dark:text-slate-100">
                            {lp.title}
                          </div>
                          <div>
                            <strong className="font-mono text-[11px] uppercase text-blue-700 dark:text-blue-300 mr-1.5">
                              Sensor:
                            </strong>
                            <RichInline text={lp.sensorInput} glossaryTerms={terms} />
                          </div>
                          <div>
                            <strong className="font-mono text-[11px] uppercase text-amber-700 dark:text-amber-300 mr-1.5">
                              Interpreter:
                            </strong>
                            <RichInline text={lp.interpreterHypothesis} glossaryTerms={terms} />
                          </div>
                          <div>
                            <strong className="font-mono text-[11px] uppercase text-teal-700 dark:text-teal-300 mr-1.5">
                              Actuator:
                            </strong>
                            <RichInline text={lp.actuatorCalibration} glossaryTerms={terms} />
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <strong className="font-mono text-[10px] uppercase mr-1">
                              Feedback:
                            </strong>
                            <RichInline text={lp.feedbackSignal} glossaryTerms={terms} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </EditorialAccordion>
            )}

            {recon && (
              <EditorialAccordion
                title="6MX ↔ Ellipsis Manual Cross-Text Reconciliation"
                badge="Cross-Text"
                badgeClassName="border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
              >
                <div className="space-y-4 text-sm leading-relaxed">
                  {(recon.sixMinuteXRayChapters?.length > 0 ||
                    recon.ellipsisManualChapters?.length > 0) && (
                    <div className="grid gap-3 sm:grid-cols-2 border-b border-slate-200 pb-3 text-xs dark:border-slate-800">
                      {recon.sixMinuteXRayChapters?.length > 0 && (
                        <div>
                          <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300 mb-0.5">
                            Six-Minute X-Ray
                          </div>
                          <div className="text-slate-600 dark:text-slate-300">
                            {recon.sixMinuteXRayChapters.join(" · ")}
                          </div>
                        </div>
                      )}
                      {recon.ellipsisManualChapters?.length > 0 && (
                        <div>
                          <div className="font-mono text-[10px] font-bold uppercase text-teal-700 dark:text-teal-300 mb-0.5">
                            The Ellipsis Manual
                          </div>
                          <div className="text-slate-600 dark:text-slate-300">
                            {recon.ellipsisManualChapters.join(" · ")}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {recon.convergences?.length > 0 && (
                    <EditorialCallout tone="teal" label="Convergences">
                      <ul className="space-y-1.5">
                        {recon.convergences.map((c, ci) => (
                          <li key={ci}>
                            <RichInline text={c} glossaryTerms={terms} />
                          </li>
                        ))}
                      </ul>
                    </EditorialCallout>
                  )}

                  {recon.extensions?.length > 0 && (
                    <EditorialCallout tone="indigo" label="How They Extend Each Other">
                      <ul className="space-y-1.5">
                        {recon.extensions.map((ex, ei) => (
                          <li key={ei}>
                            <RichInline text={ex} glossaryTerms={terms} />
                          </li>
                        ))}
                      </ul>
                    </EditorialCallout>
                  )}

                  {recon.tensionsOrContradictions?.length > 0 && (
                    <EditorialCallout tone="amber" label="Tensions & Resolutions">
                      <ul className="space-y-1.5">
                        {recon.tensionsOrContradictions.map((tc, ti) => (
                          <li key={ti}>
                            <RichInline text={tc} glossaryTerms={terms} />
                          </li>
                        ))}
                      </ul>
                    </EditorialCallout>
                  )}

                  {recon.synonymResolutions?.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="font-mono text-[10px] font-bold uppercase text-slate-500">
                        Resolved Vocabulary Overlaps
                      </div>
                      <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {recon.synonymResolutions.map((sr, si) => (
                          <div key={si}>
                            <b>6MX:</b> {sr.sixMXLabel} · <b>EM:</b> {sr.ellipsisLabel}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </EditorialAccordion>
            )}

            {drawers.length > 0 && (
              <EditorialAccordion
                title={`Layer 3 · Empirical Science Audits (${drawers.length})`}
                badge="Science Audit"
              >
                <div className="space-y-5">
                  {drawers.map((d) => {
                    const vst = VERDICT_STYLES[d.verdict] || VERDICT_STYLES.REINFORCES;
                    return (
                      <div
                        key={d.hookId}
                        className="border-l-2 border-indigo-400/80 pl-4 space-y-2 text-sm dark:border-indigo-500/70"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {d.topicTitle}
                          </span>
                          <span
                            className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${vst.badge}`}
                          >
                            {vst.label}
                          </span>
                        </div>
                        {d.externalScienceMarkdown && (
                          <ProseMarkdown
                            markdown={d.externalScienceMarkdown}
                            glossaryTerms={terms}
                          />
                        )}
                        {d.operationalTranslation && (
                          <div className="text-xs text-teal-800 dark:text-teal-300">
                            <strong className="font-mono uppercase mr-1.5">
                              Operational Translation:
                            </strong>
                            <RichInline
                              text={d.operationalTranslation}
                              glossaryTerms={terms}
                            />
                          </div>
                        )}
                        {d.keyReferences?.length > 0 && (
                          <div className="font-mono text-[10px] text-slate-400">
                            Refs: {d.keyReferences.join(" · ")}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </EditorialAccordion>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ExtendedPartView({
  beltId,
  weekId,
  part,
  extraPractice = null,
  extraPracticeSummary = "",
  initialMode = "read",
  moduleLabel = "",
  essay = null,
  practiceOverride = null,
  practiceExtra = null,
  practiceExtraSummary = "",
  diagram = null,
  practiceOverrideView = null,
}) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();
  const glossaryTerms = useMergedGlossaryTerms();
  const [mode, setMode] = useState(initialMode === "practice" ? "practice" : "read");

  useEffect(() => {
    setMode(initialMode === "practice" ? "practice" : "read");
  }, [weekId, part?.id, initialMode]);

  if (!part) return null;

  const enh = part.id === "P4" && !practiceOverride ? DOJO_WEEK_LAB_ENHANCEMENTS[weekId] : null;
  const summaryParts = [];
  if (extraPracticeSummary) summaryParts.push(extraPracticeSummary);
  if (enh?.simulatorIds?.length) {
    summaryParts.push(
      `${enh.simulatorIds.join(" & ")} Simulator${enh.simulatorIds.length > 1 ? "s" : ""}`
    );
  }
  if (enh?.calibrationLabSources?.length) summaryParts.push("Calibration Labs");
  if (enh?.trainingPlannerDrills?.length) {
    summaryParts.push(`TP1 Drill${enh.trainingPlannerDrills.length > 1 ? "s" : ""}`);
  }
  if (practiceOverride?.length) summaryParts.push(practiceOverride.length > 1 ? "Drills" : "Drill");
  if (practiceExtraSummary) summaryParts.push(practiceExtraSummary);
  summaryParts.push("Field Notes");
  const practiceSummary = summaryParts.join(" · ");

  const partNoteKey = `${beltId}:${weekId}:${part.id}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  return (
    <div className="space-y-6">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {moduleLabel || `${weekId} · ${part.tabLabel || part.id}`}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {essay?.title || part.title}
            </h3>
            {!essay && (
              <div className="mt-1 font-mono text-[11px] text-slate-500">
                Source: {part.source}
              </div>
            )}
          </div>
          {!essay && (
            <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              Field Craft · 6MX &amp; Ellipsis
            </span>
          )}
        </div>

        <PartModeToggle
          mode={mode}
          onChange={setMode}
          practiceSummary={practiceSummary}
        />

        {mode === "read" && essay ? (
          <div className="space-y-6">
            <ReadAloudSection
              id={`${beltId}:${weekId}:${part.id}`}
              contentKey={`${beltId}:${weekId}:${part.id}:essay`}
              title={essay.title || part.title}
              subtitle={moduleLabel || `${weekId} · ${part.tabLabel || part.id}`}
            >
              <EssayBody sections={essay.sections} glossaryTerms={glossaryTerms} diagram={diagram} />
            </ReadAloudSection>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <span className="font-mono text-[11px] text-slate-500">
                Practice for this part: {practiceSummary}
              </span>
              <button
                type="button"
                onClick={() => setMode("practice")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-teal-500"
              >
                Switch to Practice
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : mode === "read" ? (
          <div className="space-y-6">
            <ReadAloudSection
              id={`${beltId}:${weekId}:${part.id}`}
              contentKey={`${beltId}:${weekId}:${part.id}:craft`}
              title={part.title}
              subtitle={moduleLabel || `${weekId} · ${part.tabLabel || part.id}`}
              className="space-y-6"
            >
              {/* Lead Essay */}
              {part.lead && (
                <p className="text-[15px] text-slate-700 leading-7 dark:text-slate-300">
                  <RichInline text={part.lead} glossaryTerms={glossaryTerms} />
                </p>
              )}

              {/* Flowing Editorial Subsections */}
              {Array.isArray(part.principles) && part.principles.length > 0 && (
                <div className="space-y-5">
                  {part.principles.map((pr, idx) => (
                    <section key={idx} className="space-y-1.5">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                        {pr.heading}
                      </h4>
                      <p className="text-[15px] text-slate-700 leading-7 dark:text-slate-300">
                        <RichInline text={pr.body} glossaryTerms={glossaryTerms} />
                      </p>
                    </section>
                  ))}
                </div>
              )}

              {/* Clean Editorial Table */}
              {part.referenceTable && (
                <div className="space-y-2 pt-1">
                  {part.referenceTable.caption && (
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {part.referenceTable.caption}
                    </div>
                  )}
                  <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                          {part.referenceTable.head.map((h, hi) => (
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
                        {part.referenceTable.rows.map((row, ri) => (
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

              {/* Reconnected Full Source Prose from tier1–tier6 */}
              {Array.isArray(part.sourceModuleIds) && part.sourceModuleIds.length > 0 && (
                <SourceModuleReading
                  moduleIds={part.sourceModuleIds}
                  glossaryTerms={glossaryTerms}
                />
              )}

              {/* Operational Rule */}
              {part.operationalRule && (
                <EditorialCallout tone="teal" label="Operational Rule">
                  <RichInline text={part.operationalRule} glossaryTerms={glossaryTerms} />
                </EditorialCallout>
              )}

              {/* Office & Personal Life Transfers */}
              <EditorialTransfers
                office={part.officeTransfer}
                personal={part.personalTransfer}
                officeLabel="At Work Transfer"
                personalLabel="Personal Life Transfer"
                glossaryTerms={glossaryTerms}
              />

              {/* Common Trap */}
              {part.commonTrap && (
                <EditorialCallout tone="rose" label="Common Trap / Non-Example">
                  <RichInline text={part.commonTrap} glossaryTerms={glossaryTerms} />
                </EditorialCallout>
              )}

              {/* Collapsible Epistemic Note */}
              {part.epistemicNote && (
                <EditorialAccordion
                  title={part.epistemicNote.title}
                  badge={part.epistemicNote.verdict}
                  badgeClassName={
                    EPISTEMIC_TIER_BADGE[part.epistemicNote.verdict] ||
                    EPISTEMIC_TIER_BADGE.T2
                  }
                >
                  <RichInline text={part.epistemicNote.body} glossaryTerms={glossaryTerms} />
                </EditorialAccordion>
              )}
            </ReadAloudSection>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <span className="font-mono text-[11px] text-slate-500">
                Practice for this part: {practiceSummary}
              </span>
              <button
                type="button"
                onClick={() => setMode("practice")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-teal-500"
              >
                Ready to practice this part? Switch to Practice
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : practiceOverrideView ? (
          <div className="space-y-6">{practiceOverrideView}</div>
        ) : (
          <div className="space-y-6">
            {extraPractice}
            {part.id === "P4" && !practiceOverride && <DojoLabEnhancementPanel weekId={weekId} />}
            {practiceOverride?.map((d, di) => {
              const drillKey = `${beltId}:${weekId}:${part.id}:drill${di}`;
              const drillDone = Boolean(personalState?.completedDrills?.[drillKey]);
              return (
              <div
                key={di}
                className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 space-y-1.5 dark:border-teal-900 dark:bg-teal-950/30"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{d.title}</div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!authenticated) {
                        setPasscodeModalOpen(true);
                        return;
                      }
                      updatePersonalState((prev) => ({
                        ...prev,
                        completedDrills: { ...prev.completedDrills, [drillKey]: !drillDone },
                      }));
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                      drillDone
                        ? "border-teal-400 bg-teal-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {authenticated ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Lock className="h-3 w-3" />}
                    {drillDone ? "Done" : authenticated ? "Mark done" : "Unlock to track"}
                  </button>
                </div>
                <p className="text-[14px] leading-6 text-slate-700 dark:text-slate-300">
                  <RichInline text={d.task} glossaryTerms={glossaryTerms} />
                </p>
              </div>
              );
            })}
            {practiceExtra}

            {/* Personal Part Note */}
            <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
              <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Personal Field Notes ({moduleLabel ? `${moduleLabel.split(" · ")[0]} · Part ${String(part.id).replace(/^P/, "")}` : `${weekId} · ${part.id}`})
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
          </div>
        )}
      </article>
    </div>
  );
}

export function CalibrationLabCard({ lab }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("worked");
  if (!lab) return null;
  // Rebuilt labs carry a plain title and use plain field labels.
  const plain = Boolean(lab.title);
  const L = plain
    ? {
        kicker: "Practice Lab",
        worked: "The real signal",
        nonEx: "The look-alike",
        baseline: "Their usual",
        deviation: "What changed",
        driver: "Possible reasons",
        probe: "What you do",
        feedback: "What happened next",
        benign: "What it really was",
        cue: "What gives it away",
        cost: "Cost of misreading it",
      }
    : {
        kicker: `Calibration Lab · ${lab.hookId}`,
        worked: "True Signal (Worked Example)",
        nonEx: "False Positive Trap (Non-Example)",
        baseline: "Baseline",
        deviation: "Deviation / Cluster",
        driver: "Internal Driver Hypothesis",
        probe: "Tactical Probe / Actuator",
        feedback: "Feedback & Next Move",
        benign: "Benign Root Cause",
        cue: "Disconfirming Cue",
        cost: "False Positive Cost",
      };

  return (
    <div
      data-read-aloud-ignore="true"
      className="rounded-xl border border-blue-200 bg-blue-50/30 overflow-hidden dark:border-blue-900/60 dark:bg-blue-950/20"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50/70 transition dark:hover:bg-blue-950/40"
      >
        <div>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {L.kicker}
          </div>
          {plain && (
            <div className="text-sm font-semibold text-slate-900 mt-0.5 dark:text-slate-100">
              {lab.title}
            </div>
          )}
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
              {L.worked}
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
              {L.nonEx}
            </button>
          </div>

          {tab === "worked" ? (
            <div className="space-y-3">
              <div className="border-l-2 border-slate-300 pl-3 py-0.5 dark:border-slate-700">
                <div className="font-mono text-[10px] text-slate-500 uppercase">
                  {plain ? "" : "Setting: "}{lab.workedExample.setting}
                </div>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed dark:text-slate-200">
                  {lab.workedExample.sceneMarkdown}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 border-y border-slate-200 py-3 dark:border-slate-800">
                {Object.entries({
                  [L.baseline]: lab.workedExample.ctaLoop.baseline,
                  [L.deviation]: lab.workedExample.ctaLoop.deviationOrCluster,
                  [L.driver]: lab.workedExample.ctaLoop.internalDriverHypothesis,
                  [L.probe]: lab.workedExample.ctaLoop.tacticalProbeOrActuator,
                }).map(([k, v]) => (
                  <div key={k}>
                    <div className="font-mono text-[10px] font-bold text-teal-700 uppercase dark:text-teal-400">
                      {k}
                    </div>
                    <div className="mt-0.5 text-slate-700 leading-relaxed dark:text-slate-300">
                      {v}
                    </div>
                  </div>
                ))}
              </div>
              <EditorialCallout tone="teal" label={L.feedback}>
                <span className="text-xs text-slate-800 dark:text-slate-200">
                  {lab.workedExample.ctaLoop.observableFeedbackAndNextMove}
                </span>
              </EditorialCallout>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="border-l-2 border-slate-300 pl-3 py-0.5 dark:border-slate-700">
                <div className="font-mono text-[10px] text-slate-500 uppercase">
                  {plain ? "" : "Setting: "}{lab.deceptiveNonExample.setting}
                </div>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed dark:text-slate-200">
                  {lab.deceptiveNonExample.mirrorSceneMarkdown}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                <div>
                  <div className="font-mono text-[10px] font-bold text-amber-800 uppercase dark:text-amber-300">
                    {L.benign}
                  </div>
                  <div className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {lab.deceptiveNonExample.benignRootCause}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-blue-800 uppercase dark:text-blue-300">
                    {L.cue}
                  </div>
                  <div className="mt-0.5 text-slate-700 dark:text-slate-300">
                    {lab.deceptiveNonExample.disconfirmingCue}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-rose-700 uppercase dark:text-rose-300">
                    {L.cost}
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

export function DojoLabEnhancementPanel({ weekId }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const enhancement = DOJO_WEEK_LAB_ENHANCEMENTS[weekId];
  const curriculumDb = useMemo(() => loadDefaultCurriculum(), []);

  const calibrationLabs = useMemo(() => {
    if (!enhancement?.calibrationLabSources?.length) return [];
    const list = [];
    for (const mId of enhancement.calibrationLabSources) {
      const mod = curriculumDb.modules?.[mId];
      if (!mod?.pass2?.calibrationLabs) continue;
      for (const lab of Object.values(mod.pass2.calibrationLabs)) {
        list.push(lab);
      }
    }
    return list;
  }, [enhancement, curriculumDb]);

  if (!enhancement) return null;

  const { simulatorIds = [], trainingPlannerDrills = [] } = enhancement;

  const toggleDrill = (drillId) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      completedDrills: {
        ...prev.completedDrills,
        [drillId]: !prev.completedDrills?.[drillId],
      },
    }));
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Interactive Simulators */}
      {simulatorIds.length > 0 && (
        <div className="space-y-4">
          {simulatorIds.map((simId) => (
            <ModuleSimulator key={simId} moduleId={simId} />
          ))}
        </div>
      )}

      {/* Training Planner 1 Field Drills */}
      {trainingPlannerDrills.length > 0 && (
        <div className="rounded-2xl border border-teal-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-teal-900/60 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
              Field Craft Practice · Training Planner 1 Drills
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Module {weekId} Live-Room Calibration Drills
            </h4>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {trainingPlannerDrills.map((drill) => {
              const done = Boolean(personalState?.completedDrills?.[drill.id]);
              return (
                <div
                  key={drill.id}
                  className="py-3.5 first:pt-0 last:pb-0 space-y-1.5 text-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] text-slate-500">
                        {drill.source}
                      </div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        {drill.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDrill(drill.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                        done
                          ? "border-teal-400 bg-teal-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {authenticated ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {done ? "Completed" : authenticated ? "Mark Drill Done" : "Unlock"}
                    </button>
                  </div>
                  <p className="text-slate-700 leading-relaxed dark:text-slate-300">
                    {drill.task}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Calibration Labs (True Signal vs False-Positive Trap) */}
      {calibrationLabs.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
              True Signal vs. False-Positive Calibration Labs ({calibrationLabs.length})
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Compare Real Behavioral Clusters Against Benign Look-Alikes
            </h4>
          </div>
          <div className="space-y-3">
            {calibrationLabs.map((lab) => (
              <CalibrationLabCard key={lab.hookId} lab={lab} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function BlueBeltQuadrantPanel({ data = BLUE_BELT_INTEGRATION_PANEL, showSource = true } = {}) {
  const glossaryTerms = useMergedGlossaryTerms();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-blue-900/60 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {data.subtitle}
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {data.title}
          </h2>
          <p className="mt-2 text-[15px] text-slate-700 leading-7 dark:text-slate-300">
            <RichInline text={data.overview} glossaryTerms={glossaryTerms} />
          </p>
        </div>

        {/* The Quadrant (2x2 Grid — genuine 2x2 spatial mnemonic) */}
        <div className="space-y-2.5 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
            {data.quadrant.heading}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {data.quadrant.desc}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 pt-1">
            {data.quadrant.cells.map((cell) => (
              <div
                key={cell.code}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm space-y-1 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-bold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                    {cell.code}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {cell.label}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed dark:text-slate-300">
                  {cell.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* The Behavior Compass */}
        <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
            {data.compass.heading}
          </div>
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-3 text-sm">
            {data.compass.items.map((it) => (
              <div
                key={it.code}
                className="border-l-2 border-teal-500/70 pl-3 py-0.5 dark:border-teal-400/70"
              >
                <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                  {it.code}
                </span>
                <div className="mt-0.5 text-slate-600 leading-relaxed dark:text-slate-300">
                  {it.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Phase Training Plan */}
        <div className="space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
            {data.phases.heading}
          </div>
          <div className="space-y-3 border-l-2 border-indigo-200 pl-4 dark:border-indigo-900">
            {data.phases.steps.map((st) => (
              <div key={st.phase} className="text-sm">
                <div className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  {st.phase}
                </div>
                <p className="text-slate-700 leading-relaxed dark:text-slate-300">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Reconnected M07 (Rapid Integration — Six-Minute Loop) Full Essay */}
        {showSource && <SourceModuleReading moduleIds={["M07"]} glossaryTerms={glossaryTerms} />}
      </div>

      {/* Six-Minute Sonar Plot Simulator */}
      {showSource && <ModuleSimulator moduleId="M07" />}
    </div>
  );
}

export function BlackBeltEpistemicReference() {
  const ref = BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE;
  const glossaryTerms = useMergedGlossaryTerms();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-indigo-900/60 dark:bg-slate-900">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
            <ShieldAlert className="h-3.5 w-3.5" />
            Epistemic Reference · Ellipsis Manual Extreme Claims Audit
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {ref.title}
          </h2>
          <p className="text-xs text-slate-600 mt-1 dark:text-slate-300">
            {ref.subtitle}
          </p>
        </div>

        <p className="text-[15px] text-slate-700 leading-7 dark:text-slate-300">
          <RichInline text={ref.intro} glossaryTerms={glossaryTerms} />
        </p>

        <div className="space-y-6 divide-y divide-slate-200 dark:divide-slate-800">
          {ref.sections.map((sec) => (
            <div key={sec.id} className="pt-5 first:pt-0 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {sec.heading}
                </h3>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    EPISTEMIC_TIER_BADGE[sec.verdict] || EPISTEMIC_TIER_BADGE.T3
                  }`}
                >
                  {sec.verdictLabel}
                </span>
              </div>
              <div className="leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="font-mono text-[11px] uppercase text-slate-500 mr-1.5">
                  What The Book Claims:
                </strong>
                {sec.bookClaims}
              </div>
              <EditorialCallout tone="indigo" label="Empirical & Historical Audit">
                {sec.scientificAudit}
              </EditorialCallout>
              <EditorialCallout
                tone="teal"
                label="What Survives for Real-World Black Belt Guarding"
              >
                {sec.whatSurvives}
              </EditorialCallout>
            </div>
          ))}
        </div>

        {/* Reconnected M11 (Dissociation, Trance & Extreme Claims) Full Essay */}
        <SourceModuleReading moduleIds={["M11"]} glossaryTerms={glossaryTerms} />
      </div>

      {/* Aperture & Agency Spectrum Simulator */}
      <ModuleSimulator moduleId="M11" />
    </div>
  );
}
