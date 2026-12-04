"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// L1: YIELDING WATER VS. BRACED ARMOR
// ============================================================================
function L1Model() {
  const [force, setForce] = useState(45);
  const [stance, setStance] = useState("yield"); // brace | yield
  const [phase, setPhase] = useState("reversal");

  const shattered = stance === "brace" && force >= 65;
  const safetyFelt = stance === "yield" ? Math.max(40, 95 - force * 0.3) : Math.max(10, 75 - force * 0.85);

  const phases = [
    { id: "premise", step: "Premise", label: "Pain Arrives", caption: "A loved one brings sharp anger or hurt into the room." },
    { id: "pressure", step: "Trap", label: "Braced Wall Shatters", caption: "Rigid armor amplifies impact until defensiveness cracks trust." },
    { id: "reversal", step: "Reversal", label: "Drop the Shoulders", caption: "Exhaling to receive instead of defend turns a rigid wall into open water." },
    { id: "ripple", step: "Ripple", label: "Co-Regulation", caption: "Your un-armored nervous system lets the other person drop their guard too." },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") { setForce(30); setStance("yield"); }
    else if (id === "pressure") { setForce(82); setStance("brace"); }
    else if (id === "reversal") { setForce(75); setStance("yield"); }
    else { setForce(40); setStance("yield"); }
  };

  return (
    <PictorialStage
      code="SANCTUARY L1"
      title="Yielding Water vs. Braced Armor"
      statusTone={shattered ? "break" : stance === "brace" ? "tension" : "calm"}
      statusLabel={shattered ? "BREAK STATE: ARMOR FRACTURE" : stance === "yield" ? "RECEIVING PRESENCE" : "BRACED DEFENSE"}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 200" className="w-full max-w-lg">
          {/* Incoming wave */}
          <path
            d={`M 40 100 Q ${95 + force * 0.4} ${100 - force * 0.55} 185 100`}
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3"
          />
          <text x="96" y="48" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#4338CA">
            EMOTIONAL WAVE ({force}%)
          </text>

          {stance === "brace" ? (
            <g>
              <rect x="215" y="42" width="22" height="116" rx="3" fill={shattered ? "#FFE4E6" : "#E2E8F0"} stroke={shattered ? "#E11D48" : "#0F172A"} strokeWidth="2.5" />
              {shattered && (
                <path d="M 215 70 L 237 92 L 218 112 L 236 138" fill="none" stroke="#E11D48" strokeWidth="2.5" />
              )}
              <text x="295" y="104" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={shattered ? "#BE123C" : "#475569"}>
                {shattered ? "SHATTERED CONTACT" : "RIGID SOLVER ARMOR"}
              </text>
            </g>
          ) : (
            <g>
              <path d="M 220 42 Q 252 100 220 158" fill="none" stroke="#0D9488" strokeWidth="3.5" />
              <path d="M 244 54 Q 272 100 244 146" fill="none" stroke="#0D9488" strokeWidth="2" strokeOpacity="0.6" />
              <path d="M 268 68 Q 290 100 268 132" fill="none" stroke="#0D9488" strokeWidth="1.5" strokeOpacity="0.35" />
              <text x="335" y="104" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                DISPERSED &amp; MET
              </text>
            </g>
          )}
        </svg>
      }
      readout={
        <div className="space-y-3 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">RELATIONAL SAFETY</span>
            <span className={`font-bold tabular-nums ${shattered ? "text-rose-600" : "text-indigo-700 dark:text-indigo-300"}`}>
              {Math.round(safetyFelt)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
            <div
              className={`h-full transition-all ${shattered ? "bg-rose-500" : "bg-indigo-600"}`}
              style={{ width: `${Math.round(safetyFelt)}%` }}
            />
          </div>
          <p className="font-sans text-xs text-slate-500">
            {stance === "yield"
              ? "Physiological safety invites the other nervous system to un-armor."
              : "Fixing or defending while braced turns closeness into friction."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between font-mono text-xs mb-1">
              <span className="text-slate-500">EMOTIONAL INTENSITY</span>
              <span className="font-semibold tabular-nums">{force}%</span>
            </div>
            <input type="range" min={10} max={100} value={force} onChange={(e) => setForce(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
            <button type="button" onClick={() => setStance("brace")} className={`rounded-lg border py-2 ${stance === "brace" ? "border-rose-300 bg-rose-50 text-rose-700 font-semibold" : "border-slate-200 text-slate-600"}`}>
              Braced Armor
            </button>
            <button type="button" onClick={() => setStance("yield")} className={`rounded-lg border py-2 ${stance === "yield" ? "border-indigo-300 bg-indigo-50 text-indigo-800 font-semibold" : "border-slate-200 text-slate-600"}`}>
              Yielding Presence
            </button>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// L2: THE MUTUAL APERTURE (I-It vs. I-Thou)
// ============================================================================
function L2Model() {
  const [aperture, setAperture] = useState(72); // 0=narrow I-It analysis, 100=wide I-Thou resonance
  const [phase, setPhase] = useState("reversal");
  const isItBreak = aperture <= 28;

  const phases = [
    { id: "premise", step: "Premise", label: "Diagnostic Habit", caption: "Work profiling narrows your lens to classify, predict, and manage." },
    { id: "pressure", step: "Trap", label: "I–It Flattening", caption: "Analyzing a loved one shrinks them into an object—killing mutual presence." },
    { id: "reversal", step: "Reversal", label: "Widen the Aperture", caption: "Setting aside labels opens an overlapping space where both people are subjects." },
    { id: "ripple", step: "Ripple", label: "Holding Resonance", caption: "The listener feels seen without being solved or managed." },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAperture(42);
    else if (id === "pressure") setAperture(14);
    else if (id === "reversal") setAperture(78);
    else setAperture(90);
  };

  const r = 24 + (aperture / 100) * 46;
  const dist = 128 - (aperture / 100) * 68;

  return (
    <PictorialStage
      code="SANCTUARY L2"
      title="The Mutual Aperture (I–It vs. I–Thou)"
      statusTone={isItBreak ? "break" : aperture >= 60 ? "calm" : "tension"}
      statusLabel={isItBreak ? "BREAK STATE: I–IT OBJECTIFICATION" : aperture >= 60 ? "I–THOU MUTUALITY" : "MIXED LENS"}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 200" className="w-full max-w-lg">
          <circle cx={210 - dist} cy="100" r={r} fill="#4F46E5" fillOpacity="0.14" stroke="#4F46E5" strokeWidth="2" />
          <circle cx={210 + dist} cy="100" r={r} fill={isItBreak ? "#E11D48" : "#0D9488"} fillOpacity="0.14" stroke={isItBreak ? "#E11D48" : "#0D9488"} strokeWidth="2" />
          <text x={210 - dist} y="103" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#312E81">
            I (SELF)
          </text>
          <text x={210 + dist} y="103" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={isItBreak ? "#9F1239" : "#115E59"}>
            {isItBreak ? "IT (OBJECT)" : "THOU (PERSON)"}
          </text>
          <text x="210" y="182" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={isItBreak ? "#E11D48" : "#4F46E5"}>
            {isItBreak ? "AGENDA GAP — ZERO OVERLAP" : "THE BETWEEN — MUTUAL RECOGNITION"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">PRESENCE APERTURE</span>
            <span className="font-bold tabular-nums text-indigo-700 dark:text-indigo-300">{aperture}%</span>
          </div>
          <p className="font-sans text-xs text-slate-500">
            {isItBreak
              ? "Tool-brain active: you are profiling a person who asked to be met."
              : "Diagnostic agenda suspended; shared field of resonance open."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">I–IT → I–THOU APERTURE</span>
            <span className="font-semibold tabular-nums">{aperture}%</span>
          </div>
          <input type="range" min={5} max={100} value={aperture} onChange={(e) => setAperture(Number(e.target.value))} className="w-full accent-indigo-600" />
        </div>
      }
    />
  );
}

// ============================================================================
// L3: METAMESSAGE DISTANCE FIELD (Poetics of Connection)
// ============================================================================
function L3Model() {
  const [space, setSpace] = useState(50);
  const [phase, setPhase] = useState("reversal");
  const breakState = space <= 20 || space >= 82;

  const phases = [
    { id: "premise", step: "Premise", label: "Two Twin Drives", caption: "Every close bond balances belonging with intact personal space." },
    { id: "pressure", step: "Trap", label: "Smother or Freeze", caption: "Too tight erases selfhood; too distant feels like quiet abandonment." },
    { id: "reversal", step: "Reversal", label: "Name the Metamessage", caption: "Honoring both closeness and separateness without rescuing face." },
    { id: "ripple", step: "Ripple", label: "Clean Air Between", caption: "Words carry warmth and honesty at the same time." },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setSpace(45);
    else if (id === "pressure") setSpace(12);
    else if (id === "reversal") setSpace(52);
    else setSpace(50);
  };

  const gap = 22 + (space / 100) * 180;

  return (
    <PictorialStage
      code="SANCTUARY L3"
      title="The Closeness–Space Balance Field"
      statusTone={breakState ? "break" : "calm"}
      statusLabel={space <= 20 ? "BREAK STATE: FUSION / SMOTHER" : space >= 82 ? "BREAK STATE: ICY WITHDRAWAL" : "HONORING MIDDLE"}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 190" className="w-full max-w-lg">
          <circle cx={210 - gap / 2} cy="95" r="34" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
          <circle cx={210 + gap / 2} cy="95" r="34" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.5" />
          <text x={210 - gap / 2} y="98" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#312E81">YOU</text>
          <text x={210 + gap / 2} y="98" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#115E59">OTHER</text>
          <line x1={210 - gap / 2 + 34} y1="95" x2={210 + gap / 2 - 34} y2="95" stroke={breakState ? "#E11D48" : "#64748B"} strokeDasharray="4 3" strokeWidth="2" />
          <text x="210" y="168" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={breakState ? "#E11D48" : "#475569"}>
            {space <= 20 ? "NO BOUNDARY AIR" : space >= 82 ? "CONNECTION SEVERED" : "INVOLVEMENT + INDEPENDENCE"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">RELATIONAL BREATHING ROOM</span>
            <span className="font-bold tabular-nums">{space}%</span>
          </div>
          <p className="font-sans text-xs text-slate-500">
            Tannen's metamessage insight: honor both closeness and space aloud.
          </p>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">CLOSENESS ↔ SPACE</span>
            <span className="font-semibold tabular-nums">{space}%</span>
          </div>
          <input type="range" min={0} max={100} value={space} onChange={(e) => setSpace(Number(e.target.value))} className="w-full accent-indigo-600" />
        </div>
      }
    />
  );
}

// ============================================================================
// L4: TENSIONED BRIDGE VS. CODE-SWITCHER (Relational Ecosystem)
// ============================================================================
function L4Model() {
  const [drift, setDrift] = useState(32);
  const [mode, setMode] = useState("bridge"); // switch | bridge
  const [phase, setPhase] = useState("reversal");
  const snapped = mode === "switch" && drift >= 65;

  const phases = [
    { id: "premise", step: "Premise", label: "Two Different Worlds", caption: "Family cultures, work tribes, and languages pull across real differences." },
    { id: "pressure", step: "Trap", label: "Code-Switching Tear", caption: "Chameleon self-erasure stretches you thin until identity cracks." },
    { id: "reversal", step: "Reversal", label: "Become a Bridge", caption: "Stay rooted in your own center while translating clearly between both shores." },
    { id: "ripple", step: "Ripple", label: "Co-Authored Ecosystem", caption: "Differences become navigable terrain rather than hidden loyalty tests." },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") { setDrift(25); setMode("bridge"); }
    else if (id === "pressure") { setDrift(82); setMode("switch"); }
    else if (id === "reversal") { setDrift(75); setMode("bridge"); }
    else { setDrift(55); setMode("bridge"); }
  };

  const bankOffset = (drift / 100) * 55;

  return (
    <PictorialStage
      code="SANCTUARY L4"
      title="Tensioned Bridge vs. Stretched Code-Switcher"
      statusTone={snapped ? "break" : mode === "switch" ? "tension" : "calm"}
      statusLabel={snapped ? "BREAK STATE: IDENTITY FRACTURE" : mode === "bridge" ? "ANCHORED BRIDGE" : "SELF-ERASURE"}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 200" className="w-full max-w-lg">
          <rect x={24} y="128" width={95} height="48" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="71" y="156" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#312E81">WORLD A</text>

          <rect x={250 + bankOffset} y="128" width={95} height="48" rx="6" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
          <text x={297 + bankOffset} y="156" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#115E59">WORLD B</text>

          {mode === "bridge" ? (
            <g>
              <line x1="119" y1="130" x2={250 + bankOffset} y2="130" stroke="#0F172A" strokeWidth="4" />
              <circle cx={(119 + 250 + bankOffset) / 2} cy="92" r="14" fill="#4F46E5" />
              <text x={(119 + 250 + bankOffset) / 2} y="95" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#FFFFFF">ROOT</text>
            </g>
          ) : (
            <g>
              <line x1="119" y1="138" x2={250 + bankOffset} y2="138" stroke={snapped ? "#E11D48" : "#D97706"} strokeWidth="2" strokeDasharray={snapped ? "4 6" : "none"} />
              <text x="210" y="96" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={snapped ? "#BE123C" : "#B45309"}>
                {snapped ? "SELF SPLIT IN TWO" : "PERFORMING BOTH SIDES"}
              </text>
            </g>
          )}
        </svg>
      }
      readout={
        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">CULTURAL / VALUE GAP</span>
            <span className="font-bold tabular-nums">{drift}%</span>
          </div>
          <p className="font-sans text-xs text-slate-500">
            Hold differentiation cleanly: translate across worlds without abandoning your voice.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between font-mono text-xs mb-1">
              <span className="text-slate-500">WORLD GAP</span>
              <span className="font-semibold tabular-nums">{drift}%</span>
            </div>
            <input type="range" min={10} max={100} value={drift} onChange={(e) => setDrift(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
            <button type="button" onClick={() => setMode("switch")} className={`rounded-lg border py-2 ${mode === "switch" ? "border-rose-300 bg-rose-50 text-rose-700 font-semibold" : "border-slate-200 text-slate-600"}`}>
              Code-Switch
            </button>
            <button type="button" onClick={() => setMode("bridge")} className={`rounded-lg border py-2 ${mode === "bridge" ? "border-indigo-300 bg-indigo-50 text-indigo-800 font-semibold" : "border-slate-200 text-slate-600"}`}>
              Anchored Bridge
            </button>
          </div>
        </div>
      }
    />
  );
}

export function SanctuaryModel({ layerId }) {
  if (layerId === "L1") return <L1Model />;
  if (layerId === "L2") return <L2Model />;
  if (layerId === "L3") return <L3Model />;
  if (layerId === "L4") return <L4Model />;
  return null;
}
