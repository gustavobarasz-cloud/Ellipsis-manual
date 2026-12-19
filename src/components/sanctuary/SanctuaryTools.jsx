"use client";
import React, { useState } from "react";
import { RichInline } from "../shared/RichMarkdown";
import { RegisterPicker } from "../dojo/BrownTools";

// Reflection: no tally, no right/wrong colours. A pick reveals why one response fits.
export function SanctuaryReflect({ reflect }) {
  const [picks, setPicks] = useState({});
  if (!reflect || !Array.isArray(reflect.items) || reflect.items.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            Reflection
          </div>
          {reflect.title && (
            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">{reflect.title}</h4>
          )}
          {reflect.intro && (
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{reflect.intro}</p>
          )}
        </div>
        {Object.keys(picks).length > 0 && (
          <button
            type="button"
            onClick={() => setPicks({})}
            className="font-mono text-[11px] text-slate-500 underline-offset-2 hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
          >
            Clear
          </button>
        )}
      </div>

      <div className="space-y-5">
        {reflect.items.map((it, i) => {
          const pick = picks[i];
          const picked = pick != null;
          return (
            <div key={i} className="space-y-2.5 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0 dark:border-slate-800">
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <RichInline text={it.scene} />
              </p>
              <div className="grid gap-2">
                {(it.options || []).map((opt, oi) => {
                  const fits = picked && oi === it.answer;
                  const chosenOther = picked && oi === pick && oi !== it.answer;
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => setPicks((p) => ({ ...p, [i]: oi }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-sm leading-relaxed transition ${
                        fits
                          ? "border-indigo-400 bg-indigo-50/60 text-slate-900 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-slate-100"
                          : chosenOther
                          ? "border-slate-400 bg-white text-slate-800 dark:border-slate-500 dark:bg-slate-900 dark:text-slate-200"
                          : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      }`}
                    >
                      <RichInline text={opt} />
                    </button>
                  );
                })}
              </div>
              {picked && it.why && (
                <div className="border-l-2 border-indigo-400 pl-4 dark:border-indigo-500">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    What fits here
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    <RichInline text={it.why} />
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SanctuaryLines({ lines }) {
  const [register, setRegister] = useState("en");
  if (!Array.isArray(lines) || lines.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            Words to try
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">In your own voice</h4>
        </div>
        <RegisterPicker value={register} onChange={setRegister} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {lines.map((c, i) => {
          const words = c.words?.[register] || c.words?.en || "";
          return (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{c.title}</div>
              {c.situation && (
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{c.situation}</p>
              )}
              <p className="rounded-lg border-l-4 border-indigo-400 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 dark:border-indigo-500 dark:bg-slate-900 dark:text-slate-100">
                {words}
              </p>
              {c.why && (
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="mr-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Why
                  </span>
                  {c.why}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SanctuaryFieldPractices({ practices }) {
  if (!Array.isArray(practices) || practices.length === 0) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
        This week
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {practices.map((d, i) => (
          <div
            key={d.title || i}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{d.title}</div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <RichInline text={d.task} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
