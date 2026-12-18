"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { FaceWeightAndAskTreeWidget } from "./PartPracticeWidgets";
import {
  BrownBr1LinterLab,
  BrownBr2TwoTrackLab,
  BrownBr4CompressorLab,
  BrownBr5QuestionLab,
} from "./BrownBeltLabs";
import { BlueB5LabelLab } from "./BlueBeltLabs";
import { BROWN_PART_TOOLS } from "../../data/dojo/brownBeltRebuild/tools";

const LoaderBox = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs font-mono text-slate-400 dark:border-slate-800 dark:bg-slate-900">
    Loading interactive lab...
  </div>
);

const M08Simulator = dynamic(
  () => import("../simulators/SimulatorsT4T5").then((m) => m.M08Simulator),
  { ssr: false, loading: LoaderBox }
);
const M09Simulator = dynamic(
  () => import("../simulators/SimulatorsT4T5").then((m) => m.M09Simulator),
  { ssr: false, loading: LoaderBox }
);
const M05Simulator = dynamic(
  () => import("../simulators/SimulatorsT1T3").then((m) => m.M05Simulator),
  { ssr: false, loading: LoaderBox }
);
const M10Simulator = dynamic(
  () => import("../simulators/SimulatorsT4T5").then((m) => m.M10Simulator),
  { ssr: false, loading: LoaderBox }
);

// Each interactive tool sits in the one part whose essay it practises (no repeats).
const BROWN_PART_SIMULATOR = {
  Br1: {
    P2: () => (
      <div className="space-y-5">
        <FaceWeightAndAskTreeWidget />
        <BrownBr1LinterLab />
      </div>
    ),
  },
  Br2: { P1: () => <BrownBr2TwoTrackLab />, P4: () => <M09Simulator /> },
  Br3: { P1: () => <BlueB5LabelLab /> },
  Br4: { P2: () => <M05Simulator />, P3: () => <M08Simulator />, P4: () => <BrownBr4CompressorLab /> },
  Br5: { P2: () => <BrownBr5QuestionLab /> },
  Br6: { P2: () => <M10Simulator /> },
};

const REGISTERS = [
  { id: "en", label: "US English" },
  { id: "rio", label: "Rioplatense" },
  { id: "es", label: "Spain" },
];

export function getBrownToolsSummary(weekId, partId) {
  const t = BROWN_PART_TOOLS?.[weekId]?.[partId] || {};
  const out = [];
  if (BROWN_PART_SIMULATOR?.[weekId]?.[partId]) out.push("Interactive Lab");
  if (t.drill) out.push("Practice Drill");
  if (t.scripts?.length) out.push("Script Cards");
  if (t.fieldDrills?.length) out.push("Field Drills");
  return out.join(" · ");
}

export function BrownPracticeDrill({ drill }) {
  const [picks, setPicks] = useState({});
  const items = drill.items || [];
  const answered = Object.keys(picks).length;
  const correct = items.reduce((n, it, i) => (picks[i] === it.answer ? n + 1 : n), 0);

  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-amber-900/60 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Practice Drill
        </div>
        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">{drill.title}</h4>
        {drill.intro && (
          <p className="mt-1 text-xs text-slate-600 leading-relaxed dark:text-slate-400">{drill.intro}</p>
        )}
      </div>

      <ol className="space-y-4">
        {items.map((it, i) => {
          const pick = picks[i];
          const done = pick !== undefined;
          return (
            <li
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-sm text-slate-800 leading-relaxed dark:text-slate-200">
                <span className="mr-1.5 font-mono text-[11px] text-slate-400">{i + 1}.</span>
                {it.scene}
              </p>
              <div className="grid gap-2">
                {(it.options || []).map((opt, oi) => {
                  const isAnswer = oi === it.answer;
                  const isPick = oi === pick;
                  let cls =
                    "border-slate-200 bg-white text-slate-700 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";
                  if (done && isAnswer)
                    cls =
                      "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200";
                  else if (done && isPick)
                    cls =
                      "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200";
                  else if (done) cls = "border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900";
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={done}
                      onClick={() => setPicks((p) => ({ ...p, [i]: oi }))}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {done && (
                <p className="border-t border-slate-200 pt-2.5 text-xs text-slate-600 leading-relaxed dark:border-slate-800 dark:text-slate-300">
                  <b className="text-slate-900 dark:text-slate-100">{pick === it.answer ? "Right. " : "Not quite. "}</b>
                  {it.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800">
        <span>
          {answered} of {items.length} answered · {correct} right
        </span>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setPicks({})}
            className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}

export function RegisterPicker({ value, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-950">
      {REGISTERS.map((r) => (
        <button
          key={r.id}
          type="button"
          onClick={() => onChange(r.id)}
          className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
            value === r.id
              ? "bg-white font-semibold text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
              : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}

export function ScriptCard({ card, register }) {
  const line = card.move?.[register] || card.move?.en || "";
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950">
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{card.title}</div>
      {card.situation && <p className="text-xs text-slate-500 leading-relaxed dark:text-slate-400">{card.situation}</p>}
      <p className="rounded-lg border-l-4 border-amber-500 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        {line}
      </p>
      {card.why && (
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 mr-1.5">Why it works</span>
          {card.why}
        </p>
      )}
      {card.counter && (
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mr-1.5">
            If it is done to you
          </span>
          {card.counter}
        </p>
      )}
    </div>
  );
}

export function ScriptCards({ scripts, heading = "Lines for your Script-Book" }) {
  const [register, setRegister] = useState("en");
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Script Cards ({scripts.length})
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">{heading}</h4>
        </div>
        <RegisterPicker value={register} onChange={setRegister} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {scripts.map((c, i) => (
          <ScriptCard key={i} card={c} register={register} />
        ))}
      </div>
    </div>
  );
}

export function BrownPartTools({ weekId, partId }) {
  const t = BROWN_PART_TOOLS?.[weekId]?.[partId] || {};
  const Sim = BROWN_PART_SIMULATOR?.[weekId]?.[partId];
  const scripts = t.scripts || [];
  const fieldDrills = t.fieldDrills || [];
  if (!Sim && !t.drill && !scripts.length && !fieldDrills.length) return null;

  return (
    <div className="space-y-5">
      {Sim && <Sim />}
      {t.drill && <BrownPracticeDrill drill={t.drill} />}
      {scripts.length > 0 && <ScriptCards scripts={scripts} />}
      {fieldDrills.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Field Drills
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fieldDrills.map((d, i) => (
              <div
                key={d.id || d.title || i}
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

// All script cards of the belt, grouped by module and part, for rehearsal.
export function BrownScriptBook({ rebuild }) {
  const [register, setRegister] = useState("en");
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <RegisterPicker value={register} onChange={setRegister} />
      </div>
      {Object.entries(BROWN_PART_TOOLS).map(([wk, parts], mi) => {
        const groups = ["P1", "P2", "P3", "P4"]
          .map((pid) => ({ pid, scripts: parts?.[pid]?.scripts || [] }))
          .filter((g) => g.scripts.length);
        if (!groups.length) return null;
        const title = rebuild?.[wk]?.module?.title || wk;
        return (
          <section
            key={wk}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Module {mi + 1} · {title}
            </h3>
            {groups.map((g) => (
              <div key={g.pid} className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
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
