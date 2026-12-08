"use client";
import React, { useEffect, useState } from "react";
import { Lock, RefreshCw, Timer } from "lucide-react";
import blueBeltData from "../../data/dojo/blueBelt.json";
import { useWorkstation } from "../../context/WorkstationContext";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";

function SaveLockBanner({ onUnlock }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      <span>
        Read-Only Preview: Try every drill interactively, and unlock with your passcode to
        save personal notes and drafts.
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

export function BlueDialectSwitcher() {
  const dialects = blueBeltData.dialects || {};
  const keys = Object.keys(dialects);
  const [selected, setSelected] = useState(keys[0] || "office_us");
  const d = dialects[selected] || dialects[keys[0]];
  if (!d) return null;

  const rows = [
    ["Conversation / Meta Q", d.metaQ],
    ["B2 Check-Back Line", d.checkBack],
    ["B5 Boundary Line", d.boundary],
    ["B5 Accusation Audit", d.audit],
    ["B3 Interest / Need Q", d.interestQ],
    ["B4 Looping Check", d.loop],
    ["B6 Warmth Ping", d.ping],
    ["B6 Invite Line", d.invite],
  ].filter(([, val]) => Boolean(val));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Bilingual &amp; Register Calibration Desk
          </div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {d.label}
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                selected === k
                  ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {dialects[k].label}
            </button>
          ))}
        </div>
      </div>

      {d.note && (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          {d.note}
        </p>
      )}

      <div className="grid gap-2 sm:grid-cols-2 text-xs">
        {rows.map(([lbl, val]) => (
          <div
            key={lbl}
            className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300 mb-1">
              {lbl}
            </div>
            <div className="text-slate-700 dark:text-slate-300 leading-relaxed">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// DISCRETE PART-AWARE BLUE BELT LAB WIDGETS
// ----------------------------------------------------------------------------
function BlueB1ClusterLab() {
  const items = blueBeltData.labs?.B1_clusters || [];
  const [b1Idx, setB1Idx] = useState(0);
  const [b1Pick, setB1Pick] = useState(null);
  const [b1Score, setB1Score] = useState({ right: 0, total: 0 });
  const cur = items[b1Idx];
  const options = ["Baseline / Noise", "Stress Cluster"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B1 Part 1 Practice · Baseline / Habit vs. Stimulus Cluster Classifier
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Stop Mind-Reading Habits and Room Temperature
          </h3>
        </div>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          Score: {b1Score.right} / {b1Score.total}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-slate-100">
            <div className="font-mono text-[10px] uppercase text-blue-700 mb-1 dark:text-blue-300">
              Observation #{b1Idx + 1} of {items.length}
            </div>
            {cur.cue}
          </div>

          <div className="flex flex-wrap gap-2">
            {options.map((opt) => {
              const isCorrect = cur.ans.toLowerCase().includes("baseline")
                ? opt === "Baseline / Noise"
                : opt !== "Baseline / Noise";
              const chosen = b1Pick === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setB1Pick(opt);
                    setB1Score((s) => ({
                      right: s.right + (isCorrect ? 1 : 0),
                      total: s.total + 1,
                    }));
                  }}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    chosen
                      ? isCorrect
                        ? "border-teal-400 bg-teal-50 text-teal-800"
                        : "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setB1Idx((i) => (i + 1) % Math.max(1, items.length));
                setB1Pick(null);
              }}
              className="ml-auto inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Next Observation
            </button>
          </div>

          {b1Pick && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950">
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                Canonical Verdict: {cur.ans}
              </div>
              <p className="text-slate-600 dark:text-slate-300">{cur.why}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BlueB2CurrencyLab() {
  const drills = blueBeltData.labs?.B2_drills || [];
  const [b2Idx, setB2Idx] = useState(0);
  const [b2Pick, setB2Pick] = useState(null);
  const [b2Reveal, setB2Reveal] = useState(false);
  const cur = drills[b2Idx];
  const currencies = ["Advantage", "Accuracy", "Safety / Belonging"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B2 Part 2 Practice · Currency Reader &amp; Neutral Check-Back Drill
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Spot What They Are Scanning For Right Now
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Card {b2Idx + 1} / {drills.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-slate-100">
            {cur.quote}
          </div>

          <div className="flex flex-wrap gap-2">
            {currencies.map((c) => {
              const ok = c.toLowerCase().includes(cur.curr.toLowerCase());
              const picked = b2Pick === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setB2Pick(c);
                    setB2Reveal(true);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    picked
                      ? ok
                        ? "border-teal-400 bg-teal-50 text-teal-800"
                        : "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  {c}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setB2Idx((i) => (i + 1) % Math.max(1, drills.length));
                setB2Pick(null);
                setB2Reveal(false);
              }}
              className="ml-auto rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Next Quote
            </button>
          </div>

          {b2Reveal && (
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 dark:border-teal-900 dark:bg-teal-950/40">
                <div className="font-mono text-[10px] font-bold uppercase text-teal-700 mb-1">
                  Calibrated Currency ({cur.curr}) + Check-Back
                </div>
                <p className="text-slate-700 dark:text-slate-200">{cur.cb}</p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-900 dark:bg-rose-950/40">
                <div className="font-mono text-[10px] font-bold uppercase text-rose-700 mb-1">
                  Common Typing Trap
                </div>
                <p className="text-rose-900 dark:text-rose-200">{cur.trap}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BlueB3NeedsMatrix() {
  const hiddenNeeds = blueBeltData.hiddenNeeds || [];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900">
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
        B3 Part 1 Reference · 11 Submerged Needs (Fisher/Shapiro &amp; Hughes)
      </div>
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-xs">
        {hiddenNeeds.map((hn) => (
          <div
            key={hn.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between">
              <strong className="text-slate-900 dark:text-slate-100">{hn.name}</strong>
              <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400">
                {hn.src}
              </span>
            </div>
            <div className="mt-1 text-slate-600 dark:text-slate-400">{hn.fear}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlueB3NeedDecoderLab() {
  const drills = blueBeltData.labs?.B3_drills || [];
  const [b3Idx, setB3Idx] = useState(0);
  const [b3Pick, setB3Pick] = useState(null);
  const cur = drills[b3Idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B3 Part 2 Practice · Position-to-Hidden-Need Decoder
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Answer the Need Beneath the Hardline Position
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Case {b3Idx + 1} / {drills.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 text-sm text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100">
            <div className="font-mono text-[10px] uppercase text-rose-600 mb-1">
              Surface Position Statement
            </div>
            {cur.pos}
          </div>

          <div className="flex flex-wrap gap-2">
            {(cur.needOpts || []).map((opt) => {
              const ok = opt === cur.need;
              const picked = b3Pick === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setB3Pick(opt)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    picked
                      ? ok
                        ? "border-teal-400 bg-teal-50 text-teal-800"
                        : "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setB3Idx((i) => (i + 1) % Math.max(1, drills.length));
                setB3Pick(null);
              }}
              className="ml-auto rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Next Position
            </button>
          </div>

          {b3Pick && (
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-900 dark:bg-teal-950/40">
                <div className="font-mono text-[10px] font-bold uppercase text-teal-700 mb-1">
                  Clean Need Answer ({cur.need})
                </div>
                <p className="text-slate-700 dark:text-slate-200">{cur.good}</p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 dark:border-rose-900 dark:bg-rose-950/40">
                <div className="font-mono text-[10px] font-bold uppercase text-rose-700 mb-1">
                  Surface Position Clash (Trap)
                </div>
                <p className="text-rose-900 dark:text-rose-200">{cur.bad}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BlueB4ConversationLab() {
  const drills = blueBeltData.labs?.B4_drills || [];
  const [b4Idx, setB4Idx] = useState(0);
  const [b4Pick, setB4Pick] = useState(null);
  const cur = drills[b4Idx];
  const types = ["Practical", "Emotional", "Social"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B4 Part 1 Practice · Which Conversation Is This? (Fixer Trap Detector)
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Match Practical, Emotional, or Social First
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Turn {b4Idx + 1} / {drills.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-slate-100">
            {cur.lines}
          </div>

          <div className="flex flex-wrap gap-2">
            {types.map((t) => {
              const ok = t.toLowerCase() === cur.type.toLowerCase();
              const picked = b4Pick === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setB4Pick(t)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    picked
                      ? ok
                        ? "border-teal-400 bg-teal-50 text-teal-800"
                        : "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  {t} Conversation
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setB4Idx((i) => (i + 1) % Math.max(1, drills.length));
                setB4Pick(null);
              }}
              className="ml-auto rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Next Turn
            </button>
          </div>

          {b4Pick && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-2 dark:border-slate-800 dark:bg-slate-950">
              <div className="font-mono font-bold text-rose-700 dark:text-rose-300">
                Why It Clashed: {cur.shift}
              </div>
              <div className="font-semibold text-teal-800 dark:text-teal-300">
                Clean Matching Move ({cur.type}): {cur.move}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BlueB5LabelLab() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const prompts = blueBeltData.labs?.B5_prompts || [];
  const [b5Idx, setB5Idx] = useState(0);
  const [b5LocalDraft, setB5LocalDraft] = useState("");
  const [labelSeconds, setLabelSeconds] = useState(0);
  const [labelTimerActive, setLabelTimerActive] = useState(false);

  useEffect(() => {
    if (!labelTimerActive) return;
    const id = setInterval(() => {
      setLabelSeconds((s) => {
        if (s <= 1) {
          setLabelTimerActive(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [labelTimerActive]);

  const currentQuote = prompts[b5Idx] || "";
  const savedDraft = authenticated
    ? personalState?.blueBelt?.b5Drafts?.[b5Idx] ?? ""
    : b5LocalDraft;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B5 Part 1 Practice · Voss Label + Empathy Boundary Drill
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Name What Is Under the Surface Without Yielding Your Line
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setLabelSeconds(60);
            setLabelTimerActive(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
        >
          <Timer className="h-3.5 w-3.5" />
          {labelTimerActive ? `${labelSeconds}s Label-Only Timer` : "Start 60s Label Drill"}
        </button>
      </div>

      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="flex flex-wrap gap-1.5">
        {prompts.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setB5Idx(i)}
            className={`rounded-lg border px-3 py-1 font-mono text-xs ${
              b5Idx === i
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            }`}
          >
            Prompt #{i + 1}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-sm text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100">
        {currentQuote}
      </div>

      <div className="space-y-2">
        <label className="block font-mono text-[10px] uppercase text-slate-500">
          Your Voss Label (“It seems like / It sounds like…”) + Clean Boundary
        </label>
        <textarea
          rows={3}
          value={savedDraft}
          onChange={(e) => {
            const v = e.target.value;
            if (authenticated) {
              updatePersonalState((prev) => ({
                ...prev,
                blueBelt: {
                  ...prev.blueBelt,
                  b5Drafts: { ...prev.blueBelt.b5Drafts, [b5Idx]: v },
                },
              }));
            } else {
              setB5LocalDraft(v);
            }
          }}
          placeholder="Example: 'It sounds like getting locked out of Q3 forecast changes feels frustrating. I'm glad to share visibility by Thursday—yet we still keep Wednesday's cutoff intact.'"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
        />
      </div>
    </div>
  );
}

function BlueB6TrafficLightLab() {
  const drills = blueBeltData.labs?.B6_drills || [];
  const [b6Idx, setB6Idx] = useState(0);
  const [b6Pick, setB6Pick] = useState(null);
  const cur = drills[b6Idx];
  const lights = ["Green", "Yellow", "Red"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            B6 Part 3 Practice · Initiation Traffic-Light Reader
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Go First Warmly, Then Read Green / Yellow / Red
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Ping {b6Idx + 1} / {drills.length}
        </span>
      </div>

      {cur && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950">
            <div className="font-mono text-[10px] uppercase font-bold text-blue-700 dark:text-blue-300">
              {cur.setting}
            </div>
            <div>
              <strong>Your Ping:</strong> {cur.ping}
            </div>
            <div>
              <strong>Their Reply:</strong> {cur.reply}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {lights.map((l) => {
              const ok = cur.light.toLowerCase().includes(l.toLowerCase());
              const picked = b6Pick === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => setB6Pick(l)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    picked
                      ? ok
                        ? "border-teal-400 bg-teal-50 text-teal-800"
                        : "border-rose-400 bg-rose-50 text-rose-700"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  }`}
                >
                  {l} Light
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setB6Idx((i) => (i + 1) % Math.max(1, drills.length));
                setB6Pick(null);
              }}
              className="ml-auto rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Next Ping
            </button>
          </div>

          {b6Pick && (
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 text-xs space-y-1 dark:border-teal-900 dark:bg-teal-950/40">
              <div className="font-mono font-bold text-teal-800 dark:text-teal-300">
                Signal: {cur.light}
              </div>
              <p className="text-slate-700 dark:text-slate-200">
                <strong>Next Move:</strong> {cur.move}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PART-AWARE BLUE BELT PRACTICE ROUTER
// ============================================================================
export function getBluePracticeSummary(weekId, partId) {
  const map = {
    B1: {
      P1: "Baseline vs. Stress Cluster Classifier · 9 Rungs",
      P2: "9 Rungs · Field Notes",
      P3: "Bilingual Dialect Calibration Desk · 9 Rungs",
    },
    B2: {
      P1: "9 Rungs · Field Notes",
      P2: "Currency Reader & Check-Back Drill · 9 Rungs",
      P3: "Bilingual Dialect Calibration Desk · 9 Rungs",
    },
    B3: {
      P1: "11 Submerged Needs Matrix · 9 Rungs",
      P2: "Position-to-Hidden-Need Decoder · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    B4: {
      P1: "Fixer Trap Detector · 9 Rungs",
      P2: "9 Rungs · Field Notes",
      P3: "Bilingual Dialect Calibration Desk · 9 Rungs",
    },
    B5: {
      P1: "Voss Label + 60s Timer Drill · 9 Rungs",
      P2: "Bilingual Dialect Calibration Desk · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    B6: {
      P1: "9 Rungs · Field Notes",
      P2: "Bilingual Dialect Calibration Desk · 9 Rungs",
      P3: "Initiation Traffic-Light Reader · 9 Rungs",
    },
  };
  return map[weekId]?.[partId] || "9-Rung Contemplation · Field Notes";
}

export function BlueBeltPartPractice({ weekId, partId }) {
  if (weekId === "B1") {
    if (partId === "P1") return <BlueB1ClusterLab />;
    if (partId === "P3") return <BlueDialectSwitcher />;
  }
  if (weekId === "B2") {
    if (partId === "P2") return <BlueB2CurrencyLab />;
    if (partId === "P3") return <BlueDialectSwitcher />;
  }
  if (weekId === "B3") {
    if (partId === "P1") return <BlueB3NeedsMatrix />;
    if (partId === "P2") return <BlueB3NeedDecoderLab />;
  }
  if (weekId === "B4") {
    if (partId === "P1") return <BlueB4ConversationLab />;
    if (partId === "P3") return <BlueDialectSwitcher />;
  }
  if (weekId === "B5") {
    if (partId === "P1") return <BlueB5LabelLab />;
    if (partId === "P2") return <BlueDialectSwitcher />;
  }
  if (weekId === "B6") {
    if (partId === "P2") return <BlueDialectSwitcher />;
    if (partId === "P3") return <BlueB6TrafficLightLab />;
  }
  return null;
}

// Legacy wrapper
export function BlueBeltThursdayLab({ weekId }) {
  if (weekId === "B1") return <BlueB1ClusterLab />;
  if (weekId === "B2") return <BlueB2CurrencyLab />;
  if (weekId === "B3") {
    return (
      <div className="space-y-5">
        <BlueB3NeedDecoderLab />
        <BlueB3NeedsMatrix />
      </div>
    );
  }
  if (weekId === "B4") return <BlueB4ConversationLab />;
  if (weekId === "B5") return <BlueB5LabelLab />;
  if (weekId === "B6") return <BlueB6TrafficLightLab />;
  return null;
}

// ============================================================================
// MODULE DELIVERABLE & FIELD ASSIGNMENTS WORKSHOP (Apply & Synthesis)
// ============================================================================
export function BlueBeltFridayWorkshop({ weekId }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const wk = (blueBeltData.weeks || []).find((w) => w.id === weekId);
  if (!wk) return null;
  const orig = wk.orig || {};
  const deliv = orig.deliverable || {};
  const noteKey = `blue:${weekId}:deliverable`;
  const noteVal = personalState?.partNotes?.[noteKey] || "";

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            {weekId} Module Deliverable &amp; Field Assignments
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {deliv.name || wk.title}
          </h3>
        </div>

        {deliv.md && (
          <div className="rounded-xl border-l-4 border border-teal-200 border-l-teal-600 bg-teal-50/60 p-4 text-xs leading-relaxed text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
            <RichInline text={deliv.md} />
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-3 text-xs">
          {orig.drill && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="font-mono text-[10px] font-bold uppercase text-slate-500 mb-1">
                Daily Practice Drill
              </div>
              <RichInline text={orig.drill} />
            </div>
          )}
          {orig.office && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
                Office Dojo Assignment
              </div>
              <RichInline text={orig.office} />
            </div>
          )}
          {orig.personal && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                Personal Dojo Assignment
              </div>
              <RichInline text={orig.personal} />
            </div>
          )}
        </div>

        {Array.isArray(orig.teaching) && orig.teaching.length > 0 && (
          <details className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950">
            <summary className="cursor-pointer font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
              Canonical Teaching Reference Notes
            </summary>
            <div className="mt-3">
              <OrigBlockRenderer blocks={orig.teaching} />
            </div>
          </details>
        )}

        <div className="border-t border-slate-200 pt-4 space-y-2 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <label className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Personal {weekId} Deliverable &amp; Hook Profile Log
            </label>
          </div>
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
              placeholder={`Draft your ${weekId} cards, hypotheses, or live field notes here...`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
            />
          )}
        </div>
      </div>
    </div>
  );
}
