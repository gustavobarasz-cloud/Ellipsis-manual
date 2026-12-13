"use client";
import React from "react";
import { ArrowDown, ArrowRight, RotateCcw } from "lucide-react";

// A simple teaching diagram drawn from a part's essay. Data lives in
// src/data/dojo/whiteBeltRebuild/diagrams.js; each spec has a type.

const box =
  "rounded-xl border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-950";
const lbl = "font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100";
const note = "mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400";

function Flow({ steps = [], cycle = false }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className={`${box} flex-1`}>
              <div className="font-mono text-[10px] text-teal-700 dark:text-teal-400">{i + 1}</div>
              <div className={lbl}>{s.label}</div>
              {s.note && <div className={note}>{s.note}</div>}
            </div>
            {i < steps.length - 1 && (
              <div className="flex items-center justify-center text-teal-600 dark:text-teal-400">
                <ArrowDown className="h-4 w-4 md:hidden" />
                <ArrowRight className="hidden h-4 w-4 md:block" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {cycle && steps.length > 0 && (
        <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-teal-700 dark:text-teal-400">
          <RotateCcw className="h-3.5 w-3.5" />
          Back to {steps[0].label.toLowerCase()}, and round again
        </div>
      )}
    </div>
  );
}

function Branches({ root, branches = [] }) {
  const cols = branches.length >= 4 ? "md:grid-cols-4" : branches.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <div className="space-y-2">
      <div className="mx-auto max-w-md rounded-xl border-2 border-slate-900 bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-900 dark:border-slate-200 dark:bg-slate-950 dark:text-slate-100">
        {root}
      </div>
      <div className="flex justify-center text-teal-600 dark:text-teal-400">
        <ArrowDown className="h-4 w-4" />
      </div>
      <div className={`grid gap-2 ${cols}`}>
        {branches.map((b, i) => (
          <div key={i} className={`${box} flex flex-col`}>
            <div className={lbl}>{b.label}</div>
            {b.note && <div className={note}>{b.note}</div>}
            {b.response && (
              <div className="mt-auto pt-2">
                <div className="flex items-start gap-1.5 border-t border-slate-200 pt-2 text-xs font-medium leading-5 text-teal-800 dark:border-slate-800 dark:text-teal-300">
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {b.response}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Ladder({ rungs = [], axis }) {
  const top = [...rungs].map((r, i) => ({ ...r, n: i + 1 })).reverse();
  return (
    <div className="flex gap-3">
      {axis && (
        <div className="flex w-5 flex-col items-center justify-between py-1 font-mono text-[10px] uppercase text-slate-500">
          <span className="[writing-mode:vertical-rl] rotate-180">{axis.high}</span>
          <div className="my-1 w-px flex-1 bg-slate-300 dark:bg-slate-700" />
          <span className="[writing-mode:vertical-rl] rotate-180">{axis.low}</span>
        </div>
      )}
      <div className="flex-1 space-y-1.5">
        {top.map((r) => (
          <div key={r.n} className={`${box} flex items-start gap-3`}>
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-teal-300 bg-teal-50 font-mono text-[11px] font-bold text-teal-800 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-300">
              {r.n}
            </span>
            <div>
              <div className={lbl}>{r.label}</div>
              {r.note && <div className={note}>{r.note}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Matrix({ x, y, cells = {} }) {
  const cell = (c) =>
    c ? (
      <div className={`${box} h-full`}>
        <div className={lbl}>{c.label}</div>
        {c.note && <div className={note}>{c.note}</div>}
      </div>
    ) : (
      <div />
    );
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="flex w-5 flex-col items-center justify-between py-1 font-mono text-[10px] uppercase text-slate-500">
          <span className="[writing-mode:vertical-rl] rotate-180">{y?.high}</span>
          <span className="[writing-mode:vertical-rl] rotate-180 font-bold">{y?.label}</span>
          <span className="[writing-mode:vertical-rl] rotate-180">{y?.low}</span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          {cell(cells.lowHigh)}
          {cell(cells.highHigh)}
          {cell(cells.lowLow)}
          {cell(cells.highLow)}
        </div>
      </div>
      <div className="ml-7 flex justify-between font-mono text-[10px] uppercase text-slate-500">
        <span>{x?.low}</span>
        <span className="font-bold">{x?.label}</span>
        <span>{x?.high}</span>
      </div>
    </div>
  );
}

function Spectrum({ left, right, marks = [] }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className={box}>
          <div className={lbl}>{left?.label}</div>
          {left?.note && <div className={note}>{left.note}</div>}
        </div>
        <div className={`${box} text-right`}>
          <div className={lbl}>{right?.label}</div>
          {right?.note && <div className={note}>{right.note}</div>}
        </div>
      </div>
      <div className="relative mx-2 h-2 rounded-full bg-gradient-to-r from-teal-400 via-slate-300 to-rose-400 dark:from-teal-700 dark:via-slate-600 dark:to-rose-700">
        {marks.map((m, i) => (
          <span
            key={i}
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900 bg-white dark:border-slate-100 dark:bg-slate-900"
            style={{ left: `${Math.max(0, Math.min(1, m.pos ?? 0.5)) * 100}%` }}
          />
        ))}
      </div>
      {marks.length > 0 && (
        <div className="space-y-1.5">
          {marks.map((m, i) => (
            <div key={i} className="text-xs leading-5 text-slate-600 dark:text-slate-400">
              <span className={lbl}>{m.label}</span>
              {m.note ? `: ${m.note}` : ""}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Pairs({ headings = [], rows = [] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700">
      <div className="grid grid-cols-2 bg-slate-100 dark:bg-slate-800">
        {headings.map((h, i) => (
          <div key={i} className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {h}
          </div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className="grid grid-cols-2 border-t border-slate-200 bg-white text-xs leading-5 dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">{r[0]}</div>
          <div className="border-l border-slate-200 px-3 py-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
            {r[1]}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PartDiagram({ spec }) {
  if (!spec) return null;
  let figure = null;
  switch (spec.type) {
    case "flow":
      figure = <Flow steps={spec.steps} />;
      break;
    case "cycle":
      figure = <Flow steps={spec.steps} cycle />;
      break;
    case "branches":
      figure = <Branches root={spec.root} branches={spec.branches} />;
      break;
    case "ladder":
      figure = <Ladder rungs={spec.rungs} axis={spec.axis} />;
      break;
    case "matrix":
      figure = <Matrix x={spec.x} y={spec.y} cells={spec.cells} />;
      break;
    case "spectrum":
      figure = <Spectrum left={spec.left} right={spec.right} marks={spec.marks} />;
      break;
    case "pairs":
      figure = <Pairs headings={spec.headings} rows={spec.rows} />;
      break;
    default:
      return null;
  }
  return (
    <figure className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/60">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Diagram
        </div>
        <div className="text-base font-bold text-slate-900 dark:text-slate-100">{spec.title}</div>
      </div>
      {figure}
      {spec.caption && (
        <figcaption className="text-sm leading-6 text-slate-600 dark:text-slate-400">{spec.caption}</figcaption>
      )}
    </figure>
  );
}
