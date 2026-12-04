"use client";
import React, { useState, useMemo } from "react";

// ============================================================================
// M11: THE APERTURE & AGENCY SPECTRUM
// ============================================================================
export function M11Simulator() {
  const [narrowing, setNarrowing] = useState(65);
  const [voluntaryTrust, setVoluntaryTrust] = useState(75);
  const [workingMemoryLoad, setWorkingMemoryLoad] = useState(35);

  const state = useMemo(() => {
    if (workingMemoryLoad >= 75) {
      return {
        zone: "BREAK STATE: COGNITIVE OVERLOAD FREEZE",
        tone: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
        note: "Working memory saturated (fixed gaze, slowed blinks, passive 'whatever works'). High risk of Rebound Scrutiny tomorrow—pause and decompress instead of extracting a fragile nod.",
      };
    }
    if (narrowing >= 50 && voluntaryTrust < 40) {
      return {
        zone: "BREAK STATE: MANCHURIAN-LORE FALLACY",
        tone: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300",
        note: "Involuntary covert trance / 'bypassing the critical factor' fails controlled testing. Threat-driven narrowing shrinks Autonomy Margin and triggers Persuasion-Radar Trip + Psychological Reactance.",
      };
    }
    if (narrowing >= 50 && voluntaryTrust >= 40) {
      return {
        zone: "COOPERATIVE ABSORPTION (ATTENTIONAL NARROWING)",
        tone: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300",
        note: "Low-threat single-channel narrative focus + subject-side Trait Suggestibility. Peripheral turf noise blurs out while the counterpart's executive veto remains fully online.",
      };
    }
    return {
      zone: "WIDE-ANGLE CENTRAL-ROUTE SCRUTINY",
      tone: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300",
      note: "Broad aperture: subject is actively scanning exits, cross-checking spreadsheets, and auditing logical coherence.",
    };
  }, [narrowing, voluntaryTrust, workingMemoryLoad]);

  const apertureRadius = Math.max(14, 52 - (narrowing / 100) * 34);
  const dotX = 20 + (narrowing / 100) * 200;
  const dotY = 140 - (voluntaryTrust / 100) * 110;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            M11 Interactive Lab · Edge States &amp; Epistemic Audit
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Aperture &amp; Agency Spectrum
          </h4>
        </div>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-mono font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          EXECUTIVE VETO: ALWAYS ONLINE
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 items-center">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 240 160" className="w-full h-44 rounded-lg bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
            <rect x="20" y="20" width="100" height="60" fill="#2563EB" fillOpacity="0.09" />
            <rect x="120" y="20" width="100" height="60" fill="#0D9488" fillOpacity="0.11" />
            <rect x="20" y="80" width="100" height="60" fill="#F59E0B" fillOpacity="0.09" />
            <rect x="120" y="80" width="100" height="60" fill="#E11D48" fillOpacity="0.12" />
            <line x1="120" y1="20" x2="120" y2="140" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="20" y1="80" x2="220" y2="80" stroke="#CBD5E1" strokeDasharray="3 3" />
            <text x="70" y="34" textAnchor="middle" fill="#1D4ED8" fontSize="7.5" fontFamily="monospace" fontWeight="700">WIDE SCRUTINY</text>
            <text x="170" y="34" textAnchor="middle" fill="#0F766E" fontSize="7" fontFamily="monospace" fontWeight="700">COOPERATIVE FOCUS</text>
            <text x="70" y="132" textAnchor="middle" fill="#B45309" fontSize="7.5" fontFamily="monospace" fontWeight="700">OVERLOAD / FRICTION</text>
            <text x="170" y="128" textAnchor="middle" fill="#BE123C" fontSize="7.5" fontFamily="monospace" fontWeight="700">FALSIFIED ZONE</text>
            <text x="170" y="136" textAnchor="middle" fill="#E11D48" fontSize="6.5" fontFamily="monospace">(MANCHURIAN LORE)</text>
            <circle cx={dotX} cy={dotY} r={apertureRadius * 0.25} fill="#4F46E5" fillOpacity="0.22" stroke="#4F46E5" strokeWidth="1" />
            <circle cx={dotX} cy={dotY} r="4.5" fill="#4F46E5" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold ${state.tone}`}>
            {state.zone}
          </div>
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Focal Narrowing (Wide → 300mm)</span>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{narrowing}%</span>
            </div>
            <input type="range" min={0} max={100} value={narrowing} onChange={(e) => setNarrowing(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Voluntary Trust / Consent</span>
              <span className="font-semibold text-teal-700 tabular-nums dark:text-teal-300">{voluntaryTrust}%</span>
            </div>
            <input type="range" min={0} max={100} value={voluntaryTrust} onChange={(e) => setVoluntaryTrust(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Working-Memory Load / Fatigue</span>
              <span className={`font-semibold tabular-nums ${workingMemoryLoad >= 75 ? "text-amber-700" : "text-slate-900 dark:text-slate-200"}`}>
                {workingMemoryLoad}%
              </span>
            </div>
            <input type="range" min={0} max={100} value={workingMemoryLoad} onChange={(e) => setWorkingMemoryLoad(Number(e.target.value))} className="w-full accent-amber-600" />
          </div>
          <p className="text-slate-600 leading-relaxed dark:text-slate-400">{state.note}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// M12: THE FULL-PIPELINE SAFEGUARD GOVERNOR
// ============================================================================
const PIPELINE_STAGES = [
  { id: "T1", label: "M01–M02", name: "Operator & Authority", color: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200" },
  { id: "T2", label: "M03–M04", name: "BToE & Facial Sensor", color: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200" },
  { id: "T3", label: "M05–M06", name: "Needs & FATE Engine", color: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200" },
  { id: "T4", label: "M07–M08", name: "6-Min Loop & Elicitation", color: "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200" },
  { id: "T5", label: "M09–M10", name: "Priming & Compliance", color: "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200" },
  { id: "T6", label: "M11–M12", name: "Evergreen Safeguard", color: "border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200" },
];

export function M12Simulator() {
  const [horizon, setHorizon] = useState("multi");
  const [safeguardOn, setSafeguardOn] = useState(true);
  const [paternalisticUrge, setPaternalisticUrge] = useState(false);
  const [constraintVerified, setConstraintVerified] = useState(true);

  const trustIndex = useMemo(() => {
    if (!safeguardOn || paternalisticUrge) {
      return horizon === "multi" ? 22 : 58;
    }
    return horizon === "multi" ? 94 : 82;
  }, [horizon, safeguardOn, paternalisticUrge]);

  const decayLagWarning = horizon === "multi" && (!safeguardOn || paternalisticUrge);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400">
            M12 Interactive Lab · Closing Governor
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Full-Pipeline Safeguard Governor
          </h4>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold tabular-nums ${
            trustIndex >= 75
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
              : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
          }`}
        >
          TRUST &amp; AGENCY INDEX: {trustIndex}%
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {PIPELINE_STAGES.map((st) => (
          <div
            key={st.id}
            className={`rounded-xl border p-2.5 text-center ${
              decayLagWarning && st.id === "T6"
                ? "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                : st.color
            }`}
          >
            <div className="text-[10px] font-mono opacity-80">{st.label}</div>
            <div className="text-[11px] font-semibold mt-0.5 leading-tight">{st.name}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
        <button
          type="button"
          onClick={() => setHorizon((h) => (h === "multi" ? "oneshot" : "multi"))}
          className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left font-mono text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        >
          <div className="text-[10px] text-slate-500">INTERACTION HORIZON</div>
          <div className="font-semibold">{horizon === "multi" ? "MULTI-CYCLE NETWORK" : "1-SHOT ENCOUNTER"}</div>
        </button>
        <button
          type="button"
          onClick={() => setSafeguardOn((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            safeguardOn
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">EVERGREEN SAFEGUARD</div>
          <div className="font-semibold">{safeguardOn ? "STEWARDSHIP LOCKED" : "PRESSURE SHORTCUT"}</div>
        </button>
        <button
          type="button"
          onClick={() => setPaternalisticUrge((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            paternalisticUrge
              ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
          }`}
        >
          <div className="text-[10px] text-slate-500">OPERATOR DRIFT CHECK</div>
          <div className="font-semibold">{paternalisticUrge ? "PATERNALISTIC OVERRIDE" : "AGENCY RESPECTED"}</div>
        </button>
        <button
          type="button"
          onClick={() => setConstraintVerified((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            constraintVerified
              ? "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
              : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">COUNTER-DEFENSE</div>
          <div className="font-semibold">{constraintVerified ? "CONSTRAINT VERIFIED" : "REFLEXIVE REJECTION"}</div>
        </button>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-400">
        {decayLagWarning
          ? "Break State — Trust-Decay Lag triggered: polite rooms conceal detection, then quietly withdraw referrals and candor across future cycles. Even well-intentioned Paternalistic Override erodes iterated trust."
          : !constraintVerified
          ? "Warning: Deploying Counter-Manipulation Inoculation without a 10-second Constraint Verification risks walking away from legitimate, verifiable external deadlines."
          : "Full pipeline balanced (Sensor → Interpreter → Actuator → Safeguard). Consistent Evergreen stewardship compounds into a long-term trust moat."}
      </p>
    </div>
  );
}
