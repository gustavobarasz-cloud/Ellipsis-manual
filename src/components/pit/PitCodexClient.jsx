"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Plus, Search, Trash2 } from "lucide-react";
import { INITIAL_PIT_CODEX, PIT_STAGES } from "../../data/pitAddendum";
import { useWorkstation } from "../../context/WorkstationContext";

export default function PitCodexClient() {
  const searchParams = useSearchParams();
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const paramStage = searchParams.get("stage");
  const paramQ = searchParams.get("q");

  const [query, setQuery] = useState(paramQ || "");
  const [stageFilter, setStageFilter] = useState(
    paramStage && ["white", "blue", "brown", "black"].includes(paramStage)
      ? paramStage
      : "ALL"
  );
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({
    name: "",
    stage: "brown",
    range: "moderate",
    context: "",
    rangeDetail: "",
    harm: "",
    remedy: "",
    ethicalUse: "",
    yourTemptation: "",
  });

  useEffect(() => {
    if (paramQ !== null) setQuery(paramQ);
    if (paramStage && ["white", "blue", "brown", "black"].includes(paramStage)) {
      setStageFilter(paramStage);
    }
  }, [paramQ, paramStage]);

  const deletedIds = new Set(personalState?.pitDeletedSeedIds || []);
  const customCards = authenticated ? personalState?.pitCustomCodex || [] : [];

  const allCards = useMemo(() => {
    const base = INITIAL_PIT_CODEX.filter((c) => !deletedIds.has(c.id));
    return [...customCards, ...base];
  }, [customCards, personalState?.pitDeletedSeedIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCards.filter((c) => {
      if (stageFilter !== "ALL" && c.stage !== stageFilter) return false;
      if (!q) return true;
      const f = c.sixFields || {};
      const haystack = [
        c.id,
        c.name,
        c.stage,
        c.range,
        f.context,
        f.range,
        f.harm,
        f.remedy,
        f.ethicalUse,
        f.yourTemptation,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allCards, stageFilter, query]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    if (!draft.name.trim()) return;
    const nextCard = {
      id: `PIT-C${String(customCards.length + 1).padStart(2, "0")}`,
      custom: true,
      name: draft.name.trim(),
      stage: draft.stage,
      range: draft.range,
      sixFields: {
        context: draft.context || "High-stakes room.",
        range:
          draft.rangeDetail ||
          `${draft.range.charAt(0).toUpperCase() + draft.range.slice(1)} — Custom operator entry.`,
        harm: draft.harm || "Distorts clarity or leverage.",
        remedy: draft.remedy || "Break tempo and hold boundary.",
        ethicalUse: draft.ethicalUse || "Transparent equivalent.",
        yourTemptation: draft.yourTemptation || "Using sharp framing to win fast.",
      },
    };
    updatePersonalState((prev) => ({
      ...prev,
      pitCustomCodex: [nextCard, ...(prev.pitCustomCodex || [])],
    }));
    setDraft({
      name: "",
      stage: "brown",
      range: "moderate",
      context: "",
      rangeDetail: "",
      harm: "",
      remedy: "",
      ethicalUse: "",
      yourTemptation: "",
    });
    setAdding(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <Link
            href="/pit"
            className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 mb-2 dark:hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            The Pit Index
          </Link>
          <div className="font-mono text-[11px] uppercase tracking-widest text-rose-700 dark:text-rose-400">
            The Pit · Reflexive Operator Audit
          </div>
          <h1 className="text-2xl font-bold text-slate-950 mt-0.5 dark:text-white">
            6-Field Asymmetric Codex ({filtered.length} / {allCards.length})
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tactic, range, remedy..."
              className="rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-1.5 text-xs text-slate-900 w-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              if (!authenticated) {
                setPasscodeModalOpen(true);
                return;
              }
              setAdding((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 font-mono text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          >
            {authenticated ? <Plus className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            {adding ? "Cancel" : "Add Custom Card"}
          </button>
        </div>
      </div>

      {/* Stage Filter Pills */}
      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
        {["ALL", "white", "blue", "brown", "black"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStageFilter(st)}
            className={`rounded-lg border px-3 py-1 uppercase transition ${
              stageFilter === st
                ? "border-slate-900 bg-slate-900 font-semibold text-white dark:border-rose-500 dark:bg-rose-600"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {adding && authenticated && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-rose-200 bg-white p-5 grid gap-3 sm:grid-cols-2 text-xs shadow-sm dark:border-rose-900 dark:bg-slate-900"
        >
          <input
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Mechanic Name"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <div className="flex gap-2">
            <select
              value={draft.stage}
              onChange={(e) => setDraft({ ...draft, stage: e.target.value })}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950"
            >
              <option value="white">White (Telemetry)</option>
              <option value="blue">Blue (Profiling)</option>
              <option value="brown">Brown (Syntax)</option>
              <option value="black">Black (Chains)</option>
            </select>
            <select
              value={draft.range}
              onChange={(e) => setDraft({ ...draft, range: e.target.value })}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 dark:border-slate-800 dark:bg-slate-950"
            >
              <option value="mild">Mild</option>
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
            </select>
          </div>
          <input
            value={draft.context}
            onChange={(e) => setDraft({ ...draft, context: e.target.value })}
            placeholder="1. Context"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={draft.rangeDetail}
            onChange={(e) => setDraft({ ...draft, rangeDetail: e.target.value })}
            placeholder="2. Range (Mild to Severe envelope)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={draft.harm}
            onChange={(e) => setDraft({ ...draft, harm: e.target.value })}
            placeholder="3. Harm"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={draft.remedy}
            onChange={(e) => setDraft({ ...draft, remedy: e.target.value })}
            placeholder="4. Remedy"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={draft.ethicalUse}
            onChange={(e) => setDraft({ ...draft, ethicalUse: e.target.value })}
            placeholder="5. Ethical Use"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={draft.yourTemptation}
            onChange={(e) => setDraft({ ...draft, yourTemptation: e.target.value })}
            placeholder="6. Your Temptation"
            className="rounded-xl border border-rose-200 bg-rose-50/40 px-3 py-2 dark:border-rose-900 dark:bg-slate-950"
          />
          <button
            type="submit"
            className="sm:col-span-2 rounded-xl bg-rose-600 py-2.5 font-mono font-bold text-white hover:bg-rose-500"
          >
            Save 6-Field Codex Card
          </button>
        </form>
      )}

      {/* Cards Grid — Complete Fields 1..6 */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c) => {
          const st = PIT_STAGES[c.stage] || PIT_STAGES.white;
          const f = c.sixFields || {};
          return (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 border-l-4 border-l-rose-500 bg-white p-5 space-y-3 text-xs shadow-sm dark:border-slate-800 dark:border-l-rose-500 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className={`rounded border px-2 py-0.5 font-bold ${st.accent}`}>
                  {c.id} · {st.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 uppercase font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {c.range}
                  </span>
                  {c.custom && authenticated && (
                    <button
                      type="button"
                      onClick={() =>
                        updatePersonalState((prev) => ({
                          ...prev,
                          pitCustomCodex: prev.pitCustomCodex.filter(
                            (item) => item.id !== c.id
                          ),
                        }))
                      }
                      className="text-slate-400 hover:text-rose-600"
                      title="Delete custom card"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {c.name}
              </h3>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <b className="block font-mono text-[10px] text-slate-500 mb-0.5">
                    1. CONTEXT
                  </b>
                  {f.context}
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-2.5 dark:border-amber-900 dark:bg-amber-950/30">
                  <b className="block font-mono text-[10px] text-amber-800 mb-0.5 dark:text-amber-300">
                    2. RANGE
                  </b>
                  {f.range || c.range}
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <b className="block font-mono text-[10px] text-slate-500 mb-0.5">
                    3. HARM
                  </b>
                  {f.harm}
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-2.5 dark:border-teal-900 dark:bg-teal-950/30">
                  <b className="block font-mono text-[10px] text-teal-800 mb-0.5 dark:text-teal-300">
                    4. REMEDY
                  </b>
                  {f.remedy}
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-2.5 dark:border-blue-900 dark:bg-blue-950/30">
                  <b className="block font-mono text-[10px] text-blue-800 mb-0.5 dark:text-blue-300">
                    5. ETHICAL USE
                  </b>
                  {f.ethicalUse}
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-2.5 dark:border-rose-900 dark:bg-rose-950/30">
                  <b className="block font-mono text-[10px] text-rose-700 mb-0.5 dark:text-rose-300">
                    6. YOUR TEMPTATION
                  </b>
                  {f.yourTemptation}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
