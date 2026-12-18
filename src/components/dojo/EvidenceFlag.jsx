"use client";
import React from "react";

// A small purple tag for a section whose central claim is an author's
// heuristic or is not verified. The teaching itself stays as the author
// presents it; the tag is the only marker. Labels: "Unverified", "Heuristic".
const LABELS = { unverified: "Unverified", heuristic: "Heuristic" };

export function EvidenceFlag({ flag, className = "" }) {
  const label = LABELS[String(flag || "").toLowerCase()];
  if (!label) return null;
  return (
    <span
      data-read-aloud-ignore="true"
      title={label === "Heuristic" ? "Taught as the author presents it; a practitioner's rule of thumb, not a tested finding" : "Taught as the author presents it; not verified against the research"}
      className={
        "inline-flex items-center rounded-sm border border-purple-700/60 bg-purple-100 px-1.5 py-0.5 align-middle " +
        "font-mono text-[10px] font-bold uppercase leading-none tracking-widest text-purple-800 " +
        "dark:border-purple-400/50 dark:bg-purple-950/60 dark:text-purple-200 " +
        className
      }
    >
      {label}
    </span>
  );
}

export default EvidenceFlag;
