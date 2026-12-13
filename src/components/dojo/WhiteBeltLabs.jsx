"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Lock,
  Play,
  Search,
  Timer,
  Trash2,
} from "lucide-react";
import whiteBeltData from "../../data/dojo/whiteBelt.json";
import { useWorkstation } from "../../context/WorkstationContext";
import { VoicePitchCheckWidget, WhiteTriageTreeWidget } from "./PartPracticeWidgets";

function SaveLockBanner({ onUnlock }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      <span>
        Read-Only Preview: You can try the exercises interactively, and unlock your
        personal workspace to save your custom entries.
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

function SilenceTimerWidget() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s >= 4) {
          setRunning(false);
          return 4;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 flex flex-wrap items-center justify-between gap-3 dark:border-slate-800 dark:bg-slate-950/60">
      <div>
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Voice &amp; Silence Cadence Practice
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-400">
          Plant feet, drop shoulders, exhale quietly, deliver line on downward pitch.
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setSeconds(0);
            setRunning(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
        >
          <Timer className="h-3.5 w-3.5" />
          {running
            ? `Holding ${seconds}s / 4s`
            : seconds === 4
            ? "4s Silence Held ✓"
            : "Run 4s Silence Timer"}
        </button>
      </div>
    </div>
  );
}

export function WhiteDialectWidget() {
  const scripts = whiteBeltData.dialectScripts || {};
  const keys = Object.keys(scripts);
  const [dialect, setDialect] = useState(keys[0] || "office_us");
  const current = scripts[dialect] || scripts[keys[0]];
  if (!current) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Setting &amp; Dialect Switcher
          </div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {current.label}
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setDialect(k)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                dialect === k
                  ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {scripts[k].label.split(" (")[0]}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-300">
        {current.note}
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
              <th className="px-3.5 py-2 font-mono text-[10px] uppercase text-slate-500">
                Move
              </th>
              <th className="px-3.5 py-2 font-mono text-[10px] uppercase text-slate-500">
                Calibrated Script
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {(current.rows || []).map(([move, line], idx) => (
              <tr key={idx}>
                <td className="px-3.5 py-2.5 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  {move}
                </td>
                <td className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300">
                  {line}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// W1 SUB-LABS (P1: Impulse Trainer, P2: Pure Feeling Classifier, P3: Tell Map)
// ----------------------------------------------------------------------------
function WhiteW1ImpulseLab() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const pushes = whiteBeltData.w1Pushes || [];
  const feelings = whiteBeltData.w1Feelings || [];
  const [pushIdx, setPushIdx] = useState(0);
  const [exhaleSec, setExhaleSec] = useState(0);
  const [exhaling, setExhaling] = useState(false);
  const [pickedFeeling, setPickedFeeling] = useState(null);
  const [draftReply, setDraftReply] = useState("");
  const [localReps, setLocalReps] = useState(0);

  useEffect(() => {
    if (!exhaling) return;
    const id = setInterval(() => {
      setExhaleSec((prev) => {
        if (prev >= 6) {
          setExhaling(false);
          return 6;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [exhaling]);

  const unlockedBox = exhaleSec >= 6 && pickedFeeling?.pure;
  const reps = authenticated ? personalState?.whiteBelt?.labReps || 0 : localReps;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Module 1 Part 1 Practice · 6s Exhale Lock &amp; 2-Beat Silence Impulse Trainer
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Train Impulse Inhibition Under Mild Load
          </h3>
        </div>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold text-teal-800 tabular-nums dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          Reps Completed: {reps}
        </span>
      </div>

      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-sm text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-rose-600 mb-1">
          <span>Incoming Pressure Line</span>
          {pushes[pushIdx]?.ctx && (
            <span className="rounded border border-rose-200 bg-white px-2 py-0.5 text-rose-700 dark:border-rose-800 dark:bg-rose-950">
              {pushes[pushIdx].ctx}
            </span>
          )}
        </div>
        {pushes[pushIdx]?.line || "“Can you absorb this extra deliverable by 5 PM?”"}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setPushIdx((i) => (i + 1) % Math.max(1, pushes.length));
              setExhaleSec(0);
              setExhaling(true);
              setPickedFeeling(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            <Play className="h-3.5 w-3.5" />
            Start 6s Exhale Lock
          </button>
          <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
            {exhaling
              ? `Quiet exhale... ${exhaleSec}s / 6s`
              : exhaleSec >= 6
              ? "6s exhale complete. Now pick a feeling word"
              : "Press start to run the 6-second impulse brake."}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
          <div
            className="h-full bg-teal-600 transition-all duration-500"
            style={{ width: `${(exhaleSec / 6) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Step 2 · Pick a Pure Feeling Word (Avoid Stories/Judgments)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {feelings.map((f, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPickedFeeling(f)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                pickedFeeling?.w === f.w
                  ? f.pure
                    ? "border-teal-400 bg-teal-50 text-teal-800"
                    : "border-rose-400 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {f.w}
            </button>
          ))}
        </div>
        {pickedFeeling && (
          <div
            className={`text-xs font-medium ${
              pickedFeeling.pure ? "text-teal-700 dark:text-teal-300" : "text-rose-700 dark:text-rose-300"
            }`}
          >
            {pickedFeeling.pure
              ? `✓ "${pickedFeeling.w}" is a clean feeling word. Naming it is the label that lowers the charge.`
              : `✗ "${pickedFeeling.w}" is a story or accusation. Pick a feeling word instead.`}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <label className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
          Step 3 · Your Calm Response (Unlocks after 6s Exhale + Pure Feeling)
        </label>
        <textarea
          rows={3}
          disabled={!unlockedBox}
          value={draftReply}
          onChange={(e) => setDraftReply(e.target.value)}
          placeholder={
            unlockedBox
              ? "Write your grounded one-sentence response..."
              : "Locked until 6s exhale completes AND pure feeling word is chosen..."
          }
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950"
        />
        <button
          type="button"
          disabled={!unlockedBox}
          onClick={() => {
            if (authenticated) {
              updatePersonalState((prev) => ({
                ...prev,
                whiteBelt: {
                  ...prev.whiteBelt,
                  labReps: (prev.whiteBelt.labReps || 0) + 1,
                  evidence: {
                    ...prev.whiteBelt.evidence,
                    boundaries: (prev.whiteBelt.evidence?.boundaries || 0) + 1,
                  },
                },
              }));
            } else {
              setLocalReps((r) => r + 1);
            }
            setDraftReply("");
            setExhaleSec(0);
            setPickedFeeling(null);
          }}
          className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-40"
        >
          Complete Rep (+1)
        </button>
      </div>
    </div>
  );
}

function WhiteW1FeelingClassifier() {
  const feelings = whiteBeltData.w1Feelings || [];
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ clean: 0, total: 0 });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Module 1 Part 2 Practice · Feeling Word Sorter
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Spot Pure Somatic Feeling Words vs. Stories &amp; Accusations
          </h3>
        </div>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          Clean Picks: {score.clean} / {score.total}
        </span>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300">
        Tap a candidate word to test whether it names a raw bodily affect (dials down the
        amygdala) or smuggles a hidden verdict about someone&apos;s motive (spikes adrenaline):
      </p>

      <div className="flex flex-wrap gap-2">
        {feelings.map((f, idx) => {
          const isPicked = picked?.w === f.w;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setPicked(f);
                setScore((s) => ({
                  clean: s.clean + (f.pure ? 1 : 0),
                  total: s.total + 1,
                }));
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                isPicked
                  ? f.pure
                    ? "border-teal-500 bg-teal-600 text-white"
                    : "border-rose-500 bg-rose-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              }`}
            >
              {f.w}
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
            picked.pure
              ? "border-teal-200 bg-teal-50/70 text-teal-900 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200"
              : "border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
          }`}
        >
          {picked.pure
            ? `✓ Clean Affect Label ("${picked.w}"): Pure internal sensation with zero blame attached.`
            : `✗ Story / Judgment Trap ("${picked.w}"): Translates sensation into an accusation about their intent ("ignored / disrespected / cornered").`}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// W2 SUB-LABS (P3: Hurlburt Monologue Journal)
// ----------------------------------------------------------------------------
function WhiteW2JournalLab() {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [jForm, setJForm] = useState({
    moment: "",
    fallback: "Opportunist",
    phenom: "Inner Speaking",
    lang: "EN",
    acc: "Exact (<5m)",
    cue: "",
  });

  const journal = personalState?.whiteBelt?.monologueJournal || [];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Module 2 Part 3 Practice · Inner Sentence Journal (EN / ES)
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Capture Pristine Inner Experience Without Confabulating
        </h3>
      </div>
      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <input
          value={jForm.moment}
          onChange={(e) => setJForm({ ...jForm, moment: e.target.value })}
          placeholder="Friction moment (e.g., Colleague questioned Q3 model)"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
        />
        <select
          value={jForm.fallback}
          onChange={(e) => setJForm({ ...jForm, fallback: e.target.value })}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
        >
          {["Opportunist", "Diplomat", "Expert", "Achiever", "Stayed at home base"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <select
          value={jForm.phenom}
          onChange={(e) => setJForm({ ...jForm, phenom: e.target.value })}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
        >
          {[
            "Inner Speaking",
            "Inner Seeing (Image)",
            "Sensory Awareness",
            "Feelings",
            "Unsymbolized Thinking",
          ].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <select
            value={jForm.lang}
            onChange={(e) => setJForm({ ...jForm, lang: e.target.value })}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {["EN", "ES", "Pre-verbal"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <select
            value={jForm.acc}
            onChange={(e) => setJForm({ ...jForm, acc: e.target.value })}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {["Exact (<5m)", "Reconstructed"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <input
          value={jForm.cue}
          onChange={(e) => setJForm({ ...jForm, cue: e.target.value })}
          placeholder="Exact inner words or pre-verbal cue..."
          className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          if (!authenticated) {
            setPasscodeModalOpen(true);
            return;
          }
          if (!jForm.moment.trim()) return;
          updatePersonalState((prev) => ({
            ...prev,
            whiteBelt: {
              ...prev.whiteBelt,
              monologueJournal: [
                { ...jForm, id: Date.now() },
                ...(prev.whiteBelt.monologueJournal || []),
              ],
            },
          }));
          setJForm((f) => ({ ...f, moment: "", cue: "" }));
        }}
        className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
      >
        Stamp Monologue Entry
      </button>

      {authenticated && (
        <div className="space-y-2 pt-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Logged Entries ({journal.length})
          </div>
          {journal.map((e, i) => (
            <div
              key={e.id || i}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs flex justify-between gap-2 dark:border-slate-800 dark:bg-slate-950"
            >
              <div>
                <div className="font-mono text-[10px] text-blue-700 dark:text-blue-300">
                  {e.fallback} · {e.phenom} · {e.lang} · [{e.acc}]
                </div>
                <div className="font-medium mt-0.5">{e.moment}</div>
                {e.cue && <div className="text-slate-600 dark:text-slate-400">Cue: {e.cue}</div>}
              </div>
              <button
                type="button"
                onClick={() =>
                  updatePersonalState((prev) => ({
                    ...prev,
                    whiteBelt: {
                      ...prev.whiteBelt,
                      monologueJournal: prev.whiteBelt.monologueJournal.filter(
                        (_, idx) => idx !== i
                      ),
                    },
                  }))
                }
                className="text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// W3 SUB-LABS (P1: Hughes Needs, P2: Simon Sliders, P3: Immunity Map)
// ----------------------------------------------------------------------------
function WhiteW3NeedsWidget() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const wb = personalState?.whiteBelt;
  const primaryNeed = wb?.primaryNeed || "Significance";
  const secondaryNeed = wb?.secondaryNeed || "Intelligence";

  const patchW3 = (fn) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({ ...prev, whiteBelt: fn(prev.whiteBelt) }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Module 3 Part 1 Practice · Primary &amp; Secondary Needs
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Select Your Top Social Handles
        </h3>
      </div>
      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}
      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div>
          <label className="block font-mono text-[10px] text-slate-500 mb-1">
            TOP PRIMARY NEED (HUGHES)
          </label>
          <select
            value={primaryNeed}
            onChange={(e) => patchW3((w) => ({ ...w, primaryNeed: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {["Significance", "Approval", "Acceptance"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-mono text-[10px] text-slate-500 mb-1">
            TOP SECONDARY NEED (HUGHES)
          </label>
          <select
            value={secondaryNeed}
            onChange={(e) => patchW3((w) => ({ ...w, secondaryNeed: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {["Intelligence", "Pity", "Strength/Power"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function WhiteW3SimonWidget() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const [localSimon, setLocalSimon] = useState({
    naivety: 2,
    overconscientious: 3,
    lowconf: 2,
    overintellect: 3,
    emodep: 2,
  });

  const simon = authenticated ? personalState?.whiteBelt?.simon || localSimon : localSimon;

  const simonMeta = [
    ["naivety", "Naivety", "Assumes good faith on #1", "Refuses proof after 3rd time"],
    ["overconscientious", "Over-conscientiousness", "Owns genuine mistakes", "Apologizes when THEY cross line"],
    ["lowconf", "Low self-confidence", "Checks assumptions openly", "Retracts fair ask on first push"],
    ["overintellect", "Over-intellectualization", "Curious about context", "Explains motive → excuses harm"],
    ["emodep", "Emotional dependency", "Healthy mutual loyalty", "Tolerates bad pattern for peace"],
  ];

  const onChangeVal = (k, val) => {
    setLocalSimon((prev) => ({ ...prev, [k]: val }));
    if (authenticated) {
      updatePersonalState((prev) => ({
        ...prev,
        whiteBelt: {
          ...prev.whiteBelt,
          simon: { ...prev.whiteBelt.simon, [k]: val },
        },
      }));
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Module 3 Part 2 Practice · Five Vulnerabilities
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Rate Where Your Own Habits Become Handles (1–5)
        </h3>
      </div>
      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="space-y-3">
        {simonMeta.map(([k, lbl, lo, hi]) => (
          <div key={k} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs">
            <div className="sm:col-span-5">
              <div className="font-semibold text-slate-900 dark:text-slate-100">{lbl}</div>
              <div className="text-[11px] text-slate-500">{simon[k] <= 2 ? lo : hi}</div>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={simon[k]}
              onChange={(e) => onChangeVal(k, Number(e.target.value))}
              className="sm:col-span-6 accent-blue-600"
            />
            <div
              className={`sm:col-span-1 font-mono text-base font-bold text-right tabular-nums ${
                simon[k] >= 4 ? "text-rose-600" : "text-slate-800 dark:text-slate-200"
              }`}
            >
              {simon[k]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhiteW3ImmunityWidget() {
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } =
    useWorkstation();
  const im = personalState?.whiteBelt?.immunityMap || {
    col1: "Hold clean boundaries without over-explaining",
    col2: "Give extra reasons or soften asks",
    worry: "Looking cold or rigid",
    col3: "I am committed to never being seen as unreasonable",
    col4: "I assume that if I did NOT add extra justification, trust would drop.",
  };

  const c3Warn = /afraid|fear|scared|worry/i.test(im.col3) && !/committed/i.test(im.col3);
  const c4Warn = !/if\s/i.test(im.col4) || im.col4.trim().length < 25;

  const patchMap = (key, val) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      whiteBelt: {
        ...prev.whiteBelt,
        immunityMap: { ...prev.whiteBelt.immunityMap, [key]: val },
      },
    }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Module 3 Part 3 Practice · Immunity Map
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Surface the Competing Commitment &amp; Big Assumption
        </h3>
      </div>
      {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

      <div className="space-y-3 text-xs">
        {[
          ["col1", "Column 1 · Genuine Commitment"],
          ["col2", "Column 2 · Observable Behaviors Doing Instead"],
          ["worry", "Worry Box · Raw Dread"],
          ["col3", "Column 3 · Active Competing Commitment"],
          ["col4", "Column 4 · Big Assumption ('If I did NOT...')"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="block font-mono text-[10px] text-slate-500 mb-1">{label}</label>
            <input
              value={im[key] || ""}
              onChange={(e) => patchMap(key, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
            />
          </div>
        ))}
        {c3Warn && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-800">
            <strong>Diagnostic Flag:</strong> Col 3 reads like a fear. Rewrite as an active
            commitment: “I am committed to never being seen as…”
          </div>
        )}
        {c4Warn && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-amber-800">
            <strong>Diagnostic Flag:</strong> Col 4 works best as an inversion assumption: “I
            assume that if I did NOT [Col 3], then [dire consequence].”
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// W4 SUB-LABS (P3: White Triage Tree + 10s Triage Drill + 15-Tactic Codex)
// ----------------------------------------------------------------------------
function WhiteW4TriageFlashDrill() {
  const triageDeck = whiteBeltData.triageDeck || [];
  const [triageIdx, setTriageIdx] = useState(0);
  const [triageClock, setTriageClock] = useState(10);
  const [triageActive, setTriageActive] = useState(false);
  const [triageFeedback, setTriageFeedback] = useState(null);
  const [triageScore, setTriageScore] = useState({ right: 0, total: 0 });

  useEffect(() => {
    if (!triageActive) return;
    const id = setInterval(() => {
      setTriageClock((c) => {
        if (c <= 1) {
          setTriageActive(false);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [triageActive]);

  const cur = triageDeck[triageIdx];
  const answerTriage = (choice) => {
    if (!cur) return;
    const ok = cur.ans === choice;
    setTriageActive(false);
    setTriageScore((s) => ({
      right: s.right + (ok ? 1 : 0),
      total: s.total + 1,
    }));
    setTriageFeedback({
      ok,
      text: `${ok ? "✓ Accurate Triage" : `✗ Actually: ${cur.ans}`}. ${cur.why}`,
      test: cur.test,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
            Module 4 Part 3 Drill · 10-Second Triage Flash-Drill
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Style, Blind Spot, or Covert Tactic?
          </h3>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
          Score: {triageScore.right} / {triageScore.total}
        </span>
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-slate-100">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase text-blue-700 mb-1 dark:text-blue-300">
          <span>Scenario #{triageIdx + 1}</span>
          <span className="tabular-nums">{triageActive ? `${triageClock}s` : "Paused"}</span>
        </div>
        {cur?.s}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setTriageIdx((i) => (i + 1) % Math.max(1, triageDeck.length));
            setTriageClock(10);
            setTriageActive(true);
            setTriageFeedback(null);
          }}
          className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
        >
          Next Scenario (10s)
        </button>
        {["Style", "Blind Spot", "Tactic"].map((ans) => (
          <button
            key={ans}
            type="button"
            onClick={() => answerTriage(ans)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              ans === "Tactic"
                ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            }`}
          >
            {ans}
          </button>
        ))}
      </div>

      {triageFeedback && (
        <div
          className={`rounded-xl border p-3 text-xs space-y-1 ${
            triageFeedback.ok
              ? "border-teal-200 bg-teal-50 text-teal-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          <div>{triageFeedback.text}</div>
          {triageFeedback.test && (
            <div className="font-mono text-[11px] opacity-90">
              <b>Calibration Move:</b> {triageFeedback.test}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function WhiteW4SimonCodex() {
  const simonCodex = whiteBeltData.simonCodex || [];
  const [codexSearch, setCodexSearch] = useState("");
  const filteredCodex = simonCodex.filter(
    (c) =>
      !codexSearch.trim() ||
      `${c.name} ${c.fam} ${c.sounds} ${c.resp}`
        .toLowerCase()
        .includes(codexSearch.toLowerCase())
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Reference Codex ({filteredCodex.length} / {simonCodex.length})
          </div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The 15 Covert Tactics
          </h4>
        </div>
        <div className="relative">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            value={codexSearch}
            onChange={(e) => setCodexSearch(e.target.value)}
            placeholder="Filter tactics..."
            className="rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs w-52 dark:border-slate-800 dark:bg-slate-950"
          />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {filteredCodex.map((c, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="font-bold text-rose-700 dark:text-rose-300">{c.name}</span>
              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                {c.fam}
              </span>
            </div>
            <div className="italic text-slate-700 dark:text-slate-300">
              <b>Sounds like:</b> “{c.sounds}”
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              <b>Clean Response:</b> {c.resp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// W5 SUB-LABS (P1: Edited-Self Linter + Silence + Pitch Check, P2: Dialects)
// ----------------------------------------------------------------------------
function WhiteW5LinterWidget() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const [previewLinter, setPreviewLinter] = useState(
    "I'm so sorry to bother you, I know you're super busy, I just maybe wanted to ask if we could possibly push the deadline to Tuesday because I have three client decks due?"
  );

  const linterText = authenticated
    ? personalState?.whiteBelt?.linterText ?? previewLinter
    : previewLinter;

  const lintStats = useMemo(() => {
    const patterns = [
      { label: "Apology", rx: /\b(sorry|apologize|forgive me|hate to bother)\b/gi, weight: 20 },
      {
        label: "Hedge / Softener",
        rx: /\b(just|maybe|possibly|sort of|kind of|a little|if that's okay)\b/gi,
        weight: 10,
      },
      {
        label: "Over-Justification",
        rx: /\b(because|since i have|you know how busy|the reason is)\b/gi,
        weight: 15,
      },
    ];
    const hits = [];
    let penalty = 0;
    for (const p of patterns) {
      const m = linterText.match(p.rx);
      if (m) {
        hits.push(`${p.label}: ${m.join(", ")}`);
        penalty += m.length * p.weight;
      }
    }
    return { score: Math.max(0, 100 - penalty), hits };
  }, [linterText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 5 Part 1 Practice · Real-Time “Edited-Self” Linter
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Strip Hedges, Pleas, Apologies &amp; Extra Reasons
          </h3>
        </div>
        <span
          className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold tabular-nums ${
            lintStats.score >= 85
              ? "border-teal-200 bg-teal-50 text-teal-800"
              : lintStats.score >= 55
              ? "border-amber-200 bg-amber-50 text-amber-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          Clean Score: {lintStats.score}/100
        </span>
      </div>

      <textarea
        rows={4}
        value={linterText}
        onChange={(e) => {
          const v = e.target.value;
          if (authenticated) {
            updatePersonalState((prev) => ({
              ...prev,
              whiteBelt: { ...prev.whiteBelt, linterText: v },
            }));
          } else {
            setPreviewLinter(v);
          }
        }}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-950"
      />

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1 dark:border-slate-800 dark:bg-slate-950">
        <div className="font-mono text-[10px] uppercase text-slate-500">Audit Findings</div>
        {lintStats.hits.length === 0 ? (
          <div className="text-teal-700 font-medium dark:text-teal-300">
            ✓ Zero apologies, softeners, or surplus excuses detected. Executive brevity
            achieved.
          </div>
        ) : (
          lintStats.hits.map((h, i) => (
            <div key={i} className="text-rose-700 dark:text-rose-300">
              • {h}
            </div>
          ))
        )}
      </div>

      <SilenceTimerWidget />
    </div>
  );
}

// ----------------------------------------------------------------------------
// W6 SUB-LABS (P1: Branching 3-Push Sparring)
// ----------------------------------------------------------------------------
function WhiteW6SparringWidget() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const [sparDojo, setSparDojo] = useState("office");
  const [sparStep, setSparStep] = useState(0);
  const [sparFeedback, setSparFeedback] = useState(null);
  const [localWins, setLocalWins] = useState(0);

  const scenario = whiteBeltData.sparringScenarios?.[sparDojo];
  const pushesList = scenario?.pushes || [];
  const currentPush = pushesList[sparStep];
  const wins = authenticated ? personalState?.whiteBelt?.sparringWins || 0 : localWins;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
            Module 6 Part 1 Practice · Branching 3-Push Sparring
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Hold the Line Across Push #1, Push #2 &amp; Push #3
          </h3>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-300">
          Rounds Won: {wins}
        </span>
      </div>

      <div className="flex gap-2">
        {["office", "personal"].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setSparDojo(k);
              setSparStep(0);
              setSparFeedback(null);
            }}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold capitalize ${
              sparDojo === k
                ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
            }`}
          >
            {k} sparring
          </button>
        ))}
      </div>

      {scenario && currentPush && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="text-xs text-slate-500">{scenario.setup}</div>
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
            <div className="font-mono text-[10px] uppercase font-bold text-rose-600 mb-1">
              {currentPush.tactic}
            </div>
            {currentPush.say}
          </div>

          <div className="space-y-2">
            {currentPush.opts.map((opt, oi) => (
              <button
                key={oi}
                type="button"
                onClick={() => {
                  setSparFeedback({ good: opt.good, fb: opt.fb });
                  if (opt.good) {
                    if (sparStep < pushesList.length - 1) {
                      setTimeout(() => {
                        setSparStep((s) => s + 1);
                        setSparFeedback(null);
                      }, 1200);
                    } else {
                      if (authenticated) {
                        updatePersonalState((prev) => ({
                          ...prev,
                          whiteBelt: {
                            ...prev.whiteBelt,
                            sparringWins: (prev.whiteBelt.sparringWins || 0) + 1,
                          },
                        }));
                      } else {
                        setLocalWins((w) => w + 1);
                      }
                    }
                  }
                }}
                className="block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs hover:border-blue-300 transition dark:border-slate-800 dark:bg-slate-900"
              >
                {opt.txt}
              </button>
            ))}
          </div>

          {sparFeedback && (
            <div
              className={`rounded-xl border p-3 text-xs ${
                sparFeedback.good
                  ? "border-teal-200 bg-teal-50 text-teal-800"
                  : "border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              {sparFeedback.fb}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PART-AWARE WHITE BELT PRACTICE ROUTER
// ============================================================================
export function getWhitePracticeSummary(weekId, partId) {
  const map = {
    W1: {
      P1: "Body Map & Tell List · Practice Steps",
      P2: "Feeling Word Sorter · Practice Steps",
      P3: "Exhale and Two-Beat Pause Trainer · Practice Steps",
    },
    W2: {
      P1: "Guard Grid Link · Fallback Map · Practice Steps",
      P2: "Practice Steps · Field Notes",
      P3: "Inner Sentence Journal · Practice Steps",
    },
    W3: {
      P1: "Primary & Secondary Needs · Practice Steps",
      P2: "Five Vulnerability Sliders · Practice Steps",
      P3: "Four-Column Immunity Map · Practice Steps",
    },
    W4: {
      P1: "Ten-Second Flash Drill · Practice Steps",
      P2: "Triage Tree · Practice Steps",
      P3: "Tactic Codex · Practice Steps",
      P4: "",
    },
    W5: {
      P1: "Edited-Self Linter · Practice Steps",
      P2: "Four-Style Script Switcher · Practice Steps",
      P3: "Safe-to-Fail Test Card · Practice Steps",
      P4: "Downward Pitch Check",
    },
    W6: {
      P1: "Three-Push Rehearsal Simulator · Practice Steps",
      P2: "Four-Style Script Switcher · Practice Steps",
      P3: "Pre-Meeting Inoculation & Three Best Lines · Practice Steps",
      P4: "Four-Second Silence Timer",
    },
  };
  const hit = map[weekId]?.[partId];
  if (hit !== undefined) return hit;
  return partId === "P4" ? "" : "Practice Steps · Field Notes";
}

export function WhiteBeltPartPractice({ weekId, partId, onOpenGuardGrid }) {
  if (weekId === "W1") {
    if (partId === "P1") return <WhiteBeltFridayWorkshop weekId="W1" />;
    if (partId === "P2") return <WhiteW1FeelingClassifier />;
    if (partId === "P3") return <WhiteW1ImpulseLab />;
  }
  if (weekId === "W2") {
    if (partId === "P1") {
      return (
        <div className="space-y-5">
        {onOpenGuardGrid && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs dark:border-blue-900 dark:bg-blue-950/30">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">
              Guard Grid
            </div>
            <div className="text-slate-700 dark:text-slate-300 mt-0.5">
              Review all Action Logic stages, power habits, and mark your Home Base &amp;
              Fallback stage inside the Guard Grid.
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenGuardGrid}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            Open Guard Grid <ArrowRight className="h-3 w-3" />
          </button>
        </div>
        )}
        <WhiteBeltFridayWorkshop weekId="W2" />
        </div>
      );
    }
    if (partId === "P3") return <WhiteW2JournalLab />;
  }
  if (weekId === "W3") {
    if (partId === "P1") return <WhiteW3NeedsWidget />;
    if (partId === "P2") return <WhiteW3SimonWidget />;
    if (partId === "P3") return <WhiteW3ImmunityWidget />;
  }
  if (weekId === "W4") {
    if (partId === "P1") return <WhiteW4TriageFlashDrill />;
    if (partId === "P2") return <WhiteTriageTreeWidget />;
    if (partId === "P3") return <WhiteW4SimonCodex />;
  }
  if (weekId === "W5") {
    if (partId === "P1") return <WhiteW5LinterWidget />;
    if (partId === "P4") {
      return (
        <VoicePitchCheckWidget
          title="Downward Pitch and a Four-Second Silence"
          prompt="Record 10 to 15 seconds stating a plain refusal or preference with a calm downward inflection at the end, then hold silence for four seconds instead of adding a reason."
          targetSeconds={15}
        />
      );
    }
    if (partId === "P2") return <WhiteDialectWidget />;
    if (partId === "P3") return <WhiteBeltFridayWorkshop weekId="W5" />;
  }
  if (weekId === "W6") {
    if (partId === "P1") return <WhiteW6SparringWidget />;
    if (partId === "P2") return <WhiteDialectWidget />;
    if (partId === "P4") return <SilenceTimerWidget />;
    if (partId === "P3") return <WhiteBeltFridayWorkshop weekId="W6" />;
  }
  return null;
}

// Legacy wrapper preserved for compatibility
export function WhiteBeltThursdayLab({ weekId }) {
  if (weekId === "W1") return <WhiteW1ImpulseLab />;
  if (weekId === "W2") return <WhiteW2JournalLab />;
  if (weekId === "W3") {
    return (
      <div className="space-y-5">
        <WhiteW3NeedsWidget />
        <WhiteW3SimonWidget />
        <WhiteW3ImmunityWidget />
      </div>
    );
  }
  if (weekId === "W4") {
    return (
      <div className="space-y-5">
        <WhiteTriageTreeWidget />
        <WhiteW4TriageFlashDrill />
        <WhiteW4SimonCodex />
      </div>
    );
  }
  if (weekId === "W5") {
    return (
      <div className="space-y-5">
        <WhiteW5LinterWidget />
        <WhiteDialectWidget />
      </div>
    );
  }
  if (weekId === "W6") {
    return (
      <div className="space-y-5">
        <WhiteW6SparringWidget />
        <SilenceTimerWidget />
        <WhiteDialectWidget />
      </div>
    );
  }
  return null;
}

// ============================================================================
// MODULE DELIVERABLE WORKSHOPS (Used inside Apply & Synthesis and Matching Parts)
// ============================================================================
export function WhiteBeltFridayWorkshop({ weekId }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [activeSlot, setActiveSlot] = useState(0);
  const wb = personalState?.whiteBelt;

  const patchWB = (fn) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      whiteBelt: fn(prev.whiteBelt),
    }));
  };

  if (weekId === "W1") {
    const tells = wb?.tells || [
      { zone: "Jaw", signal: "Back teeth clench", feeling: "Irritated", cue: "Quiet exhale + drop jaw" },
      { zone: "Throat", signal: "Throat tightens", feeling: "Pressured", cue: "Drop shoulders + slow exhale" },
      { zone: "Chest", signal: "Heat in chest", feeling: "Defensive", cue: "Feel feet + pause 2 beats" },
    ];
    const zones = [
      { id: "Jaw", x: 82, y: 42, w: 36, h: 18, lbl: "Jaw" },
      { id: "Throat", x: 85, y: 64, w: 30, h: 16, lbl: "Throat" },
      { id: "Shoulders", x: 45, y: 84, w: 110, h: 20, lbl: "Shoulders" },
      { id: "Chest", x: 65, y: 108, w: 70, h: 34, lbl: "Chest" },
      { id: "Gut", x: 68, y: 146, w: 64, h: 32, lbl: "Gut" },
      { id: "Hands", x: 36, y: 186, w: 128, h: 24, lbl: "Hands" },
    ];
    const pickedZones = tells.map((t) => t.zone);

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 1 Deliverable · Your Tell List
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Interactive Somatic Body Map
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

        <div className="grid gap-6 md:grid-cols-12 items-start">
          <div className="md:col-span-4 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950">
            <svg viewBox="0 0 200 225" className="w-44">
              <circle cx="100" cy="32" r="22" fill="none" stroke="#0F172A" strokeWidth="2" />
              <path d="M55,84 Q100,76 145,84 L152,182 L48,182 Z" fill="none" stroke="#0F172A" strokeWidth="2" />
              {zones.map((z) => {
                const picked = pickedZones.includes(z.id);
                return (
                  <g
                    key={z.id}
                    className="cursor-pointer"
                    onClick={() =>
                      patchWB((w) => {
                        const nextTells = w.tells.map((t, idx) =>
                          idx === activeSlot ? { ...t, zone: z.id } : t
                        );
                        return { ...w, tells: nextTells };
                      })
                    }
                  >
                    <rect
                      x={z.x}
                      y={z.y}
                      width={z.w}
                      height={z.h}
                      rx="5"
                      fill={picked ? "#CCFBF1" : "#FFFFFF"}
                      stroke={picked ? "#0D9488" : "#94A3B8"}
                      strokeWidth={picked ? "2" : "1.2"}
                    />
                    <text
                      x={z.x + z.w / 2}
                      y={z.y + z.h / 2 + 3.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#0F172A"
                    >
                      {z.lbl}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="flex gap-1.5 mt-3">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlot(idx)}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                    activeSlot === idx
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Tell #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-8 space-y-3">
            {tells.map((t, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="font-mono font-bold text-teal-700 dark:text-teal-300">
                  TELL #{idx + 1} · ZONE: {t.zone}
                </div>
                <input
                  value={t.signal}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      tells: w.tells.map((item, i) =>
                        i === idx ? { ...item, signal: e.target.value } : item
                      ),
                    }))
                  }
                  placeholder="Earliest observable somatic signal..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={t.feeling}
                    onChange={(e) =>
                      patchWB((w) => ({
                        ...w,
                        tells: w.tells.map((item, i) =>
                          i === idx ? { ...item, feeling: e.target.value } : item
                        ),
                      }))
                    }
                    placeholder="Pure feeling word"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                  />
                  <input
                    value={t.cue}
                    onChange={(e) =>
                      patchWB((w) => ({
                        ...w,
                        tells: w.tells.map((item, i) =>
                          i === idx ? { ...item, cue: e.target.value } : item
                        ),
                      }))
                    }
                    placeholder="If-Then cue"
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (weekId === "W2") {
    const fbs = ["Opportunist", "Diplomat", "Expert", "Achiever"];
    const fallbacks = wb?.fallbacks || {};
    const tells = (wb?.tells || []).map((t) => t.zone);

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 2 Deliverable · Fallback Map
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Link Your Tells to Your Fallbacks and Exit Moves
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

        <div className="grid gap-4 md:grid-cols-2">
          {fbs.map((name) => {
            const f = fallbacks[name] || {
              tell: "Jaw",
              trigger: "",
              sentence: "",
              cost: "",
              exit: "",
            };
            return (
              <div
                key={name}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {name} Fallback
                  </span>
                  <div className="flex gap-1">
                    {(tells.length ? tells : ["Jaw", "Throat", "Chest"]).map((z) => (
                      <button
                        key={z}
                        type="button"
                        onClick={() =>
                          patchWB((w) => ({
                            ...w,
                            fallbacks: { ...w.fallbacks, [name]: { ...f, tell: z } },
                          }))
                        }
                        className={`rounded px-2 py-0.5 font-mono text-[10px] border ${
                          f.tell === z
                            ? "border-teal-300 bg-teal-50 text-teal-800 font-semibold"
                            : "border-slate-200 bg-white text-slate-500"
                        }`}
                      >
                        {z}
                      </button>
                    ))}
                  </div>
                </div>
                {[
                  ["trigger", "Trigger"],
                  ["sentence", "Inner Sentence / Pre-Verbal Cue"],
                  ["cost", "Cost"],
                  ["exit", "Concrete Way Back"],
                ].map(([field, ph]) => (
                  <input
                    key={field}
                    value={f[field] || ""}
                    onChange={(e) =>
                      patchWB((w) => ({
                        ...w,
                        fallbacks: {
                          ...w.fallbacks,
                          [name]: { ...f, [field]: e.target.value },
                        },
                      }))
                    }
                    placeholder={ph}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (weekId === "W3") {
    const im = wb?.immunityMap || {};
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 3 Deliverable · One-Page Hook Profile
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Assembled Hook Profile (carries into Module 5)
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}
        <div className="rounded-xl border border-slate-200 overflow-hidden dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-semibold bg-slate-50 w-48 dark:bg-slate-950">
                  Top Needs
                </td>
                <td className="p-3">
                  {wb?.primaryNeed || "Significance"} + {wb?.secondaryNeed || "Intelligence"}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 dark:bg-slate-950">
                  Col 3 Competing Commitment
                </td>
                <td className="p-3">{im.col3 || "—"}</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold bg-slate-50 dark:bg-slate-950">
                  Col 4 Big Assumption
                </td>
                <td className="p-3">{im.col4 || "—"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <textarea
          rows={3}
          value={wb?.needEpisode || ""}
          onChange={(e) => patchWB((w) => ({ ...w, needEpisode: e.target.value }))}
          placeholder="Anchor Episode: 1 concrete moment this hook fired..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
        />
      </div>
    );
  }

  if (weekId === "W4") {
    const entries = wb?.codexEntries || [
      { kind: "Work", words: "", verdict: "Tactic", hook: "", did: "", wish: "" },
      { kind: "Pushing Friend", words: "", verdict: "Blind Spot", hook: "", did: "", wish: "" },
      { kind: "Feeling-Interpreting", words: "", verdict: "Style", hook: "", did: "", wish: "" },
    ];
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 4 Deliverable · First Three Codex Entries
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Log Observable Behavior Only
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}
        <div className="space-y-3">
          {entries.map((c, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="font-mono font-bold text-blue-700 dark:text-blue-300">
                Entry #{idx + 1} · {c.kind}
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  value={c.words}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      codexEntries: w.codexEntries.map((x, i) =>
                        i === idx ? { ...x, words: e.target.value } : x
                      ),
                    }))
                  }
                  placeholder="Exact words / behavior..."
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
                <select
                  value={c.verdict}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      codexEntries: w.codexEntries.map((x, i) =>
                        i === idx ? { ...x, verdict: e.target.value } : x
                      ),
                    }))
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  {["Style", "Blind Spot", "Tactic"].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
                <input
                  value={c.hook}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      codexEntries: w.codexEntries.map((x, i) =>
                        i === idx ? { ...x, hook: e.target.value } : x
                      ),
                    }))
                  }
                  placeholder="Hook from Module 3"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
                <input
                  value={c.did}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      codexEntries: w.codexEntries.map((x, i) =>
                        i === idx ? { ...x, did: e.target.value } : x
                      ),
                    }))
                  }
                  placeholder="What I actually did"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
                <input
                  value={c.wish}
                  onChange={(e) =>
                    patchWB((w) => ({
                      ...w,
                      codexEntries: w.codexEntries.map((x, i) =>
                        i === idx ? { ...x, wish: e.target.value } : x
                      ),
                    }))
                  }
                  placeholder="First-response line I wish I'd given"
                  className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (weekId === "W5") {
    const tc = wb?.testCard || {};
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 5 Deliverable · Safe-to-Fail Test Card
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Testing Your Module 3 Big Assumption Live
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <select
            value={tc.rung || ""}
            onChange={(e) =>
              patchWB((w) => ({ ...w, testCard: { ...w.testCard, rung: e.target.value } }))
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {[
              "Rung 1: Ask for a wrong order to be fixed",
              "Rung 2: Decline a small request without a reason",
              "Rung 3: State preference first when plans are made",
              "Rung 4: Turn down a work ask with one reason",
              "Rung 5: Make one fair ask at work as a proposal",
              "Reverse Rung: Hear a no calmly",
            ].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select
            value={tc.form || ""}
            onChange={(e) =>
              patchWB((w) => ({ ...w, testCard: { ...w.testCard, form: e.target.value } }))
            }
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          >
            {[
              "Constraint (I can't)",
              "Principle (I don't)",
              "Preference (I'd rather)",
              "Proposal",
            ].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
          <input
            value={tc.script || ""}
            onChange={(e) =>
              patchWB((w) => ({ ...w, testCard: { ...w.testCard, script: e.target.value } }))
            }
            placeholder="Exact script (0 apologies, max 1 reason)"
            className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <textarea
            rows={2}
            value={tc.prediction || ""}
            onChange={(e) =>
              patchWB((w) => ({
                ...w,
                testCard: { ...w.testCard, prediction: e.target.value },
              }))
            }
            placeholder="Predicted catastrophe BEFORE testing..."
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
          />
          <textarea
            rows={2}
            value={tc.actual || ""}
            onChange={(e) =>
              patchWB((w) => ({ ...w, testCard: { ...w.testCard, actual: e.target.value } }))
            }
            placeholder="Observable reality AFTER testing..."
            className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
          />
        </div>
      </div>
    );
  }

  if (weekId === "W6") {
    const ino = wb?.inoculation || {};
    const bl = wb?.bestLines || {};
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700">
            Module 6 Deliverable · Pre-Meeting Inoculation &amp; Three Best Lines
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Assemble Your Three Best Lines
          </h3>
        </div>
        {!authenticated && <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />}

        <div className="grid gap-3 sm:grid-cols-2 text-xs">
          <input
            value={ino.meeting || ""}
            onChange={(e) =>
              patchWB((w) => ({
                ...w,
                inoculation: { ...w.inoculation, meeting: e.target.value },
              }))
            }
            placeholder="Upcoming meeting / call..."
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
          <input
            value={ino.expectedTactic || ""}
            onChange={(e) =>
              patchWB((w) => ({
                ...w,
                inoculation: { ...w.inoculation, expectedTactic: e.target.value },
              }))
            }
            placeholder="Expected tactic (from your Module 4 codex)"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
          />
        </div>

        <div className="space-y-3 text-xs border-t border-slate-200 pt-4 dark:border-slate-800">
          {[
            ["office", "1. Best Office Script (Initial + Push #2 Fog + Push #3 Consequence)"],
            ["personal", "2. Best Personal Script (Relationship Anchor + Clean Boundary + Check-In)"],
            ["email", "3. Confirming-Email Template (3-Line Public Agreement)"],
          ].map(([k, lbl]) => (
            <div key={k}>
              <label className="block font-mono text-[10px] uppercase text-slate-500 mb-1">
                {lbl}
              </label>
              <textarea
                rows={k === "email" ? 3 : 2}
                value={bl[k] || ""}
                onChange={(e) =>
                  patchWB((w) => ({
                    ...w,
                    bestLines: { ...w.bestLines, [k]: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
