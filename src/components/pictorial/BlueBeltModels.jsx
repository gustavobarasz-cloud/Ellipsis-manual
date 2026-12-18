"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ----------------------------------------------------------------------------
// Shared controls for the Blue Belt models (reading only).
// ----------------------------------------------------------------------------
function ReadoutHead({ label, value, bad }) {
  return (
    <div className="flex items-center justify-between font-mono text-[11px]">
      <span className="uppercase tracking-wider text-slate-500">{label}</span>
      <span
        className={`font-bold tabular-nums ${
          bad ? "text-rose-600" : "text-teal-700 dark:text-teal-300"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function RangeControl({ label, display, min, max, step = 1, value, onChange, accent = "accent-blue-600" }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-mono mb-1">
        <span className="text-slate-500">{label}</span>
        <span className="font-semibold tabular-nums">{display ?? value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full ${accent}`}
      />
    </div>
  );
}

function ChoiceRow({ options, value, onChange, cols = 2 }) {
  const colClass = cols === 3 ? "grid-cols-3" : cols === 4 ? "grid-cols-4" : "grid-cols-2";
  return (
    <div className={`grid ${colClass} gap-1.5 font-mono text-[10px]`}>
      {options.map(([id, lbl]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-lg border px-2 py-1.5 transition ${
            value === id
              ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
              : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {lbl}
        </button>
      ))}
    </div>
  );
}

const MINI_SVG =
  "w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950";

// ============================================================================
// MODULE 1: BASELINE, DEVIATION AND CLUSTER (the baseline rail and cluster gate)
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
      label: "Take the Baseline",
      caption:
        "Watch the person on neutral topics, in this room, until you know their usual posture, pace and gaze. Nothing is read before that.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "One Sign, One Story",
      caption:
        "With the gate set too loose, crossed arms in a cold room or a single fidget gets read as meaning. Those are filters and noise, not deviations.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "A Cluster on a Stimulus",
      caption:
        "Count only changes from this person's normal, in several independent channels, within seconds of one question you can name.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Write It as a Test",
      caption:
        "The note records what changed, in which channels, after which stimulus, and when you will return to that topic to see whether it repeats.",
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
      code="Module 1"
      title="Baseline, Deviation and Cluster"
      statusTone={breakState ? "break" : underReading ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "GATE TOO LOOSE: FILTERS READ AS CUES"
          : underReading
          ? "GATE TOO STRICT: CLUSTER MISSED"
          : "BASELINE FIRST, CLUSTER ON A STIMULUS"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Baseline band */}
          <rect x="24" y="84" width="372" height="58" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="34" y1="113" x2="386" y2="113" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 4" />
          <text x="36" y="100" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            BASELINE: THIS PERSON, THIS ROOM
          </text>

          {/* Gate line */}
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
            {breakState ? "GATE TOO LOOSE" : "CLUSTER GATE"}
          </text>

          {/* Event 1: environmental filter */}
          <path
            d="M 62 113 L 82 95 L 106 95 L 122 113"
            fill={breakState ? "#FFE4E6" : "#E2E8F0"}
            stroke={breakState ? "#E11D48" : "#64748B"}
            strokeWidth="2"
          />
          <text x="92" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#475569"}>
            FILTER: COLD ROOM
          </text>
          <text x="92" y="169" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
            ARMS CROSSED ALL DAY
          </text>

          {/* Event 2: single deviation */}
          <path
            d="M 164 113 L 180 86 L 196 113"
            fill={breakState ? "#FFE4E6" : "#FEF3C7"}
            stroke={breakState ? "#E11D48" : "#D97706"}
            strokeWidth="2"
          />
          <text x="180" y="158" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#92400E">
            ONE CUE: NOISE
          </text>
          <text x="180" y="169" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
            NO STIMULUS
          </text>

          {/* Stimulus and cluster */}
          <line x1="254" y1="30" x2="254" y2="174" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="254" y="24" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            STIMULUS: THE Q3 AUDIT QUESTION
          </text>
          <path
            d="M 258 113 L 274 52 L 292 60 L 312 46 L 332 113"
            fill={clusterDetected ? "#CCFBF1" : "#E2E8F0"}
            stroke={clusterDetected ? "#0D9488" : "#94A3B8"}
            strokeWidth="2.5"
          />
          <text x="298" y="158" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={clusterDetected ? "#0F766E" : "#64748B"}>
            {clusterDetected ? "CLUSTER: 3 CHANNELS" : "CLUSTER MISSED"}
          </text>
          <text x="298" y="169" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
            VOICE, HANDS, FEET IN SECONDS
          </text>

          {/* Footer */}
          <rect
            x="58"
            y="180"
            width="304"
            height="28"
            rx="6"
            fill={breakState ? "#FFF1F2" : "#EFF6FF"}
            stroke={breakState ? "#FDA4AF" : "#BFDBFE"}
          />
          <text x="210" y="197" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#1E40AF"}>
            {breakState
              ? `FALSE ALARMS ${falseAlarms}%: FILTERS COUNTED AS CUES`
              : underReading
              ? "THE REAL CLUSTER NEVER CLEARS THE GATE"
              : "RECORD WHAT CHANGED, THEN TEST IT AGAIN"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Signal Clarity" value={`${signalClarity}%`} bad={breakState} />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="92" x2="164" y2="92" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="92" stroke="#CBD5E1" />
            <rect x="16" y="14" width="44" height="78" fill="#E11D48" fillOpacity="0.08" />
            <rect x="138" y="14" width="26" height="78" fill="#D97706" fillOpacity="0.08" />
            <path d="M 18 76 Q 90 12 160 72" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={dotX} cy={dotY} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="38" y="24" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#E11D48">
              LOOSE
            </text>
            <text x="151" y="24" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#B45309">
              STRICT
            </text>
            <text x="90" y="105" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              GATE STRICTNESS →
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            A cluster supports only that the moment cost the person something. Deceit needs evidence from outside the body.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl
            label="CLUSTER GATE"
            display={`${sensitivity}%`}
            min={10}
            max={95}
            value={sensitivity}
            onChange={setSensitivity}
          />
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Drag below 30% to watch a cold room and a lone fidget get counted as meaning. Drag above 86% and the real cluster is missed.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 2: THE BODY, CHANNEL BY CHANNEL (channel stack after a stimulus)
// ============================================================================
const BODY_CHANNELS = [
  { id: "eyes", lane: "EYES", cue: "BLINK RATE JUMPS", rank: 2, y: 46 },
  { id: "face", lane: "FACE", cue: "LIPS PRESS AND VANISH", rank: 1, y: 88 },
  { id: "upper", lane: "HANDS, ARMS, TORSO", cue: "HAND GOES TO THE NECK", rank: 3, y: 130 },
  { id: "lower", lane: "LEGS, FEET, DISTANCE", cue: "FEET TURN TO THE DOOR", rank: 4, y: 172 },
];

export function B2Model() {
  const [count, setCount] = useState(3);
  const [windowMode, setWindowMode] = useState("seconds"); // seconds | minutes
  const [phase, setPhase] = useState("reversal");

  const isOn = (rank) => rank <= count;
  const clusterFound = count >= 3 && windowMode === "seconds";
  const spread = windowMode === "minutes";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Channel by Channel",
      caption:
        "Each channel has its own baseline: blink rate and gaze, the face, the hands, arms and torso, and the legs and feet with the distance the person keeps.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "One Channel Moves",
      caption:
        "A change in one channel after the question, such as lips pressing together on their own, is noise until something independent moves with it.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Three Channels Together",
      caption:
        "When the face, the eyes and the hands each change against baseline within seconds of the same stimulus, the changes form a cluster worth recording.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Read From the Floor Up",
      caption:
        "The legs and feet are the least managed channel, so a change there joining the others strengthens the record. It still says only that the moment cost something.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    setWindowMode("seconds");
    if (id === "premise") setCount(0);
    else if (id === "pressure") setCount(1);
    else if (id === "reversal") setCount(3);
    else setCount(4);
  };

  const blipX = (rank) => (spread ? 290 + (rank - 1) * 34 : 284 + rank * 7);
  const eyesOn = isOn(2);
  const faceOn = isOn(1);
  const upperOn = isOn(3);
  const lowerOn = isOn(4);
  const hot = "#D97706";

  const statusTone =
    count === 0 ? "calm" : clusterFound ? "equilibrium" : "tension";
  const statusLabel =
    count === 0
      ? "ALL CHANNELS AT BASELINE"
      : spread && count >= 3
      ? "SPREAD OVER MINUTES: NOT ONE RESPONSE"
      : count === 1
      ? "ONE CHANNEL: HOLD AS NOISE"
      : count === 2
      ? "TWO CHANNELS: WATCH THE TOPIC"
      : `CLUSTER: ${count} INDEPENDENT CHANNELS`;

  return (
    <PictorialStage
      code="Module 2"
      title="Four Channels After One Stimulus"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Body figure */}
          <circle cx="75" cy="48" r="17" fill={faceOn ? "#FEF3C7" : "#FFFFFF"} stroke="#0F172A" strokeWidth="2" />
          <circle cx="69" cy="45" r="2.6" fill={eyesOn ? hot : "#475569"} />
          <circle cx="81" cy="45" r="2.6" fill={eyesOn ? hot : "#475569"} />
          {faceOn ? (
            <line x1="69" y1="55" x2="81" y2="55" stroke={hot} strokeWidth="2.5" />
          ) : (
            <path d="M 69 54 Q 75 58 81 54" fill="none" stroke="#475569" strokeWidth="1.5" />
          )}
          <rect x="61" y="68" width="28" height="50" rx="6" fill={upperOn ? "#FEF3C7" : "#FFFFFF"} stroke="#0F172A" strokeWidth="2" />
          <line x1="61" y1="76" x2="44" y2="108" stroke={upperOn ? hot : "#0F172A"} strokeWidth="2.5" />
          {upperOn ? (
            <path d="M 89 76 L 98 92 L 84 66" fill="none" stroke={hot} strokeWidth="2.5" />
          ) : (
            <line x1="89" y1="76" x2="106" y2="108" stroke="#0F172A" strokeWidth="2.5" />
          )}
          <line x1="68" y1="118" x2="64" y2="168" stroke={lowerOn ? hot : "#0F172A"} strokeWidth="2.5" />
          <line x1="82" y1="118" x2="86" y2="168" stroke={lowerOn ? hot : "#0F172A"} strokeWidth="2.5" />
          {lowerOn ? (
            <g>
              <line x1="64" y1="168" x2="78" y2="172" stroke={hot} strokeWidth="2.5" />
              <line x1="86" y1="168" x2="100" y2="172" stroke={hot} strokeWidth="2.5" />
            </g>
          ) : (
            <g>
              <line x1="64" y1="168" x2="54" y2="170" stroke="#0F172A" strokeWidth="2.5" />
              <line x1="86" y1="168" x2="96" y2="170" stroke="#0F172A" strokeWidth="2.5" />
            </g>
          )}
          <rect x="118" y="140" width="16" height="34" rx="2" fill="#F8FAFC" stroke="#94A3B8" />
          <text x="126" y="186" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
            DOOR
          </text>

          {/* Stimulus and window */}
          <rect
            x="276"
            y="26"
            width={spread ? 122 : 46}
            height="166"
            rx="4"
            fill={spread ? "#FEF3C7" : "#DBEAFE"}
            fillOpacity="0.45"
          />
          <line x1="276" y1="24" x2="276" y2="194" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="276" y="18" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            STIMULUS: THE BUDGET QUESTION
          </text>

          {/* Channel lanes */}
          {BODY_CHANNELS.map((ch) => {
            const on = isOn(ch.rank);
            return (
              <g key={ch.id}>
                <rect
                  x="148"
                  y={ch.y - 17}
                  width="252"
                  height="34"
                  rx="7"
                  fill={on ? "#FFFBEB" : "#FFFFFF"}
                  fillOpacity="0.85"
                  stroke={on ? hot : "#E2E8F0"}
                  strokeWidth={on ? "1.8" : "1.2"}
                />
                <text x="156" y={ch.y - 3} fontSize="8" fontFamily="monospace" fontWeight="700" fill="#0F172A">
                  {ch.lane}
                </text>
                <text x="156" y={ch.y + 9} fontSize="7.5" fontFamily="monospace" fill={on ? "#92400E" : "#94A3B8"}>
                  {on ? ch.cue : "AT BASELINE"}
                </text>
                {on && (
                  <g>
                    <line x1={blipX(ch.rank)} y1={ch.y - 10} x2={blipX(ch.rank)} y2={ch.y + 10} stroke={hot} strokeWidth="2" />
                    <circle cx={blipX(ch.rank)} cy={ch.y - 10} r="3.5" fill={hot} />
                  </g>
                )}
              </g>
            );
          })}

          {/* Footer */}
          <text
            x="210"
            y="210"
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fontWeight="700"
            fill={clusterFound ? "#0F766E" : count === 0 ? "#475569" : "#B45309"}
          >
            {count === 0
              ? "ALL CHANNELS AT THIS PERSON'S BASELINE"
              : spread && count >= 3
              ? "CHANGES SPREAD OVER MINUTES: NOT ONE CLUSTER"
              : clusterFound
              ? "CLUSTER: RECORD CHANNELS, STIMULUS, WINDOW"
              : "TOO FEW CHANNELS: HOLD AS NOISE"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead
            label="Independent Channels"
            value={`${count} / 4`}
            bad={false}
          />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="86" x2="164" y2="86" stroke="#CBD5E1" />
            {[1, 2, 3, 4].map((n) => {
              const on = n <= count;
              const h = 14 + n * 14;
              const x = 26 + (n - 1) * 36;
              const col = !on ? "#E2E8F0" : n >= 3 && !spread ? "#0D9488" : "#D97706";
              return <rect key={n} x={x} y={86 - h} width="26" height={h} rx="3" fill={col} />;
            })}
            <text x="39" y="98" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              NOISE
            </text>
            <text x="75" y="98" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              WATCH
            </text>
            <text x="129" y="98" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
              CLUSTER
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Count channels, not body parts. One movement that pulls several parts along, such as a whole-body shift in the chair, counts once.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl
            label="CHANNELS CHANGING TOGETHER"
            min={0}
            max={4}
            value={count}
            onChange={setCount}
            accent="accent-amber-600"
          />
          <ChoiceRow
            options={[
              ["seconds", "Within Seconds"],
              ["minutes", "Over Minutes"],
            ]}
            value={windowMode}
            onChange={setWindowMode}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 3: VOICE AND WORDS (one answer on a speech timeline)
// ============================================================================
const SPEECH_CUES = [
  { id: "pause", lane: "VOICE", label: "PAUSE LONGER THAN THEIR USUAL", engine: "load" },
  { id: "pitch", lane: "VOICE", label: "PITCH RISES, PACE QUICKENS", engine: "arousal" },
  { id: "register", lane: "WORDS", label: "\"NO, MA'AM. I DID NOT.\"", engine: "words" },
  { id: "exclusion", lane: "WORDS", label: "\"AS FAR AS I AM AWARE\"", engine: "words" },
  { id: "pronoun", lane: "PRONOUNS", label: "\"I\" DROPS: \"IT WENT THROUGH\"", engine: "words" },
];

export function B3Model() {
  const [count, setCount] = useState(5);
  const [habit, setHabit] = useState("answer"); // answer | everywhere
  const [phase, setPhase] = useState("reversal");

  const active = SPEECH_CUES.slice(0, count);
  const isHabit = (cue) => habit === "everywhere" && cue.lane !== "VOICE";
  const counted = active.filter((c) => !isHabit(c));
  const n = counted.length;
  const pauseOn = counted.some((c) => c.id === "pause");
  const pitchOn = counted.some((c) => c.id === "pitch");

  const gapW = pauseOn ? 58 : 16;
  const a0 = 130 + gapW;
  const markX = {
    pause: 130 + gapW / 2,
    pitch: a0 + 20,
    register: a0 + 52,
    exclusion: a0 + 112,
    pronoun: a0 + 172,
  };

  const lean = pauseOn && pitchOn ? 0.5 : pauseOn ? 0.15 : pitchOn ? 0.85 : null;
  const leanLabel =
    lean === null ? "NO VOICE CHANGE" : lean === 0.5 ? "BOTH ENGINES" : lean < 0.5 ? "LOAD" : "AROUSAL";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "The Vocal Baseline",
      caption:
        "A few minutes of ordinary talk give you this person's usual pace, pitch, pause length and pronoun habits. Every later answer is heard against that.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "A Habit, Not a Spike",
      caption:
        "A speaker who hedges and stays formal in every answer has not changed. Words they use everywhere stay at baseline, and only the voice is left to count.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "A Spike on One Question",
      caption:
        "A longer pause, a rising pitch, a sudden formal register, an exclusion and a dropped I, all in reply to one topic and nowhere else, form a cluster.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Return to the Topic",
      caption:
        "The cluster says the topic produces friction, not what or why. An open question on the same topic later shows whether the shift repeats there and nowhere else.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setCount(0);
      setHabit("answer");
    } else if (id === "pressure") {
      setCount(5);
      setHabit("everywhere");
    } else if (id === "reversal") {
      setCount(5);
      setHabit("answer");
    } else {
      setCount(3);
      setHabit("answer");
    }
  };

  const statusTone = n === 0 ? "calm" : n >= 3 ? "equilibrium" : "tension";
  const statusLabel =
    n === 0
      ? "AT THE SPEAKER'S BASELINE"
      : n === 1
      ? "ONE INDICATOR: HOLD IT"
      : n === 2
      ? "TWO INDICATORS: NOTE THE TOPIC"
      : `CLUSTER IN ONE ANSWER: ${n} INDICATORS`;

  return (
    <PictorialStage
      code="Module 3"
      title="One Answer, Heard Twice"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Question, latency, answer */}
          <rect x="20" y="30" width="110" height="28" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="75" y="24" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            QUESTION
          </text>
          <text x="75" y="48" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#1E3A8A">
            THE VENDOR'S INVOICES?
          </text>

          <line x1="132" y1="66" x2={a0 - 2} y2="66" stroke={pauseOn ? "#D97706" : "#94A3B8"} strokeWidth="2" />
          <line x1="132" y1="62" x2="132" y2="70" stroke={pauseOn ? "#D97706" : "#94A3B8"} strokeWidth="2" />
          <line x1={a0 - 2} y1="62" x2={a0 - 2} y2="70" stroke={pauseOn ? "#D97706" : "#94A3B8"} strokeWidth="2" />
          <text x={130 + gapW / 2} y="80" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={pauseOn ? "#B45309" : "#64748B"}>
            LATENCY
          </text>

          <rect x={a0} y="30" width={400 - a0} height="28" rx="6" fill={n >= 3 ? "#F0FDFA" : "#F8FAFC"} stroke={n >= 3 ? "#0D9488" : "#94A3B8"} strokeWidth="1.5" />
          <text x={(a0 + 400) / 2} y="24" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={n >= 3 ? "#0F766E" : "#475569"}>
            ANSWER
          </text>

          {/* Markers on the answer */}
          {SPEECH_CUES.map((c, i) => {
            const on = i < count;
            if (!on) return null;
            const habitCue = isHabit(c);
            const x = markX[c.id];
            return (
              <g key={c.id}>
                <circle cx={x} cy="44" r="7" fill={habitCue ? "#E2E8F0" : "#D97706"} stroke="#ffffff" strokeWidth="1.5" />
                <text x={x} y="47" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={habitCue ? "#64748B" : "#ffffff"}>
                  {i + 1}
                </text>
              </g>
            );
          })}

          {/* Legend rows */}
          {SPEECH_CUES.map((c, i) => {
            const y = 98 + i * 22;
            const on = i < count;
            const habitCue = on && isHabit(c);
            const state = !on ? "AT BASELINE" : habitCue ? "HABIT: NOT COUNTED" : "COUNTED";
            const col = !on ? "#94A3B8" : habitCue ? "#64748B" : "#B45309";
            return (
              <g key={`row-${c.id}`}>
                <rect x="20" y={y - 11} width="380" height="18" rx="4" fill={on && !habitCue ? "#FFFBEB" : "#FFFFFF"} stroke="#E2E8F0" />
                <circle cx="31" cy={y - 2} r="6" fill={on && !habitCue ? "#D97706" : "#E2E8F0"} />
                <text x="31" y={y + 1} textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={on && !habitCue ? "#ffffff" : "#64748B"}>
                  {i + 1}
                </text>
                <text x="44" y={y + 1} fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
                  {c.lane}
                </text>
                <text x="104" y={y + 1} fontSize="7.5" fontFamily="monospace" fill={on ? "#0F172A" : "#94A3B8"}>
                  {c.label}
                </text>
                <text x="394" y={y + 1} textAnchor="end" fontSize="7" fontFamily="monospace" fontWeight="700" fill={col}>
                  {state}
                </text>
              </g>
            );
          })}

          <text x="210" y="214" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={n >= 3 ? "#0F766E" : "#475569"}>
            {n >= 3
              ? "THIS TOPIC PRODUCES FRICTION. IT DOES NOT SAY WHAT."
              : "TOO LITTLE IN THIS ANSWER TO RECORD A CLUSTER"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Counted in This Answer" value={`${n} / 5`} bad={false} />
          <svg viewBox="0 0 180 80" className={MINI_SVG}>
            <line x1="20" y1="40" x2="160" y2="40" stroke="#94A3B8" strokeWidth="2" />
            <text x="20" y="26" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
              LOAD
            </text>
            <text x="160" y="26" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#B45309">
              AROUSAL
            </text>
            {lean !== null && (
              <circle cx={20 + lean * 140} cy="40" r="6" fill="#D97706" stroke="#ffffff" strokeWidth="1.5" />
            )}
            <text x="90" y="64" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#475569">
              VOICE LEANS: {leanLabel}
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Timing and fluency lean toward the effort of thinking; pitch, pace and throat lean toward emotion. Neither tells you why.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl
            label="INDICATORS IN ONE ANSWER"
            min={0}
            max={5}
            value={count}
            onChange={setCount}
            accent="accent-amber-600"
          />
          <ChoiceRow
            options={[
              ["answer", "Only This Answer"],
              ["everywhere", "Every Answer"],
            ]}
            value={habit}
            onChange={setHabit}
          />
          <p className="text-[11px] text-slate-500 leading-relaxed">
            An exclusion counts only when the person can be expected to know the answer.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 4: NEED, FEAR, DECISION STYLE AND LOCUS (the needs line)
// ============================================================================
const NEEDS = [
  {
    id: "significance",
    name: "Significance",
    fear: "BEING IGNORED OR MADE TO FEEL SMALL",
    touched: "ADDS A CREDENTIAL, OR WITHDRAWS",
    tell: "Scale and position added to answers; stories that end in the teller's impact.",
  },
  {
    id: "approval",
    name: "Approval",
    fear: "DISMISSAL, DISAPPROVAL, BEING LEFT OUT",
    touched: "APOLOGIZES, QUALIFIES, CHECKS THE SENIOR FACE",
    tell: "Self-deprecation that waits for contradiction; permission asked where none is needed.",
  },
  {
    id: "acceptance",
    name: "Acceptance",
    fear: "CRITICISM, GOSSIP, NOT MATCHING PEERS",
    touched: "REVERSES QUICKLY AND REACHES FOR \"WE\"",
    tell: "Group words in every topic; visible adjustment to whoever is present.",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    fear: "BEING SEEN AS DUMB, QUESTIONED, CALLED OUT",
    touched: "SHARPER VOCABULARY, A CREDENTIAL",
    tell: "Elevated vocabulary, institutions named, stories that end in a correction.",
  },
  {
    id: "pity",
    name: "Pity",
    fear: "BEING DISREGARDED OR DISBELIEVED",
    touched: "RETELLS THE STORY BIGGER",
    tell: "Hardship added to neutral answers; complaints whose point is their size.",
  },
  {
    id: "strength",
    name: "Strength",
    fear: "BEING DISRESPECTED OR CHALLENGED",
    touched: "LOUDER AND BLUNTER, OR STILL AND COLD",
    tell: "Declaratives without softeners; stories of defiance and getting one over.",
  },
];

const STYLES = [
  { id: "deviance", name: "Deviance", q: "Will this make me stand out?" },
  { id: "novelty", name: "Novelty", q: "Is this noticeably new?" },
  { id: "social", name: "Social", q: "Will people connect over it?" },
  { id: "conformity", name: "Conformity", q: "Is my group doing this?" },
  { id: "investment", name: "Investment", q: "Will this give a return?" },
  { id: "necessity", name: "Necessity", q: "Is this actually necessary?" },
];

const LOCUS_NOTES = {
  3: "Owns outcomes; admits mistakes",
  2: "Locus shifts with the setting",
  1: "Luck and other people decide",
};

export function B4Model() {
  const [needId, setNeedId] = useState("intelligence");
  const [styleId, setStyleId] = useState("investment");
  const [locus, setLocus] = useState(30); // 0 = internal, 100 = external
  const [phase, setPhase] = useState("need");

  const need = NEEDS.find((n) => n.id === needId) || NEEDS[0];
  const styleIdx = STYLES.findIndex((s) => s.id === styleId);
  const style = STYLES[styleIdx] || STYLES[0];
  const neighbors = [STYLES[styleIdx - 1], STYLES[styleIdx + 1]].filter(Boolean);
  const score = locus <= 33 ? 3 : locus <= 66 ? 2 : 1;

  const phases = [
    {
      id: "need",
      step: "Need",
      label: "What They Want From Others",
      caption:
        "Additions to answers, story payoffs, complaints and cheap behaviors point to the reaction this person wants from others. The primary need is the one that shows across topics.",
    },
    {
      id: "fear",
      step: "Fear",
      label: "The Fear When Touched",
      caption:
        "The fear shows only when something touches it: a stress cluster within seconds, then a recovery move typical of the need. The recovery says what was being protected.",
    },
    {
      id: "choice",
      step: "Choice",
      label: "The Decision Map",
      caption:
        "The reasons someone gives for a choice place them among six styles, from deviance to necessity. Most people show two neighboring styles, and work choices can differ from personal ones.",
    },
    {
      id: "locus",
      step: "Locus",
      label: "Locus and Stability",
      caption:
        "Where a person places the cause of a win or a loss, in their own choices or in luck and circumstance, gives the locus score from 1 to 3. A real constraint is not an external locus.",
    },
  ];
  const phaseIdx = Math.max(0, phases.findIndex((p) => p.id === phase));
  const layerOpacity = (i) => (i <= phaseIdx ? 1 : 0.28);

  const handlePhase = (id) => setPhase(id);
  const reset = () => {
    setNeedId("intelligence");
    setStyleId("investment");
    setLocus(30);
    setPhase("need");
  };

  const styleX = (i) => 46 + i * 66;
  const locusX = 40 + (locus / 100) * 340;

  return (
    <PictorialStage
      code="Module 4"
      title="Need, Fear, Choice and Locus"
      statusTone={score === 1 ? "tension" : "calm"}
      statusLabel={`${need.name.toUpperCase()} · ${style.name.toUpperCase()} · LOCUS ${score}`}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={reset}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Layer 1: need */}
          <g opacity={layerOpacity(0)}>
            <text x="18" y="12" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
              1. NEED
            </text>
            {NEEDS.map((nd, i) => {
              const sel = nd.id === needId;
              const x = 18 + i * 65;
              return (
                <g key={nd.id}>
                  <rect x={x} y="17" width="60" height="18" rx="5" fill={sel ? "#0F172A" : "#FFFFFF"} stroke={sel ? "#0F172A" : "#CBD5E1"} />
                  <text x={x + 30} y="29" textAnchor="middle" fontSize="6.8" fontFamily="monospace" fontWeight="700" fill={sel ? "#FFFFFF" : "#475569"}>
                    {nd.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Layer 2: fear and recovery */}
          <g opacity={layerOpacity(1)}>
            <text x="18" y="50" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
              2. FEAR WHEN TOUCHED
            </text>
            <rect x="18" y="55" width="385" height="36" rx="6" fill="#FFF1F2" stroke="#FDA4AF" />
            <text x="28" y="69" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#BE123C">
              FEAR: {need.fear}
            </text>
            <text x="28" y="83" fontSize="8" fontFamily="monospace" fill="#475569">
              RECOVERY: {need.touched}
            </text>
          </g>

          {/* Layer 3: decision map */}
          <g opacity={layerOpacity(2)}>
            <text x="18" y="106" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
              3. DECISION MAP
            </text>
            <line x1={styleX(0)} y1="122" x2={styleX(5)} y2="122" stroke="#CBD5E1" strokeWidth="2" />
            {STYLES.map((s, i) => {
              const sel = s.id === styleId;
              const nb = Math.abs(i - styleIdx) === 1;
              return (
                <g key={s.id}>
                  <circle
                    cx={styleX(i)}
                    cy="122"
                    r="8"
                    fill={sel ? "#0D9488" : nb ? "#CCFBF1" : "#FFFFFF"}
                    stroke={sel || nb ? "#0D9488" : "#94A3B8"}
                    strokeWidth={sel ? "2.5" : "1.5"}
                    strokeDasharray={nb ? "3 2" : undefined}
                  />
                  <text x={styleX(i)} y="142" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={sel ? "#0F766E" : "#475569"}>
                    {s.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Layer 4: locus */}
          <g opacity={layerOpacity(3)}>
            <text x="18" y="160" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
              4. LOCUS OF CONTROL
            </text>
            {[3, 2, 1].map((sc, i) => (
              <g key={sc}>
                <rect
                  x={40 + i * 113.3}
                  y="168"
                  width="113.3"
                  height="22"
                  fill={sc === score ? (sc === 1 ? "#FEF3C7" : "#CCFBF1") : "#F8FAFC"}
                  stroke="#CBD5E1"
                />
                <text x={40 + i * 113.3 + 56.6} y="182" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#475569">
                  SCORE {sc}
                </text>
              </g>
            ))}
            <polygon points={`${locusX},166 ${locusX - 6},158 ${locusX + 6},158`} fill="#0F172A" />
            <text x="40" y="204" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#0F766E">
              INTERNAL
            </text>
            <text x="380" y="204" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#B45309">
              EXTERNAL
            </text>
            <text x="210" y="214" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#475569">
              {LOCUS_NOTES[score].toUpperCase()}
            </text>
          </g>
        </svg>
      }
      readout={
        <div className="space-y-3 text-[11px] leading-relaxed">
          <ReadoutHead label="Locus Score" value={`${score} / 3`} bad={false} />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Visible tell
            </div>
            <p className="text-slate-700 dark:text-slate-200">{need.tell}</p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {style.name}: the question it asks
            </div>
            <p className="text-slate-700 dark:text-slate-200">{style.q}</p>
            <p className="text-slate-500">
              Second style to check: {neighbors.map((s) => s.name).join(" or ")}.
            </p>
          </div>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={3}
            options={NEEDS.map((nd) => [nd.id, nd.name])}
            value={needId}
            onChange={setNeedId}
          />
          <ChoiceRow
            cols={3}
            options={STYLES.map((s) => [s.id, s.name])}
            value={styleId}
            onChange={setStyleId}
          />
          <RangeControl
            label="INTERNAL TO EXTERNAL"
            display={`${locus}%`}
            min={0}
            max={100}
            value={locus}
            onChange={setLocus}
            accent="accent-teal-600"
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 5: POSITIONS, INTERESTS AND CORE CONCERNS (the iceberg cutaway)
// ============================================================================
const CONCERNS = [
  { id: "appreciation", name: "Appreciation", act: "THEIR WORK PASSED OVER" },
  { id: "affiliation", name: "Affiliation", act: "LEFT OFF THE INVITE LIST" },
  { id: "autonomy", name: "Autonomy", act: "DECIDED WITHOUT ASKING" },
  { id: "status", name: "Status", act: "OVERRULED IN FRONT OF PEERS" },
  { id: "role", name: "Role", act: "THEIR JOB HANDED ELSEWHERE" },
];

export function B5Model() {
  const [depth, setDepth] = useState(62);
  const [concernId, setConcernId] = useState("autonomy");
  const [phase, setPhase] = useState("reversal");

  const showInterests = depth >= 35;
  const showConcerns = depth >= 70;
  const concern = CONCERNS.find((c) => c.id === concernId) || CONCERNS[2];
  const layers = 1 + (showInterests ? 1 : 0) + (showConcerns ? 1 : 0);

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "The Position",
      caption:
        "What a person says they want, a number, a term or a yes, sits above the waterline. It is a compressed version of what lies beneath it.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Stopping at the Demand",
      caption:
        "A read that stops at the position mistakes the surface of a dispute for its cause, and treats each demand as fixed and as the whole story.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Interests Below",
      caption:
        "Asking why, and why not, and noting exactly what a person refuses, uncovers several interests behind one position: fears, constraints and goals.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Concerns at the Base",
      caption:
        "At the base sit five core concerns. A flare of emotion points back toward the one that was hit, and the act that hit it, before you check the trace.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setDepth(18);
    else if (id === "pressure") setDepth(8);
    else if (id === "reversal") setDepth(56);
    else setDepth(90);
  };

  const probeY = 26 + (depth / 100) * 168;
  const tileX = (i) => 66 + i * 58.4;
  const selIdx = CONCERNS.findIndex((c) => c.id === concernId);

  return (
    <PictorialStage
      code="Module 5"
      title="Position, Interests and Core Concerns"
      statusTone={showConcerns ? "equilibrium" : showInterests ? "calm" : "tension"}
      statusLabel={
        showConcerns
          ? `FLARE TRACED TO ${concern.name.toUpperCase()}`
          : showInterests
          ? "INTERESTS IN VIEW"
          : "POSITION ONLY: THE SURFACE"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Water */}
          <rect x="14" y="74" width="392" height="136" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
          <line x1="14" y1="74" x2="406" y2="74" stroke="#2563EB" strokeWidth="2" />
          <text x="400" y="68" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#475569">
            SAID ALOUD
          </text>
          <text x="400" y="86" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            RARELY SAID
          </text>

          {/* Tip: position */}
          <polygon points="170,74 190,16 236,16 254,74" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <text x="212" y="40" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#64748B">
            POSITION
          </text>
          <text x="212" y="54" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            "12 MONTHS ONLY"
          </text>

          {/* Flare on the surface */}
          {showConcerns && (
            <g>
              <circle cx="266" cy="50" r="6" fill="#E11D48" />
              <text x="404" y="24" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#BE123C">
                FLARE: TERMS GO RIGID
              </text>
              <text x="404" y="36" textAnchor="end" fontSize="7" fontFamily="monospace" fill="#BE123C">
                AFTER: {concern.act}
              </text>
            </g>
          )}

          {/* Body: interests */}
          <polygon
            points="170,74 120,150 304,150 254,74"
            fill={showInterests ? "#CCFBF1" : "#DBEAFE"}
            stroke={showInterests ? "#0D9488" : "#93C5FD"}
            strokeWidth="2"
          />
          <text x="212" y="92" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={showInterests ? "#0F766E" : "#64748B"}>
            INTERESTS
          </text>
          {showInterests ? (
            <g>
              <text x="212" y="108" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#0F172A">
                KEEP SIGN-OFF OVER RISK
              </text>
              <text x="212" y="121" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#0F172A">
                NO REPEAT OF LAST YEAR'S OVERRUN
              </text>
              <text x="212" y="134" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#0F172A">
                LOOK FIRM TO THE BOARD
              </text>
            </g>
          ) : (
            <text x="212" y="118" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#93C5FD">
              ?
            </text>
          )}

          {/* Base: five core concerns */}
          <polygon
            points="120,150 60,204 364,204 304,150"
            fill={showConcerns ? "#F8FAFC" : "#BFDBFE"}
            stroke={showConcerns ? "#0F172A" : "#93C5FD"}
            strokeWidth="1.5"
          />
          <text x="212" y="164" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={showConcerns ? "#0F172A" : "#64748B"}>
            FIVE CORE CONCERNS
          </text>
          {showConcerns &&
            CONCERNS.map((c, i) => {
              const sel = c.id === concernId;
              return (
                <g key={c.id}>
                  <rect x={tileX(i)} y="172" width="54" height="24" rx="4" fill={sel ? "#FFE4E6" : "#FFFFFF"} stroke={sel ? "#E11D48" : "#CBD5E1"} strokeWidth={sel ? "2" : "1"} />
                  <text x={tileX(i) + 27} y="187" textAnchor="middle" fontSize="6.6" fontFamily="monospace" fontWeight="700" fill={sel ? "#BE123C" : "#475569"}>
                    {c.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          {showConcerns && (
            <path
              d={`M 266 56 Q 352 110 ${tileX(selIdx) + 27} 172`}
              fill="none"
              stroke="#E11D48"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          )}

          {/* Read depth probe */}
          <line x1="22" y1={probeY} x2="104" y2={probeY} stroke="#0D9488" strokeWidth="2.5" strokeDasharray="4 2" />
          <circle cx="108" cy={probeY} r="5" fill="#0D9488" />
          <text x="22" y={probeY - 6} fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            READ DEPTH
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3 text-[11px] leading-relaxed">
          <ReadoutHead label="Layers Read" value={`${layers} / 3`} bad={!showInterests} />
          <ul className="space-y-1 font-mono text-[10px] uppercase tracking-wide">
            <li className="text-slate-700 dark:text-slate-200">Position: "12 months only"</li>
            <li className={showInterests ? "text-teal-700 dark:text-teal-300" : "text-slate-400"}>
              Interests: {showInterests ? "three found" : "not yet read"}
            </li>
            <li className={showConcerns ? "text-rose-600" : "text-slate-400"}>
              Concern hit: {showConcerns ? concern.name : "not yet traced"}
            </li>
          </ul>
          <p className="text-slate-500">
            A flare says a concern may be unmet, not which one. Fix the onset, find the act, then check the trace.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl
            label="READ DEPTH"
            display={`${depth}%`}
            min={0}
            max={100}
            value={depth}
            onChange={setDepth}
            accent="accent-teal-600"
          />
          <ChoiceRow
            cols={3}
            options={CONCERNS.map((c) => [c.id, c.name])}
            value={concernId}
            onChange={setConcernId}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 6: THE CURRENCY OF THE MOMENT (the currency ledger)
// ============================================================================
const CURRENCIES = [
  { id: "advantage", name: "Advantage", sub: "COMING OUT AHEAD", x: 66, col: "#D97706" },
  { id: "approval", name: "Approval", sub: "STANDING IN THE ROOM", x: 162, col: "#0D9488" },
  { id: "accuracy", name: "Accuracy", sub: "BEING RIGHT", x: 258, col: "#2563EB" },
  { id: "results", name: "Results", sub: "GETTING IT DONE", x: 354, col: "#7C3AED" },
];

const CURRENCY_MARKS = [
  { id: "limits", currency: "advantage", label: "Tests limits" },
  { id: "withholds", currency: "advantage", label: "Holds back information" },
  { id: "glances", currency: "approval", label: "Glances to the senior person" },
  { id: "concedes", currency: "approval", label: "Concedes before asked" },
  { id: "corrects", currency: "accuracy", label: "Corrects details" },
  { id: "policy", currency: "accuracy", label: "Cites policy" },
  { id: "timeline", currency: "results", label: "Asks about the timeline" },
  { id: "options", currency: "results", label: "Pivots to options on a no" },
];

const CLAIM_TICKS = [
  { label: "MOMENT", pos: 0 },
  { label: "ROLE", pos: 0.12 },
  { label: "PRESSURE PATTERN", pos: 0.38 },
  { label: "HABIT", pos: 0.65 },
  { label: "STAGE", pos: 0.95 },
];

export function B6Model() {
  const [marks, setMarks] = useState(["corrects", "policy"]);
  const [roleFilter, setRoleFilter] = useState("role"); // role | outside
  const [phrasing, setPhrasing] = useState("verb"); // verb | noun
  const [settings, setSettings] = useState(1);
  const [phase, setPhase] = useState("reversal");

  const counts = CURRENCIES.reduce((acc, c) => {
    acc[c.id] = marks.filter((m) => CURRENCY_MARKS.find((x) => x.id === m)?.currency === c.id).length;
    return acc;
  }, {});
  const max = Math.max(...Object.values(counts));
  const leaders = CURRENCIES.filter((c) => counts[c.id] === max);
  const leader = max > 0 && leaders.length === 1 ? leaders[0] : null;

  const noun = phrasing === "noun";
  const roleRequired = roleFilter === "role";
  const claim = noun
    ? { pos: 0.95, label: "Developmental stage" }
    : roleRequired
    ? { pos: 0.12, label: "Role behavior" }
    : settings >= 3
    ? { pos: 0.65, label: "Cross-setting habit" }
    : { pos: 0.02, label: "Currency of the moment" };

  const toggleMark = (id) =>
    setMarks((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Four Currencies",
      caption:
        "What a person trades on in this exchange: advantage, approval, accuracy or results. A fifth, rarer currency concerns how the problem itself is being framed.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "A Noun After One Meeting",
      caption:
        "Writing \"an accuracy person\" after one meeting turns a moment into a verdict. Minutes cannot show a type, let alone a developmental stage.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Verb, Scope, Role Filter",
      caption:
        "Write the read as a verb with a scope, \"trading on accuracy in this budget meeting\", then ask whether the job or the deadline is doing the talking.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Outside the Role",
      caption:
        "The same currency in settings where the role does not require it moves the read toward a habit. It still never reaches a stage, which takes many scored written answers.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setMarks(["glances", "concedes"]);
      setPhrasing("verb");
      setRoleFilter("outside");
      setSettings(1);
    } else if (id === "pressure") {
      setMarks(["corrects", "policy"]);
      setPhrasing("noun");
      setRoleFilter("outside");
      setSettings(1);
    } else if (id === "reversal") {
      setMarks(["corrects", "policy"]);
      setPhrasing("verb");
      setRoleFilter("role");
      setSettings(1);
    } else {
      setMarks(["corrects", "policy"]);
      setPhrasing("verb");
      setRoleFilter("outside");
      setSettings(4);
    }
  };

  const beamTilt = leader ? ((leader.x - 210) / 144) * 14 : 0;
  const needleX = leader ? leader.x : 210;
  const curName = leader ? leader.name.toLowerCase() : "";
  const scope = roleRequired
    ? "IN THIS BUDGET MEETING, AS THE ROLE REQUIRES"
    : settings >= 3
    ? `ACROSS ${settings} SETTINGS, OUTSIDE THE ROLE`
    : "IN THIS MEETING";
  const readLine = !leader
    ? "MARKS STILL MIXED: NO CURRENCY TO WRITE YET"
    : noun
    ? `"${leader.id === "results" ? "A" : "AN"} ${curName.toUpperCase()} PERSON": A VERDICT, NOT A READ`
    : `TRADING ON ${curName.toUpperCase()} ${scope}`;

  const statusTone = noun ? "break" : !leader ? "calm" : roleRequired ? "equilibrium" : settings >= 3 ? "tension" : "equilibrium";
  const statusLabel = noun
    ? "VERDICT: MINUTES CANNOT SHOW A TYPE"
    : !leader
    ? "MARKS STILL MIXED"
    : roleRequired
    ? "ROLE FILTER: THE JOB IS TALKING"
    : settings >= 3
    ? "SAME CURRENCY OUTSIDE THE ROLE"
    : "CURRENCY OF THE MOMENT, SCOPED";

  return (
    <PictorialStage
      code="Module 6"
      title="The Currency of the Moment"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Currency sockets */}
          {CURRENCIES.map((c) => {
            const lead = leader && leader.id === c.id;
            return (
              <g key={c.id}>
                <rect
                  x={c.x - 44}
                  y="14"
                  width="88"
                  height="40"
                  rx="8"
                  fill={lead ? "#EFF6FF" : "#F8FAFC"}
                  stroke={lead ? c.col : "#CBD5E1"}
                  strokeWidth={lead ? "2.5" : "1.2"}
                />
                <text x={c.x} y="31" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F172A">
                  {c.name.toUpperCase()}
                </text>
                <text x={c.x} y="45" textAnchor="middle" fontSize="7" fontFamily="monospace" fill="#64748B">
                  {c.sub}
                </text>
                {[0, 1].map((k) => (
                  <circle
                    key={k}
                    cx={c.x - 6 + k * 12}
                    cy="64"
                    r="4"
                    fill={k < counts[c.id] ? c.col : "#E2E8F0"}
                  />
                ))}
              </g>
            );
          })}

          {/* Ledger beam and needle */}
          <g transform={`translate(210, 118) rotate(${beamTilt})`}>
            <rect
              x="-150"
              y="-5"
              width="300"
              height="10"
              rx="5"
              fill={noun ? "#FFE4E6" : "#CCFBF1"}
              stroke={noun ? "#E11D48" : "#0D9488"}
              strokeWidth="2"
            />
          </g>
          <line x1="210" y1="118" x2={needleX} y2="76" stroke="#0F172A" strokeWidth="2" />
          <circle cx={needleX} cy="76" r="3.5" fill="#0F172A" />
          <polygon points="210,124 198,146 222,146" fill="#0F172A" />

          {/* What minutes can support */}
          <text x="30" y="162" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#475569">
            WHAT MINUTES CAN SUPPORT
          </text>
          <rect x="30" y="168" width="150" height="8" rx="4" fill="#CCFBF1" />
          <rect x="180" y="168" width="210" height="8" rx="4" fill="#FFE4E6" />
          {CLAIM_TICKS.map((t) => (
            <g key={t.label}>
              <line x1={30 + t.pos * 360} y1="166" x2={30 + t.pos * 360} y2="178" stroke="#94A3B8" />
              <text x={30 + t.pos * 360} y="188" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#64748B">
                {t.label}
              </text>
            </g>
          ))}
          <circle
            cx={30 + claim.pos * 360}
            cy="172"
            r="6"
            fill={noun ? "#E11D48" : "#0D9488"}
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          {/* Written read */}
          <text x="210" y="208" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={noun ? "#BE123C" : leader ? "#0F766E" : "#475569"}>
            {readLine}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3 text-[11px] leading-relaxed">
          <ReadoutHead
            label="Leading Currency"
            value={leader ? leader.name : "Mixed"}
            bad={noun}
          />
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              Claim reaches
            </div>
            <p className={noun ? "text-rose-600" : "text-slate-700 dark:text-slate-200"}>
              {claim.label}
              {noun ? ": beyond anything minutes can show." : "."}
            </p>
          </div>
          <p className="text-slate-500">
            Role filter: a finance lead who fights over rounding in an audit and lets it pass in a brainstorm is trading on the role.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            {CURRENCY_MARKS.map((m) => {
              const on = marks.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMark(m.id)}
                  className={`rounded-lg border px-2 py-1 text-left transition ${
                    on
                      ? "border-teal-300 bg-teal-50 font-semibold text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
          <ChoiceRow
            options={[
              ["role", "Role Requires It"],
              ["outside", "Not the Role"],
            ]}
            value={roleFilter}
            onChange={setRoleFilter}
          />
          <ChoiceRow
            options={[
              ["verb", "Verb + Scope"],
              ["noun", "Noun"],
            ]}
            value={phrasing}
            onChange={setPhrasing}
          />
          <RangeControl
            label="SETTINGS OBSERVED"
            min={1}
            max={5}
            value={settings}
            onChange={setSettings}
            accent="accent-teal-600"
          />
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
