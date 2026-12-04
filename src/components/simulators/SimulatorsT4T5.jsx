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
// M08: THE VAULT PRESSURE EQUALIZER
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
        badge: "BREAK STATE: INTERROGATION REFLEX LOCKED",
        tone: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
        note: "Direct prosecutorial questioning slams the blast door shut—yielding only sanitized passive-voice boilerplate.",
      };
    }
    if (promptStyle === "understatement" && !credibilityAboveFloor) {
      return {
        pressure: 45,
        yieldPct: 22,
        badge: "BELOW CREDIBILITY FLOOR",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "Naive misstatement collapsed Authority Architecture (M02). Subject feeds you a simplified brush-off to end the call.",
      };
    }
    if (!operatorFirst) {
      return {
        pressure: 72,
        yieldPct: 28,
        badge: "ASYMMETRIC DISCLOSURE TRAP",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "Asking a lower-power counterpart to go 'off the record' without offering reciprocal vulnerability first thickens the Protective Mask.",
      };
    }
    return {
      pressure: 18,
      yieldPct: promptStyle === "normalization" ? 86 : 82,
      badge: "PRESSURE EQUALIZED · VAULT OPEN",
      tone: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
      note:
        promptStyle === "normalization"
          ? "Third-person normalization + operator-first candor removed the Hidden Fear Map sting; unguarded operational detail volunteered."
          : "Plausible insider understatement above the Credibility Floor triggered voluntary correction with zero courtroom threat.",
    };
  }, [promptStyle, credibilityAboveFloor, operatorFirst]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400">
            M08 Interactive Lab · Mask &amp; Elicitation
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Vault Pressure Equalizer
          </h4>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold ${metrics.tone}`}>
          {metrics.badge}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          ["direct", "Direct Interrogation"],
          ["understatement", "Understatement Probe"],
          ["normalization", "3rd-Person Normalization"],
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
          <div className="text-[10px] text-slate-500">CREDIBILITY FLOOR</div>
          <div className="font-semibold">{credibilityAboveFloor ? "ABOVE FLOOR (15–20% OFF)" : "BELOW FLOOR (NAIVE GUESS)"}</div>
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
          <div className="text-[10px] text-slate-500">CONTROLLED REGRESSION</div>
          <div className="font-semibold">{operatorFirst ? "OPERATOR-FIRST CANDOR" : "ASKED SUBJECT FIRST (TRAP)"}</div>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
        <div>
          <div className="flex justify-between font-mono text-slate-600 mb-1 dark:text-slate-400">
            <span>SUBJECT THREAT PRESSURE</span>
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
            <span>INFORMATION YIELD</span>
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
// M09: THE ATTENTIONAL GATE & PRESUPPOSITION FILTER
// ============================================================================
const SYNTAX_MODES = {
  direct: {
    label: "Direct Assertion",
    sample: '"You should adopt our Q3 rollout timeline for your regional leads."',
    gimmickPenalty: 0,
  },
  presupposition: {
    label: "Calibrated Presupposition",
    sample: '"Before we finalize the Q3 rollout, which regional lead needs sandbox access first?"',
    gimmickPenalty: 0,
  },
  gimmick: {
    label: "NLP Embedded Gimmick",
    sample: '"Once you *feel* ready... you will *naturally sign today* on Visa or Mastercard."',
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
            M09 Interactive Lab · Salience &amp; Framing
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Attentional Gate &amp; Presupposition Filter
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
            ? `BREAK STATE: RADAR TRIP (${radarTripRisk}%)`
            : `CLEAN SALIENCE PASS (${radarTripRisk}% RISK)`}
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
            <span>Subject Buy-In</span>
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
          <div className="text-[10px] text-slate-500">PATTERN INTERRUPT</div>
          <div className="font-semibold">{relevanceBridge ? "RELEVANCE BRIDGE ON" : "NO BRIDGE (GIMMICK)"}</div>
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
          <div className="text-[10px] text-slate-500">ROOM VIGILANCE</div>
          <div className="font-semibold">{prePrimedCynicism ? "PRE-PRIMED CYNICISM" : "NORMAL BASELINE"}</div>
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {syntax === "gimmick"
          ? "NLP embedded commands and assumptive gimmicks fail replication and immediately fire Persuasion-Radar Trip."
          : elasticityExceeded
          ? "Presupposition Elasticity Limit exceeded: Buy-in (<40%) is too low to embed a rollout commitment. Drop back to Elicitation Probe (M08)."
          : prePrimedCynicism && syntax !== "direct"
          ? "Pre-Primed Cynicism active: even clean presuppositions trip alarms in adversarial procurement rooms—switch to plain Central-Route transparency."
          : "Syntax sits comfortably inside the Presupposition Elasticity Limit with an active Relevance Bridge."}
      </p>
    </div>
  );
}

// ============================================================================
// M10: THE CANAL LOCK & REACTANCE GAUGE
// ============================================================================
const RUNGS = [
  { id: 1, title: "Rung 1: Micro-Attention", desc: "Review 1-page error summary (2 min)." },
  { id: 2, title: "Rung 2: Shared Premise", desc: "Confirm 14 lost staff hours/week." },
  { id: 3, title: "Rung 3: Co-Design", desc: "Subject picks which 3 fields survive." },
  { id: 4, title: "Rung 4: Activation", desc: "30-day pilot of co-authored workflow." },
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
            M10 Interactive Lab · Compliance Escalation
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Canal Lock &amp; Reactance Gauge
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
            ? `BREAK STATE: REACTANCE (${reactanceRisk}%)`
            : `HYDRAULIC MOMENTUM (${reactanceRisk}% RISK)`}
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
          <div className="text-[10px] text-slate-500">DOUBLE-BIND PARITY</div>
          <div className="font-semibold">{optionParity ? "OPTION-SET PARITY" : "STRAWMAN DECOY"}</div>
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
          <div className="text-[10px] text-slate-500">AUTONOMY EXIT (BYAF)</div>
          <div className="font-semibold">{byafActive ? "EXPLICIT 'YOUR CALL'" : "NO EXIT RAMP"}</div>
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
          Restore Freedom (Reset)
        </button>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {skippedTo4
          ? "Skipped Rung 3 (Co-Design) and jumped straight to Activation! Psychological Reactance fired—drop down one rung and restore freedom."
          : !optionParity
          ? "Lopsided strawman decoy detected. Sharp counterparts tag rigged binds immediately (Persuasion-Radar Trip / Silent Non-Compliance)."
          : "Canal lock chambers rising evenly with Option-Set Parity and explicit freedom affirmation (BYAF), roughly doubling durable voluntary compliance."}
      </p>
    </div>
  );
}
