"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { getSearchIndex } from "../../lib/searchIndex";
import { useWorkstation } from "../../context/WorkstationContext";

export default function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useWorkstation();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  const index = useMemo(() => getSearchIndex(), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 14);
    const hits = [];
    for (const item of index) {
      if (item.keywords.includes(q) || item.title.toLowerCase().includes(q)) {
        hits.push(item);
        if (hits.length >= 24) break;
      }
    }
    return hits;
  }, [index, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!commandOpen) return null;

  const navigateTo = (href) => {
    setCommandOpen(false);
    router.push(href);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setCommandOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && results[selectedIdx]) {
      e.preventDefault();
      navigateTo(results[selectedIdx].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Pit module (M01), Dojo week (W3, B2, Br1, Bk4), Sanctuary (S1.1), Codex, or Glossary term..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-slate-500">
              No matching modules, terms, or protocols for “{query}”.
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.href)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition ${
                    active
                      ? "bg-blue-50/90 dark:bg-blue-950/50"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 rounded px-1.5 py-0.5 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800">
                        {item.code}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {item.wing}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.title}
                    </div>
                    {item.subtitle && (
                      <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-blue-600 dark:text-blue-400" : "text-slate-300 dark:text-slate-600"
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-mono text-slate-500 dark:border-slate-800 dark:bg-slate-950">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span>{index.length} Indexed Entries</span>
        </div>
      </div>
    </div>
  );
}
