"use client";
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SafetyCandorRadarWidget } from "./PartPracticeWidgets";
import { BrownBr3KeywordsLab } from "./BrownBeltLabs";
import { SteeringSimulatorWidget, DropRopeTrainerWidget } from "./BlackBeltLabs";
import { BrownPracticeDrill, ScriptCards, ScriptCard, RegisterPicker } from "./BrownTools";
import { BLACK_PART_TOOLS } from "../../data/dojo/blackBeltRebuild/tools";

function CodexLink({ onOpenCodex }) {
  if (!onOpenCodex) return null;
  return (
    <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs dark:border-slate-700 dark:bg-slate-950">
      <div>
        <div className="font-mono text-[10px] font-bold uppercase text-slate-700 dark:text-slate-300">The Full Codex</div>
        <div className="text-slate-700 dark:text-slate-300 mt-0.5">
          Every tactic with its context, range, harm, counter, open version and your temptation, searchable by belt.
        </div>
      </div>
      <button
        type="button"
        onClick={onOpenCodex}
        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-slate-800"
      >
        Open the Codex <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}

// Each interactive tool sits in the one part whose essay it practises (no repeats).
const BLACK_PART_SIMULATOR = {
  Bk1: { P3: () => <SafetyCandorRadarWidget /> },
  Bk2: { P4: () => <BrownBr3KeywordsLab /> },
  Bk4: { P1: ({ onOpenCodex }) => <CodexLink onOpenCodex={onOpenCodex} /> },
  Bk6: {
    P2: () => (
      <div className="space-y-5">
        <SteeringSimulatorWidget />
        <DropRopeTrainerWidget />
      </div>
    ),
  },
};

export function getBlackToolsSummary(weekId, partId) {
  const t = BLACK_PART_TOOLS?.[weekId]?.[partId] || {};
  const out = [];
  if (BLACK_PART_SIMULATOR?.[weekId]?.[partId]) out.push(weekId === "Bk4" && partId === "P1" ? "The Codex" : "Interactive Lab");
  if (t.drill) out.push("Practice Drill");
  if (t.scripts?.length) out.push("Room Lines");
  if (t.fieldDrills?.length) out.push("Field Drills");
  return out.join(" · ");
}

export function BlackPartTools({ weekId, partId, onOpenCodex }) {
  const t = BLACK_PART_TOOLS?.[weekId]?.[partId] || {};
  const Sim = BLACK_PART_SIMULATOR?.[weekId]?.[partId];
  const scripts = t.scripts || [];
  const fieldDrills = t.fieldDrills || [];
  if (!Sim && !t.drill && !scripts.length && !fieldDrills.length) return null;
  return (
    <div className="space-y-5">
      {Sim && <Sim onOpenCodex={onOpenCodex} />}
      {t.drill && <BrownPracticeDrill drill={t.drill} />}
      {scripts.length > 0 && <ScriptCards scripts={scripts} heading="Room lines for your Toolkit" />}
      {fieldDrills.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">Field Drills</div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fieldDrills.map((d, i) => (
              <div
                key={d.title || i}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{d.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">{d.task}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function BlackToolkit({ rebuild }) {
  const [register, setRegister] = useState("en");
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <RegisterPicker value={register} onChange={setRegister} />
      </div>
      {Object.entries(BLACK_PART_TOOLS).map(([wk, parts], mi) => {
        const groups = ["P1", "P2", "P3", "P4"]
          .map((pid) => ({ pid, scripts: parts?.[pid]?.scripts || [] }))
          .filter((g) => g.scripts.length);
        if (!groups.length) return null;
        return (
          <section
            key={wk}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Module {mi + 1} · {rebuild?.[wk]?.module?.title || wk}
            </h3>
            {groups.map((g) => (
              <div key={g.pid} className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-600 dark:text-slate-400">
                  {rebuild?.[wk]?.partLabels?.[g.pid] || g.pid}
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {g.scripts.map((c, i) => (
                    <ScriptCard key={i} card={c} register={register} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
