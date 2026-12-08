"use client";
import React, { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, Lock, ShieldAlert } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { RichInline } from "../shared/RichMarkdown";
import { ModuleSimulator } from "../simulators/SimulatorRegistry";
import { loadDefaultCurriculum } from "../../data/loadCurriculum";
import {
  BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE,
  BLUE_BELT_INTEGRATION_PANEL,
  DOJO_WEEK_LAB_ENHANCEMENTS,
} from "../../data/dojo/chaseHughesIntegration";

const VERDICT_BADGE = {
  T1: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
  T2: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  T3: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
  MIXED:
    "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
};

export function ExtendedPartView({ beltId, weekId, part }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  if (!part) return null;

  const partNoteKey = `${beltId}:${weekId}:${part.id}`;
  const partNoteVal = personalState?.partNotes?.[partNoteKey] || "";

  return (
    <div className="space-y-6">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
              {part.dayLabel}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {part.title}
            </h3>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              Source: {part.source}
            </div>
          </div>
          <span className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            Field Craft · 6MX &amp; Ellipsis
          </span>
        </div>

        {/* Lead */}
        {part.lead && (
          <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
            <RichInline text={part.lead} />
          </p>
        )}

        {/* Core Principles */}
        {Array.isArray(part.principles) && part.principles.length > 0 && (
          <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed dark:text-slate-300">
            {part.principles.map((pr, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 space-y-1 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                  {pr.heading}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                  <RichInline text={pr.body} />
                </p>
              </li>
            ))}
          </ul>
        )}

        {/* Optional Reference Table */}
        {part.referenceTable && (
          <div className="space-y-2">
            {part.referenceTable.caption && (
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {part.referenceTable.caption}
              </div>
            )}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                    {part.referenceTable.head.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500"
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
                          className={`px-3.5 py-2.5 align-top ${
                            ci === 0
                              ? "font-semibold text-slate-900 dark:text-slate-100"
                              : "text-slate-600 dark:text-slate-300"
                          }`}
                        >
                          <RichInline text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Operational Rule */}
        {part.operationalRule && (
          <div className="rounded-xl border-l-4 border border-teal-200 border-l-teal-600 bg-teal-50/60 px-4 py-3 text-xs text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 mb-1 dark:text-teal-400">
              Operational Rule
            </div>
            <RichInline text={part.operationalRule} />
          </div>
        )}

        {/* Office & Personal Dojo Transfers */}
        <div className="grid gap-3 md:grid-cols-2 text-xs">
          {part.officeTransfer && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900 dark:bg-blue-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
                Office Dojo Transfer
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichInline text={part.officeTransfer} />
              </p>
            </div>
          )}
          {part.personalTransfer && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                Personal Dojo Transfer
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichInline text={part.personalTransfer} />
              </p>
            </div>
          )}
        </div>

        {/* Common Trap */}
        {part.commonTrap && (
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
            <span className="font-mono text-[10px] font-bold uppercase text-rose-700 mr-2 dark:text-rose-300">
              Common Trap / Non-Example:
            </span>
            <RichInline text={part.commonTrap} />
          </div>
        )}

        {/* Collapsible Epistemic Note */}
        {part.epistemicNote && (
          <details className="rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
            <summary className="cursor-pointer px-4 py-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    VERDICT_BADGE[part.epistemicNote.verdict] || VERDICT_BADGE.T2
                  }`}
                >
                  {part.epistemicNote.verdict}
                </span>
                <span>{part.epistemicNote.title}</span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0" />
            </summary>
            <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600 leading-relaxed dark:border-slate-800 dark:text-slate-300">
              <RichInline text={part.epistemicNote.body} />
            </div>
          </details>
        )}

        {/* Personal Part Note */}
        <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Personal Field Notes ({weekId} · {part.id})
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
      </article>
    </div>
  );
}

function CalibrationLabCard({ lab }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("worked");
  if (!lab) return null;

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/30 overflow-hidden dark:border-blue-900/60 dark:bg-blue-950/20">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-blue-50/70 transition dark:hover:bg-blue-950/40"
      >
        <div>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Calibration Lab · {lab.hookId}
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
              Weekly Live-Room Calibration Drills ({weekId})
            </h4>
          </div>

          <div className="space-y-3">
            {trainingPlannerDrills.map((drill) => {
              const done = Boolean(personalState?.completedDrills?.[drill.id]);
              return (
                <div
                  key={drill.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] text-slate-500">
                        {drill.source}
                      </div>
                      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {drill.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDrill(drill.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                        done
                          ? "border-teal-400 bg-teal-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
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

export function BlueBeltQuadrantPanel() {
  const data = BLUE_BELT_INTEGRATION_PANEL;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-blue-200 bg-white p-6 space-y-5 shadow-sm dark:border-blue-900/60 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
            {data.subtitle}
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {data.title}
          </h2>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed dark:text-slate-300">
            {data.overview}
          </p>
        </div>

        {/* The Quadrant (2x2 Grid) */}
        <div className="space-y-2.5">
          <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
            {data.quadrant.heading}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {data.quadrant.desc}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.quadrant.cells.map((cell) => (
              <div
                key={cell.code}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center gap-2 font-mono">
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
        <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
            {data.compass.heading}
          </div>
          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            {data.compass.items.map((it) => (
              <div
                key={it.code}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                  {it.code}
                </span>
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">{it.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Phase Training Plan */}
        <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
            {data.phases.heading}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            {data.phases.steps.map((st) => (
              <div
                key={st.phase}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-1 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">
                  {st.phase}
                </div>
                <p className="text-slate-600 leading-relaxed dark:text-slate-300">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Six-Minute Sonar Plot Simulator */}
      <ModuleSimulator moduleId="M07" />
    </div>
  );
}

export function BlackBeltEpistemicReference() {
  const ref = BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-200 bg-white p-6 space-y-4 shadow-sm dark:border-indigo-900/60 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              Epistemic Reference · Ellipsis Manual Extreme Claims Audit
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {ref.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {ref.subtitle}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed dark:text-slate-300">
          {ref.intro}
        </p>

        <div className="space-y-4 pt-1">
          {ref.sections.map((sec) => (
            <div
              key={sec.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {sec.heading}
                </h3>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    VERDICT_BADGE[sec.verdict] || VERDICT_BADGE.T3
                  }`}
                >
                  {sec.verdictLabel}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
                  What The Book Claims:{" "}
                </span>
                <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {sec.bookClaims}
                </span>
              </div>
              <div className="rounded-lg border border-indigo-200 bg-white p-3 dark:border-indigo-900/60 dark:bg-slate-900">
                <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                  Empirical &amp; Historical Audit
                </div>
                <p className="text-slate-700 leading-relaxed dark:text-slate-300">
                  {sec.scientificAudit}
                </p>
              </div>
              <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-900 dark:bg-teal-950/40">
                <div className="font-mono text-[10px] font-bold uppercase text-teal-800 mb-1 dark:text-teal-300">
                  What Survives for Real-World Black Belt Guarding
                </div>
                <p className="text-teal-950 leading-relaxed dark:text-teal-200">
                  {sec.whatSurvives}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Aperture & Agency Spectrum Simulator */}
      <ModuleSimulator moduleId="M11" />
    </div>
  );
}
