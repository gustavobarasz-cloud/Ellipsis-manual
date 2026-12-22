"use client";
import React from "react";
import { RichInline, formatLatexMath } from "../shared/RichMarkdown";
import { PurpleTagBadge } from "./HeuristicBanner";

function parsePurpleAndHooks(str) {
  let cleanText = String(str || "");
  const hooks = [];
  const purples = [];

  cleanText = cleanText.replace(/\[L2-HOOK:([A-Za-z0-9_-]+)\]/g, (_, key) => {
    hooks.push(key);
    return "";
  });

  cleanText = cleanText.replace(/\[PURPLE:\s*([^\]]+)\]/gi, (_, label) => {
    purples.push(label.trim());
    return "";
  });

  return {
    cleanText: cleanText.replace(/\s{2,}/g, " ").trim(),
    hooks,
    purples,
  };
}

function splitTableRow(row) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());
}

export default function MentalismProse({
  markdown,
  glossaryTerms = [],
  renderHook = null,
}) {
  if (!markdown) return null;

  const blocks = [];
  const lines = String(markdown).split(/\r?\n/);
  let paraLines = [];
  let quoteLines = [];
  let listItems = [];
  let listType = null;
  let tableLines = [];

  const flushPara = () => {
    if (paraLines.length > 0) {
      blocks.push({ type: "p", text: paraLines.join(" ").trim() });
      paraLines = [];
    }
  };
  const flushQuote = () => {
    if (quoteLines.length > 0) {
      blocks.push({ type: "quote", text: quoteLines.join(" ").trim() });
      quoteLines = [];
    }
  };
  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: listType || "ul", items: listItems });
      listItems = [];
      listType = null;
    }
  };
  const flushTable = () => {
    if (tableLines.length >= 2) {
      const head = splitTableRow(tableLines[0]);
      const bodyStart = /^\|?[\s:-]+\|/.test(tableLines[1].trim()) ? 2 : 1;
      const rows = tableLines.slice(bodyStart).map(splitTableRow);
      blocks.push({ type: "table", head, rows });
    } else if (tableLines.length === 1) {
      blocks.push({ type: "p", text: tableLines[0].trim() });
    }
    tableLines = [];
  };
  const flushAll = () => {
    flushPara();
    flushQuote();
    flushList();
    flushTable();
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushAll();
      continue;
    }
    if (/^---+$/.test(trimmed)) {
      flushAll();
      blocks.push({ type: "hr" });
      continue;
    }
    const mathMatch = trimmed.match(/^\$\$(.+)\$\$$/);
    if (mathMatch) {
      flushAll();
      blocks.push({ type: "math", text: mathMatch[1].trim() });
      continue;
    }
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      flushPara();
      flushQuote();
      flushList();
      tableLines.push(trimmed);
      continue;
    }
    if (tableLines.length > 0) flushTable();

    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (headingMatch) {
      flushAll();
      blocks.push({
        type: "h",
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      continue;
    }
    if (trimmed.startsWith(">")) {
      flushPara();
      flushList();
      quoteLines.push(trimmed.replace(/^>\s?/, "").trim());
      continue;
    }
    if (quoteLines.length > 0) flushQuote();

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
    if (listItems.length > 0) flushList();
    paraLines.push(trimmed);
  }
  flushAll();

  return (
    <div className="space-y-4">
      {blocks.map((blk, idx) => {
        if (blk.type === "hr") {
          return (
            <hr
              key={idx}
              className="my-6 border-slate-200 dark:border-slate-800"
            />
          );
        }
        if (blk.type === "math") {
          return (
            <div
              key={idx}
              data-speak-block="paragraph"
              className="my-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-center font-mono text-[13.5px] font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100"
            >
              {formatLatexMath(blk.text)}
            </div>
          );
        }
        if (blk.type === "h") {
          const { cleanText, hooks, purples } = parsePurpleAndHooks(blk.text);
          return (
            <div key={idx} className="space-y-2 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                {blk.level === 2 ? (
                  <h2
                    data-speak-block="heading"
                    className="text-xl font-bold tracking-tight text-slate-950 dark:text-white"
                  >
                    <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
                  </h2>
                ) : (
                  <h3
                    data-speak-block="heading"
                    className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100"
                  >
                    <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
                  </h3>
                )}
                {purples.map((p, pi) => (
                  <PurpleTagBadge key={pi} text={p} />
                ))}
              </div>
              {renderHook &&
                hooks.map((hKey, hi) => (
                  <React.Fragment key={`${hKey}-${hi}`}>
                    {renderHook(hKey)}
                  </React.Fragment>
                ))}
            </div>
          );
        }
        if (blk.type === "quote") {
          const { cleanText, hooks, purples } = parsePurpleAndHooks(blk.text);
          return (
            <div key={idx} className="space-y-2">
              <blockquote
                data-speak-block="paragraph"
                className="rounded-r-xl border-l-4 border-violet-400 bg-violet-50/60 px-4 py-3 text-[15px] italic leading-7 text-slate-800 dark:border-violet-500 dark:bg-violet-950/30 dark:text-slate-200"
              >
                {purples.map((p, pi) => (
                  <span key={pi} className="mr-2 not-italic">
                    <PurpleTagBadge text={p} />
                  </span>
                ))}
                <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
              </blockquote>
              {renderHook &&
                hooks.map((hKey, hi) => (
                  <React.Fragment key={`${hKey}-${hi}`}>
                    {renderHook(hKey)}
                  </React.Fragment>
                ))}
            </div>
          );
        }
        if (blk.type === "table") {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <table className="w-full border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70">
                    {blk.head.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-3.5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        <RichInline text={h} glossaryTerms={glossaryTerms} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {blk.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-slate-50/60 dark:hover:bg-slate-900/40">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-3.5 py-2.5 align-top leading-relaxed ${
                            ci === 0
                              ? "font-medium text-slate-900 dark:text-slate-100"
                              : "text-slate-700 dark:text-slate-300"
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
        if (blk.type === "ol" || blk.type === "ul") {
          const Tag = blk.type;
          return (
            <Tag
              key={idx}
              className={`${
                blk.type === "ol"
                  ? "list-decimal marker:font-mono marker:text-xs marker:font-semibold marker:text-violet-600 dark:marker:text-violet-400"
                  : "list-disc marker:text-violet-500 dark:marker:text-violet-400"
              } pl-5 space-y-2.5 text-[15px] leading-7 text-slate-700 dark:text-slate-300`}
            >
              {blk.items.map((item, ii) => {
                const { cleanText, hooks, purples } = parsePurpleAndHooks(item);
                return (
                  <li key={ii}>
                    {purples.map((p, pi) => (
                      <span key={pi} className="mr-1.5">
                        <PurpleTagBadge text={p} />
                      </span>
                    ))}
                    <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
                    {renderHook &&
                      hooks.map((hKey, hi) => (
                        <React.Fragment key={`${hKey}-${hi}`}>
                          {renderHook(hKey)}
                        </React.Fragment>
                      ))}
                  </li>
                );
              })}
            </Tag>
          );
        }
        const { cleanText, hooks, purples } = parsePurpleAndHooks(blk.text);
        return (
          <div key={idx} className="space-y-2">
            {(cleanText || purples.length > 0) && (
              <p
                data-speak-block="paragraph"
                className="text-[15.5px] leading-7 text-slate-700 dark:text-slate-300"
              >
                {purples.map((p, pi) => (
                  <span key={pi} className="mr-1.5">
                    <PurpleTagBadge text={p} />
                  </span>
                ))}
                <RichInline text={cleanText} glossaryTerms={glossaryTerms} />
              </p>
            )}
            {renderHook &&
              hooks.map((hKey, hi) => (
                <React.Fragment key={`${hKey}-${hi}`}>
                  {renderHook(hKey)}
                </React.Fragment>
              ))}
          </div>
        );
      })}
    </div>
  );
}
