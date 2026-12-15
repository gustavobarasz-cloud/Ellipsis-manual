"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Feather,
  HeartHandshake,
  Lock,
  Trash2,
} from "lucide-react";
import sanctuaryData from "../../data/sanctuary.json";
import { useWorkstation } from "../../context/WorkstationContext";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";

export default function SanctuaryOverviewClient() {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [jDraft, setJDraft] = useState({ line1: "", line2: "", line3: "" });

  const markers = personalState?.sanctuary?.markers || {};
  const journal = authenticated ? personalState?.sanctuary?.journal || [] : [];
  const rim = personalState?.sanctuary?.rim || {
    goal: "",
    instead: "",
    hidden: "",
    bigAssumption: "",
    test: "",
  };

  const totalModules = sanctuaryData.layers.reduce(
    (s, l) => s + (l.modules?.length || 0),
    0
  );
  const noticedCount = authenticated
    ? Object.values(markers).filter(Boolean).length
    : 0;

  const saveJournalEntry = (e) => {
    e.preventDefault();
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    if (!jDraft.line1.trim() && !jDraft.line2.trim() && !jDraft.line3.trim()) {
      return;
    }
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString([], {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      ...jDraft,
    };
    updatePersonalState((prev) => ({
      ...prev,
      sanctuary: {
        ...prev.sanctuary,
        journal: [entry, ...(prev.sanctuary.journal || [])],
      },
    }));
    setJDraft({ line1: "", line2: "", line3: "" });
  };

  const patchRim = (field, value) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      sanctuary: {
        ...prev.sanctuary,
        rim: { ...prev.sanctuary.rim, [field]: value },
      },
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-white p-6 sm:p-8 space-y-4 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            <Feather className="h-3.5 w-3.5" />
            The Sanctuary · Parallel I–Thou Track (v4.4 Native)
          </div>
          {authenticated && (
            <span className="rounded-full border border-indigo-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-indigo-800 tabular-nums dark:border-indigo-800 dark:bg-slate-950 dark:text-indigo-200">
              {noticedCount} / {totalModules} Markers Noticed
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          “{sanctuaryData.pocketQuestion}”
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 leading-relaxed dark:text-slate-300">
          In the belts you train tactical precision, rapid behavior profiling, and defense for
          high-stakes rooms. The Sanctuary is a deliberate boundary: knowing how to use every
          instrument, and choosing to set them down with friends and family so you meet a whole
          person instead of a diagnostic project.
        </p>
      </div>

      {/* 4 Layers Grid */}
      <section className="space-y-4">
        <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
          Four Relational Layers (13 Modules)
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {sanctuaryData.layers.map((layer) => {
            const layerDone = authenticated
              ? layer.modules.filter((m) => markers[m.id]).length
              : 0;
            return (
              <Link
                key={layer.id}
                href={`/sanctuary/${layer.id}`}
                className="group rounded-2xl border border-indigo-200/80 bg-white p-6 flex flex-col justify-between gap-4 shadow-sm hover:border-indigo-400 transition dark:border-indigo-900/50 dark:bg-slate-900"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
                      {layer.id} · {layer.belt}
                    </span>
                    <span className="text-slate-500 tabular-nums">
                      {authenticated
                        ? `${layerDone}/${layer.modules.length} Noticed`
                        : `${layer.modules.length} Modules`}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition dark:text-slate-100 dark:group-hover:text-indigo-300">
                    {layer.name}
                  </h2>
                  <div className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                    Shift: {layer.shift}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-400">
                    {layer.intro}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="font-mono text-[11px] text-slate-500">
                    {layer.modules.map((m) => m.id).join(" · ")}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">
                    Enter Layer <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7 Boundary Cautions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-700 dark:text-rose-400">
            Firewall Guardrails
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Seven Cautions Against Tool-Brain Bleed
          </h2>
        </div>
        <ReadAloudSection
          id="sanctuary:cautions"
          title="Seven Cautions Against Tool-Brain Bleed"
          subtitle="The Sanctuary · Guardrails"
          compact
        >
          <div className="grid gap-3 md:grid-cols-2">
            {sanctuaryData.cautions.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950"
              >
                <div
                  data-speak-block="heading"
                  className="font-mono font-bold text-indigo-800 dark:text-indigo-300"
                >
                  {idx + 1}. {c.name}
                </div>
                <p className="text-slate-600 leading-relaxed dark:text-slate-300">
                  <RichInline text={c.md} />
                </p>
              </div>
            ))}
          </div>
        </ReadAloudSection>
      </section>

      {/* Secondary Collapsible Tools: 3-Line Sanctuary Journal & Relational Immunity Map */}
      <section className="space-y-3">
        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          Private Reflection Tools (Secondary)
        </div>

        <details className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-indigo-600" />
              3-Line Sanctuary Journal ({authenticated ? journal.length : "Locked"})
            </span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </summary>
          <div className="border-t border-slate-200 p-5 space-y-4 text-xs dark:border-slate-800">
            {!authenticated ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                <span className="text-slate-600 dark:text-slate-400">
                  Unlock with your personal passcode to read and add Sanctuary reflections.
                </span>
                <button
                  type="button"
                  onClick={() => setPasscodeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-white dark:bg-indigo-600"
                >
                  <Lock className="h-3 w-3" />
                  Unlock
                </button>
              </div>
            ) : (
              <>
                <form onSubmit={saveJournalEntry} className="space-y-2.5">
                  <input
                    value={jDraft.line1}
                    onChange={(e) => setJDraft({ ...jDraft, line1: e.target.value })}
                    placeholder="1. Where did I catch myself armoring or problem-solving?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    value={jDraft.line2}
                    onChange={(e) => setJDraft({ ...jDraft, line2: e.target.value })}
                    placeholder="2. What did I notice when I softened and stayed?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <input
                    value={jDraft.line3}
                    onChange={(e) => setJDraft({ ...jDraft, line3: e.target.value })}
                    placeholder="3. One concrete care or repair without performance:"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500"
                  >
                    Save 3-Line Entry
                  </button>
                </form>

                <div className="space-y-2">
                  {journal.map((e) => (
                    <div
                      key={e.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1 dark:border-slate-800 dark:bg-slate-950"
                    >
                      <div className="flex justify-between font-mono text-[10px] text-indigo-700 dark:text-indigo-300">
                        <span>{e.date}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updatePersonalState((prev) => ({
                              ...prev,
                              sanctuary: {
                                ...prev.sanctuary,
                                journal: prev.sanctuary.journal.filter(
                                  (x) => x.id !== e.id
                                ),
                              },
                            }))
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {e.line1 && <div>1. {e.line1}</div>}
                      {e.line2 && <div>2. {e.line2}</div>}
                      {e.line3 && <div>3. {e.line3}</div>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </details>

        <details className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between">
            <span>Relational Immunity Map (RIM)</span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </summary>
          <div className="border-t border-slate-200 p-5 space-y-3 text-xs dark:border-slate-800">
            {!authenticated ? (
              <button
                type="button"
                onClick={() => setPasscodeModalOpen(true)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-white"
              >
                Unlock to Edit Relational Immunity Map
              </button>
            ) : (
              <div className="grid gap-3">
                {[
                  ["goal", "1. Relational Commitment (How I want to be present)"],
                  ["instead", "2. Protective Behaviors I Do Instead"],
                  ["hidden", "3. Hidden Competing Commitment"],
                  ["bigAssumption", "4. Big Assumption Protecting Me From Hurt"],
                  ["test", "5. Safe-to-Fail Closeness Experiment"],
                ].map(([k, lbl]) => (
                  <div key={k}>
                    <label className="block font-mono text-[10px] text-slate-500 mb-1">
                      {lbl}
                    </label>
                    <input
                      value={rim[k] || ""}
                      onChange={(e) => patchRim(k, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </details>
      </section>
    </div>
  );
}
