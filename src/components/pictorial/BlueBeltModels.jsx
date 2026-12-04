"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// B1: THE BASELINE RAIL & DRIFT FILTER (Seeing Baseline vs. Stimulus Clusters)
// ============================================================================
export function B1Model() {
  const [sensitivity, setSensitivity] = useState(56);
  const [phase, setPhase] = useState("reversal");

  const breakState = sensitivity < 30;
  const underReading = sensitivity > 86;
  const falseAlarms = sensitivity < 30 ? Math.round((30 - sensitivity) * 3.1) : 0;
  const signalClarity = Math.max(
    18,
    Math.min(
      98,
      Math.round(98 - Math.abs(sensitivity - 58) * 1.45 - (breakState ? 30 : 0))
    )
  );

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "First-Minute Sweep",
      caption:
        "Measure resting posture, cadence, and gaze before attributing meaning to a movement.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Crossed Arms = Hostile?",
      caption:
        "Low trigger threshold fires false alarms on steady habits and chilly-room insulation.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Baseline + 2-Cue Cluster",
      caption:
        "Filter habit and room temperature; log only departures tied to a concrete stimulus.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Clean Observable Card",
      caption:
        "Your notes capture camera-clean changes you can check neutrally without mind-reading.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setSensitivity(48);
    else if (id === "pressure") setSensitivity(18);
    else if (id === "reversal") setSensitivity(58);
    else setSensitivity(64);
  };

  const clusterDetected = sensitivity <= 78;
  const dotX = 18 + (sensitivity / 100) * 142;
  const dotY = 92 - (signalClarity / 100) * 70;

  return (
    <PictorialStage
      code="B1"
      title="The Baseline Rail & Drift Filter"
      statusTone={breakState ? "break" : underReading ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: MIND-READING FALSE ALARMS"
          : underReading
          ? "THRESHOLD TOO HIGH: MISSED CLUSTERS"
          : "CALIBRATED BASELINE FILTER"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Baseline corridor */}
          <rect
            x="24"
            y="84"
            width="372"
            height="58"
            rx="10"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <line
            x1="34"
            y1="113"
            x2="386"
            y2="113"
            stroke="#0D9488"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text
            x="36"
            y="100"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill="#0F766E"
          >
            BASELINE CORRIDOR (NORMAL HABIT + COLD ROOM)
          </text>

          {/* Threshold Line */}
          <line
            x1="34"
            y1={113 - (sensitivity / 100) * 70}
            x2="386"
            y2={113 - (sensitivity / 100) * 70}
            stroke={breakState ? "#E11D48" : "#2563EB"}
            strokeWidth="2"
          />
          <text
            x="384"
            y={Math.max(18, 108 - (sensitivity / 100) * 70)}
            textAnchor="end"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#E11D48" : "#1D4ED8"}
          >
            {breakState ? "HAIR-TRIGGER FILTER" : "CLUSTER GATE"}
          </text>

          {/* Event 1: Chronic crossed arms (habit/cold) */}
          <path
            d="M 62 113 L 82 95 L 106 95 L 122 113"
            fill={breakState ? "#FFE4E6" : "#E2E8F0"}
            stroke={breakState ? "#E11D48" : "#64748B"}
            strokeWidth="2"
          />
          <text
            x="92"
            y="158"
            textAnchor="middle"
            fontSize="8"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#475569"}
          >
            HABIT / CHILLY ROOM
          </text>

          {/* Event 2: Single micro-fidget */}
          <path
            d="M 164 113 L 180 86 L 196 113"
            fill={breakState ? "#FFE4E6" : "#FEF3C7"}
            stroke={breakState ? "#E11D48" : "#D97706"}
            strokeWidth="2"
          />
          <text
            x="180"
            y="158"
            textAnchor="middle"
            fontSize="8"
            fontFamily="monospace"
            fontWeight="700"
            fill="#92400E"
          >
            1 CUE NOISE
          </text>

          {/* Stimulus line + Event 3: Stimulus-tied Cluster (2-3 cues) */}
          <line x1="254" y1="30" x2="254" y2="174" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
          <text
            x="254"
            y="24"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill="#1D4ED8"
          >
            STIMULUS (“ASK ABOUT Q3 AUDIT”)
          </text>
          <path
            d="M 258 113 L 274 52 L 292 60 L 312 46 L 332 113"
            fill={clusterDetected ? "#CCFBF1" : "#E2E8F0"}
            stroke={clusterDetected ? "#0D9488" : "#94A3B8"}
            strokeWidth="2.5"
          />
          <text
            x="298"
            y="158"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={clusterDetected ? "#0F766E" : "#64748B"}
          >
            {clusterDetected ? "3-CUE CLUSTER ✓" : "CLUSTER IGNORED"}
          </text>

          {/* Diagnostic footer pill */}
          <rect
            x="78"
            y="178"
            width="264"
            height="28"
            rx="6"
            fill={breakState ? "#FFF1F2" : "#EFF6FF"}
            stroke={breakState ? "#FDA4AF" : "#BFDBFE"}
          />
          <text
            x="210"
            y="195"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#1E40AF"}
          >
            {breakState
              ? `FALSE ALARMS: ${falseAlarms}% — MIND-READING NOISE`
              : "LOG CAMERA BEHAVIOR ONLY → CHECK BACK IN B2"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Signal Clarity
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {signalClarity}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="92" x2="164" y2="92" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="92" stroke="#CBD5E1" />
            <rect x="16" y="14" width="44" height="78" fill="#E11D48" fillOpacity="0.08" />
            <path d="M 18 76 Q 90 12 160 72" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={dotX}
              cy={dotY}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="105" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CLUSTER GATE STRICTNESS →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">TRIGGER THRESHOLD</span>
              <span className="font-semibold tabular-nums">{sensitivity}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={95}
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Drag left below 30% to watch environmental habits trigger false deception reads.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// B2: THE 3-CURRENCY LEDGER BEAM (Reading Conversational Currency)
// ============================================================================
export function B2Model() {
  const [pitchCurrency, setPitchCurrency] = useState(50); // 0=Advantage, 50=Accuracy, 100=Safety
  const [counterpart, setCounterpart] = useState("accuracy"); // advantage | accuracy | safety
  const [phase, setPhase] = useState("reversal");

  const targetVal = counterpart === "advantage" ? 15 : counterpart === "accuracy" ? 50 : 85;
  const mismatch = Math.abs(pitchCurrency - targetVal);
  const breakState = mismatch > 34;
  const resonance = Math.max(8, Math.round(100 - mismatch * 1.4));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Currencies",
      caption:
        "People listen for Advantage (leverage), Accuracy (precision), or Safety (belonging).",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Talking Wrong Currency",
      caption:
        "Pitching warmth into an Advantage room or bottom-line pressure into a Safety room rebounds.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Match + Check Back",
      caption:
        "Tune your summary to their currency and verify neutrally ('Am I tracking your priority?').",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Zero Wasted Arguments",
      caption:
        "Once both sides speak in the same currency, decisions settle without defensive friction.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setCounterpart("accuracy");
      setPitchCurrency(50);
    } else if (id === "pressure") {
      setCounterpart("advantage");
      setPitchCurrency(88);
    } else if (id === "reversal") {
      setCounterpart("accuracy");
      setPitchCurrency(50);
    } else {
      setCounterpart("safety");
      setPitchCurrency(85);
    }
  };

  const beamTilt = ((pitchCurrency - targetVal) / 100) * 26;
  const pitchX = 65 + (pitchCurrency / 100) * 290;
  const targetX = 65 + (targetVal / 100) * 290;

  return (
    <PictorialStage
      code="B2"
      title="The 3-Currency Ledger Beam"
      statusTone={breakState ? "break" : mismatch > 14 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: CURRENCY MISMATCH"
          : mismatch > 14
          ? "PARTIAL TRANSLATION DRIFT"
          : "CURRENCY LOCKED & CHECKED BACK"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* 3 Currency Sockets */}
          {[
            { id: "advantage", x: 108, title: "ADVANTAGE", sub: "ROI / Downside", col: "#D97706" },
            { id: "accuracy", x: 210, title: "ACCURACY", sub: "Data / Clarity", col: "#2563EB" },
            { id: "safety", x: 312, title: "SAFETY", sub: "Trust / Care", col: "#0D9488" },
          ].map((c) => {
            const activeTarget = counterpart === c.id;
            return (
              <g key={c.id}>
                <rect
                  x={c.x - 46}
                  y="24"
                  width="92"
                  height="42"
                  rx="8"
                  fill={activeTarget ? "#EFF6FF" : "#F8FAFC"}
                  stroke={activeTarget ? c.col : "#CBD5E1"}
                  strokeWidth={activeTarget ? "2.5" : "1.2"}
                />
                <text
                  x={c.x}
                  y="42"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#0F172A"
                >
                  {c.title}
                </text>
                <text
                  x={c.x}
                  y="56"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fill="#64748B"
                >
                  {c.sub}
                </text>
              </g>
            );
          })}

          {/* Counterpart Target Marker */}
          <polygon
            points={`${targetX},72 ${targetX - 7},84 ${targetX + 7},84`}
            fill="#0F172A"
          />

          {/* Tilted Ledger Beam */}
          <g transform={`translate(210, 134) rotate(${beamTilt})`}>
            <rect
              x="-150"
              y="-6"
              width="300"
              height="12"
              rx="6"
              fill={breakState ? "#FFE4E6" : "#CCFBF1"}
              stroke={breakState ? "#E11D48" : "#0D9488"}
              strokeWidth="2"
            />
          </g>
          {/* Pivot Fulcrum */}
          <polygon points="210,142 194,174 226,174" fill="#0F172A" />

          {/* Your Pitch Rider */}
          <circle
            cx={pitchX}
            cy="112"
            r="12"
            fill={breakState ? "#E11D48" : "#2563EB"}
            stroke="#ffffff"
            strokeWidth="2"
          />
          <text
            x={pitchX}
            y="115"
            textAnchor="middle"
            fontSize="7.5"
            fontFamily="monospace"
            fontWeight="700"
            fill="#ffffff"
          >
            YOU
          </text>

          <rect
            x="68"
            y="182"
            width="284"
            height="24"
            rx="6"
            fill={breakState ? "#FFF1F2" : "#F0FDFA"}
            stroke={breakState ? "#FDA4AF" : "#99F6E4"}
          />
          <text
            x="210"
            y="198"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#0F766E"}
          >
            {breakState
              ? "MISSED CURRENCY: PROPOSAL BOUNCES BACK"
              : "CURRENCY ALIGNED — READY TO CHECK BACK"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Counterpart Resonance
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {resonance}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <line x1="20" y1="22" x2="160" y2="86" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={20 + (mismatch / 85) * 136}
              cy={22 + (mismatch / 85) * 64}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CURRENCY DELTA →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">YOUR PITCH CURRENCY</span>
              <span className="font-semibold tabular-nums">{pitchCurrency}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={pitchCurrency}
              onChange={(e) => setPitchCurrency(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
            {[
              ["advantage", "Advantage"],
              ["accuracy", "Accuracy"],
              ["safety", "Safety"],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCounterpart(id)}
                className={`rounded-lg border px-2 py-1.5 transition ${
                  counterpart === id
                    ? "border-slate-900 bg-slate-900 text-white"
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

// ============================================================================
// B3: THE HIDDEN NEED ICEBERG CUTAWAY (Surface Position vs. Underlying Need)
// ============================================================================
export function B3Model() {
  const [depth, setDepth] = useState(74); // 0=arguing surface position, 100=addressing hidden need
  const [phase, setPhase] = useState("reversal");

  const breakState = depth < 32;
  const agreementProb = Math.max(8, Math.min(96, Math.round(depth * 0.96)));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Surface Position",
      caption:
        "'12 months or we walk!' is only the rigid surface tip above the waterline.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Position Warfare",
      caption:
        "Clashing at the waterline hardens both concrete blocks until negotiations snap.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Dive Below Waterline",
      caption:
        "Name the submerged core concern (Autonomy, Status, or Role) underneath the demand.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Flexible Options Unlock",
      caption:
        "Once their Autonomy is honored below the line, multiple creative term structures open.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setDepth(42);
    else if (id === "pressure") setDepth(14);
    else if (id === "reversal") setDepth(76);
    else setDepth(92);
  };

  const probeY = 38 + (depth / 100) * 124;

  return (
    <PictorialStage
      code="B3"
      title="The Hidden Need Iceberg Cutaway"
      statusTone={breakState ? "break" : depth < 60 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: POSITION DEADLOCK"
          : depth < 60
          ? "PROBING WATERLINE"
          : "SUBMERGED NEED HONORED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Below waterline chamber */}
          <rect x="24" y="88" width="372" height="118" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
          <line x1="24" y1="88" x2="396" y2="88" stroke="#2563EB" strokeWidth="2" />
          <text x="36" y="104" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            SUBMERGED HIDDEN NEED (FISHER / HUGHES)
          </text>

          {/* Iceberg Geometry */}
          <polygon
            points="168,88 192,28 240,28 256,88"
            fill={breakState ? "#FFE4E6" : "#FFFFFF"}
            stroke={breakState ? "#E11D48" : "#0F172A"}
            strokeWidth="2.5"
          />
          <polygon
            points="168,88 122,190 302,190 256,88"
            fill={depth >= 60 ? "#CCFBF1" : "#DBEAFE"}
            stroke="#0D9488"
            strokeWidth="2"
          />

          <text x="216" y="60" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            “12 MONTHS ONLY”
          </text>
          <text x="212" y="142" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            NEED: AUTONOMY / CONTROL
          </text>
          <text x="212" y="160" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#475569">
            (“Keep sign-off over risk”)
          </text>

          {/* Inquiry Depth Probe */}
          <line
            x1="44"
            y1={probeY}
            x2="150"
            y2={probeY}
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />
          <circle
            cx="154"
            cy={probeY}
            r="6"
            fill={breakState ? "#E11D48" : "#0D9488"}
          />
          <text
            x="44"
            y={probeY - 7}
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#BE123C" : "#0F766E"}
          >
            {breakState ? "ARGUING DEMANDS" : "INQUIRY DEPTH"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Option Space Open
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {agreementProb}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 Q 88 78 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (depth / 100) * 140}
              cy={88 - (agreementProb / 100) * 70}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              INQUIRY DEPTH BELOW LINE →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">LISTENING DEPTH</span>
              <span className="font-semibold tabular-nums">{depth}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Drag to the left to fight at the tip; drag right to submerge below the demand.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// B4: THE 3-CONVERSATION CHANNEL TUNER (Practical vs. Emotional vs. Social)
// ============================================================================
export function B4Model() {
  const [responseChannel, setResponseChannel] = useState(50); // 0=Practical, 50=Emotional, 100=Social
  const [incoming, setIncoming] = useState("emotional");
  const [phase, setPhase] = useState("reversal");

  const target = incoming === "practical" ? 15 : incoming === "emotional" ? 50 : 85;
  const mismatch = Math.abs(responseChannel - target);
  const fixerTrap = incoming === "emotional" && responseChannel < 30;
  const breakState = mismatch > 30;
  const attunement = Math.max(10, Math.round(100 - mismatch * 1.4));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Separate Tracks",
      caption:
        "Every utterance lives in Practical ('What fix?'), Emotional ('How felt?'), or Social ('Who are we?').",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Fixer Trap",
      caption:
        "Meeting an Emotional opening with a Practical solution triggers immediate alienation.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Match First, Bridge After",
      caption:
        "Match the incoming frequency first; once they feel met, bridge only when consent opens.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Phase Lock & Flow",
      caption:
        "A 10-second emotional label saves 20 minutes of premature problem-solving resistance.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setIncoming("practical");
      setResponseChannel(15);
    } else if (id === "pressure") {
      setIncoming("emotional");
      setResponseChannel(10);
    } else if (id === "reversal") {
      setIncoming("emotional");
      setResponseChannel(50);
    } else {
      setIncoming("social");
      setResponseChannel(85);
    }
  };

  return (
    <PictorialStage
      code="B4"
      title="The 3-Conversation Channel Tuner"
      statusTone={breakState ? "break" : mismatch > 12 ? "tension" : "equilibrium"}
      statusLabel={
        fixerTrap
          ? "BREAK STATE: FIXER TRAP COLLISION"
          : breakState
          ? "BREAK STATE: WRONG CONVERSATION CHANNEL"
          : "CONVERSATION CHANNEL LOCKED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* 3 Track Rails */}
          {[
            { id: "practical", y: 48, lbl: "1. PRACTICAL (WHAT FIX?)", col: "#2563EB" },
            { id: "emotional", y: 108, lbl: "2. EMOTIONAL (HOW FELT?)", col: "#0D9488" },
            { id: "social", y: 168, lbl: "3. SOCIAL (WHO ARE WE?)", col: "#D97706" },
          ].map((tr) => {
            const isIncoming = incoming === tr.id;
            return (
              <g key={tr.id}>
                <rect
                  x="30"
                  y={tr.y - 22}
                  width="360"
                  height="44"
                  rx="8"
                  fill={isIncoming ? "#F0FDFA" : "#FFFFFF"}
                  stroke={isIncoming ? tr.col : "#E2E8F0"}
                  strokeWidth={isIncoming ? "2" : "1.2"}
                />
                <text x="44" y={tr.y + 4} fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
                  {tr.lbl}
                </text>
                {isIncoming && (
                  <text x="374" y={tr.y + 4} textAnchor="end" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={tr.col}>
                    INCOMING SIGNAL
                  </text>
                )}
              </g>
            );
          })}

          {/* Response Tuner Head */}
          <rect
            x="230"
            y={28 + (responseChannel / 100) * 124}
            width="98"
            height="32"
            rx="7"
            fill={breakState ? "#E11D48" : "#0F172A"}
          />
          <text
            x="279"
            y={48 + (responseChannel / 100) * 124}
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill="#ffffff"
          >
            YOUR REPLY
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Phase Lock
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {attunement}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="55" x2="164" y2="55" stroke="#CBD5E1" />
            <path
              d="M 16 55 Q 52 18 90 55 T 164 55"
              fill="none"
              stroke="#0D9488"
              strokeWidth="2"
            />
            <path
              d={`M ${16 + mismatch * 0.4} 55 Q ${52 + mismatch * 0.4} ${18 + mismatch * 0.5} ${90 + mismatch * 0.4} 55 T ${164} 55`}
              fill="none"
              stroke={breakState ? "#E11D48" : "#2563EB"}
              strokeWidth="2"
              strokeDasharray={breakState ? "4 2" : "none"}
            />
            <text x="90" y="102" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              {breakState ? "DESTRUCTIVE INTERFERENCE" : "HARMONIC ALIGNMENT"}
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">REPLY CHANNEL</span>
              <span className="font-semibold tabular-nums">
                {responseChannel < 33 ? "Practical" : responseChannel < 67 ? "Emotional" : "Social"}
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={responseChannel}
              onChange={(e) => setResponseChannel(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
            {[
              ["practical", "Practical"],
              ["emotional", "Emotional"],
              ["social", "Social"],
            ].map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setIncoming(id)}
                className={`rounded-lg border px-2 py-1.5 transition ${
                  incoming === id
                    ? "border-slate-900 bg-slate-900 text-white"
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

// ============================================================================
// B5: THE EMPATHY BOUNDARY MEMBRANE (Self-Other Distinction vs. Contagion)
// ============================================================================
export function B5Model() {
  const [permeability, setPermeability] = useState(52); // 0=armored wall, 50=calibrated label, 100=enmeshed fusion
  const [phase, setPhase] = useState("reversal");

  const coldWall = permeability < 25;
  const fusionBreak = permeability > 78;
  const breakState = coldWall || fusionBreak;
  const clarity = Math.max(12, Math.round(100 - Math.abs(permeability - 52) * 1.8));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Two Distinct Nervous Systems",
      caption:
        "Clear self-other boundary lets accurate warmth cross without taking on their anxiety.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Fusion or Stonewalling",
      caption:
        "Zero boundary causes emotional contagion burnout; a rigid wall reads as cold indifference.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "The Accurate Label Membrane",
      caption:
        "Voss labeling ('It seems like you're worried about Q3') transmits recognition while holding boundaries.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Compassion Without Collapse",
      caption:
        "They feel profoundly understood—yet your own feet stay firmly planted in the room.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setPermeability(48);
    else if (id === "pressure") setPermeability(90);
    else if (id === "reversal") setPermeability(52);
    else setPermeability(56);
  };

  return (
    <PictorialStage
      code="B5"
      title="The Empathy Boundary Membrane"
      statusTone={breakState ? "break" : clarity < 70 ? "tension" : "equilibrium"}
      statusLabel={
        coldWall
          ? "BREAK STATE: RIGID STONEWALL"
          : fusionBreak
          ? "BREAK STATE: EMOTIONAL CONTAGION / FUSION"
          : "SEMI-PERMEABLE SELF-OTHER BOUNDARY"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Counterpart Field */}
          <circle
            cx={fusionBreak ? 175 : 118}
            cy="108"
            r="62"
            fill="#FEF3C7"
            fillOpacity="0.65"
            stroke="#D97706"
            strokeWidth="2"
          />
          <text x={fusionBreak ? 155 : 104} y="102" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#92400E">
            THEIR STORM
          </text>
          <text x={fusionBreak ? 155 : 104} y="117" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#B45309">
            (Urgency / Blame)
          </text>

          {/* Semi-permeable Membrane */}
          <line
            x1="210"
            y1="26"
            x2="210"
            y2="186"
            stroke={breakState ? "#E11D48" : "#2563EB"}
            strokeWidth={coldWall ? "8" : fusionBreak ? "1.5" : "4"}
            strokeDasharray={coldWall ? "none" : fusionBreak ? "2 6" : "8 4"}
          />
          <text
            x="210"
            y="18"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill={breakState ? "#E11D48" : "#1D4ED8"}
          >
            {coldWall ? "ARMOR WALL" : fusionBreak ? "MEMBRANE DISSOLVED" : "EMPATHY MEMBRANE"}
          </text>

          {/* Your Grounded System */}
          <circle
            cx={fusionBreak ? 245 : 302}
            cy="108"
            r="62"
            fill={fusionBreak ? "#FFE4E6" : "#CCFBF1"}
            fillOpacity="0.7"
            stroke={fusionBreak ? "#E11D48" : "#0D9488"}
            strokeWidth="2"
          />
          <text x={fusionBreak ? 265 : 312} y="102" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={fusionBreak ? "#BE123C" : "#0F766E"}>
            YOUR GROUND
          </text>
          <text x={fusionBreak ? 265 : 312} y="117" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#475569">
            {fusionBreak ? "(Hijacked / Guilt)" : "(Warm + Clear No)"}
          </text>

          <text x="210" y="206" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#475569">
            “IT SEEMS LIKE X MATTERS — YET I STILL HOLD Y.”
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Empathy Clarity
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {clarity}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 Q 90 8 160 82" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (permeability / 100) * 140}
              cy={90 - (clarity / 100) * 72}
              r="5"
              fill={breakState ? "#E11D48" : "#0D9488"}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              WALL ← SWEET SPOT → FUSION
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">MEMBRANE PERMEABILITY</span>
              <span className="font-semibold tabular-nums">{permeability}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={permeability}
              onChange={(e) => setPermeability(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Sweet spot (40–65%): accuracy crosses cleanly without emotional flooding.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// B6: THE INITIATION COUNTERWEIGHT BRIDGE (Going First Safely)
// ============================================================================
export function B6Model() {
  const [bidSize, setBidSize] = useState(42); // 0=invisible, 42=Right-sized Green/Yellow, 92=Over-disclosure dump
  const [phase, setPhase] = useState("reversal");

  const tooQuiet = bidSize < 15;
  const overload = bidSize > 74;
  const breakState = tooQuiet || overload;
  const safetyTrust = Math.max(12, Math.round(100 - Math.abs(bidSize - 44) * 1.6));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Two-Step Reciprocal Bridge",
      caption:
        "Early connection builds a span one matched plank at a time—not by leaping across.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Red-Light Over-Dump",
      caption:
        "High-stakes confessions before reciprocity torques the bridge until both parties recoil.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Warm, Low-Stakes Bid",
      caption:
        "Offer one genuine mid-weight ping and read their Traffic Light (Green/Yellow/Red).",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Earned Friendship Gravity",
      caption:
        "Green lights invite the next small step; Red stops early so dignity stays untouched.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setBidSize(32);
    else if (id === "pressure") setBidSize(90);
    else if (id === "reversal") setBidSize(42);
    else setBidSize(54);
  };

  const trafficColor = overload ? "#E11D48" : tooQuiet ? "#D97706" : "#0D9488";
  const spanSag = overload ? 34 : 4;

  return (
    <PictorialStage
      code="B6"
      title="The Initiation Counterweight Bridge"
      statusTone={breakState ? "break" : bidSize > 60 ? "tension" : "equilibrium"}
      statusLabel={
        overload
          ? "BREAK STATE: UNEARNED OVER-DISCLOSURE"
          : tooQuiet
          ? "BREAK STATE: INVISIBLE ZERO-BID"
          : "GREEN-LIGHT RECIPROCAL SPAN"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Two Piers */}
          <rect x="42" y="110" width="68" height="82" rx="6" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
          <text x="76" y="152" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            YOU
          </text>
          <rect x="310" y="110" width="68" height="82" rx="6" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
          <text x="344" y="152" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            THEM
          </text>

          {/* Span Cable */}
          <path
            d={`M 110 116 Q 210 ${116 + spanSag} 310 116`}
            fill="none"
            stroke={trafficColor}
            strokeWidth={overload ? "4" : "5"}
            strokeDasharray={tooQuiet ? "4 6" : "none"}
          />

          {/* Disclosure Mass on Span */}
          <rect
            x={182 - bidSize * 0.2}
            y={82 + spanSag * 0.6}
            width={56 + bidSize * 0.4}
            height={26 + bidSize * 0.14}
            rx="6"
            fill={overload ? "#FFE4E6" : "#CCFBF1"}
            stroke={trafficColor}
            strokeWidth="2"
          />
          <text
            x="210"
            y={99 + spanSag * 0.65}
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fontWeight="700"
            fill="#0F172A"
          >
            BID WEIGHT {bidSize}%
          </text>

          {/* Traffic Light Read */}
          <rect x="172" y="16" width="76" height="32" rx="16" fill="#0F172A" />
          <circle cx="192" cy="32" r="7" fill={!overload && !tooQuiet ? "#10B981" : "#334155"} />
          <circle cx="210" cy="32" r="7" fill={tooQuiet ? "#F59E0B" : "#334155"} />
          <circle cx="228" cy="32" r="7" fill={overload ? "#F43F5E" : "#334155"} />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Reciprocity Balance
            </span>
            <span
              className={`font-bold tabular-nums ${
                breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
              }`}
            >
              {safetyTrust}%
            </span>
          </div>
          <svg
            viewBox="0 0 180 110"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
          >
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 Q 86 10 160 86" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle
              cx={18 + (bidSize / 100) * 140}
              cy={90 - (safetyTrust / 100) * 72}
              r="5"
              fill={trafficColor}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              INITIATION DISCLOSURE WEIGHT →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">OPENING BID WEIGHT</span>
              <span className="font-semibold tabular-nums">{bidSize}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={bidSize}
              onChange={(e) => setBidSize(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Calibrated warmth sits in the 30–60% span; above 75% breaks unearned reciprocity.
          </p>
        </div>
      }
    />
  );
}

export function BlueBeltModel({ weekId }) {
  switch (weekId) {
    case "B1":
      return <B1Model />;
    case "B2":
      return <B2Model />;
    case "B3":
      return <B3Model />;
    case "B4":
      return <B4Model />;
    case "B5":
      return <B5Model />;
    case "B6":
      return <B6Model />;
    default:
      return null;
  }
}
