"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ENTITY_STYLES } from "../../data/entityStyles";
import { LEGACY_MODULE_TO_DOJO_ROUTE } from "../../data/dojo/chaseHughesIntegration";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function InlineTermChip({ term }) {
  const [open, setOpen] = useState(false);
  const st = ENTITY_STYLES[term.entityType] || {};
  const routeLabel =
    term.dojoRoute?.label ||
    LEGACY_MODULE_TO_DOJO_ROUTE[term.introducedInModule]?.label ||
    term.introducedInModule;

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline border-b border-dotted border-blue-500/70 font-medium text-slate-900 hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-300 transition"
        title={`${term.canonicalTerm} (${term.entityType})`}
      >
        {term.canonicalTerm}
      </button>
      {open && (
        <span
          data-read-aloud-ignore="true"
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
            <span className="font-mono text-[10px] text-slate-400 truncate max-w-[175px]">
              {routeLabel} · {term.source}
            </span>
            <Link
              href={`/glossary?q=${encodeURIComponent(term.canonicalTerm)}`}
              className="font-mono text-[10px] font-semibold text-blue-600 hover:underline shrink-0 dark:text-blue-400"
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

const LATEX_SUPERSCRIPTS = {
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹",
};

export function formatLatexMath(expr) {
  return String(expr || "")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\times/g, "×")
    .replace(/\\approx/g, "≈")
    .replace(/\\rightarrow/g, "→")
    .replace(/\\quad/g, "   ")
    .replace(/\\%/g, "%")
    .replace(/\^([0-9])/g, (_, d) => LATEX_SUPERSCRIPTS[d] || `^${d}`)
    .trim();
}

const INLINE_TOKEN_RX =
  /(\*\*[^*]+\*\*|<b>[\s\S]*?<\/b>|<i>[\s\S]*?<\/i>|`[^`]+`|\$[^$\n]*\\(?:text|quad|times|rightarrow|approx|%)[^$\n]*\$|\*[^*\n]+\*)/g;

function renderInlineParts(str, matcher, byLower, depth = 0) {
  if (!str) return null;
  if (depth > 2) {
    return renderWithTerms(str, matcher, byLower);
  }
  const parts = str.split(INLINE_TOKEN_RX);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {renderInlineParts(part.slice(2, -2), null, null, depth + 1)}
        </strong>
      );
    }
    if (part.startsWith("<b>") && part.endsWith("</b>")) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {renderInlineParts(part.slice(3, -4), null, null, depth + 1)}
        </strong>
      );
    }
    if (part.startsWith("<i>") && part.endsWith("</i>")) {
      return (
        <em key={idx} className="italic text-slate-700 dark:text-slate-300">
          {renderInlineParts(part.slice(3, -4), null, null, depth + 1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-100 border border-slate-200 px-1.5 py-0.5 font-mono text-[11px] text-blue-700 dark:bg-slate-800 dark:border-slate-700 dark:text-blue-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (
      part.startsWith("$") &&
      part.endsWith("$") &&
      part.length > 2 &&
      /\\(?:text|quad|times|rightarrow|approx|%)/.test(part)
    ) {
      return (
        <span key={idx} className="font-medium text-slate-900 dark:text-slate-100">
          {formatLatexMath(part.slice(1, -1))}
        </span>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-700 dark:text-slate-300">
          {renderInlineParts(part.slice(1, -1), null, null, depth + 1)}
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

export function RichInline({ text, glossaryTerms = null }) {
  const { matcher, byLower } = useMemo(() => {
    if (!glossaryTerms || glossaryTerms.length === 0) {
      return { matcher: null, byLower: null };
    }
    const sorted = [...glossaryTerms]
      .filter((t) => t?.canonicalTerm && t.canonicalTerm.trim().length >= 3)
      .sort((a, b) => b.canonicalTerm.length - a.canonicalTerm.length);
    if (sorted.length === 0) return { matcher: null, byLower: null };
    const map = new Map();
    for (const t of sorted) {
      map.set(t.canonicalTerm.toLowerCase(), t);
    }
    const pattern = sorted
      .map((t) => {
        const raw = t.canonicalTerm;
        const esc = escapeRegExp(raw);
        const start = /^\w/.test(raw) ? "\\b" : "";
        const end = /\w$/.test(raw) ? "\\b" : "";
        return `${start}${esc}${end}`;
      })
      .join("|");
    return {
      matcher: new RegExp(`(${pattern})`, "gi"),
      byLower: map,
    };
  }, [glossaryTerms]);

  if (!text) return null;
  const normalized =
    typeof text === "object"
      ? text.md || text.text || text.label || ""
      : String(text);
  if (!normalized) return null;

  return renderInlineParts(normalized, matcher, byLower, 0);
}

function extractHooks(str) {
  if (!str) return { cleanText: "", hooks: [] };
  const hooks = [];
  const rx = /\[L[23]-HOOK:([A-Za-z0-9_-]+)\]/g;
  let m;
  while ((m = rx.exec(str))) {
    hooks.push(m[1]);
  }
  const cleanText = str.replace(/\s*\[L[23]-HOOK:([A-Za-z0-9_-]+)\]/g, "").trim();
  return { cleanText, hooks };
}

export function ProseMarkdown({ markdown, glossaryTerms = null, renderHook = null }) {
  if (!markdown) return null;

  const blocks = [];
  const lines = String(markdown).split(/\r?\n/);
  let paraLines = [];
  let listItems = [];
  let listType = null; // "ol" | "ul"

  const flushPara = () => {
    if (paraLines.length > 0) {
      blocks.push({ type: "p", text: paraLines.join(" ").trim() });
      paraLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: listType || "ul", items: listItems });
      listItems = [];
      listType = null;
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushPara();
      flushList();
      continue;
    }
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushPara();
      flushList();
      blocks.push({ type: "h", level: headingMatch[1].length, text: headingMatch[2].trim() });
      continue;
    }
    const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      flushPara();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(olMatch[1].trim());
      continue;
    }
    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      flushPara();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(ulMatch[1].trim());
      continue;
    }
    if (listItems.length > 0) {
      flushList();
    }
    paraLines.push(trimmed);
  }
  flushPara();
  flushList();

  return (
    <div className="space-y-3.5">
      {blocks.map((blk, idx) => {
        if (blk.type === "h") {
          return (
            <h4
              key={idx}
              className="pt-2 text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              <RichInline text={blk.text} glossaryTerms={glossaryTerms} />
            </h4>
          );
        }
        if (blk.type === "ol") {
          return (
            <ol
              key={idx}
              className="list-decimal pl-5 space-y-2 text-[15px] leading-7 text-slate-700 dark:text-slate-300 marker:font-mono marker:text-xs marker:font-semibold marker:text-blue-600 dark:marker:text-blue-400"
            >
              {blk.items.map((item, ii) => {
                const { cleanText, hooks } = extractHooks(item);
                return (
                  <li key={ii}>
                    {cleanText && <RichInline text={cleanText} glossaryTerms={glossaryTerms} />}
                    {renderHook && hooks.length > 0 && (
                      <div className="mt-2.5 space-y-2">
                        {hooks.map((hId, hi) => {
                          const el = renderHook(hId);
                          return el ? React.cloneElement(el, { key: `${hId}-${hi}` }) : null;
                        })}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          );
        }
        if (blk.type === "ul") {
          return (
            <ul
              key={idx}
              className="list-disc pl-5 space-y-2 text-[15px] leading-7 text-slate-700 dark:text-slate-300 marker:text-teal-600 dark:marker:text-teal-400"
            >
              {blk.items.map((item, ii) => {
                const { cleanText, hooks } = extractHooks(item);
                return (
                  <li key={ii}>
                    {cleanText && <RichInline text={cleanText} glossaryTerms={glossaryTerms} />}
                    {renderHook && hooks.length > 0 && (
                      <div className="mt-2.5 space-y-2">
                        {hooks.map((hId, hi) => {
                          const el = renderHook(hId);
                          return el ? React.cloneElement(el, { key: `${hId}-${hi}` }) : null;
                        })}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          );
        }
        const { cleanText, hooks } = extractHooks(blk.text);
        if (!cleanText && (!renderHook || hooks.length === 0)) return null;
        return (
          <div key={idx} className="space-y-2.5">
            {cleanText && (
              <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
              </p>
            )}
            {renderHook && hooks.length > 0 && (
              <div className="space-y-2">
                {hooks.map((hId, hi) => {
                  const el = renderHook(hId);
                  return el ? React.cloneElement(el, { key: `${hId}-${hi}` }) : null;
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function OrigBlockRenderer({ blocks, glossaryTerms = null }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;

  return (
    <div className="space-y-4">
      {blocks.map((blk, i) => {
        if (!blk) return null;
        if (typeof blk === "string") {
          return (
            <p key={i} className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              <RichInline text={blk} glossaryTerms={glossaryTerms} />
            </p>
          );
        }
        if (blk.t === "note" || blk.t === "safety" || (!blk.t && blk.label && blk.md)) {
          const isSafety = blk.t === "safety";
          return (
            <div
              key={i}
              className={
                isSafety
                  ? "border-l-2 border-rose-500 bg-rose-50/40 pl-4 pr-3 py-2 text-sm leading-relaxed text-rose-900 dark:bg-rose-950/20 dark:text-rose-200"
                  : "border-l-2 border-blue-500/70 pl-4 py-0.5 text-sm leading-relaxed text-slate-700 dark:border-blue-400/70 dark:text-slate-300"
              }
            >
              {blk.label && (
                <div
                  data-speak-block="heading"
                  className={`mb-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    isSafety
                      ? "text-rose-700 dark:text-rose-300"
                      : "text-blue-700 dark:text-blue-300"
                  }`}
                >
                  {blk.label}
                </div>
              )}
              <div data-speak-leaf="paragraph">
                <RichInline text={blk.md} glossaryTerms={glossaryTerms} />
              </div>
            </div>
          );
        }
        if (blk && typeof blk === "object" && !blk.t && (blk.name || blk.md)) {
          return (
            <div
              key={i}
              data-speak-block="paragraph"
              className="border-l-2 border-slate-200 pl-3.5 py-0.5 text-sm leading-relaxed dark:border-slate-700"
            >
              {blk.name && (
                <span className="font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                  {blk.name}
                </span>
              )}
              <span className="text-slate-700 dark:text-slate-300">
                <RichInline text={blk.md} glossaryTerms={glossaryTerms} />
              </span>
            </div>
          );
        }
        if (blk.t === "h") {
          return (
            <h4
              key={i}
              className="pt-3 text-base font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              {blk.text}
            </h4>
          );
        }
        if (blk.t === "p") {
          return (
            <p key={i} className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              <RichInline text={blk.md} glossaryTerms={glossaryTerms} />
            </p>
          );
        }
        if (blk.t === "table" && blk.head && blk.rows) {
          return (
            <div
              key={i}
              className="overflow-x-auto border-y border-slate-200 dark:border-slate-800"
            >
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/60">
                    {blk.head.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-3 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {blk.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/30">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-3 py-2.5 align-top leading-relaxed ${
                            ci === 0
                              ? "font-medium text-slate-900 dark:text-slate-100"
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
          );
        }
        if (blk.t === "steps" && Array.isArray(blk.items)) {
          return (
            <ol key={i} className="space-y-3 border-l border-slate-200 pl-4 dark:border-slate-800">
              {blk.items.map((it, si) => (
                <li key={si} className="text-sm leading-relaxed">
                  {it.name && (
                    <span className="font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                      {it.name}
                    </span>
                  )}
                  <span className="text-slate-700 dark:text-slate-300">
                    <RichInline text={it.md} glossaryTerms={glossaryTerms} />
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
