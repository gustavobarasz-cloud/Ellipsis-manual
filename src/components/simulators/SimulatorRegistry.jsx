"use client";
import React from "react";
import dynamic from "next/dynamic";

const LoaderBox = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs font-mono text-slate-400 dark:border-slate-800 dark:bg-slate-900">
    Loading interactive telemetry lab...
  </div>
);

const M01Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M01Simulator),
  { ssr: false, loading: LoaderBox }
);
const M02Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M02Simulator),
  { ssr: false, loading: LoaderBox }
);
const M03Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M03Simulator),
  { ssr: false, loading: LoaderBox }
);
const M04Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M04Simulator),
  { ssr: false, loading: LoaderBox }
);
const M05Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M05Simulator),
  { ssr: false, loading: LoaderBox }
);
const M06Simulator = dynamic(
  () => import("./SimulatorsT1T3").then((m) => m.M06Simulator),
  { ssr: false, loading: LoaderBox }
);
const M07Simulator = dynamic(
  () => import("./SimulatorsT4T5").then((m) => m.M07Simulator),
  { ssr: false, loading: LoaderBox }
);
const M08Simulator = dynamic(
  () => import("./SimulatorsT4T5").then((m) => m.M08Simulator),
  { ssr: false, loading: LoaderBox }
);
const M09Simulator = dynamic(
  () => import("./SimulatorsT4T5").then((m) => m.M09Simulator),
  { ssr: false, loading: LoaderBox }
);
const M10Simulator = dynamic(
  () => import("./SimulatorsT4T5").then((m) => m.M10Simulator),
  { ssr: false, loading: LoaderBox }
);
const M11Simulator = dynamic(
  () => import("./SimulatorsT6").then((m) => m.M11Simulator),
  { ssr: false, loading: LoaderBox }
);
const M12Simulator = dynamic(
  () => import("./SimulatorsT6").then((m) => m.M12Simulator),
  { ssr: false, loading: LoaderBox }
);

export const SIMULATOR_REGISTRY = {
  M01: M01Simulator,
  M02: M02Simulator,
  M03: M03Simulator,
  M04: M04Simulator,
  M05: M05Simulator,
  M06: M06Simulator,
  M07: M07Simulator,
  M08: M08Simulator,
  M09: M09Simulator,
  M10: M10Simulator,
  M11: M11Simulator,
  M12: M12Simulator,
};

export function ModuleSimulator({ moduleId, diagramSpec }) {
  const SimComponent = SIMULATOR_REGISTRY[moduleId];
  if (SimComponent) {
    return <SimComponent />;
  }

  if (!diagramSpec) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        {moduleId} Blueprint · {diagramSpec.type}
      </div>
      <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
        {diagramSpec.title}
      </h4>
      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
        {diagramSpec.description}
      </p>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {(diagramSpec.interactiveVariables || []).map((v) => (
          <span
            key={v}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}
