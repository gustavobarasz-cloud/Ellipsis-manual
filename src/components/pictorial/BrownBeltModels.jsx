"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ----------------------------------------------------------------------------
// Shared controls for the Brown Belt models (influence and negotiation).
// Amber is the Brown accent; teal marks a clean result, rose a failed one.
// ----------------------------------------------------------------------------
const AMBER = "#D97706";
const AMBER_DARK = "#92400E";
const AMBER_LIGHT = "#FEF3C7";
const TEAL = "#0D9488";
const TEAL_DARK = "#0F766E";
const TEAL_LIGHT = "#CCFBF1";
const ROSE = "#E11D48";
const ROSE_DARK = "#BE123C";
const ROSE_LIGHT = "#FFE4E6";
const INK = "#0F172A";
const MUTED = "#64748B";
const LINE = "#CBD5E1";
const PAPER = "#F8FAFC";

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

function RangeControl({ label, display, min, max, step = 1, value, onChange }) {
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
        className="w-full accent-amber-600"
      />
    </div>
  );
}

function ChoiceRow({ options, value, onChange, cols = 2 }) {
  const colClass =
    cols === 3 ? "grid-cols-3" : cols === 4 ? "grid-cols-4" : cols === 5 ? "grid-cols-5" : "grid-cols-2";
  return (
    <div className={`grid ${colClass} gap-1.5 font-mono text-[10px]`}>
      {options.map(([id, lbl]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-lg border px-2 py-1.5 transition ${
            value === id
              ? "border-amber-700 bg-amber-700 text-white dark:border-amber-500 dark:bg-amber-600"
              : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {lbl}
        </button>
      ))}
    </div>
  );
}

function ToggleChip({ label, on, onText, offText, onClick, offBad = true }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-lg border px-2.5 py-1.5 text-left font-mono text-[10px] transition ${
        on
          ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
          : offBad
          ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300"
          : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      <span className="text-slate-500">{label}: </span>
      <span className="font-semibold">{on ? onText : offText}</span>
    </button>
  );
}

const MINI_SVG =
  "w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950";

// Wraps a line of copy into centred SVG tspans.
function WrapText({ x, y, text, maxChars = 30, lineHeight = 10, fontSize = 7.5, fill = INK, fontWeight }) {
  const words = String(text).split(" ");
  const lines = [];
  let current = "";
  words.forEach((w) => {
    const next = current ? `${current} ${w}` : w;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = w;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={fontSize} fontFamily="monospace" fontWeight={fontWeight} fill={fill}>
      {lines.map((ln, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lineHeight}>
          {ln}
        </tspan>
      ))}
    </text>
  );
}

// ============================================================================
// MODULE 1: THE WEIGHT OF AN ASK (distance + power + imposition, five strategies)
// ============================================================================
const STRATEGIES = [
  { id: 1, name: "Bald on record", line: "“Please sign the attached by six.”", signals: 3.5 },
  {
    id: 2,
    name: "Positive politeness",
    line: "“We're nearly there, thanks to your work on the brief. Could you sign by six?”",
    signals: 5,
  },
  {
    id: 3,
    name: "Negative politeness",
    line: "“I know your afternoon is full. Could you sign the attached by six?”",
    signals: 6.5,
  },
  {
    id: 4,
    name: "Off record",
    line: "“The filing goes in at six, and it still has an empty signature line…”",
    signals: 8,
  },
  { id: 5, name: "Don't do the act", line: "(Nothing is said. The filing waits.)", signals: 9 },
];

function predictedStrategy(weight) {
  if (weight <= 4) return 1;
  if (weight === 5) return 2;
  if (weight <= 7) return 3;
  return 4;
}

export function Br1Model() {
  const [d, setD] = useState(2);
  const [p, setP] = useState(3);
  const [r, setR] = useState(2);
  const [strategy, setStrategy] = useState(3);
  const [phase, setPhase] = useState("reversal");

  const weight = d + p + r;
  const predicted = predictedStrategy(weight);
  const gap = strategy - predicted;
  const chosen = STRATEGIES[strategy - 1];
  const overWrapped = strategy !== 5 && gap >= 2;
  const tooBald = gap <= -2;
  const breakState = overWrapped || tooBald;
  const askSurvives = strategy <= 3;

  let statusTone = "equilibrium";
  let statusLabel = "WRAP MATCHES THE WEIGHT, ASK INTACT";
  if (strategy === 5) {
    statusTone = "tension";
    statusLabel = "NO ACT: NOTHING THREATENED, NOTHING ACHIEVED";
  } else if (overWrapped) {
    statusTone = "break";
    statusLabel = "WRAP HEAVIER THAN THE ASK: READS AS ALARM";
  } else if (tooBald) {
    statusTone = "break";
    statusLabel = "TOO BALD FOR THE WEIGHT: FACE BRUISED";
  } else if (strategy === 4) {
    statusTone = "tension";
    statusLabel = "OFF RECORD: DENIABLE AND EASY TO MISS";
  } else if (gap !== 0) {
    statusTone = "tension";
    statusLabel = "ONE STEP OFF THE WEIGHT";
  }

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Score the Weight",
      caption:
        "Weight is distance plus power plus the rank of the imposition, W = D + P + R, scored where the ask will be made. As weight rises, speakers move up the five strategies.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Wrap That Alarms",
      caption:
        "A light ask carried with more caution than it warrants. The wrap encodes the weight, so the listener reads danger that isn't there, and calls to ask what has gone wrong.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "One Wrap, Ask Intact",
      caption:
        "One redress move matched to the face the ask threatens, in the first clause; the ask whole in the second. Delete the wrap and the ask should still stand.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Weight Used on You",
      caption:
        "“Just a quick signature” claims a small imposition for a large ask. Rescore it out loud: “This is two days of work, not a quick look.”",
    },
  ];

  const setAll = (nd, np, nr, ns) => {
    setD(nd);
    setP(np);
    setR(nr);
    setStrategy(ns);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAll(2, 2, 1, 2);
    else if (id === "pressure") setAll(1, 2, 1, 3);
    else if (id === "reversal") setAll(2, 3, 2, 3);
    else setAll(1, 1, 3, 1);
  };

  // Scene geometry
  const unit = 16;
  const colBase = 182;
  const blocks = [
    { key: "D", label: "DISTANCE", v: d, fill: "#FFFBEB" },
    { key: "P", label: "POWER", v: p, fill: AMBER_LIGHT },
    { key: "R", label: "IMPOSITION", v: r, fill: "#FDE68A" },
  ];
  let stackY = colBase;
  const stepX = (i) => 160 + i * 50;
  const stepY = (i) => 172 - i * 26;

  return (
    <PictorialStage
      code="Module 1"
      title="The Weight of an Ask and the Five Strategies"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 240" className="w-full max-w-lg">
          {/* Weight column */}
          {blocks.map((b) => {
            const h = b.v * unit;
            stackY -= h;
            return (
              <g key={b.key}>
                <rect x="28" y={stackY} width="88" height={h} rx="4" fill={b.fill} stroke={AMBER} strokeWidth="1.5" />
                <text x="72" y={stackY + h / 2 + 3} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
                  {b.key} · {b.label} {b.v}
                </text>
              </g>
            );
          })}
          <line x1="22" y1={colBase} x2="122" y2={colBase} stroke={INK} strokeWidth="2" />
          <text x="72" y={colBase + 14} textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill={INK}>
            W = {d} + {p} + {r} = {weight}
          </text>

          {/* Five strategy steps */}
          {STRATEGIES.map((s, i) => {
            const isChosen = s.id === strategy;
            const isPredicted = s.id === predicted;
            const fill = isChosen ? (breakState ? ROSE_LIGHT : isPredicted ? TEAL_LIGHT : AMBER_LIGHT) : "#FFFFFF";
            const stroke = isChosen ? (breakState ? ROSE : isPredicted ? TEAL : AMBER) : LINE;
            return (
              <g key={s.id}>
                <rect x={stepX(i)} y={stepY(i)} width="46" height={colBase - stepY(i)} rx="4" fill={fill} stroke={stroke} strokeWidth={isChosen ? 2 : 1.2} />
                {isPredicted && (
                  <rect
                    x={stepX(i) - 3}
                    y={stepY(i) - 3}
                    width="52"
                    height={colBase - stepY(i) + 3}
                    rx="6"
                    fill="none"
                    stroke={AMBER}
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                )}
                <text x={stepX(i) + 23} y={stepY(i) + 14} textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill={isChosen ? INK : MUTED}>
                  {s.id}
                </text>
                <text x={stepX(i) + 23} y={colBase + 12} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill={MUTED}>
                  {s.name.split(" ")[0].toUpperCase()}
                </text>
              </g>
            );
          })}
          <text x="280" y="22" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
            DASHED: STRATEGY THE WEIGHT PREDICTS
          </text>

          {/* Arrow from the column to the predicted step */}
          <line
            x1="122"
            y1={colBase - weight * unit + 6}
            x2={stepX(predicted - 1) - 6}
            y2={stepY(predicted - 1) + 8}
            stroke={AMBER}
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />

          {/* The chosen wording */}
          <rect x="20" y="204" width="380" height="28" rx="6" fill={breakState ? "#FFF1F2" : PAPER} stroke={breakState ? "#FDA4AF" : LINE} />
          <text x="210" y="222" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={breakState ? ROSE_DARK : INK}>
            {chosen.line}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead
            label="Ask survives the wrap"
            value={askSurvives ? "YES" : "NO"}
            bad={!askSurvives}
          />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            {[
              ["REAL WEIGHT", weight, AMBER],
              ["WEIGHT YOUR WRAP SIGNALS", chosen.signals, breakState ? ROSE : TEAL],
            ].map(([lbl, v, color], i) => (
              <g key={lbl}>
                <text x="14" y={24 + i * 40} fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>
                  {lbl}
                </text>
                <rect x="14" y={30 + i * 40} width="152" height="12" rx="3" fill="#E2E8F0" />
                <rect x="14" y={30 + i * 40} width={(v / 9) * 152} height="12" rx="3" fill={color} />
              </g>
            ))}
            <text x="90" y="104" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
              THE WRAP TELLS THEM THE WEIGHT
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {strategy === 4
              ? "Off record buys deniability, and the ask can be missed or denied. Never use it for an ask you actually need granted."
              : strategy === 5
              ? "No face is threatened, and nothing is achieved."
              : overWrapped
              ? "More caution than the ask warrants tells the listener it is heavier than it is."
              : tooBald
              ? "Bald fits urgency, tiny danger or a large power gap. At this weight it reads as an order."
              : "On record buys clarity, credit for honesty and no suspicion of maneuvering."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl label="DISTANCE (D)" min={1} max={3} value={d} onChange={setD} />
          <RangeControl label="THEIR POWER OVER YOU (P)" min={1} max={3} value={p} onChange={setP} />
          <RangeControl label="RANK OF THE IMPOSITION (R)" min={1} max={3} value={r} onChange={setR} />
          <div>
            <div className="text-xs font-mono text-slate-500 mb-1">YOUR STRATEGY: {chosen.name.toUpperCase()}</div>
            <ChoiceRow
              cols={5}
              options={STRATEGIES.map((s) => [s.id, String(s.id)])}
              value={strategy}
              onChange={setStrategy}
            />
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 2: MESSAGE AND METAMESSAGE (accept the message, decline the claim)
// ============================================================================
export function Br2Model() {
  const [altitude, setAltitude] = useState(72); // 0 = answers the message only, 100 = accepts message, declines metamessage
  const [phase, setPhase] = useState("reversal");

  const breakState = altitude < 32;
  const midState = !breakState && altitude < 58;
  const positionKept = Math.max(12, Math.round(altitude * 0.96));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Two Things in Every Sentence",
      caption:
        "The message is what the words say. The metamessage is what the way of saying it claims about the relationship. People react more strongly to the second.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Answering Only the Message",
      caption:
        "“Of course, we want to be good partners, so…” Agreeing with the message quietly ratifies the claim that a no would be disloyal.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Accept, Then Decline",
      caption:
        "Affirm what was said in their words, connect your position with “which is exactly why”, and offer a concrete next step.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "The Frame-Break",
      caption:
        "A point stated twice with no drop in heat is no longer about its content. On the third turn, pause, lower your voice and move both of you to a shared object.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAltitude(45);
    else if (id === "pressure") setAltitude(12);
    else if (id === "reversal") setAltitude(76);
    else setAltitude(88);
  };

  const reply = breakState
    ? "“Of course, we want to be good partners, so…”"
    : midState
    ? "Arguing whether the volume really threatens the targets"
    : "“I agree about partnership, which is exactly why… Which delivery moves to Tuesday?”";

  return (
    <PictorialStage
      code="Module 2"
      title="Message and Metamessage"
      statusTone={breakState ? "break" : midState ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "CLAIM RATIFIED BY AGREEING WITH THE MESSAGE"
          : midState
          ? "ARGUING THE MESSAGE WHILE THE CLAIM STANDS"
          : "MESSAGE ACCEPTED, METAMESSAGE DECLINED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 230" className="w-full max-w-lg">
          {/* Incoming sentence */}
          <line x1="22" y1="104" x2="146" y2="104" stroke={INK} strokeWidth="4" />
          <text x="84" y="88" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={INK}>
            “IN THE SPIRIT OF
          </text>
          <text x="84" y="98" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={INK}>
            PARTNERSHIP…”
          </text>

          {/* Prism */}
          <polygon points="150,148 190,56 230,148" fill={AMBER_LIGHT} stroke={AMBER} strokeWidth="2.5" />
          <text x="190" y="132" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
            TWO TRACKS
          </text>

          {/* Message track */}
          <line x1="212" y1="88" x2="366" y2="50" stroke={MUTED} strokeWidth="2.5" />
          <rect x="246" y="28" width="156" height="30" rx="6" fill={PAPER} stroke={LINE} />
          <text x="324" y="41" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#475569">
            MESSAGE: WHAT IS SAID
          </text>
          <text x="324" y="52" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
            {breakState ? "agreed, and nothing else" : "agreed: “partnership matters”"}
          </text>

          {/* Metamessage track */}
          <line x1="218" y1="120" x2="366" y2="156" stroke={breakState ? ROSE : TEAL} strokeWidth="3.5" />
          <rect
            x="240"
            y="142"
            width="164"
            height="34"
            rx="6"
            fill={breakState ? ROSE_LIGHT : midState ? AMBER_LIGHT : TEAL_LIGHT}
            stroke={breakState ? ROSE : midState ? AMBER : TEAL}
          />
          <text x="322" y="156" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={breakState ? ROSE_DARK : midState ? AMBER_DARK : TEAL_DARK}>
            METAMESSAGE: WHAT IT CLAIMS
          </text>
          <text x="322" y="168" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={breakState ? ROSE_DARK : midState ? AMBER_DARK : TEAL_DARK}>
            {breakState ? "accepted: a no is disloyal" : midState ? "unanswered: a no is disloyal" : "declined: the position stands"}
          </text>

          {/* Where the reply lands */}
          <circle
            cx="238"
            cy={46 + (altitude / 100) * 112}
            r="7"
            fill={breakState ? ROSE : AMBER}
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Your reply */}
          <rect x="18" y="192" width="384" height="28" rx="6" fill={breakState ? "#FFF1F2" : PAPER} stroke={breakState ? "#FDA4AF" : LINE} />
          <text x="210" y="210" textAnchor="middle" fontSize="8" fontFamily="monospace" fill={breakState ? ROSE_DARK : INK}>
            YOUR REPLY: {reply}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Position kept" value={`${positionKept}%`} bad={breakState} />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="90" x2="164" y2="90" stroke={LINE} />
            <line x1="16" y1="14" x2="16" y2="90" stroke={LINE} />
            <path d="M 18 84 L 160 20" fill="none" stroke={AMBER} strokeWidth="2" />
            <circle
              cx={18 + (altitude / 100) * 140}
              cy={90 - (positionKept / 100) * 70}
              r="5"
              fill={breakState ? ROSE : TEAL}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
              MESSAGE ONLY → ACCEPT AND DECLINE
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <RangeControl
            label="HOW YOUR REPLY TREATS THE CLAIM"
            display={`${altitude}%`}
            min={5}
            max={95}
            value={altitude}
            onChange={setAltitude}
          />
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Low: you answer the message and the relationship claim rides along. High: you agree with the message in their
            words and state your position as following from it, so the claim is neither accepted nor fought.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 3: DISARM (label, mirror, the pause, and the yes that holds)
// ============================================================================
const DISARM_MOVES = {
  push: {
    label: "Push for yes",
    line: "“So you'd agree this makes sense, right?”",
  },
  label: {
    label: "Label",
    line: "“It sounds like this deadline landed on you without warning.”",
  },
  mirror: {
    label: "Mirror",
    line: "“Until legal has looked at it?”",
  },
  summary: {
    label: "Summary",
    line: "Their account, in your words, with the feeling behind it named.",
  },
};

function disarmOutcome(move, silence) {
  if (move === "push") {
    return {
      guard: 82,
      yes: "counterfeit",
      reply: "“Yes, sure.” (Later: the budget changed.)",
      tone: "break",
      status: "PUSHED FOR YES: COUNTERFEIT YES",
      note: "Pushing for yes produces the two yeses you don't want. A yes given to end the pressure will find a reason it couldn't happen.",
    };
  }
  if (move === "label") {
    return silence < 2
      ? {
          guard: 58,
          yes: "none",
          reply: "Your follow-up question cancels the label.",
          tone: "tension",
          status: "LABEL CANCELLED: NO SILENCE",
          note: "A question, reassurance or counterpoint right after the label cancels it. Once it is out, stop.",
        }
      : {
          guard: 30,
          yes: "none",
          reply: "“I'm not worried about the terms. It's whether we have the people.”",
          tone: "equilibrium",
          status: "LABEL LANDED: THE REAL OBSTACLE SURFACES",
          note: "They test the label against what they feel and correct it. The correction is the information you could not have asked for directly.",
        };
  }
  if (move === "mirror") {
    return silence < 4
      ? {
          guard: 50,
          yes: "none",
          reply: "A quick answer to your added question; the line ends.",
          tone: "tension",
          status: "MIRROR RESCUED TOO SOON",
          note: "A mirror without silence is not a mirror. Let at least four seconds pass, longer than it feels.",
        }
      : {
          guard: 24,
          yes: "none",
          reply: "They reword, more precisely: who must sign, and by when.",
          tone: "equilibrium",
          status: "MIRROR HELD: THEY REWORD AND SAY MORE",
          note: "Hearing their own words come back, they find them incomplete and fill the space, often walking back the position themselves.",
        };
  }
  return silence < 2
    ? {
        guard: 44,
        yes: "none",
        reply: "“You're right.” Agreement in principle, nothing committed.",
        tone: "tension",
        status: "“YOU'RE RIGHT”: A SIGNAL TO STOP TALKING",
        note: "“You're right” is what people say to make a persistent speaker stop. Leave room for them to judge the description.",
      }
    : {
        guard: 10,
        yes: "commitment",
        reply: "(A long pause.) “That's right.”",
        tone: "equilibrium",
        status: "“THAT'S RIGHT”: THE DESCRIPTION IS SHARED",
        note: "Nothing is conceded, and the description now belongs to both of you. Test the commitment with the rule of three before you count it.",
      };
}

export function Br3Model() {
  const [move, setMove] = useState("summary");
  const [silence, setSilence] = useState(4);
  const [phase, setPhase] = useState("reversal");

  const out = disarmOutcome(move, silence);
  const breakState = out.tone === "break";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Kinds of Yes",
      caption:
        "A counterfeit yes is the easy exit, a confirmation yes affirms a fact, a commitment yes leads to action. Only the third is worth having.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Pushing for Yes",
      caption:
        "A ladder of easy yeses ends in a refusal, or in a counterfeit yes that dissolves later. Pressure for yes is what produces the counterfeit.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Label, Mirror, Pause",
      caption:
        "“It seems like…” or the last few words with a slight lift, then silence. The other person corrects, rewords and tells you more.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "“That's Right”",
      caption:
        "A summary of their own situation, with the feeling labeled, draws “that's right”. Then test it three times in three forms.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setMove("label");
      setSilence(1);
    } else if (id === "pressure") {
      setMove("push");
      setSilence(0);
    } else if (id === "reversal") {
      setMove("mirror");
      setSilence(5);
    } else {
      setMove("summary");
      setSilence(4);
    }
  };

  const yesKinds = [
    ["counterfeit", "COUNTERFEIT YES"],
    ["confirmation", "CONFIRMATION YES"],
    ["commitment", "COMMITMENT YES"],
  ];
  const wallH = 20 + out.guard * 1.1;

  return (
    <PictorialStage
      code="Module 3"
      title="Disarm: From the Counterfeit Yes to “That's Right”"
      statusTone={out.tone}
      statusLabel={out.status}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 230" className="w-full max-w-lg">
          {/* Your move */}
          <rect x="16" y="54" width="134" height="62" rx="8" fill={AMBER_LIGHT} stroke={AMBER} strokeWidth="1.8" />
          <text x="83" y="70" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
            YOUR MOVE: {DISARM_MOVES[move].label.toUpperCase()}
          </text>
          <WrapText x={83} y={84} text={DISARM_MOVES[move].line} maxChars={28} lineHeight={9} fill={AMBER_DARK} />

          {/* Silence after */}
          <text x="83" y="136" textAnchor="middle" fontSize="8" fontFamily="monospace" fill={MUTED}>
            SILENCE AFTER: {silence}s
          </text>
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={30 + i * 14} y="142" width="10" height="6" rx="2" fill={i < silence ? AMBER : "#E2E8F0"} />
          ))}

          {/* Guard wall */}
          <rect
            x="182"
            y={150 - wallH}
            width="22"
            height={wallH}
            rx="3"
            fill={breakState ? ROSE_LIGHT : out.guard > 40 ? AMBER_LIGHT : TEAL_LIGHT}
            stroke={breakState ? ROSE : out.guard > 40 ? AMBER : TEAL}
            strokeWidth="1.8"
          />
          <text x="193" y="166" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={MUTED}>
            GUARD
          </text>
          <line x1="150" y1="85" x2="178" y2="85" stroke={AMBER} strokeWidth="2" />

          {/* Their reply */}
          <rect x="226" y="48" width="178" height="74" rx="8" fill={PAPER} stroke={breakState ? ROSE : LINE} strokeWidth="1.5" />
          <text x="315" y="64" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={INK}>
            WHAT COMES BACK
          </text>
          <WrapText x={315} y={82} text={out.reply} maxChars={36} lineHeight={10} fontSize={8} fill={breakState ? ROSE_DARK : INK} />

          {/* Three kinds of yes */}
          {yesKinds.map(([id, lbl], i) => {
            const active = out.yes === id;
            const good = id === "commitment";
            return (
              <g key={id}>
                <rect
                  x={22 + i * 130}
                  y="186"
                  width="118"
                  height="28"
                  rx="6"
                  fill={active ? (good ? TEAL_LIGHT : ROSE_LIGHT) : "#FFFFFF"}
                  stroke={active ? (good ? TEAL : ROSE) : LINE}
                  strokeWidth={active ? 2 : 1}
                />
                <text
                  x={81 + i * 130}
                  y="204"
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill={active ? (good ? TEAL_DARK : ROSE_DARK) : MUTED}
                >
                  {lbl}
                </text>
              </g>
            );
          })}
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Their guard" value={`${out.guard}%`} bad={out.guard > 40} />
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden dark:bg-slate-800">
            <div
              className={`h-full transition-all ${out.guard > 60 ? "bg-rose-500" : out.guard > 40 ? "bg-amber-500" : "bg-teal-600"}`}
              style={{ width: `${out.guard}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">{out.note}</p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={4}
            options={Object.entries(DISARM_MOVES).map(([k, v]) => [k, v.label])}
            value={move}
            onChange={setMove}
          />
          <RangeControl
            label="SILENCE AFTER THE MOVE"
            display={`${silence}s`}
            min={0}
            max={8}
            value={silence}
            onChange={setSilence}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 4: THE FOUR PARTS OF SPEECH (frame, advocate, illustrate, inquire)
// ============================================================================
const SPEECH_PARTS = [
  {
    id: "frame",
    name: "Framing",
    line: "“I want to talk about Friday because the client call is Monday.”",
  },
  {
    id: "advocate",
    name: "Advocating",
    line: "“My worry is that we're promising a date we can't hold.”",
  },
  {
    id: "illustrate",
    name: "Illustrating",
    line: "“Two of the last three milestones slipped by more than a day.”",
  },
  {
    id: "inquire",
    name: "Inquiring",
    line: "“What's your honest read: is Friday real?”",
  },
];

function speechOutcome(on, questions) {
  const all = on.frame && on.advocate && on.illustrate && on.inquire;
  if (!on.inquire && !on.advocate && !on.frame && !on.illustrate) {
    return { quality: 5, tone: "break", status: "NOTHING ON THE TABLE", note: "Say something: a frame, a view, a fact or a question." };
  }
  if (on.inquire && !on.advocate && !on.frame && !on.illustrate) {
    return questions >= 2
      ? {
          quality: 14,
          tone: "break",
          status: "NAKED INQUIRY: FEELS LIKE INTERROGATION",
          note: "A second question with your view still unstated. They guess your frame, guess something unflattering, and answer with the least that is true.",
        }
      : {
          quality: 28,
          tone: "tension",
          status: "NAKED INQUIRY: THEY GUESS YOUR FRAME",
          note: "A question with no frame, advocacy or illustration is a puzzle. An unreadable questioner is treated as a threat, and people give a threat less.",
        };
  }
  if (!on.inquire) {
    return {
      quality: 34,
      tone: "tension",
      status: "ADVOCACY WITH NO INQUIRY: A SPEECH",
      note: "Your position is on the table, but nothing invites them to disconfirm it. Ask a question that could prove you wrong.",
    };
  }
  if (on.illustrate && !on.advocate) {
    return {
      quality: 40,
      tone: "tension",
      status: "A STORY WITH NO DIRECTION",
      note: "An illustration without an advocacy has no direction; the listener is left to work out what the story is for.",
    };
  }
  if (all) {
    return {
      quality: 92,
      tone: "equilibrium",
      status: "ALL FOUR PARTS: THE TRUE ANSWER COMES BACK",
      note: "They know what you're worried about, can see the evidence, and have a choice that doesn't require defending the plan.",
    };
  }
  const count = ["frame", "advocate", "illustrate", "inquire"].filter((k) => on[k]).length;
  return {
    quality: 50 + count * 8,
    tone: count >= 3 ? "equilibrium" : "tension",
    status: count >= 3 ? "ADVOCATE, THEN ASK: A FULLER ANSWER" : "POSITION STATED, STILL THIN",
    note: !on.frame
      ? "Framing is the part most often missing: the purpose of the conversation and the dilemma it is meant to resolve."
      : "An illustration gives them something specific to correct, which is often exactly the information you were after.",
  };
}

export function Br4Model() {
  const [on, setOn] = useState({ frame: true, advocate: true, illustrate: true, inquire: true });
  const [questions, setQuestions] = useState(1);
  const [phase, setPhase] = useState("reversal");

  const out = speechOutcome(on, questions);
  const breakState = out.tone === "break";
  const toggle = (k) => setOn((prev) => ({ ...prev, [k]: !prev[k] }));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Four Kinds of Move",
      caption:
        "Framing, advocating, illustrating and inquiring. Effective talk interweaves all four; ineffective talk leans on one or two.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Naked Inquiry",
      caption:
        "“How's the timeline looking? And how confident are you in Friday?” The second question says the first answer wasn't believed, and the answers get shorter.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Advocate Before the Second Question",
      caption:
        "When you notice yourself about to ask again, stop and put a frame and an advocacy on the table first.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "What You Show Shapes What You Hear",
      caption:
        "What people tell you depends on what they think you are after. Show your interests, trade your priorities, keep your bottom line.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setOn({ frame: false, advocate: true, illustrate: false, inquire: true });
      setQuestions(1);
    } else if (id === "pressure") {
      setOn({ frame: false, advocate: false, illustrate: false, inquire: true });
      setQuestions(2);
    } else if (id === "reversal") {
      setOn({ frame: true, advocate: true, illustrate: true, inquire: true });
      setQuestions(1);
    } else {
      setOn({ frame: true, advocate: true, illustrate: false, inquire: true });
      setQuestions(1);
    }
  };

  return (
    <PictorialStage
      code="Module 4"
      title="The Four Parts of Speech"
      statusTone={out.tone}
      statusLabel={out.status}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 230" className="w-full max-w-lg">
          {SPEECH_PARTS.map((part, i) => {
            const lit = on[part.id];
            return (
              <g key={part.id}>
                <rect
                  x={12 + i * 101}
                  y="20"
                  width="94"
                  height="98"
                  rx="8"
                  fill={lit ? AMBER_LIGHT : "#FFFFFF"}
                  stroke={lit ? AMBER : LINE}
                  strokeWidth={lit ? 2 : 1.2}
                  strokeDasharray={lit ? undefined : "4 3"}
                />
                <text x={59 + i * 101} y="36" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={lit ? AMBER_DARK : MUTED}>
                  {i + 1}. {part.name.toUpperCase()}
                </text>
                <WrapText x={59 + i * 101} y={54} text={lit ? part.line : "(left out)"} maxChars={20} lineHeight={9.5} fill={lit ? INK : "#94A3B8"} />
              </g>
            );
          })}

          {/* What they send back */}
          <text x="24" y="146" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={INK}>
            WHAT COMES BACK
          </text>
          <rect x="24" y="152" width="372" height="18" rx="5" fill="#E2E8F0" />
          <rect
            x="24"
            y="152"
            width={(out.quality / 100) * 372}
            height="18"
            rx="5"
            fill={breakState ? ROSE : out.tone === "tension" ? AMBER : TEAL}
          />
          <text x="388" y="146" textAnchor="end" fontSize="8" fontFamily="monospace" fill={MUTED}>
            {out.quality < 35 ? "THIN, DEFENSIVE" : out.quality < 70 ? "PARTIAL" : "THE TRUE ANSWER"}
          </text>

          {on.inquire && !on.advocate && (
            <text x="210" y="196" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={ROSE_DARK}>
              QUESTIONS IN A ROW, VIEW UNSTATED: {questions}
            </text>
          )}
          {on.advocate && on.inquire && (
            <text x="210" y="196" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={TEAL_DARK}>
              ADVOCACY IS ON THE TABLE BEFORE THE QUESTION
            </text>
          )}
          <text x="210" y="216" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
            TAP THE TOGGLES TO PUT EACH PART ON OR OFF THE TABLE
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Answer quality" value={`${out.quality}%`} bad={out.quality < 35} />
          <p className="text-[11px] text-slate-500 leading-relaxed">{out.note}</p>
        </div>
      }
      controls={
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            {SPEECH_PARTS.map((part) => (
              <ToggleChip
                key={part.id}
                label={part.name}
                on={on[part.id]}
                onText="ON"
                offText="OFF"
                offBad={false}
                onClick={() => toggle(part.id)}
              />
            ))}
          </div>
          <RangeControl
            label="QUESTIONS IN A ROW"
            min={1}
            max={3}
            value={questions}
            onChange={setQuestions}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 5: INFORM, CONSULT, NEGOTIATE (the bucket you name vs. the real one)
// ============================================================================
const BUCKETS = [
  ["inform", "Inform"],
  ["consult", "Consult"],
  ["negotiate", "Negotiate"],
];
const BUCKET_ANGLE = { inform: -60, consult: 0, negotiate: 60, unnamed: 180 };

function bucketOutcome(named, real) {
  if (named === "unnamed") {
    return {
      tone: "tension",
      status: "NO BUCKET NAMED: THE ROOM GUESSES",
      note: "Nobody knows who decides. People guess the bucket, and they tend to guess wrong. Say where the conversation is going and how the decision will be made.",
    };
  }
  if (named === real) {
    const lines = {
      inform: "“I've moved the review to Thursday; I'm telling you now so you can plan around it.”",
      consult: "“This one is my call, and I'll make it by Friday. Before I do, I want your view.”",
      negotiate: "“This affects both our budgets, so neither of us should decide it alone.”",
    };
    return { tone: "equilibrium", status: "BUCKET NAMED OUT LOUD AND TRUE", note: lines[named] };
  }
  if (named === "consult" && real === "inform") {
    return {
      tone: "break",
      status: "FAKE CONSULT: INPUT ON A DECISION ALREADY MADE",
      note: "They lose twice: excluded from the decision, and their input used as decoration. A clean inform would have cost less.",
    };
  }
  if (named === "negotiate" && real !== "negotiate") {
    return {
      tone: "break",
      status: "BUCKET DRIFT: AGREED JOINTLY, DECIDED ALONE",
      note: "A decision framed as negotiate quietly becomes inform. The other side experiences a broken agreement about process, and reactance follows.",
    };
  }
  if (named === "inform" && real === "negotiate") {
    return {
      tone: "break",
      status: "INFORMED ON A DECISION THAT NEEDED BOTH",
      note: "Deciding alone what needed agreement reads as grabbing power. Name it as negotiate and work it jointly.",
    };
  }
  return {
    tone: "tension",
    status: "BUCKET NAMED, BUT NOT THE TRUE ONE",
    note: "The words and the process don't match. Name the bucket the decision is really in.",
  };
}

export function Br5Model() {
  const [named, setNamed] = useState("consult");
  const [real, setReal] = useState("consult");
  const [phase, setPhase] = useState("reversal");

  const out = bucketOutcome(named, real);
  const breakState = out.tone === "break";
  const needleDeg = BUCKET_ANGLE[named];
  const realDeg = BUCKET_ANGLE[real];
  const rad = ((realDeg - 90) * Math.PI) / 180;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Buckets",
      caption:
        "Inform: one party decides and tells the others, with the reason. Consult: one party decides after hearing the others. Negotiate: nobody can decide alone.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Fake Consult",
      caption:
        "Asking for input on a decision already made. People forgive being told; they rarely forgive being staged.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Steering Out Loud",
      caption:
        "Say where you'd like the conversation to go, name how the decision will be made, and invite correction. Naming the bucket works better said aloud.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Name the Bucket for Them",
      caption:
        "On the receiving end, ask without accusing: “Is this one where the decision is already made, or is it still open? Either is fine.”",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setNamed("unnamed");
      setReal("consult");
    } else if (id === "pressure") {
      setNamed("consult");
      setReal("inform");
    } else if (id === "reversal") {
      setNamed("consult");
      setReal("consult");
    } else {
      setNamed("inform");
      setReal("inform");
    }
  };

  const labelPos = {
    inform: { x: 128, y: 66, anchor: "end" },
    consult: { x: 210, y: 24, anchor: "middle" },
    negotiate: { x: 292, y: 66, anchor: "start" },
  };

  return (
    <PictorialStage
      code="Module 5"
      title="Inform, Consult, Negotiate"
      statusTone={out.tone}
      statusLabel={out.status}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 230" className="w-full max-w-lg">
          <circle cx="210" cy="120" r="80" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <circle cx="210" cy="120" r="64" fill={PAPER} stroke={LINE} strokeDasharray="4 4" />

          {BUCKETS.map(([id, lbl]) => {
            const pos = labelPos[id];
            const isNamed = named === id;
            const isReal = real === id;
            return (
              <text
                key={id}
                x={pos.x}
                y={pos.y}
                textAnchor={pos.anchor}
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
                fill={isNamed ? AMBER_DARK : isReal ? TEAL_DARK : MUTED}
              >
                {lbl.toUpperCase()}
              </text>
            );
          })}
          <text x="210" y="216" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={named === "unnamed" ? ROSE_DARK : MUTED}>
            {named === "unnamed" ? "NOTHING NAMED: THE NEEDLE POINTS NOWHERE" : "NEEDLE: THE BUCKET YOU NAME"}
          </text>

          {/* Real bucket marker */}
          <circle
            cx={210 + Math.cos(rad) * 72}
            cy={120 + Math.sin(rad) * 72}
            r="9"
            fill="none"
            stroke={TEAL}
            strokeWidth="2.5"
            strokeDasharray="3 2"
          />

          {/* Needle */}
          <g transform={`translate(210, 120) rotate(${needleDeg})`}>
            <polygon points="0,-58 -7,12 7,12" fill={breakState ? ROSE : named === "unnamed" ? "#94A3B8" : AMBER} />
            <circle cx="0" cy="0" r="8" fill={INK} />
          </g>

          <text x="20" y="190" fontSize="7.5" fontFamily="monospace" fill={TEAL_DARK}>
            DASHED RING: WHERE THE
          </text>
          <text x="20" y="200" fontSize="7.5" fontFamily="monospace" fill={TEAL_DARK}>
            DECISION REALLY SITS
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead
            label="Words match the process"
            value={named === real ? "YES" : "NO"}
            bad={named !== real}
          />
          <p className="text-[11px] text-slate-500 leading-relaxed">{out.note}</p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="text-xs font-mono text-slate-500 mb-1">THE BUCKET YOU NAME</div>
            <ChoiceRow
              cols={4}
              options={[...BUCKETS, ["unnamed", "None"]]}
              value={named}
              onChange={setNamed}
            />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500 mb-1">WHERE THE DECISION REALLY SITS</div>
            <ChoiceRow
              cols={3}
              options={[
                ["inform", "Decided"],
                ["consult", "Your call, open"],
                ["negotiate", "Needs both"],
              ]}
              value={real}
              onChange={setReal}
            />
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 6: THE PERSUASION LEVERS (shortcuts that fire when thinking is costly)
// ============================================================================
const LEVERS = [
  {
    id: "reciprocity",
    name: "Reciprocity",
    short: "RECIP.",
    trigger: "A gift just before the ask",
    use: "Give first, something they value, plainly for them.",
    counter: "“Thank you for the coffee. On the price, I'm still at the number I came in with.”",
  },
  {
    id: "commitment",
    name: "Commitment",
    short: "COMMIT",
    trigger: "A small spoken yes",
    use: "Secure an active, public, freely chosen commitment first.",
    counter: "“I said yes to the price you quoted. At this price, it's a different decision.”",
  },
  {
    id: "socialproof",
    name: "Social proof",
    short: "PROOF",
    trigger: "What people like you do",
    use: "Name the specific, similar group that already does it.",
    counter: "Are these people really like me, and is the evidence real?",
  },
  {
    id: "authority",
    name: "Authority",
    short: "AUTH.",
    trigger: "A title, a suit, letterhead",
    use: "Establish real expertise before the request, ideally through an introduction.",
    counter: "Is this person an expert on this question, and what do they gain from my yes?",
  },
  {
    id: "liking",
    name: "Liking",
    short: "LIKING",
    trigger: "Similarity and compliments",
    use: "Find real similarity; cooperate toward a goal.",
    counter: "“I like working with you, and I want this to work. The terms still have to stand on their own.”",
  },
  {
    id: "unity",
    name: "Unity",
    short: "UNITY",
    trigger: "A shared “we”",
    use: "Name a shared identity; ask for advice, not an opinion.",
    counter: "Would they get the same answer from me if they were a stranger?",
  },
  {
    id: "scarcity",
    name: "Scarcity",
    short: "SCARCE",
    trigger: "A deadline, a rival buyer",
    use: "Name what is truly limited and say why.",
    counter: "“If it's gone by tomorrow, it wasn't the one for me.”",
  },
];

export function Br6Model() {
  const [leverId, setLeverId] = useState("reciprocity");
  const [thinking, setThinking] = useState(70); // 0 = rushed and overloaded, 100 = calm, with time
  const [side, setSide] = useState("you");
  const [presuasion, setPresuasion] = useState(false);
  const [phase, setPhase] = useState("reversal");

  const lever = LEVERS.find((l) => l.id === leverId);
  const shortcutPull = Math.max(
    6,
    Math.min(96, Math.round(92 - thinking * 0.78 + (presuasion ? 14 : 0)))
  );
  const firesBlind = shortcutPull >= 60;
  const tone = firesBlind ? (side === "on-you" ? "break" : "tension") : "equilibrium";

  const statusLabel = firesBlind
    ? side === "on-you"
      ? "SHORTCUT FIRES: YES BEFORE THE MERITS"
      : "LEVER CARRIES THE ASK, NOT THE MERITS"
    : side === "on-you"
    ? "TIME BOUGHT BACK: THE MERITS DECIDE"
    : "LEVER ADDS LITTLE: THE MERITS DECIDE";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Shortcuts That Usually Pay",
      caption:
        "A lever raises the chance of a yes without adding anything to the merits. It works because the rule of thumb behind it is usually right.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Rushed, the Shortcut Fires",
      caption:
        "Shortcuts carry the most weight when thinking is expensive: rushed, overloaded, uncertain or aroused. Scarcity produces exactly that arousal.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Buy Back the Thinking Time",
      caption:
        "The exhale, the held silence and, where you can, a day. A calm person weighing a decision that matters leans on the merits.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "The Moment Before the Ask",
      caption:
        "What is focal is presumed causal. A question in the minute before the request puts a concept on stage. Counter it with a gap.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setLeverId("reciprocity");
      setThinking(55);
      setSide("you");
      setPresuasion(false);
    } else if (id === "pressure") {
      setLeverId("scarcity");
      setThinking(12);
      setSide("on-you");
      setPresuasion(false);
    } else if (id === "reversal") {
      setLeverId("scarcity");
      setThinking(82);
      setSide("on-you");
      setPresuasion(false);
    } else {
      setLeverId("commitment");
      setThinking(50);
      setSide("you");
      setPresuasion(true);
    }
  };

  const idx = LEVERS.findIndex((l) => l.id === leverId);
  const pullAngle = 18 + (shortcutPull / 100) * 52;

  return (
    <PictorialStage
      code="Module 6"
      title="The Persuasion Levers"
      statusTone={tone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 240" className="w-full max-w-lg">
          {/* Lever bank */}
          <rect x="14" y="118" width="392" height="18" rx="5" fill={INK} />
          {LEVERS.map((l, i) => {
            const cx = 42 + i * 56;
            const active = l.id === leverId;
            const angle = active ? pullAngle : 0;
            return (
              <g key={l.id}>
                <g transform={`translate(${cx}, 118) rotate(${angle})`}>
                  <rect x="-3" y="-62" width="6" height="62" rx="3" fill={active ? AMBER : "#94A3B8"} />
                  <circle cx="0" cy="-64" r="8" fill={active ? (firesBlind ? ROSE : AMBER) : "#E2E8F0"} stroke={active ? AMBER_DARK : MUTED} strokeWidth="1.5" />
                </g>
                <text x={cx} y="150" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={active ? AMBER_DARK : MUTED}>
                  {l.short}
                </text>
              </g>
            );
          })}
          <text x="210" y="20" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
            TRIGGER: {lever.trigger.toUpperCase()}
          </text>
          {presuasion && (
            <text x="210" y="32" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={AMBER_DARK}>
              + A PRIVILEGED MOMENT BEFORE THE ASK
            </text>
          )}

          {/* Two routes to the answer */}
          <text x="20" y="172" fontSize="8" fontFamily="monospace" fontWeight="700" fill={firesBlind ? ROSE_DARK : MUTED}>
            SHORTCUT
          </text>
          <rect x="84" y="164" width="300" height="10" rx="4" fill="#E2E8F0" />
          <rect x="84" y="164" width={(shortcutPull / 100) * 300} height="10" rx="4" fill={firesBlind ? ROSE : AMBER} />
          <text x="20" y="192" fontSize="8" fontFamily="monospace" fontWeight="700" fill={firesBlind ? MUTED : TEAL_DARK}>
            MERITS
          </text>
          <rect x="84" y="184" width="300" height="10" rx="4" fill="#E2E8F0" />
          <rect x="84" y="184" width={((100 - shortcutPull) / 100) * 300} height="10" rx="4" fill={TEAL} />

          {/* Use or counter */}
          <rect x="14" y="204" width="392" height="30" rx="6" fill={PAPER} stroke={LINE} />
          <WrapText x={210} y={216} text={side === "you" ? `TO USE IT: ${lever.use}` : `THE COUNTER: ${lever.counter}`} maxChars={92} lineHeight={9} />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Weight on the shortcut" value={`${shortcutPull}%`} bad={firesBlind} />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="90" x2="164" y2="90" stroke={LINE} />
            <line x1="16" y1="14" x2="16" y2="90" stroke={LINE} />
            <path d="M 18 20 L 160 84" fill="none" stroke={AMBER} strokeWidth="2" />
            <circle
              cx={18 + (thinking / 100) * 140}
              cy={90 - (shortcutPull / 100) * 70}
              r="5"
              fill={firesBlind ? ROSE : TEAL}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
              RUSHED → CALM, WITH TIME
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {lever.name} responds to the feature, not the fact behind it, so a counterfeit trigger trips the same response.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={4}
            options={LEVERS.map((l) => [l.id, l.name])}
            value={leverId}
            onChange={setLeverId}
          />
          <RangeControl
            label="THINKING TIME"
            display={thinking < 35 ? "RUSHED" : thinking < 65 ? "SOME" : "CALM"}
            min={0}
            max={100}
            value={thinking}
            onChange={setThinking}
          />
          <div className="space-y-1.5">
            <ChoiceRow
              cols={2}
              options={[
                ["you", "You pull it"],
                ["on-you", "Pulled on you"],
              ]}
              value={side}
              onChange={setSide}
            />
            <ToggleChip
              label="Moment before"
              on={presuasion}
              onText="SET"
              offText="NONE"
              offBad={false}
              onClick={() => setPresuasion((v) => !v)}
            />
          </div>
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
