"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// Br1: THE FACE-WRAP CUSHIONING LEVER (Ask Intact Inside Politeness Wrap)
// ============================================================================
export function Br1Model() {
  const [wrap, setWrap] = useState(44); // 0=bald face crash, 44=intact proposal, 95=hedge smothers ask
  const [phase, setPhase] = useState("reversal");

  const baldCrash = wrap < 18;
  const swallowedAsk = wrap > 76;
  const breakState = baldCrash || swallowedAsk;
  const persuasiveForce = Math.max(10, Math.round(100 - Math.abs(wrap - 44) * 1.7));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Goffman Face + Proposal Beam",
      caption:
        "Every ask carries a load-bearing verb inside an autonomy-preserving politeness cushion.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Bald Crash or Hedge Swallowing",
      caption:
        "Zero wrap bruises face; 90% apology/hedging buries the proposal until nobody acts.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Calibrated Autonomy Wrap",
      caption:
        "Name respect briefly, then leave the clean steel verb completely untouched at the end.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Dignity + Clarity Survive",
      caption:
        "Executive asks in English or Spanish travel smoothly up the chain without sounding apologetic.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setWrap(38);
    else if (id === "pressure") setWrap(90);
    else if (id === "reversal") setWrap(44);
    else setWrap(48);
  };

  const askWidth = Math.max(24, 150 - Math.max(0, wrap - 50) * 2.1);

  return (
    <PictorialStage
      code="Br1"
      title="The Face-Wrap Cushioning Lever"
      statusTone={breakState ? "break" : persuasiveForce < 72 ? "tension" : "equilibrium"}
      statusLabel={
        baldCrash
          ? "BREAK STATE: BALD FACE COLLISION"
          : swallowedAsk
          ? "BREAK STATE: HEDGE SWALLOWED THE ASK"
          : "INTACT PROPOSAL INSIDE CALIBRATED WRAP"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Counterpart wall */}
          <rect x="330" y="34" width="54" height="148" rx="8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <text x="357" y="106" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            ROOM
          </text>
          <text x="357" y="120" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#64748B">
            FACE
          </text>

          {/* Outer Politeness Cushion */}
          <rect
            x="40"
            y={108 - (24 + wrap * 0.36)}
            width="268"
            height={48 + wrap * 0.72}
            rx={Math.min(34, wrap * 0.4)}
            fill={baldCrash ? "#FFE4E6" : swallowedAsk ? "#FEF3C7" : "#CCFBF1"}
            stroke={baldCrash ? "#E11D48" : swallowedAsk ? "#D97706" : "#0D9488"}
            strokeWidth="2"
          />

          {/* Core Steel Ask Beam */}
          <rect
            x={174 - askWidth / 2}
            y="92"
            width={askWidth}
            height="32"
            rx="6"
            fill={swallowedAsk ? "#94A3B8" : "#2563EB"}
          />
          <text
            x="174"
            y="112"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
            fill="#ffffff"
          >
            {swallowedAsk ? "LOST ASK..." : "CORE VERB: MOVE TO TUE"}
          </text>

          <text x="174" y="30" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#475569">
            WRAP RATIO: {wrap}% · {baldCrash ? "NO CUSHION" : swallowedAsk ? "OBARR HEDGES" : "CLEAN WRAP"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Ask + Face Survival
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {persuasiveForce}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 Q 84 10 160 86" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (wrap / 100) * 140}
              cy={90 - (persuasiveForce / 100) * 72}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              BALD ← SWEET WRAP → SWALLOWED
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">POLITENESS WRAP WEIGHT</span>
              <span className="font-semibold tabular-nums">{wrap}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={95}
              value={wrap}
              onChange={(e) => setWrap(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Aim for 30–60%: enough wrap to honor autonomy while leaving the core verb solid.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Br2: THE DUAL-TRACK PRISM (Message vs. Metamessage)
// ============================================================================
export function Br2Model() {
  const [altitude, setAltitude] = useState(72); // 0=arguing literal surface text, 100=naming metamessage cleanly
  const [phase, setPhase] = useState("reversal");

  const breakState = altitude < 32;
  const frameControl = Math.max(12, Math.round(altitude * 0.96));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "One Beam Splits Into Two",
      caption:
        "A corporate sentence carries literal Content plus a hidden Metamessage about rank.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Debating Literal Words",
      caption:
        "Answering 'in the spirit of partnership...' literally accepts the hidden subordination frame.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Step Out of Frame",
      caption:
        "Affirm the stated partnership aloud while separating and renegotiating the hidden ask.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Battle Frame Dissolves",
      caption:
        "Refusing the covert battle posture forces the real priority question onto the open table.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAltitude(45);
    else if (id === "pressure") setAltitude(12);
    else if (id === "reversal") setAltitude(76);
    else setAltitude(88);
  };

  return (
    <PictorialStage
      code="Br2"
      title="The Dual-Track Message / Metamessage Prism"
      statusTone={breakState ? "break" : altitude < 58 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: HOOKED BY LITERAL CONTENT"
          : altitude < 58
          ? "NOTICING SECOND TRACK"
          : "CLEAN METAMESSAGE FRAME-BREAK"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Incoming raw sentence */}
          <line x1="28" y1="110" x2="146" y2="110" stroke="#0F172A" strokeWidth="4" />
          <text x="86" y="96" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            “IN THE SPIRIT OF ROI...”
          </text>

          {/* Optical Prism */}
          <polygon points="150,154 190,62 230,154" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
          <text x="190" y="138" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            PRISM
          </text>

          {/* Upper track: Content */}
          <line x1="212" y1="94" x2="366" y2="54" stroke="#64748B" strokeWidth="2.5" />
          <rect x="258" y="34" width="132" height="28" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="324" y="52" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#475569">
            TRACK 1: PARTNERSHIP
          </text>

          {/* Lower track: Metamessage */}
          <line
            x1="218"
            y1="126"
            x2="366"
            y2="162"
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="3.5"
          />
          <rect
            x="246"
            y="148"
            width="148"
            height="32"
            rx="6"
            fill={breakState ? "#FFE4E6" : "#CCFBF1"}
            stroke={breakState ? "#E11D48" : "#0D9488"}
          />
          <text
            x="320"
            y="168"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#0F766E"}
          >
            {breakState ? "COVERT: ABSORB MY WORK" : "TRACK 2: ALIGN ON RISK"}
          </text>

          {/* Eye / Response Marker */}
          <circle
            cx="248"
            cy={52 + (altitude / 100) * 112}
            r="7"
            fill={breakState ? "#E11D48" : "#2563EB"}
            stroke="#ffffff"
            strokeWidth="2"
          />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Frame Sovereignty
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {frameControl}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 L 160 20" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (altitude / 100) * 140}
              cy={90 - (frameControl / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CONTENT REACTING → FRAME BREAK
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">METAMESSAGE ALTITUDE</span>
              <span className="font-semibold tabular-nums">{altitude}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Below 32%: you argue the surface wording while missing what the speaker is asserting about status.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Br3: BILINGUAL FOOTING & WORD-WEIGHT SCALE (EN <-> Rioplatense <-> ES)
// ============================================================================
export function Br3Model() {
  const [calibration, setCalibration] = useState(74); // 0=calque literal translation, 100=register-matched bilingual footing
  const [phase, setPhase] = useState("reversal");

  const breakState = calibration < 35;
  const landScore = Math.max(15, Math.round(calibration * 0.97));
  const beamAngle = ((50 - calibration) / 50) * 14;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Unshared Cultural Weights",
      caption:
        "Words like 'fair' vs. 'justo' carry completely different moral weights across dialects.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Word-for-Word Calque Misfire",
      caption:
        "Translating literally makes a neutral US room hear childish grievance—or a Rio room hear frost.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Drop Tax + Match Register",
      caption:
        "Shift semantic frame ('equitable' in US finance; warm relational care in Rioplatense).",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Grounded Accent & Dignity",
      caption:
        "You drop defensive over-polishing tax and let two languages amplify executive clarity.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setCalibration(48);
    else if (id === "pressure") setCalibration(18);
    else if (id === "reversal") setCalibration(78);
    else setCalibration(90);
  };

  return (
    <PictorialStage
      code="Br3"
      title="The Bilingual Footing & Word-Weight Scale"
      statusTone={breakState ? "break" : calibration < 60 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: CALQUE REGISTER MISFIRE"
          : calibration < 60
          ? "PARTIAL TRANSLATION TAX"
          : "BILINGUAL FOOTING BALANCED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Fulcrum */}
          <polygon points="210,136 192,172 228,172" fill="#0F172A" />

          <g transform={`translate(210, 128) rotate(${Math.max(-16, Math.min(16, beamAngle))})`}>
            <rect x="-150" y="-5" width="300" height="10" rx="5" fill="#2563EB" />
            {/* Left Pan: ES/Rio */}
            <line x1="-125" y1="5" x2="-125" y2="38" stroke="#64748B" />
            <rect x="-175" y="38" width="100" height="36" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
            <text x="-125" y="54" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#3730A3">
              RIO: “JUSTO”
            </text>
            <text x="-125" y="67" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#4338CA">
              Moral / Relational
            </text>

            {/* Right Pan: Office US */}
            <line x1="125" y1="5" x2="125" y2="38" stroke="#64748B" />
            <rect
              x="75"
              y="38"
              width="100"
              height="36"
              rx="8"
              fill={breakState ? "#FFE4E6" : "#CCFBF1"}
              stroke={breakState ? "#E11D48" : "#0D9488"}
              strokeWidth="1.5"
            />
            <text
              x="125"
              y="54"
              textAnchor="middle"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="700"
              fill={breakState ? "#BE123C" : "#0F766E"}
            >
              {breakState ? "“NOT FAIR!”" : "“EQUITABLE”"}
            </text>
            <text x="125" y="67" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#475569">
              {breakState ? "Sounds Childish" : "Procedural US"}
            </text>
          </g>

          <rect x="66" y="20" width="288" height="28" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="210" y="38" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            {breakState
              ? "LITERAL CALQUE LOSES PROCEDURAL ROOM"
              : "TWO MAPS HELD WITHOUT OVER-EXPLAINING"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Cross-Cultural Fit
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {landScore}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 Q 86 24 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (calibration / 100) * 140}
              cy={90 - (landScore / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CALQUE TAX → REGISTER FIT
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">REGISTER CALIBRATION</span>
              <span className="font-semibold tabular-nums">{calibration}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={calibration}
              onChange={(e) => setCalibration(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Shift from word-for-word translation to Wierzbicka cultural keyword equivalence.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Br4: THE 5-RUNG STRATEGIC REVEAL APERTURE (45s Compression & Reciprocity)
// ============================================================================
export function Br4Model() {
  const [aperture, setAperture] = useState(55); // how open your disclosure aperture is vs. earned trust
  const [phase, setPhase] = useState("reversal");

  const earnedTrust = 55;
  const lead = aperture - earnedTrust;
  const breakState = lead > 22 || aperture < 16;
  const integrity = Math.max(12, Math.round(100 - Math.abs(lead) * 1.6));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Edited Self vs. 45s Frame",
      caption:
        "Advocate clearly in 4 parts without flooding or vanishing behind diplomatic neutrality.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Oversharing Floodgate",
      caption:
        "Jumping Rung 1 straight to Rung 5 unreciprocated disclosure triggers relational whiplash.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Matched +1 Rung Ahead",
      caption:
        "Lead by one earned step, watch if they reciprocate, and hold 45-second concise framing.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Seen Without Disclosing All",
      caption:
        "Senior rooms feel your conviction immediately; personal friendships grow steadily with trust.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAperture(38);
    else if (id === "pressure") setAperture(92);
    else if (id === "reversal") setAperture(58);
    else setAperture(62);
  };

  const radius = 14 + (aperture / 100) * 52;

  return (
    <PictorialStage
      code="Br4"
      title="The 5-Rung Strategic Reveal Aperture"
      statusTone={breakState ? "break" : Math.abs(lead) > 10 ? "tension" : "equilibrium"}
      statusLabel={
        aperture < 16
          ? "BREAK STATE: EDITED-SELF HIDING"
          : lead > 22
          ? "BREAK STATE: UNRECIPROCATED FLOOD"
          : "MATCHED +1 REVEAL APERTURE"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Outer Earned Reciprocity Ring */}
          <circle cx="210" cy="108" r="56" fill="none" stroke="#0D9488" strokeWidth="3" strokeDasharray="6 4" />
          <text x="210" y="34" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            EARNED RECIPROCITY RING (55%)
          </text>

          {/* Dynamic Aperture */}
          <circle
            cx="210"
            cy="108"
            r={radius}
            fill={breakState ? "#FFE4E6" : "#DBEAFE"}
            fillOpacity="0.8"
            stroke={breakState ? "#E11D48" : "#2563EB"}
            strokeWidth="3"
          />
          <text x="210" y="106" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            RUNG {Math.max(1, Math.min(5, Math.ceil(aperture / 20)))}
          </text>
          <text x="210" y="121" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#475569">
            APERTURE {aperture}%
          </text>

          <rect x="74" y="180" width="272" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="210" y="196" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#1E40AF"}>
            {aperture < 16
              ? "UNDER-REVEAL: INVISIBLE TO ROOM"
              : lead > 22
              ? "OVER-REVEAL EXCEEDS COUNTERPART TRUST"
              : "TORBERT 4-PART 45s SIGNAL CLEAR"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Trust Fit Index
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {integrity}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 Q 95 10 160 86" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (aperture / 100) * 140}
              cy={90 - (integrity / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              EDITED ← CALIBRATED → FLOOD
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">DISCLOSURE APERTURE</span>
              <span className="font-semibold tabular-nums">{aperture}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={aperture}
              onChange={(e) => setAperture(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Stay within one rung of their reciprocity dashed ring to keep reveal strategic and grounded.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Br5: STEERING OUT LOUD GIMBAL COMPASS (Decision Mode & What/How Questions)
// ============================================================================
export function Br5Model() {
  const [transparency, setTransparency] = useState(76); // 0=covert ambiguity / 'Why?' attack, 100=transparent Inform/Consult/Negotiate
  const [phase, setPhase] = useState("reversal");

  const breakState = transparency < 34;
  const driftScore = Math.max(12, Math.round(transparency * 0.96));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Hidden Decision Confusion",
      caption:
        "Meetings stall when leadership acts like they're Consulting while already deciding.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Covert Drift or 'Why' Interrogation",
      caption:
        "Asking 'Why didn't you approve this?' puts their shield up; hidden steering breeds cynicism.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Name the Process + Ask 'What'",
      caption:
        "Clarify Inform / Consult / Negotiate up front and steer upward with warm What/How curiosity.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Senior Executive Ownership",
      caption:
        "Even junior team members immediately raise the room's ceiling by naming the conversation track.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setTransparency(48);
    else if (id === "pressure") setTransparency(14);
    else if (id === "reversal") setTransparency(78);
    else setTransparency(92);
  };

  const needleDeg = -65 + (transparency / 100) * 65;

  return (
    <PictorialStage
      code="Br5"
      title="The Steering-Out-Loud Gimbal Compass"
      statusTone={breakState ? "break" : transparency < 58 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: HIDDEN STEERING / ‘WHY’ DEFLECTION"
          : transparency < 58
          ? "IMPLICIT DIRECTION ONLY"
          : "DECISION MODE NAMED ALOUD"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Outer Compass Ring */}
          <circle cx="210" cy="108" r="76" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="210" cy="108" r="62" fill="#F8FAFC" stroke="#CBD5E1" strokeDasharray="4 4" />

          {/* Cardinal Nodes */}
          <text x="210" y="24" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0D9488">
            NAMED MODE: INFORM / CONSULT / NEGOTIATE
          </text>
          <text x="108" y="112" textAnchor="end" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#E11D48">
            “WHY?” DRIFT
          </text>
          <text x="312" y="112" textAnchor="start" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#2563EB">
            “WHAT/HOW?”
          </text>

          {/* Gimbal Needle */}
          <g transform={`translate(210, 108) rotate(${needleDeg})`}>
            <polygon
              points="0,-54 -7,14 7,14"
              fill={breakState ? "#E11D48" : "#2563EB"}
            />
            <circle cx="0" cy="0" r="8" fill="#0F172A" />
          </g>

          <rect x="66" y="190" width="288" height="22" rx="6" fill={breakState ? "#FFF1F2" : "#EFF6FF"} stroke={breakState ? "#FDA4AF" : "#BFDBFE"} />
          <text x="210" y="204" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#1E40AF"}>
            {breakState ? "ROOM UNSURE WHO DECIDES OR WHY" : "PROCESS CLEAR → HAND PROBLEM WITH ‘WHAT’"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Process Alignment
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {driftScore}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 L 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (transparency / 100) * 140}
              cy={90 - (driftScore / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              TRANSPARENCY IN NAMING PROCESS →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">PROCESS NAMING CLARITY</span>
              <span className="font-semibold tabular-nums">{transparency}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={transparency}
              onChange={(e) => setTransparency(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Higher explicit naming converts turf tension into shared problem-solving.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Br6: THE RUPTURE-TO-RENOVATION STRUCTURAL JOINT (No-"But" Repair)
// ============================================================================
export function Br6Model() {
  const [ownership, setOwnership] = useState(78); // 0=defensive 'but / sorry you felt', 100=clean period + repair
  const [phase, setPhase] = useState("reversal");

  const breakState = ownership < 36;
  const bondStrength = Math.max(12, Math.round(ownership * 0.96));
  const gap = Math.max(2, (100 - ownership) * 0.48);

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Micro-Friction Crack",
      caption:
        "Every close friendship or senior peer tie absorbs small misfires and hidden withdrawals.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The 'But' Pseudo-Apology",
      caption:
        "Adding '...but you pushed me' widens the fracture into chronic defensive distance.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Clean Ownership + Period",
      caption:
        "Name the behavior plainly, name its cost without 'but', and propose one concrete repair.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Stronger Renovated Bond",
      caption:
        "A repaired micro-rupture carries higher honesty than an artificial conflict-free surface.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setOwnership(52);
    else if (id === "pressure") setOwnership(14);
    else if (id === "reversal") setOwnership(80);
    else setOwnership(94);
  };

  return (
    <PictorialStage
      code="Br6"
      title="The Rupture-to-Renovation Structural Joint"
      statusTone={breakState ? "break" : ownership < 62 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: ‘BUT’ EXCUSE WIDENS RUPTURE"
          : ownership < 62
          ? "PARTIAL REPAIR JOINT"
          : "CLEAN OWNERSHIP + BOND SEALED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Left beam */}
          <rect
            x={42}
            y="82"
            width={162 - gap / 2}
            height="56"
            rx="8"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="2"
          />
          <text x={115 - gap / 4} y="114" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
            YOUR STEP
          </text>

          {/* Right beam */}
          <rect
            x={216 + gap / 2}
            y="82"
            width={162 - gap / 2}
            height="56"
            rx="8"
            fill="#F0FDFA"
            stroke="#0D9488"
            strokeWidth="2"
          />
          <text x={305 + gap / 4} y="114" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            THEIR TRUST
          </text>

          {/* Structural pin / weld across joint */}
          <rect
            x="176"
            y={breakState ? "148" : "94"}
            width="68"
            height="32"
            rx="6"
            fill={breakState ? "#FFE4E6" : "#0D9488"}
            stroke={breakState ? "#E11D48" : "#0F766E"}
            strokeWidth="2"
          />
          <text
            x="210"
            y={breakState ? "168" : "114"}
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#ffffff"}
          >
            {breakState ? "WITHDRAWN ‘BUT’" : "OWNED PERIOD"}
          </text>

          <text x="210" y="34" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#475569">
            JOINT GAP: {Math.round(gap)}px · LEWICKI REPAIR RULE ACTIVE
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Trust Renovation
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {bondStrength}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 Q 86 58 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (ownership / 100) * 140}
              cy={90 - (bondStrength / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              EXCUSES (‘BUT’) → CLEAN OWNERSHIP
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">NON-DEFENSIVE OWNERSHIP</span>
              <span className="font-semibold tabular-nums">{ownership}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={ownership}
              onChange={(e) => setOwnership(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Zero ‘but’: own the action, state what hooked you, and name the next clean adjustment.
          </p>
        </div>
      }
    />
  );
}

export function BrownBeltModel({ weekId }) {
  switch (weekId) {
    case "Br1":
      return <Br1Model />;
    case "Br2":
      return <Br2Model />;
    case "Br3":
      return <Br3Model />;
    case "Br4":
      return <Br4Model />;
    case "Br5":
      return <Br5Model />;
    case "Br6":
      return <Br6Model />;
    default:
      return null;
  }
}
