"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ENTITY_STYLES } from "../../data/entityStyles";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function InlineTermChip({ term }) {
  const [open, setOpen] = useState(false);
  const st = ENTITY_STYLES[term.entityType] || {};

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline border-b border-dotted border-blue-500/70 font-medium text-slate-900 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-300 transition`}
        title={`${term.canonicalTerm} (${term.entityType})`}
      >
        {term.canonicalTerm}
      </button>
      {open && (
        <span
          className="fixed sm:absolute left-4 right-4 sm:left-0 sm:right-auto bottom-4 sm:bottom-auto sm:top-full sm:mt-1.5 z-40 block w-auto sm:w-80 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl text-left text-xs dark:border-slate-700 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="flex items-center justify-between gap-2 mb-1.5">
            <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${st.badge || ""}`}>
              {term.entityType}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-[10px] text-slate-400 hover:text-slate-700"
            >
              CLOSE
            </button>
          </span>
          <span className="block font-semibold text-slate-900 dark:text-slate-100">
            {term.canonicalTerm}
          </span>
          <span className="mt-1 block text-slate-600 leading-relaxed dark:text-slate-300">
            {term.definition}
          </span>
          <span className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800">
            <span className="font-mono text-[10px] text-slate-400">
              {term.introducedInModule} · {term.source}
            </span>
            <Link
              href={`/glossary?q=${encodeURIComponent(term.canonicalTerm)}`}
              className="font-mono text-[10px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Open in Glossary →
            </Link>
          </span>
        </span>
      )}
    </span>
  );
}

function renderWithTerms(text, termMatcher, termByLower) {
  if (!termMatcher || !text) return text;
  const parts = text.split(termMatcher);
  return parts.map((chunk, i) => {
    const matched = termByLower.get(chunk.toLowerCase());
    if (matched) {
      return <InlineTermChip key={i} term={matched} />;
    }
    return <React.Fragment key={i}>{chunk}</React.Fragment>;
  });
}

export function RichInline({ text, glossaryTerms = null }) {
  const { matcher, byLower } = useMemo(() => {
    if (!glossaryTerms || glossaryTerms.length === 0) {
      return { matcher: null, byLower: null };
    }
    const sorted = [...glossaryTerms].sort(
      (a, b) => b.canonicalTerm.length - a.canonicalTerm.length
    );
    const map = new Map();
    for (const t of sorted) {
      map.set(t.canonicalTerm.toLowerCase(), t);
    }
    const pattern = sorted.map((t) => escapeRegExp(t.canonicalTerm)).join("|");
    return {
      matcher: new RegExp(`\\b(${pattern})\\b`, "gi"),
      byLower: map,
    };
  }, [glossaryTerms]);

  if (!text) return null;

  const parts = String(text).split(
    /(\*\*[^*]+\*\*|<b>[\s\S]*?<\/b>|<i>[\s\S]*?<\/i>|`[^`]+`|\*[^*\n]+\*)/g
  );

  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("<b>") && part.endsWith("</b>")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {part.slice(3, -4)}
        </strong>
      );
    }
    if (part.startsWith("<i>") && part.endsWith("</i>")) {
      return (
        <em key={idx} className="italic text-slate-700 dark:text-slate-300">
          {part.slice(3, -4)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-100 border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] text-blue-700 dark:bg-slate-800 dark:border-slate-700 dark:text-blue-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-700 dark:text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return (
      <React.Fragment key={idx}>
        {renderWithTerms(part, matcher, byLower)}
      </React.Fragment>
    );
  });
}

export function OrigBlockRenderer({ blocks }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;

  return (
    <div className="space-y-4">
      {blocks.map((blk, i) => {
        if (typeof blk === "string") {
          return (
            <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <RichInline text={blk} />
            </p>
          );
        }
        if (blk && typeof blk === "object" && !blk.t && (blk.name || blk.md)) {
          return (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/60"
            >
              {blk.name && (
                <span className="font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                  {blk.name}
                </span>
              )}
              <span className="text-slate-700 dark:text-slate-300">
                <RichInline text={blk.md} />
              </span>
            </div>
          );
        }
        if (blk.t === "h") {
          return (
            <h4
              key={i}
              className="pt-2 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
            >
              {blk.text}
            </h4>
          );
        }
        if (blk.t === "p") {
          return (
            <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <RichInline text={blk.md} />
            </p>
          );
        }
        if (blk.t === "note" || blk.t === "safety") {
          const isSafety = blk.t === "safety";
          return (
            <div
              key={i}
              className={`rounded-xl border-l-4 border px-4 py-3 text-xs leading-relaxed ${
                isSafety
                  ? "border-rose-200 border-l-rose-500 bg-rose-50/60 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
                  : "border-slate-200 border-l-blue-600 bg-slate-50/80 text-slate-700 dark:border-slate-800 dark:border-l-blue-400 dark:bg-slate-950/60 dark:text-slate-300"
              }`}
            >
              {blk.label && (
                <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {blk.label}
                </div>
              )}
              <RichInline text={blk.md} />
            </div>
          );
        }
        if (blk.t === "table" && blk.head && blk.rows) {
          return (
            <div
              key={i}
              className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
            >
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                    {blk.head.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-3.5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {blk.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-3.5 py-2.5 align-top leading-relaxed ${
                            ci === 0
                              ? "font-medium text-slate-900 dark:text-slate-100"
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
          );
        }
        if (blk.t === "steps" && Array.isArray(blk.items)) {
          return (
            <ol key={i} className="space-y-2.5">
              {blk.items.map((it, si) => (
                <li
                  key={si}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/60"
                >
                  {it.name && (
                    <span className="font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                      {it.name}
                    </span>
                  )}
                  <span className="text-slate-700 dark:text-slate-300">
                    <RichInline text={it.md} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        return null;
      })}
    </div>
  );
}
