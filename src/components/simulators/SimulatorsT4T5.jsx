"use client";
import React, { useState, useMemo } from "react";

// ============================================================================
// M07: THE SIX-MINUTE SONAR PLOT
// ============================================================================
export function M07Simulator() {
  const [elapsed, setElapsed] = useState(3.2);
  const [roleFilter, setRoleFilter] = useState(true);
  const [pingGapSec, setPingGapSec] = useState(55);
  const [echoResult, setEchoResult] = useState("disconfirm");

  const isVisual = elapsed <= 2.0;
  const pingStacking = !isVisual && pingGapSec < 45;

  const status = useMemo(() => {
    if (isVisual) {
      return {
        phase: "VISUAL PHASE (0:00–2:00)",
        confidence: roleFilter ? 30 : 65,
        label: roleFilter
          ? "PROVISIONAL BRACKET (CAPPED <35%)"
          : "BREAK STATE: ROLE-SCRIPT OVERCONFIDENCE",
        tone: roleFilter
          ? "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
          : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
        note: roleFilter
          ? "Role-script cues filtered out. Holding 2-candidate bracket (Intelligence vs. Strength/Power) until Verbal Phase."
          : "Warning: Luxury watch & briskness scored as personal ego hunger instead of institutional role script.",
      };
    }
    if (pingStacking) {
      return {
        phase: "VERBAL PHASE (2:00–6:00)",
        confidence: 25,
        label: "BREAK STATE: PING-STACKING CONTAMINATION",
        tone: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
        note: `Ping gap (${pingGapSec}s) < 45s Autonomic Decay Lag. Residual echo from Ping 2 is corrupting Ping 3.`,
      };
    }
    if (echoResult === "confirm") {
      return {
        phase: "VERBAL PHASE (2:00–6:00)",
        confidence: 78,
        label: "HYPOTHESIS CONFIRMED (2 ECHOES)",
        tone: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
        note: "Two independent spaced pings confirmed Strength/Power + Authority. Live radar track locked cleanly.",
      };
    }
    if (echoResult === "disconfirm") {
      return {
        phase: "VERBAL PHASE (2:00–6:00)",
        confidence: 68,
        label: "CONFIRMATION LOCK BROKEN → RE-PLOTTED",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "Initial bracket falsified at Minute 3. Erased Visual sketch and pivoted cleanly to Acceptance / Tribe.",
      };
    }
    return {
      phase: "VERBAL PHASE (2:00–6:00)",
      confidence: 35,
      label: "INDETERMINATE HOLD (UNLOCKED)",
      tone: "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300",
      note: "Polished, low-amplitude echoes returned. Profile deliberately held unlocked rather than forcing a coin flip.",
    };
  }, [isVisual, roleFilter, pingStacking, pingGapSec, echoResult]);

  const sweepAngle = -90 + (elapsed / 6) * 360;
  const rad = (sweepAngle * Math.PI) / 180;
  const tipX = 90 + Math.cos(rad) * 68;
  const tipY = 90 + Math.sin(rad) * 68;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400">
            M07 Interactive Lab · Rapid Integration
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Six-Minute Sonar Plot
          </h4>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold ${status.tone}`}>
          {status.label}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 items-center">
        <div className="flex justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 180 180" className="h-44 w-44">
            <circle cx="90" cy="90" r="70" fill="#ffffff" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="90" cy="90" r="46" fill="none" stroke="#E2E8F0" strokeDasharray="3 3" />
            <circle cx="90" cy="90" r="22" fill="none" stroke="#E2E8F0" strokeDasharray="2 2" />
            <path d="M 90 20 A 70 70 0 0 1 150.6 125" fill="none" stroke="#2563EB" strokeWidth="5" strokeOpacity="0.7" />
            <path d="M 150.6 125 A 70 70 0 1 1 90 20" fill="none" stroke="#0D9488" strokeWidth="5" strokeOpacity="0.65" />
            <line x1="90" y1="90" x2={tipX} y2={tipY} stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="90" cy="90" r="4" fill="#2563EB" />
            <circle
              cx={echoResult === "disconfirm" ? 56 : 122}
              cy={echoResult === "disconfirm" ? 64 : 74}
              r="5.5"
              fill={pingStacking ? "#E11D48" : echoResult === "flat" ? "#4F46E5" : "#0D9488"}
            />
            <text x="90" y="174" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="monospace" fontWeight="700">
              {status.phase} · {elapsed.toFixed(1)}m
            </text>
          </svg>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Elapsed Time (0–2m Visual / 2–6m Verbal)</span>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">
                {elapsed.toFixed(1)} min
              </span>
            </div>
            <input type="range" min={0} max={6} step={0.2} value={elapsed} onChange={(e) => setElapsed(Number(e.target.value))} className="w-full accent-blue-600" />
          </div>

          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Inter-Ping Runway (Min 45s)</span>
              <span className={`font-semibold tabular-nums ${pingGapSec < 45 ? "text-rose-700 dark:text-rose-300" : "text-teal-700 dark:text-teal-300"}`}>
                {pingGapSec}s
              </span>
            </div>
            <input type="range" min={10} max={90} step={5} value={pingGapSec} onChange={(e) => setPingGapSec(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-slate-600 dark:text-slate-400">Role-Script Filter</span>
            <button
              type="button"
              onClick={() => setRoleFilter((v) => !v)}
              className={`rounded-md border px-2.5 py-1 font-mono font-semibold ${
                roleFilter
                  ? "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
                  : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
              }`}
            >
              {roleFilter ? "ACTIVE" : "OFF (RAW CUES)"}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["confirm", "Confirm Echo"],
              ["disconfirm", "Disconfirm"],
              ["flat", "Flat / Polished"],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setEchoResult(k)}
                className={`rounded-md border px-2 py-1.5 font-mono text-[11px] ${
                  echoResult === k
                    ? "border-teal-300 bg-teal-50 font-semibold text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                    : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <p className="text-slate-600 leading-relaxed dark:text-slate-400">{status.note}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// M08: THE ELICITATION SIMULATOR (Brown Module 4 Part 3)
// ============================================================================
export function M08Simulator() {
  const [promptStyle, setPromptStyle] = useState("understatement");
  const [credibilityAboveFloor, setCredibilityAboveFloor] = useState(true);
  const [operatorFirst, setOperatorFirst] = useState(true);

  const metrics = useMemo(() => {
    if (promptStyle === "direct") {
      return {
        pressure: 88,
        yieldPct: 14,
        badge: "DIRECT QUESTION: GUARD UP",
        tone: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
        note: "A direct question about a sensitive topic marks you as prying. Even if it is answered, the answer is guarded, and you are remembered as rude.",
      };
    }
    if (promptStyle !== "direct" && !credibilityAboveFloor) {
      return {
        pressure: 45,
        yieldPct: 22,
        badge: "TOO FAR FROM THE TRUTH",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "A statement or range wildly wrong marks you as someone who doesn't know the field. It earns a shrug, not a correction.",
      };
    }
    if (!operatorFirst) {
      return {
        pressure: 72,
        yieldPct: 28,
        badge: "NOTHING OFFERED TO MATCH",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "With no disclosure of your own beside the item, there is nothing to reciprocate and no signal that this is a conversation where such things are said.",
      };
    }
    return {
      pressure: 18,
      yieldPct: promptStyle === "normalization" ? 86 : 82,
      badge: "CORRECTION VOLUNTEERED",
      tone: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
      note:
        promptStyle === "normalization"
          ? "A range set near the truth invites a precise answer: “It's a lot closer to twelve hundred.” Your own disclosure made matching it feel natural."
          : "The urge to correct a wrong claim is stronger than the urge to confirm a right one. The detail arrives as their correction, with no question asked.",
    };
  }, [promptStyle, credibilityAboveFloor, operatorFirst]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Interactive Lab · Elicitation
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Elicitation Simulator
          </h4>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold ${metrics.tone}`}>
          {metrics.badge}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          ["direct", "Direct Question"],
          ["understatement", "Deliberate False Statement"],
          ["normalization", "Bracketing"],
        ].map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPromptStyle(k)}
            className={`rounded-xl border px-2.5 py-2 text-xs font-mono transition ${
              promptStyle === k
                ? "border-teal-300 bg-teal-50 font-semibold text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <button
          type="button"
          onClick={() => setCredibilityAboveFloor((v) => !v)}
          className={`rounded-xl border p-3 text-left font-mono ${
            credibilityAboveFloor
              ? "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200"
              : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
          }`}
        >
          <div className="text-[10px] text-slate-500">HOW CLOSE TO THE TRUTH</div>
          <div className="font-semibold">{credibilityAboveFloor ? "CLOSE ENOUGH TO DRAW A CORRECTION" : "WILDLY WRONG"}</div>
        </button>
        <button
          type="button"
          onClick={() => setOperatorFirst((v) => !v)}
          className={`rounded-xl border p-3 text-left font-mono ${
            operatorFirst
              ? "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200"
              : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          }`}
        >
          <div className="text-[10px] text-slate-500">QUID PRO QUO</div>
          <div className="font-semibold">{operatorFirst ? "YOU DISCLOSE SOMETHING FIRST" : "NOTHING OF YOURS OFFERED"}</div>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
        <div>
          <div className="flex justify-between font-mono text-slate-600 mb-1 dark:text-slate-400">
            <span>GUARD RAISED</span>
            <span className={`font-semibold tabular-nums ${metrics.pressure > 50 ? "text-rose-700" : "text-teal-700"}`}>
              {metrics.pressure}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
            <div className={`h-full transition-all ${metrics.pressure > 50 ? "bg-rose-500" : "bg-teal-600"}`} style={{ width: `${metrics.pressure}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between font-mono text-slate-600 mb-1 dark:text-slate-400">
            <span>DETAIL VOLUNTEERED</span>
            <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-300">{metrics.yieldPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
            <div className="h-full bg-blue-600 transition-all" style={{ width: `${metrics.yieldPct}%` }} />
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">{metrics.note}</p>
    </div>
  );
}

// ============================================================================
// M09: THE HIDDEN-TRACK SIMULATOR (Brown Module 2 Part 4)
// ============================================================================
const SYNTAX_MODES = {
  direct: {
    label: "Plain Assertion",
    sample: '"We think your regional leads should move to the new schedules in March."',
    gimmickPenalty: 0,
  },
  presupposition: {
    label: "When-or-Which Question",
    sample: '"When your team starts on the new schedules in March, which unit should go first?"',
    gimmickPenalty: 0,
  },
  gimmick: {
    label: "Marked Embedded Command",
    sample: '"A lot of directors find they can… feel confident… signing today."',
    gimmickPenalty: 55,
  },
};

export function M09Simulator() {
  const [buyIn, setBuyIn] = useState(55);
  const [syntax, setSyntax] = useState("presupposition");
  const [relevanceBridge, setRelevanceBridge] = useState(true);
  const [prePrimedCynicism, setPrePrimedCynicism] = useState(false);

  const mode = SYNTAX_MODES[syntax];
  const elasticityExceeded = syntax === "presupposition" && buyIn < 40;
  const radarTripRisk = Math.min(
    99,
    Math.max(
      5,
      mode.gimmickPenalty +
        (elasticityExceeded ? 55 : 0) +
        (prePrimedCynicism && syntax !== "direct" ? 38 : 0) +
        (!relevanceBridge ? 22 : 0)
    )
  );
  const tripped = radarTripRisk >= 55;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Interactive Lab · The Hidden Track
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Hidden-Track Simulator
          </h4>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold tabular-nums ${
            tripped
              ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
              : "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
          }`}
        >
          {tripped
            ? `RADAR TRIP (${radarTripRisk}%)`
            : `UNDER THE RADAR (${radarTripRisk}% RISK)`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {Object.entries(SYNTAX_MODES).map(([k, v]) => (
          <button
            key={k}
            type="button"
            onClick={() => setSyntax(k)}
            className={`rounded-xl border px-2.5 py-2 text-xs font-mono ${
              syntax === k
                ? "border-indigo-300 bg-indigo-50 font-semibold text-indigo-900 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
                : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 italic dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
        {mode.sample}
      </div>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
            <span>Agreement Already Earned</span>
            <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-300">{buyIn}%</span>
          </div>
          <input type="range" min={0} max={100} value={buyIn} onChange={(e) => setBuyIn(Number(e.target.value))} className="w-full accent-blue-600" />
        </div>
        <button
          type="button"
          onClick={() => setRelevanceBridge((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            relevanceBridge
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">BREAKING AUTOPILOT</div>
          <div className="font-semibold">{relevanceBridge ? "TIED TO THEIR PROBLEM" : "NOVELTY ONLY"}</div>
        </button>
        <button
          type="button"
          onClick={() => setPrePrimedCynicism((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            prePrimedCynicism
              ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
          }`}
        >
          <div className="text-[10px] text-slate-500">THE ROOM</div>
          <div className="font-semibold">{prePrimedCynicism ? "HEARS MANY PITCHES" : "ORDINARY ROOM"}</div>
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {syntax === "gimmick"
          ? "A command marked by a pause on each side and a falling pitch is exactly what a listener with persuasion knowledge catches. Once caught, sincerity collapses backward over everything said before it."
          : elasticityExceeded
          ? "The assumed step is too large for what has been agreed. An unearned leap is noticed, and the listener reexamines everything else you said. Ask the prior question aloud: whether, before when or which."
          : prePrimedCynicism && syntax !== "direct"
          ? "Rooms that hear many pitches arrive with persuasion knowledge primed. Even a light presupposition costs more there than it gains; make the argument in the open."
          : !relevanceBridge
          ? "A deviation that does not connect at once to something that matters to the listener reads as a gimmick."
          : "The assumed step is small and plausible, and the opening points straight at their problem. Used lightly, the third track adds weight to a clean argument."}
      </p>
    </div>
  );
}

// ============================================================================
// M10: THE COMPLIANCE-LADDER SIMULATOR (Brown Module 6 Part 2)
// ============================================================================
const RUNGS = [
  { id: 1, title: "Rung 1: A Look", desc: "Review a one-page error summary." },
  { id: 2, title: "Rung 2: The Cost", desc: "Agree the errors cost the team real hours each week." },
  { id: 3, title: "Rung 3: Their Design", desc: "Choose which three fields the new report keeps." },
  { id: 4, title: "Rung 4: The Pilot", desc: "Run the report they helped design for thirty days." },
];

export function M10Simulator() {
  const [rung, setRung] = useState(3);
  const [skippedTo4, setSkippedTo4] = useState(false);
  const [optionParity, setOptionParity] = useState(true);
  const [byafActive, setByafActive] = useState(true);

  const reactanceRisk = Math.min(
    98,
    Math.max(8, (skippedTo4 ? 58 : 12) + (!optionParity ? 42 : 0) - (byafActive ? 24 : 0))
  );
  const highReactance = reactanceRisk >= 50;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Interactive Lab · Sequences
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Compliance-Ladder Simulator
          </h4>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold tabular-nums ${
            highReactance
              ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
              : "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
          }`}
        >
          {highReactance
            ? `REACTANCE (${reactanceRisk}%)`
            : `LADDER HOLDING (${reactanceRisk}% RISK)`}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {RUNGS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              setSkippedTo4(r.id === 4 && rung < 3);
              setRung(r.id);
            }}
            className={`rounded-xl border p-2.5 text-left text-xs transition ${
              rung >= r.id
                ? "border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
            }`}
          >
            <div className="font-mono font-semibold">{r.title}</div>
            <div className="text-[10px] opacity-80 mt-0.5">{r.desc}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-3 text-xs">
        <button
          type="button"
          onClick={() => setOptionParity((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            optionParity
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">OPTION PARITY</div>
          <div className="font-semibold">{optionParity ? "BOTH OPTIONS ACCEPTABLE" : "DECOY OPTION"}</div>
        </button>
        <button
          type="button"
          onClick={() => setByafActive((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            byafActive
              ? "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
              : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">FREEDOM LINE</div>
          <div className="font-semibold">{byafActive ? "“YOU'RE FREE TO SAY NO”" : "NO FREEDOM LINE"}</div>
        </button>
        <button
          type="button"
          onClick={() => {
            setSkippedTo4(false);
            setOptionParity(true);
            setByafActive(true);
            setRung(3);
          }}
          className="rounded-xl border border-teal-300 bg-teal-50 p-2.5 font-mono font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
        >
          Reset the Ladder
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {skippedTo4
          ? "A rung was skipped, so the pilot arrives as a new decision rather than a continuation, and reactance fires. Step back a rung, or use the reset: “Where does this create a problem on your side?”"
          : !optionParity
          ? "A decoy set beside the option you want is recognized quickly by an experienced listener and costs credibility beyond this exchange. Watch for silent non-compliance: a quick, flat yes and then weeks of nothing."
          : !byafActive
          ? "No freedom line. Named at the steepest rung, “you're completely free to say no” removes the threat to resist, and the person who says yes owns the decision."
          : "Each rung is a small, performed yes, both options are ones you would accept, and the freedom is named at the steepest rung. The last request reads as a continuation."}
      </p>
    </div>
  );
}
