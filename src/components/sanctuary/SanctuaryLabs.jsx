"use client";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SANCTUARY_LABS } from "../../data/sanctuaryRebuild/labs";

// Calm choice labs: no score, no counter, no right or wrong colours.

function LabShell({ eyebrow = "Practice lab", title, intro, children }) {
  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-indigo-900/50 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          {eyebrow}
        </div>
        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">{title}</h4>
        {intro && <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

function ChoiceButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition ${
        active
          ? "border-indigo-400 bg-indigo-50 text-indigo-900 dark:border-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-100"
          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

function Stepper({ index, total, onPrev, onNext }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      <button
        type="button"
        onClick={onPrev}
        disabled={index === 0}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
      >
        <ArrowLeft className="h-3 w-3" />
        Previous
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={index >= total - 1}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
      >
        Next
        <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
}

function Reading({ label, children }) {
  return (
    <div className="space-y-0.5">
      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </div>
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{children}</p>
    </div>
  );
}

const CONVERSATION_TYPES = ["Practical", "Emotional", "Social"];

export function SanctuaryConversationLab() {
  const items = SANCTUARY_LABS.conversation;
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState({});
  const item = items[index];
  const pick = picks[index];

  return (
    <LabShell
      title="Which conversation is this?"
      intro="One moment at a time. Decide what kind of conversation the other person is in, then read what usually goes wrong and words that match it."
    >
      <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950">
        {item.lines.map((l, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {l}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {CONVERSATION_TYPES.map((t) => (
          <ChoiceButton key={t} active={pick === t} onClick={() => setPicks((p) => ({ ...p, [index]: t }))}>
            {t}
          </ChoiceButton>
        ))}
      </div>
      {pick && (
        <div className="space-y-3 border-l-2 border-indigo-400 pl-4 dark:border-indigo-500">
          <Reading label="What this moment asks for">{item.type}</Reading>
          <Reading label="What usually goes wrong">{item.shift}</Reading>
          <Reading label="Words that match it">{item.move}</Reading>
        </div>
      )}
      <Stepper
        index={index}
        total={items.length}
        onPrev={() => setIndex((i) => Math.max(0, i - 1))}
        onNext={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
      />
    </LabShell>
  );
}

const DISCLOSURE_READINGS = [
  { id: "open", label: "They opened the door" },
  { id: "steady", label: "They're holding steady" },
  { id: "light", label: "They're keeping it light" },
];

export function SanctuaryDisclosureLab() {
  const items = SANCTUARY_LABS.disclosure;
  const [picks, setPicks] = useState({});

  return (
    <LabShell
      title="Going first, then reading what comes back."
      intro="Each card is a small true thing you said and what came back. Choose how you read the reply, then see which reading fits and what to do next."
    >
      <div className="space-y-4">
        {items.map((it, i) => {
          const pick = picks[i];
          const fit = DISCLOSURE_READINGS.find((r) => r.id === it.reading);
          return (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{it.setting}</div>
              <Reading label="What you shared">{it.shared}</Reading>
              <Reading label="What came back">{it.reply}</Reading>
              <div className="flex flex-wrap gap-2">
                {DISCLOSURE_READINGS.map((r) => (
                  <ChoiceButton key={r.id} active={pick === r.id} onClick={() => setPicks((p) => ({ ...p, [i]: r.id }))}>
                    {r.label}
                  </ChoiceButton>
                ))}
              </div>
              {pick && (
                <div className="space-y-2 border-l-2 border-indigo-400 pl-4 dark:border-indigo-500">
                  <Reading label="The reading that fits">{fit?.label}</Reading>
                  <Reading label="What to do next">{it.move}</Reading>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </LabShell>
  );
}

export function SanctuaryRenovationLab() {
  const phases = SANCTUARY_LABS.renovation;
  const [picks, setPicks] = useState({});

  return (
    <LabShell
      title="Renovating an old friendship, phase by phase."
      intro="At each phase, choose what you would say and read what it does to the friendship. There is nothing to win here, only consequences to notice."
    >
      <div className="space-y-4">
        {phases.map((ph, i) => {
          const pick = picks[i];
          const chosen = pick != null ? ph.choices[pick] : null;
          return (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{ph.phase}</div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{ph.moment}</p>
              <div className="grid gap-2 md:grid-cols-3">
                {ph.choices.map((c, ci) => (
                  <ChoiceButton key={ci} active={pick === ci} onClick={() => setPicks((p) => ({ ...p, [i]: ci }))}>
                    <span className="block font-semibold">{c.label}</span>
                    <span className="mt-1 block font-normal leading-relaxed text-slate-600 dark:text-slate-300">{c.words}</span>
                  </ChoiceButton>
                ))}
              </div>
              {chosen && (
                <div className="space-y-2 border-l-2 border-indigo-400 pl-4 dark:border-indigo-500">
                  <Reading label="What came back">{chosen.reply}</Reading>
                  <Reading label="What it did to the friendship">{chosen.note}</Reading>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </LabShell>
  );
}

// Which lab sits in which stage and part.
export const SANCTUARY_PART_LABS = {
  S2: { P3: SanctuaryConversationLab, P4: SanctuaryDisclosureLab },
  S3: { P4: SanctuaryRenovationLab },
};
