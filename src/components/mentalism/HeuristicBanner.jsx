"use client";
import React from "react";
import { Sparkles } from "lucide-react";

export function HeuristicBanner({
  label = "Contemplative / Heuristic Tradition",
  note = "Presented value-neutrally as a practitioner tradition and perceptual heuristic. Distinguish empirical mechanisms (T1) from heuristic frameworks (T2/T3) inside the Epistemic Audit below.",
  className = "",
}) {
  return (
    <div
      className={`rounded-xl border border-purple-300 bg-purple-50/90 px-4 py-3 text-purple-950 dark:border-purple-500/40 dark:bg-purple-950/40 dark:text-purple-100 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/80 bg-purple-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-purple-900 dark:border-purple-400/40 dark:bg-purple-900/60 dark:text-purple-200">
          <Sparkles className="h-3 w-3" />
          {label}
        </span>
      </div>
      {note && (
        <p className="mt-1.5 text-xs leading-relaxed text-purple-900/85 dark:text-purple-200/85">
          {note}
        </p>
      )}
    </div>
  );
}

export function PurpleTagBadge({ text = "Contemplative / Heuristic Tradition" }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-purple-300 bg-purple-100/90 px-2 py-0.5 align-middle font-mono text-[10px] font-semibold uppercase tracking-wide text-purple-900 dark:border-purple-500/45 dark:bg-purple-950/60 dark:text-purple-200">
      <Sparkles className="h-2.5 w-2.5 shrink-0" />
      {text}
    </span>
  );
}
