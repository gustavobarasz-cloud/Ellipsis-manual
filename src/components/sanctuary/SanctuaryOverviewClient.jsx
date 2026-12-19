"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Feather, Lock, Trash2 } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { EssayBody } from "../dojo/EssayBody";
import { SANCTUARY_STAGES, SANCTUARY_PART_IDS } from "../../data/sanctuaryRebuild";
import { SANCTUARY_OVERVIEW } from "../../data/sanctuaryRebuild/overview";
import { useLocalSanctuaryJournal } from "./useLocalSanctuaryJournal";

const STAGE_OPTIONS = [
  "Stage 1 · Presence",
  "Stage 2 · From stranger to friend",
  "Stage 3 · The stress test",
  "Stage 4 · The confidant",
  "Not sure",
];

const EMPTY_DRAFT = { happened: "", stage: STAGE_OPTIONS[4], armor: "", next: "" };

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-950";

function JournalField({ label, children }) {
  return (
    <label className="block space-y-1">
      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">{label}</span>
      {children}
    </label>
  );
}

function EntryRow({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{label}</div>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">{value}</p>
    </div>
  );
}

function SanctuaryJournal() {
  const { authenticated, personalState, setPasscodeModalOpen } = useWorkstation();
  const { entries, addEntry, removeEntry } = useLocalSanctuaryJournal();
  const [draft, setDraft] = useState(EMPTY_DRAFT);

  const earlier = authenticated ? personalState?.sanctuary?.journal || [] : [];

  const save = (e) => {
    e.preventDefault();
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    if (!draft.happened.trim() && !draft.armor.trim() && !draft.next.trim()) return;
    addEntry(draft);
    setDraft(EMPTY_DRAFT);
  };

  return (
    <section
      id="journal"
      className="scroll-mt-16 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">The Sanctuary Journal</h2>

      {!authenticated ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Your journal stays on this device and opens with your passcode.
          </p>
          <button
            type="button"
            onClick={() => setPasscodeModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <Lock className="h-3 w-3" />
            Unlock
          </button>
        </div>
      ) : (
        <>
          <form onSubmit={save} className="space-y-3">
            <JournalField label="What happened between us">
              <textarea
                rows={3}
                value={draft.happened}
                onChange={(e) => setDraft({ ...draft, happened: e.target.value })}
                className={fieldClass}
              />
            </JournalField>
            <JournalField label="Which stage it touched">
              <select
                value={draft.stage}
                onChange={(e) => setDraft({ ...draft, stage: e.target.value })}
                className={fieldClass}
              >
                {STAGE_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </JournalField>
            <JournalField label="What armor showed up">
              <textarea
                rows={2}
                value={draft.armor}
                onChange={(e) => setDraft({ ...draft, armor: e.target.value })}
                className={fieldClass}
              />
            </JournalField>
            <JournalField label="What I did next">
              <textarea
                rows={2}
                value={draft.next}
                onChange={(e) => setDraft({ ...draft, next: e.target.value })}
                className={fieldClass}
              />
            </JournalField>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Save
            </button>
          </form>

          {entries.length > 0 && (
            <div className="space-y-3">
              {entries.map((e) => (
                <div
                  key={e.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">{e.date}</span>
                    <button
                      type="button"
                      onClick={() => removeEntry(e.id)}
                      aria-label="Delete entry"
                      className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <EntryRow label="What happened between us" value={e.happened} />
                  <EntryRow label="Which stage it touched" value={e.stage} />
                  <EntryRow label="What armor showed up" value={e.armor} />
                  <EntryRow label="What I did next" value={e.next} />
                </div>
              ))}
            </div>
          )}

          {earlier.length > 0 && (
            <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Earlier entries</div>
              {earlier.map((e) => (
                <div
                  key={e.id}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  <div className="font-mono text-[11px] text-slate-500">{e.date}</div>
                  {e.line1 && <p>{e.line1}</p>}
                  {e.line2 && <p>{e.line2}</p>}
                  {e.line3 && <p>{e.line3}</p>}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default function SanctuaryOverviewClient() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8 pb-16">
      {/* Header */}
      <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-white p-6 sm:p-8 space-y-4 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-slate-900">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          <Feather className="h-3.5 w-3.5" />
          Sanctuary
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          “{SANCTUARY_OVERVIEW.pocketQuestion}”
        </h1>
        <p className="text-base italic text-indigo-800 dark:text-indigo-200">{SANCTUARY_OVERVIEW.question}</p>
      </div>

      {/* Overview essay */}
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <ReadAloudSection
          id="sanctuary:overview"
          contentKey="sanctuary:overview"
          title={SANCTUARY_OVERVIEW.question}
          subtitle="Sanctuary · Overview"
          quiet
        >
          <EssayBody sections={SANCTUARY_OVERVIEW.sections} />
        </ReadAloudSection>
      </article>

      {/* Four stages */}
      <section className="space-y-4">
        <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">The four stages</div>
        <div className="grid gap-4 md:grid-cols-2">
          {SANCTUARY_STAGES.map((s) => (
            <Link
              key={s.id}
              href={`/sanctuary/${s.id}`}
              className="group rounded-2xl border border-indigo-200/80 bg-white p-6 flex flex-col justify-between gap-4 shadow-sm hover:border-indigo-400 transition dark:border-indigo-900/50 dark:bg-slate-900"
            >
              <div className="space-y-2.5">
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition dark:text-slate-100 dark:group-hover:text-indigo-300">
                  Stage {s.n} · {s.data.stage?.title}
                </h2>
                <p className="text-sm italic leading-relaxed text-indigo-800 dark:text-indigo-200">
                  {s.data.stage?.question}
                </p>
                <ul className="space-y-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {SANCTUARY_PART_IDS.map((p) => (
                    <li key={p}>{s.data.partLabels?.[p]}</li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-end border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">
                  Open Stage {s.n} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Before you begin */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Before you begin</h2>
        <ul className="space-y-2.5">
          {SANCTUARY_OVERVIEW.cautions.map((c) => (
            <li key={c.name} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">{c.name}.</strong> <RichInline text={c.md} />
            </li>
          ))}
        </ul>
      </section>

      <SanctuaryJournal />
    </div>
  );
}
