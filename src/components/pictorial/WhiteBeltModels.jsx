"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// W1: THE AUTONOMIC RELIEF VALVE (Body Under Fire)
// ============================================================================
export function W1Model() {
  const [load, setLoad] = useState(38);
  const [mode, setMode] = useState("valve"); // goal | valve
  const [phase, setPhase] = useState("reversal");

  const effectivePressure = mode === "valve" ? Math.max(8, load * 0.48) : load;
  const breakState = effectivePressure >= 74;
  const execBandwidth = Math.max(
    6,
    Math.round(100 - Math.pow(effectivePressure / 100, 1.45) * 92)
  );

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Calm Chamber",
      caption: "Under low load, willpower holds posture open and signals stay quiet.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Goal Intention Jams",
      caption: "Above 74% pressure, vague goals lock Jaw-Throat-Chest and crush executive clarity.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "If-Then Relief Valve",
      caption: "Tying Tell #1 directly to an exhale vents pressure before deliberation stalls.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Bandwidth Preserved",
      caption: "Because the jaw unlocks early, you hear tone, pick one feeling word, and choose.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setLoad(22);
      setMode("goal");
    } else if (id === "pressure") {
      setLoad(86);
      setMode("goal");
    } else if (id === "reversal") {
      setLoad(86);
      setMode("valve");
    } else {
      setLoad(64);
      setMode("valve");
    }
  };

  const pistonY = 170 - (effectivePressure / 100) * 110;
  const valveAngle = mode === "valve" && load > 35 ? -36 : 0;

  // Curve dot coordinate (x: 15..165, y: curve of bandwidth)
  const dotX = 16 + (effectivePressure / 100) * 144;
  const dotY = 92 - (execBandwidth / 100) * 74;

  return (
    <PictorialStage
      code="Module 1"
      title="The Autonomic Relief Valve"
      statusTone={breakState ? "break" : effectivePressure >= 50 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: EXECUTIVE LOCK"
          : mode === "valve"
          ? "IF-THEN VENTING"
          : "GOAL WILLPOWER ONLY"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Chamber walls */}
          <rect
            x="70"
            y="28"
            width="150"
            height="162"
            rx="10"
            fill="#ffffff"
            stroke={breakState ? "#E11D48" : "#0F172A"}
            strokeWidth="2.5"
          />
          {/* Pressure fill */}
          <rect
            x="73"
            y={pistonY}
            width="144"
            height={188 - pistonY}
            rx="6"
            fill={breakState ? "#FFE4E6" : effectivePressure > 52 ? "#FEF3C7" : "#CCFBF1"}
          />
          {/* Piston */}
          <line
            x1="72"
            y1={pistonY}
            x2="218"
            y2={pistonY}
            stroke={breakState ? "#E11D48" : "#0F172A"}
            strokeWidth="3"
          />
          <text
            x="145"
            y={Math.max(46, pistonY - 8)}
            textAnchor="middle"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#E11D48" : "#0F172A"}
          >
            {breakState ? "CHAMBER OVERLOAD" : `INTERNAL LOAD ${Math.round(effectivePressure)}%`}
          </text>

          {/* 3 Somatic Tell Sensors */}
          {[
            { y: 162, lbl: "1. JAW CLENCH", on: load >= 25 },
            { y: 126, lbl: "2. THROAT TIGHT", on: load >= 50 },
            { y: 90, lbl: "3. CHEST HEAT", on: load >= 70 },
          ].map((s) => (
            <g key={s.lbl}>
              <circle
                cx="42"
                cy={s.y}
                r="7"
                fill={s.on ? "#D97706" : "#E2E8F0"}
                stroke="#0F172A"
                strokeWidth="1.5"
              />
              <line x1="49" y1={s.y} x2="70" y2={s.y} stroke="#94A3B8" strokeDasharray="3 2" />
              <text x="10" y={s.y - 11} fontSize="8.5" fontFamily="monospace" fontWeight="600" fill="#475569">
                {s.lbl}
              </text>
            </g>
          ))}

          {/* Relief Pipe & Valve Flap */}
          <path
            d="M 220 74 L 295 74 L 295 104"
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.5"
          />
          <g transform={`translate(250, 74) rotate(${valveAngle})`}>
            <rect
              x="-16"
              y="-5"
              width="32"
              height="10"
              rx="3"
              fill={mode === "valve" ? "#0D9488" : "#E11D48"}
            />
          </g>
          <text x="275" y="54" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={mode === "valve" ? "#0D9488" : "#E11D48"}>
            {mode === "valve" ? "IF-THEN EXHALE OPEN" : "VALVE JAMMED CLOSED"}
          </text>

          {/* Exhale stream */}
          {mode === "valve" && (
            <g>
              <path d="M 295 108 Q 295 142 332 152" fill="none" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="5 3" />
              <circle cx="342" cy="154" r="24" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
              <text x="342" y="151" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                2-BEAT
              </text>
              <text x="342" y="163" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                RELEASE
              </text>
            </g>
          )}

          {/* Executive Window at Top */}
          <rect
            x="105"
            y="10"
            width="80"
            height="14"
            rx="4"
            fill={breakState ? "#FFE4E6" : "#DBEAFE"}
            stroke={breakState ? "#E11D48" : "#2563EB"}
            strokeWidth="1.5"
          />
          <text x="145" y="20" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#1D4ED8"}>
            {breakState ? "SPEECH HIJACKED" : "CHOICE ONLINE"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Executive Bandwidth
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {execBandwidth}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="92" x2="164" y2="92" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="92" stroke="#CBD5E1" />
            <rect x="122" y="14" width="42" height="78" fill="#E11D48" fillOpacity="0.08" />
            <path
              d="M 16 18 Q 88 22 160 88"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2"
            />
            <circle
              cx={dotX}
              cy={dotY}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="142" y="26" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#E11D48">
              HIJACK
            </text>
            <text x="90" y="105" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              AUTONOMIC PRESSURE →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">ROOM PRESSURE LOAD</span>
              <span className="font-semibold tabular-nums">{load}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              value={load}
              onChange={(e) => setLoad(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setMode("goal")}
              className={`rounded-lg border px-2.5 py-2 transition ${
                mode === "goal"
                  ? "border-rose-300 bg-rose-50 font-semibold text-rose-700"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              Goal Intention
            </button>
            <button
              type="button"
              onClick={() => setMode("valve")}
              className={`rounded-lg border px-2.5 py-2 transition ${
                mode === "valve"
                  ? "border-teal-300 bg-teal-50 font-semibold text-teal-800"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              If-Then Valve
            </button>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W2: THE WEIGHTED GRAVITY BASIN (Home Base & Fallbacks)
// ============================================================================
export function W2Model() {
  const [tilt, setTilt] = useState(28); // -100 (Expert/Diplomat) to +100 (Armor/Observer)
  const [phase, setPhase] = useState("reversal");

  const absTilt = Math.abs(tilt);
  const dropped = absTilt > 65;
  const sideLabel = tilt < 0 ? "LEFT CHUTE: EXPERT / PLEASER" : "RIGHT CHUTE: ARMOR / FREEZE";
  const energyCost = Math.min(100, Math.round(12 + Math.pow(absTilt / 100, 1.5) * 88));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Seated at Home Base",
      caption: "Centered in Strategist/Peer poise, minor bumps roll naturally back to equilibrium.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Past the Basin Rim",
      caption: "Beyond ±65 stress tilt, your weight tips over the rim into an automatic fallback chute.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Mid-Slope Catch",
      caption: "Spotting the exact inner sentence before the rim lets you step back toward center.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Fast Recovery",
      caption: "Early catches recover in seconds; chute drops take hours of post-meeting repair.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setTilt(8);
    else if (id === "pressure") setTilt(-84);
    else if (id === "reversal") setTilt(42);
    else setTilt(-18);
  };

  // Sphere along parabolic bowl x: 210 + (tilt/100)*135
  const ballX = 210 + (tilt / 100) * 140;
  const norm = Math.min(1, absTilt / 65);
  const ballY = dropped ? 172 : 148 - Math.pow(norm, 2) * 68;

  return (
    <PictorialStage
      code="Module 2"
      title="The Weighted Gravity Basin"
      statusTone={dropped ? "break" : absTilt >= 45 ? "tension" : "equilibrium"}
      statusLabel={
        dropped
          ? "BREAK STATE: FALLBACK DROP"
          : absTilt >= 45
          ? "ON BASIN RIM (CATCHABLE)"
          : "CENTERED AT HOME BASE"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("premise")}
      scene={
        <svg viewBox="0 0 420 210" className="w-full max-w-lg">
          {/* Left & Right drop zones */}
          <rect x="16" y="135" width="76" height="58" rx="8" fill={tilt < -65 ? "#FFE4E6" : "#F8FAFC"} stroke={tilt < -65 ? "#E11D48" : "#CBD5E1"} />
          <text x="54" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={tilt < -65 ? "#BE123C" : "#64748B"}>OVER-EXPLAIN</text>
          <text x="54" y="170" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#94A3B8">FALLBACK</text>

          <rect x="328" y="135" width="76" height="58" rx="8" fill={tilt > 65 ? "#FFE4E6" : "#F8FAFC"} stroke={tilt > 65 ? "#E11D48" : "#CBD5E1"} />
          <text x="366" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={tilt > 65 ? "#BE123C" : "#64748B"}>COLD ARMOR</text>
          <text x="366" y="170" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#94A3B8">WITHDRAWAL</text>

          {/* Parabolic Basin */}
          <path
            d="M 40 135 L 92 135 Q 118 78 130 78 Q 210 198 290 78 Q 302 78 328 135 L 380 135"
            fill="none"
            stroke="#0F172A"
            strokeWidth="3"
          />
          {/* Threshold rim markers */}
          <line x1="122" y1="62" x2="122" y2="105" stroke="#D97706" strokeDasharray="3 3" />
          <line x1="298" y1="62" x2="298" y2="105" stroke="#D97706" strokeDasharray="3 3" />
          <text x="210" y="182" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0D9488">
            HOME BASE EQUILIBRIUM
          </text>
          <text x="210" y="52" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#D97706">
            {dropped ? sideLabel : "CATCH THRESHOLD RIM (±65%)"}
          </text>

          {/* Ball */}
          <circle
            cx={ballX}
            cy={ballY}
            r="14"
            fill={dropped ? "#E11D48" : absTilt >= 45 ? "#D97706" : "#0D9488"}
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <text x={ballX} y={ballY + 3.5} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#ffffff">
            YOU
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-500">RECOVERY &amp; EGO COST</span>
            <span className={`font-bold tabular-nums ${dropped ? "text-rose-600" : "text-slate-900 dark:text-slate-100"}`}>
              {energyCost}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="90" y1="12" x2="90" y2="95" stroke="#CBD5E1" strokeDasharray="3 3" />
            <path d="M 18 22 Q 90 100 162 22" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={90 + (tilt / 100) * 70}
              cy={88 - (energyCost / 100) * 66}
              r="5"
              fill={dropped ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="105" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              ← PLEASER | CENTER | ARMOR →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">STRESS TILT</span>
            <span className="font-semibold tabular-nums">{tilt > 0 ? `+${tilt}` : tilt}%</span>
          </div>
          <input
            type="range"
            min={-100}
            max={100}
            value={tilt}
            onChange={(e) => setTilt(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between font-mono text-[10px] text-slate-400">
            <span>-100 Pleaser</span>
            <span>0 Center</span>
            <span>+100 Armor</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W3: THE COMPETING COMMITMENTS PULLEY (Know Your Own Hooks)
// ============================================================================
export function W3Model() {
  const [effort, setEffort] = useState(65);
  const [assumptionPinned, setAssumptionPinned] = useState(true);
  const [phase, setPhase] = useState("pressure");

  const drag = assumptionPinned ? Math.round(effort * 0.94) : 10;
  const netMove = Math.max(0, effort - drag);
  const locked = assumptionPinned && effort >= 70;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Sincere Stated Goal",
      caption: "You commit genuinely to hold boundaries cleanly without over-explaining.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Hidden Counterweight",
      caption: "Pushing harder with willpower pulls an equal hidden commitment in reverse—causing burnout.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Unpin Big Assumption",
      caption: "Testing your Column 4 fear in safe increments detaches the hidden brake.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Effortless Leverage",
      caption: "With drag unpinned, moderate effort produces real movement without inner war.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setEffort(25);
      setAssumptionPinned(true);
    } else if (id === "pressure") {
      setEffort(88);
      setAssumptionPinned(true);
    } else if (id === "reversal") {
      setEffort(55);
      setAssumptionPinned(false);
    } else {
      setEffort(75);
      setAssumptionPinned(false);
    }
  };

  const carriageX = 155 + (netMove / 100) * 145;

  return (
    <PictorialStage
      code="Module 3"
      title="The Competing Commitments Pulley"
      statusTone={locked ? "break" : assumptionPinned ? "tension" : "equilibrium"}
      statusLabel={
        locked
          ? "BREAK STATE: WILLPOWER LOCKUP"
          : assumptionPinned
          ? "COUNTER-PULL ACTIVE"
          : "ASSUMPTION UNPINNED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 205" className="w-full max-w-lg">
          {/* Track */}
          <line x1="95" y1="115" x2="355" y2="115" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          {/* Left Pulley & Counterweight */}
          <circle cx="90" cy="115" r="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line
            x1="90"
            y1="103"
            x2={carriageX}
            y2="103"
            stroke={assumptionPinned ? "#D97706" : "#CBD5E1"}
            strokeWidth={assumptionPinned ? "2.5" : "1.5"}
            strokeDasharray={assumptionPinned ? "none" : "4 3"}
          />
          {assumptionPinned ? (
            <g>
              <line x1="78" y1="115" x2="78" y2="155" stroke="#D97706" strokeWidth="2.5" />
              <rect x="44" y="155" width="68" height="32" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="78" y="169" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#B45309">HIDDEN BRAKE</text>
              <text x="78" y="180" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#92400E">COL 3 + COL 4</text>
            </g>
          ) : (
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0D9488">
              PIN RELEASED
            </text>
          )}

          {/* Right Target Pulley */}
          <circle cx="355" cy="115" r="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1={carriageX + 54} y1="103" x2="355" y2="103" stroke="#2563EB" strokeWidth="2.5" />
          <text x="348" y="75" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#2563EB">
            COL 1 GOAL →
          </text>

          {/* Moving Carriage */}
          <rect
            x={carriageX}
            y="84"
            width="64"
            height="42"
            rx="8"
            fill={locked ? "#FFE4E6" : "#EFF6FF"}
            stroke={locked ? "#E11D48" : "#2563EB"}
            strokeWidth="2.5"
          />
          <text x={carriageX + 32} y="102" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            BEHAVIOR
          </text>
          <text x={carriageX + 32} y="114" textAnchor="middle" fontSize="8" fontFamily="monospace" fill={locked ? "#E11D48" : "#2563EB"}>
            {locked ? "STALLED" : `+${netMove}% MOVE`}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">NET FORWARD GAIN</span>
            <span className={`font-bold tabular-nums ${locked ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {netMove}%
            </span>
          </div>
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                <span>FORWARD PULL (COL 1)</span>
                <span className="tabular-nums">{effort}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
                <div className="h-full bg-blue-600 transition-all" style={{ width: `${effort}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-amber-700 mb-1">
                <span>HIDDEN DRAG (COL 3)</span>
                <span className="tabular-nums">-{drag}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
                <div className="h-full bg-amber-500 transition-all" style={{ width: `${drag}%` }} />
              </div>
            </div>
          </div>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">WILLPOWER EFFORT</span>
              <span className="font-semibold tabular-nums">{effort}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={effort}
              onChange={(e) => setEffort(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <button
            type="button"
            onClick={() => setAssumptionPinned((v) => !v)}
            className={`w-full rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold transition ${
              assumptionPinned
                ? "border-amber-300 bg-amber-50 text-amber-800"
                : "border-teal-300 bg-teal-50 text-teal-800"
            }`}
          >
            {assumptionPinned
              ? "Big Assumption: LOCKED (Click to Test)"
              : "Big Assumption: UNPINNED (Safe Test)"}
          </button>
        </div>
      }
    />
  );
}

// ============================================================================
// W4: THE 3-PRISM OPTICAL TRIAGE (Style, Blind Spot, or Tactic)
// ============================================================================
export function W4Model() {
  const [bias, setBias] = useState(0); // -100 Naive -> 0 Calibrated -> +100 Paranoid
  const [phase, setPhase] = useState("reversal");

  const breakNaive = bias <= -60;
  const breakParanoid = bias >= 60;
  const breakState = breakNaive || breakParanoid;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Mixed Friction Beam",
      caption: "Raw interpersonal sting arrives unlabeled—it looks like one hostile threat.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Confirmation Distortion",
      caption: "Either extreme breaks triage: naivety feeds exploitation; paranoia starts needless wars.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "3-Band Light Split",
      caption: "Rule of Repetition + Impact Check splits Style, Blind Spot, and Covert Tactic cleanly.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Matched Response",
      caption: "Curiosity meets Style, direct boundary meets Blind Spot, Master Codex meets repeated Tactic.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setBias(-25);
    else if (id === "pressure") setBias(82);
    else if (id === "reversal") setBias(0);
    else setBias(8);
  };

  const prismTilt = (bias / 100) * 18;

  return (
    <PictorialStage
      code="Module 4"
      title="The 3-Prism Optical Triage"
      statusTone={breakState ? "break" : Math.abs(bias) >= 35 ? "tension" : "equilibrium"}
      statusLabel={
        breakNaive
          ? "BREAK STATE: EXPLOITATION BLIND"
          : breakParanoid
          ? "BREAK STATE: FALSE-POSITIVE WAR"
          : "CLEAN 3-BAND SEPARATION"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 205" className="w-full max-w-lg">
          {/* Incoming raw beam */}
          <line x1="20" y1="102" x2="155" y2="102" stroke="#0F172A" strokeWidth="4" />
          <text x="82" y="90" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            RAW FRICTION
          </text>

          {/* Optical Prism */}
          <g transform={`translate(185, 102) rotate(${prismTilt})`}>
            <polygon
              points="-34,42 0,-42 34,42"
              fill={breakState ? "#FFE4E6" : "#EFF6FF"}
              stroke={breakState ? "#E11D48" : "#2563EB"}
              strokeWidth="2.5"
            />
            <text x="0" y="22" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1E3A8A">
              TRIAGE
            </text>
          </g>

          {/* 3 Output Beams */}
          <line
            x1="210"
            y1="88"
            x2="320"
            y2={breakParanoid ? 148 : 48}
            stroke={breakParanoid ? "#E11D48" : "#2563EB"}
            strokeWidth={breakParanoid ? 1.5 : 3}
          />
          <line
            x1="214"
            y1="102"
            x2="320"
            y2={breakState ? 120 : 102}
            stroke="#D97706"
            strokeWidth={breakState ? 1.5 : 3}
          />
          <line
            x1="210"
            y1="116"
            x2="320"
            y2={breakNaive ? 56 : 156}
            stroke={breakNaive ? "#2563EB" : "#E11D48"}
            strokeWidth={breakParanoid ? 5 : 3}
          />

          {/* Output Badges */}
          <rect x="320" y="34" width="88" height="28" rx="6" fill="#EFF6FF" stroke="#2563EB" />
          <text x="364" y="51" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            1. STYLE
          </text>

          <rect x="320" y="88" width="88" height="28" rx="6" fill="#FFFBEB" stroke="#D97706" />
          <text x="364" y="105" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#B45309">
            2. BLIND SPOT
          </text>

          <rect x="320" y="142" width="88" height="28" rx="6" fill="#FFF1F2" stroke="#E11D48" />
          <text x="364" y="159" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#BE123C">
            3. TACTIC
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-500">ATTRIBUTION ACCURACY</span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {Math.max(12, 100 - Math.abs(bias))}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <rect x="20" y="16" width="140" height="74" fill="#FFFFFF" stroke="#CBD5E1" />
            <rect x="20" y="16" width="38" height="74" fill="#F59E0B" fillOpacity="0.14" />
            <rect x="122" y="16" width="38" height="74" fill="#E11D48" fillOpacity="0.14" />
            <line x1="90" y1="16" x2="90" y2="90" stroke="#0D9488" strokeDasharray="3 2" />
            <circle
              cx={90 + (bias / 100) * 65}
              cy={53}
              r="6"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text x="39" y="29" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#B45309">NAIVE</text>
            <text x="90" y="29" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#0F766E">3-LENS</text>
            <text x="141" y="29" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#BE123C">HOSTILE</text>
            <text x="90" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              ATTRIBUTION SKEW ({bias}%)
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">INTERPRETIVE BIAS</span>
            <span className="font-semibold tabular-nums">{bias > 0 ? `+${bias}` : bias}</span>
          </div>
          <input
            type="range"
            min={-100}
            max={100}
            value={bias}
            onChange={(e) => setBias(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between font-mono text-[10px] text-slate-400">
            <span>Assume Good Faith</span>
            <span>Calibrated</span>
            <span>Assume Attack</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W5: THE SURFACE-AREA CANTILEVER (The Clean No)
// ============================================================================
export function W5Model() {
  const [reasons, setReasons] = useState(1); // 0..5 extra excuses/apologies
  const [phase, setPhase] = useState("reversal");

  const breakState = reasons >= 4;
  const torque = reasons * reasons * 14;
  const beamAngle = Math.min(24, reasons * 5.2);
  const authority = Math.max(14, 98 - reasons * 17);

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Zero-Arm Clean No",
      caption: "A preference or boundary stated without excuses leaves zero lever arm for pushback.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Stacked Excuses Snap",
      caption: "Every added apology or reason bolts weight onto the beam tip until your no collapses.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Max One Constraint",
      caption: "Strip apologies and give at most one factual sentence—surface area shrinks instantly.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Clear Peer Gravity",
      caption: "Short, warm boundaries read as executive certainty rather than coldness.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setReasons(0);
    else if (id === "pressure") setReasons(5);
    else if (id === "reversal") setReasons(1);
    else setReasons(0);
  };

  return (
    <PictorialStage
      code="Module 5"
      title="The Surface-Area Cantilever"
      statusTone={breakState ? "break" : reasons >= 2 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: NEGOTIATED AWAY"
          : reasons >= 2
          ? "BENDING UNDER EXCUSES"
          : "ZERO-TORQUE BOUNDARY"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("premise")}
      scene={
        <svg viewBox="0 0 420 210" className="w-full max-w-lg">
          {/* Anchor Wall */}
          <rect x="30" y="34" width="28" height="145" rx="4" fill="#0F172A" />
          <text x="44" y="194" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#475569">
            BOUNDARY
          </text>

          {/* Cantilever Beam */}
          <g transform={`translate(58, 72) rotate(${beamAngle})`}>
            <rect
              x="0"
              y="-7"
              width="290"
              height="14"
              rx="4"
              fill={breakState ? "#FFE4E6" : "#EFF6FF"}
              stroke={breakState ? "#E11D48" : "#0F172A"}
              strokeWidth="2.5"
            />
            {breakState && (
              <path d="M 92 -10 L 100 12 L 106 -10" fill="none" stroke="#E11D48" strokeWidth="2.5" />
            )}
            <text x="145" y="-14" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0D9488"}>
              {reasons === 0 ? "ZERO EXCUSES · LEVEL" : `${reasons} EXTRA REASON${reasons > 1 ? "S" : ""} HANGING`}
            </text>

            {/* Hanging weights */}
            {Array.from({ length: reasons }).map((_, i) => {
              const wx = 75 + i * 48;
              return (
                <g key={i}>
                  <line x1={wx} y1="7" x2={wx} y2="38" stroke="#D97706" strokeWidth="2" />
                  <rect x={wx - 18} y="38" width="36" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                  <text x={wx} y="53" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#B45309">
                    {i === 0 ? "SORRY" : `WHY #${i}`}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      }
      readout={
        <div className="space-y-3 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">PERCEIVED AUTHORITY</span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {authority}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="18" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="18" y1="16" x2="18" y2="90" stroke="#CBD5E1" />
            <path d="M 22 22 L 160 84" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={22 + (reasons / 5) * 136}
              cy={22 + (reasons / 5) * 62}
              r="5.5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <text x="92" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              SURFACE AREA ({reasons} CLAUSES · {torque} N·m)
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">EXTRA REASONS / APOLOGIES</span>
            <span className="font-semibold tabular-nums">{reasons}</span>
          </div>
          <input
            type="range"
            min={0}
            max={5}
            step={1}
            value={reasons}
            onChange={(e) => setReasons(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between font-mono text-[10px] text-slate-400">
            <span>0 (Clean)</span>
            <span>1 Max</span>
            <span>5 (Collapses)</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W6: THE THREE-WAVE BREAKWATER (Holding the Line)
// ============================================================================
export function W6Model() {
  const [stance, setStance] = useState("calm"); // retreat | calm | escalate
  const [phase, setPhase] = useState("reversal");

  const breakState = stance !== "calm";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Expected Pushes",
      caption: "First push tests habit, second escalates guilt, third tries artificial urgency.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Retreat or Escalate",
      caption: "Folding floods your boundaries; fighting amplifies wave height into relational rupture.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Warm Broken Record",
      caption: "Absorb Push 1–3 with a 2-beat exhale, same core line, and one clean consequence.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Respect Established",
      caption: "Holding steady across all three waves resets how the counterpart anchors future asks.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setStance("calm");
    else if (id === "pressure") setStance("escalate");
    else if (id === "reversal") setStance("calm");
    else setStance("calm");
  };

  const scores =
    stance === "calm"
      ? [92, 90, 94]
      : stance === "retreat"
      ? [72, 42, 18]
      : [78, 48, 22];

  return (
    <PictorialStage
      code="Module 6"
      title="The Three-Wave Breakwater"
      statusTone={stance === "calm" ? "equilibrium" : "break"}
      statusLabel={
        stance === "calm"
          ? "ALL 3 WAVES DAMPED"
          : stance === "retreat"
          ? "BREAK STATE: CAVE & RESENTMENT"
          : "BREAK STATE: ESCALATION SPIKE"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => setStance("calm")}
      scene={
        <svg viewBox="0 0 420 205" className="w-full max-w-lg">
          {/* 3 Incoming Waves */}
          {[
            { x: 42, h: 36, lbl: "PUSH 1\nASK" },
            { x: 110, h: 52, lbl: "PUSH 2\nGUILT" },
            { x: 178, h: 68, lbl: "PUSH 3\nURGENCY" },
          ].map((w) => (
            <g key={w.x}>
              <path
                d={`M ${w.x - 24} 160 Q ${w.x} ${160 - w.h} ${w.x + 24} 160 Z`}
                fill={stance === "escalate" ? "#FFE4E6" : "#DBEAFE"}
                stroke={stance === "escalate" ? "#E11D48" : "#2563EB"}
                strokeWidth="2"
              />
              <text x={w.x} y="176" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#475569">
                {w.lbl.split("\n")[0]}
              </text>
            </g>
          ))}

          {/* Breakwater Wall */}
          <rect
            x="232"
            y={stance === "retreat" ? 124 : 58}
            width="28"
            height={stance === "retreat" ? 36 : 102}
            rx="5"
            fill={stance === "calm" ? "#0D9488" : "#E11D48"}
          />
          <text x="246" y="48" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={stance === "calm" ? "#0F766E" : "#BE123C"}>
            {stance === "calm" ? "SEAWALL" : stance === "retreat" ? "FLOODED" : "RUPTURE"}
          </text>

          {/* Downstream Room State */}
          {stance === "calm" && (
            <g>
              <line x1="275" y1="156" x2="395" y2="156" stroke="#0D9488" strokeWidth="3" />
              <text x="335" y="138" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                CALM LINE HELD
              </text>
            </g>
          )}
          {stance === "retreat" && (
            <path d="M 262 124 Q 330 90 398 156" fill="none" stroke="#E11D48" strokeWidth="3" />
          )}
          {stance === "escalate" && (
            <path d="M 262 80 L 295 38 L 325 130 L 355 44 L 395 142" fill="none" stroke="#E11D48" strokeWidth="3" />
          )}
        </svg>
      }
      readout={
        <div className="space-y-3 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">INTEGRITY ACROSS PUSHES</span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {scores[2]}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="18" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <polyline
              fill="none"
              stroke={stance === "calm" ? "#0D9488" : "#E11D48"}
              strokeWidth="2.5"
              points={`36,${92 - scores[0] * 0.72} 90,${92 - scores[1] * 0.72} 144,${92 - scores[2] * 0.72}`}
            />
            {scores.map((s, idx) => (
              <circle
                key={idx}
                cx={36 + idx * 54}
                cy={92 - s * 0.72}
                r="4.5"
                fill={stance === "calm" ? "#0D9488" : "#E11D48"}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            ))}
            <text x="36" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">P1</text>
            <text x="90" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">P2</text>
            <text x="144" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">P3</text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="font-mono text-[10px] uppercase text-slate-500">
            OPERATOR RESPONSE STANCE
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
            {[
              ["retreat", "Cave"],
              ["calm", "Hold Line"],
              ["escalate", "Escalate"],
            ].map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setStance(k)}
                className={`rounded-lg border py-2 transition ${
                  stance === k
                    ? k === "calm"
                      ? "border-teal-300 bg-teal-50 font-semibold text-teal-800"
                      : "border-rose-300 bg-rose-50 font-semibold text-rose-700"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      }
    />
  );
}

export function WhiteBeltModel({ weekId }) {
  if (weekId === "W1") return <W1Model />;
  if (weekId === "W2") return <W2Model />;
  if (weekId === "W3") return <W3Model />;
  if (weekId === "W4") return <W4Model />;
  if (weekId === "W5") return <W5Model />;
  if (weekId === "W6") return <W6Model />;
  return null;
}
