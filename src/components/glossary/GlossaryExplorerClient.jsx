"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { ENTITY_STYLES } from "../../data/entityStyles";
import { LEGACY_MODULE_TO_DOJO_ROUTE } from "../../data/dojo/chaseHughesIntegration";

export default function GlossaryExplorerClient({ masterGlossary }) {
  const searchParams = useSearchParams();
  const paramQ = searchParams.get("q");

  const [query, setQuery] = useState(paramQ || "");
  const [entityFilter, setEntityFilter] = useState("ALL");

  useEffect(() => {
    if (paramQ !== null) setQuery(paramQ);
  }, [paramQ]);

  const resolveRoute = (term) => {
    if (term.dojoRoute) return term.dojoRoute;
    const modRoute = LEGACY_MODULE_TO_DOJO_ROUTE[term.introducedInModule];
    if (modRoute) return modRoute;
    return { href: "/dojo", label: term.introducedInModule || "Belts" };
  };

  const terms = useMemo(() => Object.values(masterGlossary || {}), [masterGlossary]);

  const countsByType = useMemo(() => {
    const map = {};
    for (const t of terms) {
      map[t.entityType] = (map[t.entityType] || 0) + 1;
    }
    return map;
  }, [terms]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((term) => {
      if (entityFilter !== "ALL" && term.entityType !== entityFilter) return false;
      if (!q) return true;
      const synText = (term.absorbedSynonyms || []).map((s) => s.term).join(" ");
      const route = resolveRoute(term);
      return (
        term.canonicalTerm.toLowerCase().includes(q) ||
        term.definition.toLowerCase().includes(q) ||
        (term.introducedInModule || "").toLowerCase().includes(q) ||
        (route.label || "").toLowerCase().includes(q) ||
        synText.toLowerCase().includes(q)
      );
    });
  }, [terms, entityFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
            5-Primitive Ontology Registry
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-0.5 dark:text-white">
            Canonical Glossary &amp; Concept Graph ({filtered.length} / {terms.length})
          </h1>
          <p className="text-xs text-slate-600 mt-1 dark:text-slate-400">
            Every term maps to one pipeline role: Sensor → Interpreter → Bridge → Actuator → Audit. Click any related concept pill to traverse the graph, or jump straight to the module that teaches it.
          </p>
        </div>

        <div className="relative">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms, synonyms, or W1–Bk6..."
            className="w-72 rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* 5-Primitive Filter Bar */}
      <div className="flex flex-wrap gap-2 font-mono text-[11px]">
        <button
          type="button"
          onClick={() => setEntityFilter("ALL")}
          className={`rounded-xl border px-3 py-1.5 transition ${
            entityFilter === "ALL"
              ? "border-slate-900 bg-slate-900 font-semibold text-white dark:border-blue-500 dark:bg-blue-600"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          ALL ({terms.length})
        </button>
        {Object.entries(ENTITY_STYLES).map(([et, st]) => {
          const active = entityFilter === et;
          return (
            <button
              key={et}
              type="button"
              onClick={() => setEntityFilter(et)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 transition ${
                active
                  ? st.badge + " font-semibold"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${st.dot}`} />
              <span>{st.layer}:</span>
              <span>{et}</span>
              <span className="opacity-70 tabular-nums">({countsByType[et] || 0})</span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((term) => {
          const st = ENTITY_STYLES[term.entityType] || {};
          const route = resolveRoute(term);
          return (
            <div
              key={term.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {term.canonicalTerm}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${st.badge || ""}`}>
                      {st.layer} · {term.entityType}
                    </span>
                    {(term.epistemicTiers || []).map((tier) => (
                      <span
                        key={tier}
                        className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tier}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={route.href}
                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                >
                  {route.label} · {term.source}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <p className="text-slate-700 leading-relaxed text-[13px] dark:text-slate-300">
                {term.definition}
              </p>

              {term.absorbedSynonyms?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-mono text-[10px] uppercase text-slate-400">
                    Absorbed Synonyms:
                  </span>
                  {term.absorbedSynonyms.map((syn, si) => (
                    <span
                      key={si}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {syn.term} ({syn.source})
                    </span>
                  ))}
                </div>
              )}

              {term.relatedTerms?.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <span className="font-mono text-[10px] uppercase text-slate-400 mr-1">
                    Related:
                  </span>
                  {term.relatedTerms.map((relSlug) => {
                    const rel = masterGlossary[relSlug];
                    const label = rel?.canonicalTerm || relSlug;
                    return (
                      <button
                        key={relSlug}
                        type="button"
                        onClick={() => {
                          setEntityFilter("ALL");
                          setQuery(label);
                        }}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-700 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
