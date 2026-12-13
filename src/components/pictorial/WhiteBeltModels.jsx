"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// W1: THE IF-THEN EXHALE VALVE (The Body Under Fire)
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
      label: "Light Pressure",
      caption: "Under light pressure a goal intention is enough, and your stress signals stay quiet.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Goal Never Fires",
      caption: "Under real pressure a goal intention has to be remembered, so your signals fire in order and the old reflex answers before you choose.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "The Tell Opens the Valve",
      caption: "An if-then plan files the long exhale under your earliest tell, so the cue starts the countdown without a fresh decision.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Choice Comes Back",
      caption: "With the body step done, you name one feeling word, hold two beats of silence and choose one move.",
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
      title="The If-Then Exhale Valve"
      statusTone={breakState ? "break" : effectivePressure >= 50 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "REFLEX ANSWERING"
          : mode === "valve"
          ? "IF-THEN PLAN FIRING"
          : "GOAL INTENTION ONLY"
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
            {breakState ? "REFLEX ANSWERING" : `STRESS LOAD ${Math.round(effectivePressure)}%`}
          </text>

          {/* 3 Stress Signals (the tells) */}
          {[
            { y: 162, lbl: "1. TEETH MEET", on: load >= 25 },
            { y: 126, lbl: "2. THROAT TIGHT", on: load >= 50 },
            { y: 90, lbl: "3. FACE HEAT", on: load >= 70 },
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
            {mode === "valve" ? "LONG EXHALE OPEN" : "NO CUE: VALVE SHUT"}
          </text>

          {/* Exhale stream */}
          {mode === "valve" && (
            <g>
              <path d="M 295 108 Q 295 142 332 152" fill="none" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="5 3" />
              <circle cx="342" cy="154" r="24" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
              <text x="342" y="151" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                2 BEATS
              </text>
              <text x="342" y="163" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F766E">
                SILENCE
              </text>
            </g>
          )}

          {/* Choice Window at Top */}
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
            {breakState ? "REFLEX ANSWERS" : "CHOICE ONLINE"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Room to Choose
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
              REFLEX
            </text>
            <text x="90" y="105" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              PRESSURE ON YOU →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">PRESSURE OF THE PUSH</span>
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
              If-Then Plan
            </button>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W2: THE HOME BASE BASIN (Home Base and Fallbacks)
// ============================================================================
export function W2Model() {
  const [tilt, setTilt] = useState(28); // -100 (Expert/Diplomat) to +100 (Armor/Observer)
  const [phase, setPhase] = useState("reversal");

  const absTilt = Math.abs(tilt);
  const dropped = absTilt > 65;
  const sideLabel = tilt < 0 ? "LEFT CHUTE: EXPERT DROP" : "RIGHT CHUTE: WITHDRAWAL";
  const energyCost = Math.min(100, Math.round(12 + Math.pow(absTilt / 100, 1.5) * 88));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "At Home Base",
      caption: "Rested and unthreatened, you act from your home base, and small bumps roll back to center.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Over the Rim",
      caption: "Enough pressure tips you over the rim into your fallback, the earlier logic you retreat to, and it starts deciding for you.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Catch the Inner Sentence",
      caption: "Hearing the inner sentence or the first physical sign before the rim lets you ask the target sentence: what's really happening here, and what do I want from it?",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "A Way Back",
      caption: "You do not get rid of a fallback, but caught early it stops deciding things, and a way back built in advance works even when you are halfway in.",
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
      title="The Home Base Basin"
      statusTone={dropped ? "break" : absTilt >= 45 ? "tension" : "equilibrium"}
      statusLabel={
        dropped
          ? "DROPPED INTO FALLBACK"
          : absTilt >= 45
          ? "ON THE RIM: STILL CATCHABLE"
          : "AT HOME BASE"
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
          <text x="54" y="170" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#94A3B8">EXPERT DROP</text>

          <rect x="328" y="135" width="76" height="58" rx="8" fill={tilt > 65 ? "#FFE4E6" : "#F8FAFC"} stroke={tilt > 65 ? "#E11D48" : "#CBD5E1"} />
          <text x="366" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={tilt > 65 ? "#BE123C" : "#64748B"}>GO QUIET</text>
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
            HOME BASE
          </text>
          <text x="210" y="52" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#D97706">
            {dropped ? sideLabel : "CATCH IT BEFORE THE RIM"}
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
            <span className="text-slate-500">COST OF THE DROP</span>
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
              ← EXPERT | HOME | WITHDRAW →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">PRESSURE</span>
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
            <span>Over-explain</span>
            <span>Home base</span>
            <span>Go quiet</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W3: THE IMMUNITY MAP PULLEY (Know Your Own Hooks)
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
      label: "Visible Commitment",
      caption: "You are sincerely committed to holding a fair boundary with one reason and no apology.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Hidden Brake",
      caption: "Pressing harder on the gas only burns fuel while a competing commitment, such as never being seen as unreasonable, keeps the brake down.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Test the Big Assumption",
      caption: "A safe test, small and soon with a written prediction, checks the big assumption that makes the competing commitment feel necessary.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Gas Without the Brake",
      caption: "Once the assumption has been tested rather than obeyed, ordinary effort moves the behavior without an inner fight.",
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
      title="The Immunity Map Pulley"
      statusTone={locked ? "break" : assumptionPinned ? "tension" : "equilibrium"}
      statusLabel={
        locked
          ? "STALLED: BRAKE DOWN"
          : assumptionPinned
          ? "COMPETING COMMITMENT PULLING"
          : "BIG ASSUMPTION TESTED"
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
              <text x="78" y="180" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#92400E">BIG ASSUMPTION</text>
            </g>
          ) : (
            <text x="72" y="166" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0D9488">
              BRAKE RELEASED
            </text>
          )}

          {/* Right Target Pulley */}
          <circle cx="355" cy="115" r="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <line x1={carriageX + 54} y1="103" x2="355" y2="103" stroke="#2563EB" strokeWidth="2.5" />
          <text x="348" y="75" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#2563EB">
            COMMITMENT →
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
            <span className="text-slate-500">NET MOVEMENT</span>
            <span className={`font-bold tabular-nums ${locked ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {netMove}%
            </span>
          </div>
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                <span>GAS: VISIBLE COMMITMENT</span>
                <span className="tabular-nums">{effort}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
                <div className="h-full bg-blue-600 transition-all" style={{ width: `${effort}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-amber-700 mb-1">
                <span>BRAKE: COMPETING COMMITMENT</span>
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
              <span className="text-slate-500">EFFORT ON THE GAS</span>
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
              ? "Big Assumption: UNTESTED (Click to Test)"
              : "Big Assumption: TESTED (Safe Test Run)"}
          </button>
        </div>
      }
    />
  );
}

// ============================================================================
// W4: THE TRIAGE PRISM (Style, Blind Spot or Tactic)
// ============================================================================
export function W4Model() {
  const [bias, setBias] = useState(0); // -100 always generous -> 0 three signals -> +100 assume a tactic
  const [phase, setPhase] = useState("reversal");

  const breakNaive = bias <= -60;
  const breakParanoid = bias >= 60;
  const breakState = breakNaive || breakParanoid;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "One Sting, Unsorted",
      caption: "A remark that lands badly arrives without a label, so a style difference, a blind spot and a tactic all feel like the same threat.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "A Tilted Reading",
      caption: "Treat a tactic as style and you keep giving it room; treat a style as a tactic and you become the aggressor.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "The Three Signals",
      caption: "Asking whether it repeats, whether a light check is met or deflected, and who benefits sorts the moment into style, blind spot or tactic.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Matched Answer",
      caption: "A style difference gets translation, a blind spot gets named without accusation, and a repeated tactic gets its codex answer.",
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
      title="The Triage Prism"
      statusTone={breakState ? "break" : Math.abs(bias) >= 35 ? "tension" : "equilibrium"}
      statusLabel={
        breakNaive
          ? "MISREAD: TACTIC GETS ROOM"
          : breakParanoid
          ? "MISREAD: YOU BECOME THE AGGRESSOR"
          : "STYLE, BLIND SPOT, TACTIC SORTED"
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
            WHAT LANDED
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
            <span className="text-slate-500">ACCURACY OF THE READ</span>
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
            <text x="90" y="29" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#0F766E">SIGNALS</text>
            <text x="141" y="29" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#BE123C">THREAT</text>
            <text x="90" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              READING TILT ({bias}%)
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">HOW YOU READ IT</span>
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
            <span>Always Generous</span>
            <span>Three Signals</span>
            <span>Assume a Tactic</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W5: THE CLEAN NO CANTILEVER (The Clean No)
// ============================================================================
export function W5Model() {
  const [reasons, setReasons] = useState(1); // 0..5 reasons and apologies
  const [phase, setPhase] = useState("reversal");

  const breakState = reasons >= 4;
  const beamAngle = Math.min(24, reasons * 5.2);
  const authority = Math.max(14, 98 - reasons * 17);

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "No Reasons Owed",
      caption: "A no or a preference stated without reasons gives the other person nothing to argue with.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Stacked Reasons",
      caption: "Each added reason or apology hangs one more thing to contest on the beam until the no gives way.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "One Reason at Most",
      caption: "Drop the apology and give at most one reason that is true, short, non-negotiable and about you.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Calm Mass",
      caption: "A short no delivered with calm mass sounds like reporting a position rather than defending one.",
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
      title="The Clean No Cantilever"
      statusTone={breakState ? "break" : reasons >= 2 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "NO NEGOTIATED AWAY"
          : reasons >= 2
          ? "BENDING UNDER EXTRA REASONS"
          : "CLEAN NO: ONE REASON AT MOST"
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
              {reasons === 0 ? "NO REASONS · LEVEL" : `${reasons} REASON${reasons > 1 ? "S" : ""} TO ARGUE WITH`}
            </text>

            {/* Hanging weights */}
            {Array.from({ length: reasons }).map((_, i) => {
              const wx = 75 + i * 48;
              return (
                <g key={i}>
                  <line x1={wx} y1="7" x2={wx} y2="38" stroke="#D97706" strokeWidth="2" />
                  <rect x={wx - 18} y="38" width="36" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                  <text x={wx} y="53" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#B45309">
                    {i === 0 ? "REASON" : i === 1 ? "SORRY" : "WHY?"}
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
            <span className="text-slate-500">AUTHORITY HEARD</span>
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
              POINTS TO ARGUE: {reasons}
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-slate-500">REASONS AND APOLOGIES</span>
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
            <span>0 (Floor)</span>
            <span>1 At Most</span>
            <span>5 (Gives Way)</span>
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// W6: THE THREE-PUSH BREAKWATER (Holding the Line)
// ============================================================================
export function W6Model() {
  const [stance, setStance] = useState("calm"); // retreat (give in) | calm (hold the line) | escalate
  const [phase, setPhase] = useState("reversal");

  const breakState = stance !== "calm";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Pushes Coming",
      caption: "A boundary is rarely lost when first stated; it is lost on the second and third push, when guilt, a diversion or a new reason comes attached.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Give In or Escalate",
      caption: "Giving in on the third push rewards the pushing, and hostility hands the other person a grievance to fight about in place of the behavior.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "The Broken Record",
      caption: "Meet each push with a held silence, the same short line in the same words, and a consequence you will carry out if the line keeps being crossed.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Status Test Passed",
      caption: "Holding steady through the second push passes the status test, though someone used to winning on the third push may push harder for a while before it stops.",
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
      title="The Three-Push Breakwater"
      statusTone={stance === "calm" ? "equilibrium" : "break"}
      statusLabel={
        stance === "calm"
          ? "ALL THREE PUSHES ABSORBED"
          : stance === "retreat"
          ? "GAVE IN: PUSHING REWARDED"
          : "ESCALATED: HOSTILITY RETURNED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => setStance("calm")}
      scene={
        <svg viewBox="0 0 420 205" className="w-full max-w-lg">
          {/* 3 Incoming Pushes */}
          {[
            { x: 42, h: 36, lbl: "PUSH 1\nEVASION" },
            { x: 110, h: 52, lbl: "PUSH 2\nGUILT" },
            { x: 178, h: 68, lbl: "PUSH 3\nDIVERSION" },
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
            {stance === "calm" ? "SAME LINE" : stance === "retreat" ? "GAVE IN" : "ESCALATED"}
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
            <span className="text-slate-500">LINE HELD ACROSS PUSHES</span>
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
            <text x="36" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">PUSH 1</text>
            <text x="90" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">PUSH 2</text>
            <text x="144" y="103" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">PUSH 3</text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="font-mono text-[10px] uppercase text-slate-500">
            YOUR RESPONSE
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
            {[
              ["retreat", "Give In"],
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
