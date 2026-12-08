"use client";
import React, { useMemo, useState } from "react";
import { Lock, RefreshCw } from "lucide-react";
import brownBeltData from "../../data/dojo/brownBelt.json";
import { useWorkstation } from "../../context/WorkstationContext";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import {
  FaceWeightAndAskTreeWidget,
  VoicePitchCheckWidget,
} from "./PartPracticeWidgets";

function SaveLockBanner({ onUnlock }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      <span>
        Read-Only Preview: Interactive drills are open; unlock with your passcode to save
        personal scripts and notes.
      </span>
      <button
        type="button"
        onClick={onUnlock}
        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
      >
        <Lock className="h-3 w-3" />
        Unlock to Save
      </button>
    </div>
  );
}

export function BrownDialectDesk({ focusWeekId = null }) {
  const dialects = brownBeltData.dialects || [];
  const examples = brownBeltData.dialectExamples || {};
  const availableWeeks =
    focusWeekId && examples[focusWeekId] ? [focusWeekId] : ["Br1", "Br2", "Br5", "Br6"];
  const [selectedDialect, setSelectedDialect] = useState(dialects[0]?.[0] || "us_office");

  const currentLabel =
    dialects.find(([id]) => id === selectedDialect)?.[1] || "Office US";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Four-Dialect Calibration Desk
          </div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {currentLabel}
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {dialects.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedDialect(id)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                selectedDialect === id
                  ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {availableWeeks.map((wkId) => {
          const entry = examples[wkId]?.[selectedDialect];
          if (!entry) return null;
          const entries = Object.entries(entry).filter(([k]) => k !== "note");
          return (
            <div key={wkId} className="space-y-2.5">
              {availableWeeks.length > 1 && (
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  {wkId} Scripts
                </div>
              )}
              {entry.note && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                  {entry.note}
                </div>
              )}
              <div className="grid gap-2 sm:grid-cols-2 text-xs">
                {entries.map(([k, val]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300 mb-1">
                      {k}
                    </div>
                    <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichInline text={val} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// DISCRETE PART-AWARE BROWN BELT LAB WIDGETS
// ----------------------------------------------------------------------------
function BrownBr1LinterLab() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const [previewAsk, setPreviewAsk] = useState(
    "I'm so sorry to bother you, I know Q3 is packed, maybe could we possibly push this review to Thursday if that works?"
  );

  const askText = authenticated
    ? personalState?.brownBelt?.askLinterText ?? previewAsk
    : previewAsk;

  const askAudit = useMemo(() => {
    const softeners = askText.match(
      /\b(sorry|bother|just|maybe|possibly|if that works|kind of|sort of|a little)\b/gi
    );
    const hasCoreVerb = /\b(move|push|send|approve|schedule|drop|cut|align|meet|review)\b/i.test(
      askText
    );
    const score = Math.max(
      10,
      Math.min(100, 100 - (softeners?.length || 0) * 14 - (hasCoreVerb ? 0 : 25))
    );
    return {
      softeners: softeners || [],
      hasCoreVerb,
      score,
    };
  }, [askText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Br1 Part 3 Practice · Face-Wrap &amp; Hedge Linter
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Keep the Proposal Intact Inside a Calibrated Autonomy Wrap
          </h3>
        </div>
        <span
          className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold tabular-nums ${
            askAudit.score >= 82
              ? "border-teal-200 bg-teal-50 text-teal-800"
              : askAudit.score >= 55
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          Clarity Score: {askAudit.score}/100
        </span>
      </div>

      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <textarea
        rows={4}
        value={askText}
        onChange={(e) => {
          const v = e.target.value;
          if (authenticated) {
            updatePersonalState((prev) => ({
              ...prev,
              brownBelt: { ...prev.brownBelt, askLinterText: v },
            }));
          } else {
            setPreviewAsk(v);
          }
        }}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-950"
      />

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="font-mono text-[10px] uppercase text-slate-500 mb-1">
            O&apos;Barr / Face Audit
          </div>
          {askAudit.softeners.length === 0 ? (
            <div className="text-teal-700 font-medium dark:text-teal-300">
              ✓ Zero powerless apologies or ask-swallowing hedges detected.
            </div>
          ) : (
            <div className="text-rose-700 dark:text-rose-300">
              Detected wrap bloat: {askAudit.softeners.join(", ")}
            </div>
          )}
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="font-mono text-[10px] uppercase text-slate-500 mb-1">
            Concrete Action Verb Check
          </div>
          <div
            className={
              askAudit.hasCoreVerb
                ? "text-teal-700 font-medium dark:text-teal-300"
                : "text-amber-700 dark:text-amber-300"
            }
          >
            {askAudit.hasCoreVerb
              ? "✓ Core action verb survived the politeness wrap."
              : "⚠ Add one explicit action verb + deadline (e.g., 'move review to Thursday')."}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrownBr2TwoTrackLab() {
  const scenarios = brownBeltData.labs?.br2Scenarios || [];
  const [br2Idx, setBr2Idx] = useState(0);
  const [br2Picked, setBr2Picked] = useState(null);
  const cur = scenarios[br2Idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Br2 Part 1 Practice · Two-Track Message vs. Metamessage Simulator
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Accept the Surface Message, Break the Covert Battle Frame
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Scenario {br2Idx + 1} / {scenarios.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 space-y-2 dark:border-blue-900 dark:bg-blue-950/40">
            <div className="font-mono text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300">
              {cur.type}
            </div>
            <p className="text-sm text-slate-900 dark:text-slate-100">{cur.turn}</p>
          </div>

          <div className="space-y-2">
            {(cur.choices || []).map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setBr2Picked(c)}
                className={`block w-full rounded-xl border p-3.5 text-left text-xs transition ${
                  br2Picked === c
                    ? c.ok
                      ? "border-teal-400 bg-teal-50/80 dark:border-teal-700 dark:bg-teal-950/50"
                      : "border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/50"
                    : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950"
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase text-slate-500 mb-0.5">
                  {c.lbl}
                </div>
                <div className="text-slate-800 dark:text-slate-200">{c.txt}</div>
              </button>
            ))}
          </div>

          {br2Picked && (
            <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div
                className={`font-semibold ${
                  br2Picked.ok ? "text-teal-700 dark:text-teal-300" : "text-rose-700 dark:text-rose-300"
                }`}
              >
                {br2Picked.fb}
              </div>
              <div className="grid gap-2 pt-2 border-t border-slate-200 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <span className="font-mono text-[10px] uppercase text-slate-500 block">
                    Track 1 · Literal Message
                  </span>
                  {cur.msg}
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-rose-600 block">
                    Track 2 · Hidden Metamessage
                  </span>
                  {cur.meta}
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setBr2Idx((i) => (i + 1) % Math.max(1, scenarios.length));
              setBr2Picked(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Next Scenario
          </button>
        </div>
      )}
    </div>
  );
}

function BrownBr3KeywordsLab() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const words = brownBeltData.labs?.br3Words || [];
  const [br3LocalNotes, setBr3LocalNotes] = useState({});

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Br3 Part 2 Practice · Wierzbicka Cultural Keywords &amp; Translation Strip
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          How One Word Carries Different Weights Across US, Rioplatense &amp; Spain
        </h3>
      </div>

      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="space-y-4">
        {words.map((w, idx) => {
          const personalVal = authenticated
            ? personalState?.brownBelt?.br3WordNotes?.[w.word] || ""
            : br3LocalNotes[w.word] || "";
          return (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 text-xs dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                Keyword: “{w.word}”
              </div>
              <div className="grid gap-2 md:grid-cols-3">
                <div className="rounded-lg border border-blue-200 bg-white p-2.5 dark:border-blue-900 dark:bg-slate-900">
                  <div className="font-mono text-[10px] font-bold text-blue-700 mb-1">
                    Office US
                  </div>
                  {w.us}
                </div>
                <div className="rounded-lg border border-indigo-200 bg-white p-2.5 dark:border-indigo-900 dark:bg-slate-900">
                  <div className="font-mono text-[10px] font-bold text-indigo-700 mb-1">
                    Rioplatense
                  </div>
                  {w.rio}
                </div>
                <div className="rounded-lg border border-amber-200 bg-white p-2.5 dark:border-amber-900 dark:bg-slate-900">
                  <div className="font-mono text-[10px] font-bold text-amber-700 mb-1">
                    España
                  </div>
                  {w.es}
                </div>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                <strong>Misfire Alert:</strong> {w.misfire}
              </div>
              <input
                value={personalVal}
                onChange={(e) => {
                  const val = e.target.value;
                  if (authenticated) {
                    updatePersonalState((prev) => ({
                      ...prev,
                      brownBelt: {
                        ...prev.brownBelt,
                        br3WordNotes: { ...prev.brownBelt.br3WordNotes, [w.word]: val },
                      },
                    }));
                  } else {
                    setBr3LocalNotes((prev) => ({ ...prev, [w.word]: val }));
                  }
                }}
                placeholder={`Your bilingual register note for "${w.word}"...`}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BrownBr4CompressorLab() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const [br4LocalPlan, setBr4LocalPlan] = useState("");
  const planVal = authenticated ? personalState?.brownBelt?.br4Plan || "" : br4LocalPlan;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Br4 Part 1 Practice · Torbert 45-Second 4-Part Compressor &amp; 5-Rung Reveal
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Frame → Advocate → Illustrate → Inquire (Under 45 Seconds)
        </h3>
      </div>

      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="grid gap-3 sm:grid-cols-4 text-xs">
        {[
          ["1. Framing", "State purpose & shared stake in 1 sentence."],
          ["2. Advocating", "Put your clear position/ask directly on the table."],
          ["3. Illustrating", "Give one concrete observation or metric backing it."],
          ["4. Inquiring", "Invite test: 'How does that square with your read?'"],
        ].map(([t, d]) => (
          <div
            key={t}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="font-mono font-bold text-blue-700 dark:text-blue-300 mb-1">
              {t}
            </div>
            <p className="text-slate-600 dark:text-slate-300">{d}</p>
          </div>
        ))}
      </div>

      <textarea
        rows={5}
        value={planVal}
        onChange={(e) => {
          const v = e.target.value;
          if (authenticated) {
            updatePersonalState((prev) => ({
              ...prev,
              brownBelt: { ...prev.brownBelt, br4Plan: v },
            }));
          } else {
            setBr4LocalPlan(v);
          }
        }}
        placeholder="Draft your 45-second 4-part executive pitch OR map your 5-rung graduated reveal ladder here..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950"
      />
    </div>
  );
}

function BrownBr5QuestionLab() {
  const items = brownBeltData.labs?.br5QDrill || [];
  const [br5Idx, setBr5Idx] = useState(0);
  const [br5ShowWhy, setBr5ShowWhy] = useState(true);
  const cur = items[br5Idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Br5 Part 2 Practice · Calibrated “Why → What/How” Question Reframer
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Replace Threatening ‘Why’ Questions With Collaborative Steering
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Pair {br5Idx + 1} / {items.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-sm text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100">
            <div className="font-mono text-[10px] uppercase text-rose-600 mb-1">
              Defensive / Accusatory Question
            </div>
            {cur.bad}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setBr5ShowWhy((s) => !s)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              {br5ShowWhy ? "Hide Reframe" : "Reveal Voss What/How Reframe"}
            </button>
            <button
              type="button"
              onClick={() => {
                setBr5Idx((i) => (i + 1) % Math.max(1, items.length));
                setBr5ShowWhy(true);
              }}
              className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Next Question Pair
            </button>
          </div>

          {br5ShowWhy && (
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-xs space-y-2 dark:border-teal-900 dark:bg-teal-950/40">
              <div className="font-mono text-[10px] uppercase font-bold text-teal-700 dark:text-teal-300">
                Calibrated What/How Question
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {cur.good}
              </p>
              <p className="text-slate-600 dark:text-slate-300">{cur.why}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BrownBr6RepairLab() {
  const phases = brownBeltData.labs?.br6RenoSim || [];
  const [br6Idx, setBr6Idx] = useState(0);
  const [br6Picked, setBr6Picked] = useState(null);
  const cur = phases[br6Idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Br6 Part 3 Practice · 4-Phase Rupture &amp; Renovation Simulator
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Step Out of Your Edited Self With Clean Ownership &amp; Consent
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Stage {br6Idx + 1} / {phases.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-1 dark:border-indigo-900 dark:bg-indigo-950/40">
            <div className="font-mono text-[10px] uppercase font-bold text-indigo-700 dark:text-indigo-300">
              {cur.phase}
            </div>
            <p className="text-sm text-slate-900 dark:text-slate-100">{cur.prompt}</p>
          </div>

          <div className="space-y-2">
            {(cur.choices || []).map((c, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setBr6Picked(c)}
                className={`block w-full rounded-xl border p-3.5 text-left text-xs transition ${
                  br6Picked === c
                    ? c.sig === "Green"
                      ? "border-teal-400 bg-teal-50/80 dark:border-teal-700 dark:bg-teal-950/50"
                      : c.sig === "Yellow"
                      ? "border-amber-400 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/50"
                      : "border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/50"
                    : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950"
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase text-slate-500 mb-0.5">
                  {c.lbl}
                </div>
                <div className="text-slate-800 dark:text-slate-200">{c.txt}</div>
              </button>
            ))}
          </div>

          {br6Picked && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-2 dark:border-slate-800 dark:bg-slate-950">
              <div className="font-mono text-[10px] font-bold uppercase text-slate-500">
                Signal: {br6Picked.sig} Light Response
              </div>
              <div className="italic text-slate-800 dark:text-slate-200">
                <strong>Counterpart Reply:</strong> {br6Picked.reply}
              </div>
              <div className="font-medium text-teal-800 dark:text-teal-300">
                {br6Picked.note}
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setBr6Idx((i) => (i + 1) % Math.max(1, phases.length));
              setBr6Picked(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Next Renovation Phase
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PART-AWARE BROWN BELT PRACTICE ROUTER
// ============================================================================
export function getBrownPracticeSummary(weekId, partId) {
  const map = {
    Br1: {
      P1: "Br1 Dialect Calibration Desk · 9 Rungs",
      P2: "Face-Weight Calculator (D+P+R) · Brown Ask Tree · 9 Rungs",
      P3: "Face-Wrap & Hedge Linter · 9 Rungs",
    },
    Br2: {
      P1: "Two-Track Message vs. Metamessage Simulator · 9 Rungs",
      P2: "Br2 Dialect Calibration Desk · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    Br3: {
      P1: "9 Rungs · Field Notes",
      P2: "Wierzbicka Cultural Keywords & Bilingual Strip · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    Br4: {
      P1: "45s 4-Part Speech Compressor · Voice / Pitch Check · 9 Rungs",
      P2: "9 Rungs · Field Notes",
      P3: "9 Rungs · Field Notes",
    },
    Br5: {
      P1: "Br5 Dialect Calibration Desk · 9 Rungs",
      P2: "Calibrated Why → What/How Reframer · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    Br6: {
      P1: "Br6 Dialect Calibration Desk · 9 Rungs",
      P2: "9 Rungs · Field Notes",
      P3: "4-Phase Rupture & Renovation Simulator · 9 Rungs",
    },
  };
  return map[weekId]?.[partId] || "9-Rung Contemplation · Field Notes";
}

export function BrownBeltPartPractice({ weekId, partId }) {
  if (weekId === "Br1") {
    if (partId === "P1") return <BrownDialectDesk focusWeekId="Br1" />;
    if (partId === "P2") return <FaceWeightAndAskTreeWidget />;
    if (partId === "P3") return <BrownBr1LinterLab />;
  }
  if (weekId === "Br2") {
    if (partId === "P1") return <BrownBr2TwoTrackLab />;
    if (partId === "P2") return <BrownDialectDesk focusWeekId="Br2" />;
  }
  if (weekId === "Br3" && partId === "P2") {
    return <BrownBr3KeywordsLab />;
  }
  if (weekId === "Br4" && partId === "P1") {
    return (
      <div className="space-y-5">
        <BrownBr4CompressorLab />
        <VoicePitchCheckWidget
          title="45-Second 4-Part Speech Check"
          prompt="Record yourself delivering Framing → Advocating → Illustrating → Inquiring aloud. Keep total runtime under 45 seconds without rushing your downward period cadence."
          targetSeconds={45}
        />
      </div>
    );
  }
  if (weekId === "Br5") {
    if (partId === "P1") return <BrownDialectDesk focusWeekId="Br5" />;
    if (partId === "P2") return <BrownBr5QuestionLab />;
  }
  if (weekId === "Br6") {
    if (partId === "P1") return <BrownDialectDesk focusWeekId="Br6" />;
    if (partId === "P3") return <BrownBr6RepairLab />;
  }
  return null;
}

// Legacy wrapper
export function BrownBeltThursdayLab({ weekId }) {
  if (weekId === "Br1") {
    return (
      <div className="space-y-5">
        <FaceWeightAndAskTreeWidget />
        <BrownBr1LinterLab />
        <BrownDialectDesk focusWeekId="Br1" />
      </div>
    );
  }
  if (weekId === "Br2") return <BrownBr2TwoTrackLab />;
  if (weekId === "Br3") return <BrownBr3KeywordsLab />;
  if (weekId === "Br4") return <BrownBr4CompressorLab />;
  if (weekId === "Br5") return <BrownBr5QuestionLab />;
  if (weekId === "Br6") return <BrownBr6RepairLab />;
  return null;
}

// ============================================================================
// MODULE DELIVERABLE & FIELD ASSIGNMENTS WORKSHOP (Apply & Synthesis)
// ============================================================================
export function BrownBeltFridayWorkshop({ weekId }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const wk = (brownBeltData.weeks || []).find((w) => w.id === weekId);
  if (!wk) return null;
  const deliv = wk.deliverable || {};
  const noteKey = `brown:${weekId}:deliverable`;
  const noteVal = personalState?.partNotes?.[noteKey] || "";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
          {weekId} Module Deliverable &amp; Field Assignments
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          {deliv.name || wk.deliv}
        </h3>
      </div>

      {deliv.md && (
        <div className="rounded-xl border-l-4 border border-teal-200 border-l-teal-600 bg-teal-50/60 p-4 text-xs leading-relaxed text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
          <RichInline text={deliv.md} />
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-3 text-xs">
        {wk.drill && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="font-mono text-[10px] font-bold uppercase text-slate-500 mb-1">
              Daily Translation Drill
            </div>
            <RichInline text={wk.drill} />
          </div>
        )}
        {wk.office && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
            <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
              Office Dojo Assignment
            </div>
            <RichInline text={wk.office} />
          </div>
        )}
        {wk.personal && (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
            <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
              Personal Dojo Assignment
            </div>
            <RichInline text={wk.personal} />
          </div>
        )}
      </div>

      {Array.isArray(wk.teaching) && wk.teaching.length > 0 && (
        <details className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950">
          <summary className="cursor-pointer font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
            Canonical Concept Steps &amp; Evidence
          </summary>
          <div className="mt-3">
            <OrigBlockRenderer blocks={wk.teaching} />
          </div>
        </details>
      )}

      <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
        <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Personal {weekId} Deliverable Log
        </label>
        {!authenticated ? (
          <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />
        ) : (
          <textarea
            rows={4}
            value={noteVal}
            onChange={(e) =>
              updatePersonalState((prev) => ({
                ...prev,
                partNotes: { ...prev.partNotes, [noteKey]: e.target.value },
              }))
            }
            placeholder={`Write your ${weekId} bilingual asks, transcript audits, or repair log...`}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
          />
        )}
      </div>
    </div>
  );
}
