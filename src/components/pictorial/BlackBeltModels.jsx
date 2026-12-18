"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ----------------------------------------------------------------------------
// Shared controls for the Black Belt models (integrating under real stakes).
// Slate and ink are the Black accent; teal marks a clean result, rose a
// failed one, amber a strained one.
// ----------------------------------------------------------------------------
const INK = "#0F172A";
const SLATE = "#334155";
const SLATE_MID = "#64748B";
const SLATE_LIGHT = "#E2E8F0";
const TEAL = "#0D9488";
const TEAL_DARK = "#0F766E";
const TEAL_LIGHT = "#CCFBF1";
const ROSE = "#E11D48";
const ROSE_DARK = "#BE123C";
const ROSE_LIGHT = "#FFE4E6";
const AMBER = "#D97706";
const AMBER_DARK = "#92400E";
const AMBER_LIGHT = "#FEF3C7";
const MUTED = "#64748B";
const LINE = "#CBD5E1";
const PAPER = "#F8FAFC";

const MINI_SVG =
  "w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950";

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
        className="w-full accent-slate-800 dark:accent-slate-300"
      />
    </div>
  );
}

function ChoiceRow({ options, value, onChange, cols = 2 }) {
  const colClass =
    cols === 3
      ? "grid-cols-3"
      : cols === 4
      ? "grid-cols-4"
      : cols === 5
      ? "grid-cols-5"
      : "grid-cols-2";
  return (
    <div className={`grid ${colClass} gap-1.5 font-mono text-[10px]`}>
      {options.map(([id, lbl]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-lg border px-2 py-1.5 transition ${
            value === id
              ? "border-slate-900 bg-slate-900 text-white dark:border-slate-300 dark:bg-slate-200 dark:text-slate-900"
              : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {lbl}
        </button>
      ))}
    </div>
  );
}

function ToggleChip({ label, on, onText, offText, onClick, offBad = true, onBad = false }) {
  const goodClass =
    "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300";
  const badClass =
    "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300";
  const plainClass =
    "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
  const cls = on ? (onBad ? badClass : goodClass) : offBad ? badClass : plainClass;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-lg border px-2.5 py-1.5 text-left font-mono text-[10px] transition ${cls}`}
    >
      <span className="text-slate-500">{label}: </span>
      <span className="font-semibold">{on ? onText : offText}</span>
    </button>
  );
}

// Wraps a line of copy into centred SVG tspans.
function WrapText({
  x,
  y,
  text,
  maxChars = 30,
  lineHeight = 10,
  fontSize = 7.5,
  fill = INK,
  fontWeight,
  anchor = "middle",
}) {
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
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={fontSize}
      fontFamily="monospace"
      fontWeight={fontWeight}
      fill={fill}
    >
      {lines.map((ln, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lineHeight}>
          {ln}
        </tspan>
      ))}
    </text>
  );
}

// ============================================================================
// MODULE 1: THE ROOM READ (position on difference, three levels, who can speak)
// ============================================================================
const ROOM_POSITIONS = [
  {
    id: "denial",
    name: "Denial",
    short: "DENIAL",
    marker: "“Let's not get into all that, we have a deadline.” Culture treated as irrelevant.",
    needs: "Simple, concrete, low-stakes differences that bear on the task. Nuance is noise here.",
  },
  {
    id: "defense",
    name: "Defense",
    short: "DEFENSE",
    marker: "Group labels used as explanations: “Sales always does this.”",
    needs: "Lower the threat first: lead with the shared goal and put both camps on one small task.",
  },
  {
    id: "minimization",
    name: "Minimization",
    short: "MINIMIZE",
    marker: "“We're one team.” Friction read as disloyalty; minority voices quiet in the meeting.",
    needs: "Cultural self-awareness: name the dominant group's own way as a method, not the truth.",
  },
  {
    id: "acceptance",
    name: "Acceptance",
    short: "ACCEPT",
    marker: "Real questions about other frames, then trouble choosing between them.",
    needs: "Criteria that let it commit without pretending one frame is objectively right.",
  },
  {
    id: "adaptation",
    name: "Adaptation",
    short: "ADAPT",
    marker: "Switches methods to suit its partners without making a speech about it.",
    needs: "It can already shift frames: ask which method fits this decision.",
  },
];

const PITCHES = [
  { id: 0, label: "At its level" },
  { id: 1, label: "One step up" },
  { id: 2, label: "Two steps up" },
];

function zoneOf(safety, accountability) {
  if (safety < 50 && accountability < 50) return "apathy";
  if (safety >= 50 && accountability < 50) return "comfort";
  if (safety < 50) return "anxiety";
  return "learning";
}

const ZONE_TEXT = {
  apathy: "Apathy zone: nobody is pushed and nobody is safe. People keep their heads down.",
  comfort: "Comfort zone: pleasant and safe, but nobody is pushed, so little is learned.",
  anxiety: "Anxiety zone: high standards, high cost of speaking. Bad news surfaces late.",
  learning: "Learning zone: high standards and a low cost of speaking. Problems surface early.",
};

export function Bk1Model() {
  const [positionId, setPositionId] = useState("minimization");
  const [pitch, setPitch] = useState(1);
  const [safety, setSafety] = useState(60);
  const [accountability, setAccountability] = useState(70);
  const [contradiction, setContradiction] = useState(true);
  const [phase, setPhase] = useState("reversal");

  const posIdx = ROOM_POSITIONS.findIndex((p) => p.id === positionId);
  const position = ROOM_POSITIONS[posIdx];
  const pitchIdx = Math.min(ROOM_POSITIONS.length - 1, posIdx + pitch);
  const zone = zoneOf(safety, accountability);
  const effStep = pitchIdx - posIdx;
  const tooFar = effStep >= 2;
  const roomCanSpeak = zone === "learning";

  let statusTone = "equilibrium";
  let statusLabel = "ROOM READ: PITCH ONE STEP, ROOM CAN SPEAK";
  if (tooFar) {
    statusTone = "break";
    statusLabel = "TWO STEPS UP: HEARD AS FOREIGN, REJECTED";
  } else if (!roomCanSpeak) {
    statusTone = "tension";
    statusLabel = `READ HOLDS, BUT THE ROOM IS IN ${zone.toUpperCase()}`;
  } else if (effStep === 0) {
    statusTone = "tension";
    statusLabel = "PITCHED AT ITS LEVEL: SAFE, NOTHING MOVES";
  }

  const verdict = tooFar ? "REJECTED" : effStep === 1 ? "HEARD" : "ABSORBED, NO MOVE";

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "The Culture Under the Culture",
      caption:
        "Artifacts are what you see and hear; espoused values are what the room says about itself; basic assumptions drive behavior unseen. Record artifacts and withhold interpretation.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Pitched Two Steps Up",
      caption:
        "A proposal pitched two positions above the room is heard not as advanced but as foreign, and is rejected along with whoever made it. A room with a high cost of speaking will not tell you.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Find the Gap, Pitch One Step",
      caption:
        "Where an artifact keeps contradicting an espoused value, an assumption explains the gap. Read the room's position, then pitch one step above it, balancing challenge and support.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Raise Who Can Speak",
      caption:
        "Go first with a small admission, ask the question others are holding, thank the person who brought bad news. Then map the floor: whose face the room checks before it answers.",
    },
  ];

  const setAll = (pos, p, s, a, c) => {
    setPositionId(pos);
    setPitch(p);
    setSafety(s);
    setAccountability(a);
    setContradiction(c);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAll("minimization", 0, 50, 50, false);
    else if (id === "pressure") setAll("defense", 2, 24, 74, false);
    else if (id === "reversal") setAll("minimization", 1, 60, 70, true);
    else setAll("acceptance", 1, 82, 80, true);
  };

  // Zone grid geometry
  const gx = 250;
  const gy = 22;
  const gw = 150;
  const gh = 120;
  const dotX = gx + (safety / 100) * gw;
  const dotY = gy + gh - (accountability / 100) * gh;
  const cell = (z) =>
    z === zone ? (z === "learning" ? TEAL_LIGHT : z === "anxiety" ? ROSE_LIGHT : AMBER_LIGHT) : PAPER;

  return (
    <PictorialStage
      code="Module 1"
      title="The Room Read: Position, Levels and Who Can Speak"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          {/* Three levels */}
          <text x="16" y="16" fontSize="8" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            THREE LEVELS
          </text>
          <rect x="14" y="22" width="214" height="36" rx="6" fill={PAPER} stroke={LINE} />
          <text x="24" y="36" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={INK}>
            ARTIFACTS
          </text>
          <text x="24" y="50" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
            Every status report: “on track”
          </text>

          <rect x="14" y="64" width="214" height="36" rx="6" fill="#F1F5F9" stroke={LINE} />
          <text x="24" y="78" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            ESPOUSED VALUES
          </text>
          <text x="24" y="92" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
            “We raise risks early”
          </text>

          {contradiction && (
            <g>
              <line x1="210" y1="44" x2="210" y2="80" stroke={ROSE} strokeWidth="2" />
              <rect x="190" y="54" width="34" height="14" rx="4" fill={ROSE_LIGHT} stroke={ROSE} />
              <text x="207" y="64" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={ROSE_DARK}>
                GAP
              </text>
            </g>
          )}

          <rect
            x="14"
            y="106"
            width="214"
            height="36"
            rx="6"
            fill={contradiction ? TEAL_LIGHT : INK}
            stroke={contradiction ? TEAL : INK}
            strokeWidth="1.5"
          />
          <text x="24" y="120" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={contradiction ? TEAL_DARK : "#F8FAFC"}>
            BASIC ASSUMPTIONS
          </text>
          <text x="24" y="134" fontSize="7.5" fontFamily="monospace" fill={contradiction ? TEAL_DARK : "#94A3B8"}>
            {contradiction ? "Reporting red costs you" : "(unseen until a gap or a breach)"}
          </text>

          {/* Safety x accountability zones */}
          <text x={gx} y="16" fontSize="8" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            WHO CAN SPEAK
          </text>
          <rect x={gx} y={gy + gh / 2} width={gw / 2} height={gh / 2} fill={cell("apathy")} stroke={LINE} />
          <rect x={gx + gw / 2} y={gy + gh / 2} width={gw / 2} height={gh / 2} fill={cell("comfort")} stroke={LINE} />
          <rect x={gx} y={gy} width={gw / 2} height={gh / 2} fill={cell("anxiety")} stroke={LINE} />
          <rect x={gx + gw / 2} y={gy} width={gw / 2} height={gh / 2} fill={cell("learning")} stroke={LINE} />
          <text x={gx + gw / 4} y={gy + gh * 0.78} textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>APATHY</text>
          <text x={gx + (gw * 3) / 4} y={gy + gh * 0.78} textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>COMFORT</text>
          <text x={gx + gw / 4} y={gy + gh * 0.28} textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>ANXIETY</text>
          <text x={gx + (gw * 3) / 4} y={gy + gh * 0.28} textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>LEARNING</text>
          <circle cx={dotX} cy={dotY} r="6" fill={roomCanSpeak ? TEAL : zone === "anxiety" ? ROSE : AMBER} stroke="#ffffff" strokeWidth="2" />
          <text x={gx + gw / 2} y={gy + gh + 11} textAnchor="middle" fontSize="7" fontFamily="monospace" fill={MUTED}>
            PSYCHOLOGICAL SAFETY →
          </text>
          <text
            x={gx - 6}
            y={gy + gh / 2}
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill={MUTED}
            transform={`rotate(-90 ${gx - 6} ${gy + gh / 2})`}
          >
            ACCOUNTABILITY →
          </text>

          {/* Position on difference */}
          <text x="16" y="170" fontSize="8" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            HOW THE ROOM HANDLES DIFFERENCE
          </text>
          <line x1="40" y1="196" x2="380" y2="196" stroke={LINE} strokeWidth="3" />
          {ROOM_POSITIONS.map((p, i) => {
            const cx = 40 + i * 85;
            const isRoom = i === posIdx;
            const isPitch = i === pitchIdx && effStep > 0;
            return (
              <g key={p.id}>
                <circle
                  cx={cx}
                  cy="196"
                  r={isRoom ? 9 : 6}
                  fill={isRoom ? INK : isPitch ? (tooFar ? ROSE : TEAL) : "#FFFFFF"}
                  stroke={isRoom ? INK : isPitch ? (tooFar ? ROSE : TEAL) : SLATE_MID}
                  strokeWidth="2"
                />
                <text x={cx} y="218" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={isRoom ? INK : MUTED}>
                  {p.short}
                </text>
              </g>
            );
          })}
          {effStep > 0 && (
            <path
              d={`M ${40 + posIdx * 85} 184 Q ${40 + ((posIdx + pitchIdx) / 2) * 85} ${effStep === 2 ? 158 : 168} ${40 + pitchIdx * 85} 184`}
              fill="none"
              stroke={tooFar ? ROSE : TEAL}
              strokeWidth="2"
              strokeDasharray={tooFar ? "4 3" : "none"}
            />
          )}
          <text x="210" y="240" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={tooFar ? ROSE_DARK : TEAL_DARK}>
            {tooFar ? "PITCH: TWO STEPS ABOVE THE ROOM" : effStep === 0 ? "PITCH: AT THE ROOM'S OWN LEVEL" : "PITCH: ONE STEP ABOVE THE ROOM"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Proposal" value={verdict} bad={tooFar} />
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 space-y-1.5">
            <p>
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">{position.name}: </span>
              {position.marker}
            </p>
            <p>
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">Needs next: </span>
              {position.needs}
            </p>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">{ZONE_TEXT[zone]}</p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow cols={5} options={ROOM_POSITIONS.map((p) => [p.id, p.short])} value={positionId} onChange={setPositionId} />
          <ChoiceRow cols={3} options={PITCHES.map((p) => [p.id, p.label])} value={pitch} onChange={setPitch} />
          <RangeControl label="SAFETY TO SPEAK" display={`${safety}`} min={0} max={100} value={safety} onChange={setSafety} />
          <RangeControl label="ACCOUNTABILITY" display={`${accountability}`} min={0} max={100} value={accountability} onChange={setAccountability} />
          <ToggleChip
            label="Artifact vs. stated value"
            on={contradiction}
            onText="GAP FOUND"
            offText="NOT YET CHECKED"
            offBad={false}
            onClick={() => setContradiction((v) => !v)}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 2: THE BRIDGE ACROSS THE HOLE (structural hole, bridge statement)
// ============================================================================
const BRIDGE_PARTS = [
  { id: "stake", short: "Shared stake", line: "We're all trying to keep this client." },
  {
    id: "needs",
    short: "Needs, cross-coded",
    line: "Legal needs the exposure capped at a number the CFO can defend; Sales needs the client's yes by Friday.",
  },
  { id: "proposal", short: "Proposal", line: "I propose a cap tied to our insurance coverage." },
  {
    id: "role",
    short: "Your role",
    line: "I'll draft the clause with Legal; I won't relay objections back and forth.",
  },
  { id: "next", short: "Next step", line: "Legal and I send the draft by two." },
];

export function Bk2Model() {
  const [parts, setParts] = useState(["stake", "needs", "proposal", "role", "next"]);
  const [orientation, setOrientation] = useState("keep");
  const [reflexive, setReflexive] = useState(false);
  const [phase, setPhase] = useState("reversal");

  const has = (id) => parts.includes(id);
  const count = parts.length;
  const fake = count > 0 && !has("needs");
  const complete = count === 5;
  const joined = orientation === "close" && complete;
  const relay = reflexive || !has("role");
  const crossing = Math.round((count / 5) * (fake ? 45 : 100));
  const tax = reflexive ? 88 : has("role") ? 24 : 56;

  let statusTone = "equilibrium";
  let statusLabel = joined ? "BRIDGE COMPLETE: SIDES NOW TALK DIRECTLY" : "BRIDGE COMPLETE: HOLE KEPT ON PURPOSE";
  if (count === 0) {
    statusTone = "break";
    statusLabel = "STRUCTURAL HOLE: NOTHING CROSSES";
  } else if (fake) {
    statusTone = "break";
    statusLabel = "FAKE BRIDGE: ONE SIDE'S NEED ONLY";
  } else if (!complete) {
    statusTone = "tension";
    statusLabel = `PARTIAL BRIDGE: ${count} OF 5 PARTS`;
  } else if (reflexive) {
    statusTone = "tension";
    statusLabel = "BRIDGE HOLDS, BUT YOU ARE THE RELAY";
  }

  const toggle = (id) =>
    setParts((cur) => {
      const next = cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id];
      return BRIDGE_PARTS.map((p) => p.id).filter((p) => next.includes(p));
    });

  const statement = BRIDGE_PARTS.filter((p) => has(p.id))
    .map((p) => p.line)
    .join(" ");

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "A Hole Between Groups",
      caption:
        "Inside a cluster ties are dense and the same news circulates. Between clusters ties are thin, so what one side knows, wants and fears does not reach the other. A broker has ties on both sides.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Permanent Relay",
      caption:
        "Carrying every message across keeps the hole open by habit, and the two sides never learn to deal with each other. A bridge that states only one side's need, in its own terms, is a fake.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "The Bridge Statement",
      caption:
        "Written first, said aloud: the shared stake, each side's need in the other side's code, the proposal, what you will and will not carry, and the next step with its owner.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Keep or Close, on Purpose",
      caption:
        "Keeping the hole preserves your information and control; closing it trades some leverage for value both sides can see. Make the choice deliberately and revisit it as the situation changes.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") {
      setParts([]);
      setOrientation("keep");
      setReflexive(false);
    } else if (id === "pressure") {
      setParts(["stake", "proposal"]);
      setOrientation("keep");
      setReflexive(true);
    } else if (id === "reversal") {
      setParts(BRIDGE_PARTS.map((p) => p.id));
      setOrientation("keep");
      setReflexive(false);
    } else {
      setParts(BRIDGE_PARTS.map((p) => p.id));
      setOrientation("close");
      setReflexive(false);
    }
  };

  const clusterA = [
    [54, 50],
    [98, 40],
    [70, 92],
    [112, 86],
  ];
  const clusterB = [
    [308, 40],
    [352, 50],
    [306, 86],
    [350, 92],
  ];
  const dense = (pts) =>
    pts.flatMap((a, i) => pts.slice(i + 1).map((b) => [a, b]));
  const bridgeColor = count === 0 ? LINE : fake ? ROSE : complete ? TEAL : AMBER;

  return (
    <PictorialStage
      code="Module 2"
      title="The Broker: A Bridge Across the Hole"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          {/* Cluster halos */}
          <ellipse cx="84" cy="68" rx="64" ry="48" fill="#F1F5F9" stroke={LINE} />
          <ellipse cx="330" cy="68" rx="64" ry="48" fill="#F1F5F9" stroke={LINE} />
          {dense(clusterA).map(([a, b], i) => (
            <line key={`a${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#94A3B8" strokeWidth="1" />
          ))}
          {dense(clusterB).map(([a, b], i) => (
            <line key={`b${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#94A3B8" strokeWidth="1" />
          ))}
          {clusterA.map(([x, y], i) => (
            <circle key={`na${i}`} cx={x} cy={y} r="7" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.5" />
          ))}
          {clusterB.map(([x, y], i) => (
            <circle key={`nb${i}`} cx={x} cy={y} r="7" fill="#FFFFFF" stroke={SLATE} strokeWidth="1.5" />
          ))}
          <text x="84" y="132" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={INK}>
            GROUP A
          </text>
          <text x="84" y="143" textAnchor="middle" fontSize="7" fontFamily="monospace" fill={MUTED}>
            meaning in the words
          </text>
          <text x="330" y="132" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={INK}>
            GROUP B
          </text>
          <text x="330" y="143" textAnchor="middle" fontSize="7" fontFamily="monospace" fill={MUTED}>
            meaning in the context
          </text>

          {/* Direct tie once the hole is closed */}
          <line
            x1="112"
            y1="86"
            x2="306"
            y2="86"
            stroke={joined ? TEAL : LINE}
            strokeWidth={joined ? 2.5 : 1}
            strokeDasharray={joined ? "none" : "3 5"}
          />
          <text x="209" y="100" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={joined ? TEAL_DARK : MUTED}>
            {joined ? "DIRECT TIE" : "STRUCTURAL HOLE"}
          </text>

          {/* Broker ties */}
          <line x1="112" y1="86" x2="209" y2="48" stroke={bridgeColor} strokeWidth={1 + count * 0.8} />
          <line x1="306" y1="86" x2="209" y2="48" stroke={bridgeColor} strokeWidth={fake ? 1 : 1 + count * 0.8} strokeDasharray={fake ? "4 3" : "none"} />
          <circle cx="209" cy="44" r="13" fill={INK} stroke={relay ? AMBER : INK} strokeWidth="2.5" />
          <text x="209" y="47" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#F8FAFC">
            YOU
          </text>
          <text x="209" y="22" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={relay ? AMBER_DARK : TEAL_DARK}>
            {relay ? "CARRYING EVERYTHING" : "CARRYING WHAT'S REQUIRED"}
          </text>

          {/* The statement as said */}
          <rect x="14" y="156" width="392" height="88" rx="6" fill={PAPER} stroke={LINE} />
          <text x="24" y="170" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            THE BRIDGE STATEMENT, AS SAID
          </text>
          {count === 0 ? (
            <text x="210" y="204" textAnchor="middle" fontSize="8" fontFamily="monospace" fill={MUTED}>
              (nothing said yet: each side keeps its own version)
            </text>
          ) : (
            <WrapText x={210} y={186} text={`“${statement}”`} maxChars={84} lineHeight={10} fontSize={7.5} fill={fake ? ROSE_DARK : INK} />
          )}
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Parts in place" value={`${count} of 5`} bad={fake || count === 0} />
          <svg viewBox="0 0 180 86" className={MINI_SVG}>
            <text x="12" y="20" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>WHAT CROSSES</text>
            <rect x="12" y="25" width="156" height="9" rx="4" fill={SLATE_LIGHT} />
            <rect x="12" y="25" width={(crossing / 100) * 156} height="9" rx="4" fill={fake ? ROSE : TEAL} />
            <text x="12" y="54" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>TRANSLATION TAX</text>
            <rect x="12" y="59" width="156" height="9" rx="4" fill={SLATE_LIGHT} />
            <rect x="12" y="59" width={(tax / 100) * 156} height="9" rx="4" fill={tax > 60 ? ROSE : tax > 40 ? AMBER : TEAL} />
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {orientation === "keep"
              ? "Keeping the hole: you keep the early news and the control, and both sides depend on you for each message."
              : "Closing the hole: you trade some leverage for a direct tie, and a reputation that brings you the next problem."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            {BRIDGE_PARTS.map((p) => (
              <ToggleChip key={p.id} label={p.short} on={has(p.id)} onText="IN" offText="MISSING" onClick={() => toggle(p.id)} />
            ))}
          </div>
          <ChoiceRow
            cols={2}
            options={[
              ["keep", "Keep the hole"],
              ["close", "Close the hole"],
            ]}
            value={orientation}
            onChange={setOrientation}
          />
          <ToggleChip
            label="Reflexive translation"
            on={reflexive}
            onText="CARRYING IT"
            offText="DROPPED"
            offBad={false}
            onBad
            onClick={() => setReflexive((v) => !v)}
          />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 3: NAME THE PATTERN (first- vs second-order change, the dose a room holds)
// ============================================================================
const HEATS = [
  { id: "hot", label: "Hot room", max: 0 },
  { id: "warm", label: "Cooler", max: 1 },
  { id: "calm", label: "Calm", max: 2 },
];
const DOSES = [
  { id: "i", label: "I-position", idx: 0 },
  { id: "parallel", label: "A parallel", idx: 1 },
  { id: "direct", label: "Name it", idx: 2 },
];
const NAMING_PARTS = [
  { id: "observe", short: "Observable", line: "We've spent most of this hour on July" },
  { id: "purpose", short: "Link to purpose", line: "and almost none on the twelfth." },
  { id: "check", short: "Tentative check", line: "Does that match what others are seeing?" },
  { id: "next", short: "Next step", line: "Can we take fifteen minutes on just the sign-off?" },
];

export function Bk3Model() {
  const [push, setPush] = useState("pattern");
  const [heat, setHeat] = useState("warm");
  const [dose, setDose] = useState("parallel");
  const [anatomy, setAnatomy] = useState(["observe", "purpose", "check", "next"]);
  const [phase, setPhase] = useState("reversal");

  const heatObj = HEATS.find((h) => h.id === heat);
  const doseObj = DOSES.find((d) => d.id === dose);
  const content = push === "content";
  const overDose = !content && doseObj.idx > heatObj.max;
  const has = (id) => anatomy.includes(id);
  const missing = 4 - anatomy.length;
  const anatomyMatters = !content && dose === "direct";

  let leverage;
  if (content) leverage = 12;
  else if (overDose) leverage = 20;
  else if (dose === "direct") leverage = 34 + anatomy.length * 15;
  else leverage = dose === "parallel" ? 70 : 62;
  leverage = Math.min(94, leverage);

  let statusTone = "equilibrium";
  let statusLabel = "PATTERN NAMED: ROOM STEPS UP A LEVEL";
  if (content) {
    statusTone = "break";
    statusLabel = "MORE OF THE SAME: ARGUING INSIDE THE LOOP";
  } else if (overDose) {
    statusTone = "break";
    statusLabel = "LARGER THAN THE ROOM CAN HOLD: DEFENSE TRIGGERED";
  } else if (anatomyMatters && missing > 0) {
    statusTone = "tension";
    statusLabel = `NAMING MISSING ${missing} OF 4 PARTS`;
  } else if (dose !== "direct") {
    statusTone = "equilibrium";
    statusLabel = "DOSE FITS THE ROOM: ONE STEP LANDS";
  }

  const toggle = (id) =>
    setAnatomy((cur) => {
      const next = cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id];
      return NAMING_PARTS.map((p) => p.id).filter((p) => next.includes(p));
    });

  let said;
  if (content) said = "“Here's why July slipped, and it wasn't my team's numbers.”";
  else if (dose === "i") said = "“I'd like us to leave today with an owner for the sign-off.”";
  else if (dose === "parallel")
    said =
      "“On the migration last year we got stuck the same way, and what unstuck us was picking one owner. Could that work here?”";
  else {
    const lines = NAMING_PARTS.filter((p) => has(p.id)).map((p) => p.line);
    said = lines.length ? `“${lines.join(" ")}”` : "“We're being defensive.” (an interpretation, not an observation)";
  }

  const fulcrumX = 70 + (leverage / 100) * 210;
  const lifted = !content && !overDose;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Two Kinds of Change",
      caption:
        "First-order change happens inside the system; second-order change alters the rules that decide which moves are possible. A list of everything tried is often one strategy in several costumes.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "More of the Same",
      caption:
        "The attempted solution has become part of the problem. Arguing the content harder, from inside the triangle or the loop, holds the pattern in place.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "A Dose the Room Can Hold",
      caption:
        "In a hot room state only your own position and one step. In a cooler room offer a parallel from elsewhere. Name the pattern directly only when the room is calm.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "A Clean Naming",
      caption:
        "An observable description, its link to what the room is for, a tentative check, then one next step. Said as “we”, in a pause, slower and quieter than the exchange it names.",
    },
  ];

  const setAll = (p, h, d, a) => {
    setPush(p);
    setHeat(h);
    setDose(d);
    setAnatomy(a);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAll("content", "warm", "parallel", []);
    else if (id === "pressure") setAll("content", "hot", "direct", []);
    else if (id === "reversal") setAll("pattern", "warm", "parallel", ["observe", "purpose", "check", "next"]);
    else setAll("pattern", "calm", "direct", ["observe", "purpose", "check", "next"]);
  };

  return (
    <PictorialStage
      code="Module 3"
      title="Name the Pattern: Where the Fulcrum Sits"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          {/* Loop marker */}
          <g>
            <circle cx="70" cy="46" r="24" fill="none" stroke={content ? ROSE : LINE} strokeWidth="2.5" strokeDasharray={content ? "none" : "4 4"} />
            <path d="M 88 30 l 6 -2 l -1 7" fill="none" stroke={content ? ROSE : LINE} strokeWidth="2" />
            <text x="70" y="44" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={content ? ROSE_DARK : MUTED}>
              MORE OF
            </text>
            <text x="70" y="53" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={content ? ROSE_DARK : MUTED}>
              THE SAME
            </text>
          </g>
          <text x="210" y="24" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            {content ? "FIRST ORDER: A MOVE INSIDE THE SYSTEM" : "SECOND ORDER: A COMMENT ON THE PROCESS"}
          </text>

          {/* Stuck pattern block */}
          <rect
            x="300"
            y={lifted ? 54 : 100}
            width="94"
            height="48"
            rx="8"
            fill={lifted ? TEAL_LIGHT : ROSE_LIGHT}
            stroke={lifted ? TEAL : ROSE}
            strokeWidth="2"
          />
          <text x="347" y={lifted ? 75 : 121} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={INK}>
            THE PATTERN
          </text>
          <text x="347" y={lifted ? 88 : 134} textAnchor="middle" fontSize="7" fontFamily="monospace" fill={lifted ? TEAL_DARK : ROSE_DARK}>
            {lifted ? "now an object" : "seen through, not at"}
          </text>

          {/* Lever */}
          <line
            x1="36"
            y1={lifted ? 150 : 128}
            x2="344"
            y2={lifted ? 104 : 150}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <polygon points={`${fulcrumX},${lifted ? 130 : 140} ${fulcrumX - 14},166 ${fulcrumX + 14},166`} fill={SLATE} />
          <text x={fulcrumX} y="178" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            {content ? "ON THE CONTENT" : overDose ? "TOO MUCH, TOO SOON" : "ON THE PROCESS"}
          </text>

          {/* What is said */}
          <rect x="14" y="190" width="392" height="54" rx="6" fill={PAPER} stroke={LINE} />
          <text x="24" y="203" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            WHAT YOU SAY
          </text>
          <WrapText x={210} y={217} text={said} maxChars={84} lineHeight={10} fontSize={7.5} fill={content || overDose ? ROSE_DARK : INK} />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead
            label="Leverage on the pattern"
            value={leverage >= 70 ? "HIGH" : leverage >= 40 ? "PARTIAL" : "LOW"}
            bad={leverage < 40}
          />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="90" x2="164" y2="90" stroke={LINE} />
            <line x1="16" y1="14" x2="16" y2="90" stroke={LINE} />
            <path d="M 18 84 Q 100 72 160 16" fill="none" stroke={SLATE} strokeWidth="2" />
            <circle cx={18 + (leverage / 100) * 140} cy={90 - (leverage / 100) * 72} r="5" fill={leverage < 40 ? ROSE : TEAL} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
              CONTENT → PROCESS
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {overDose
              ? "A naming that is accurate but larger than the room can hold triggers the defense it describes. Drop to a smaller dose."
              : "Change your own move first; name aloud only when the pattern is shared, repeated and costing the room something it cares about."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={2}
            options={[
              ["content", "Argue the content"],
              ["pattern", "Address the pattern"],
            ]}
            value={push}
            onChange={setPush}
          />
          <ChoiceRow cols={3} options={HEATS.map((h) => [h.id, h.label])} value={heat} onChange={setHeat} />
          <ChoiceRow cols={3} options={DOSES.map((d) => [d.id, d.label])} value={dose} onChange={setDose} />
          <div className="grid grid-cols-2 gap-1.5">
            {NAMING_PARTS.map((p) => (
              <ToggleChip
                key={p.id}
                label={p.short}
                on={has(p.id)}
                onText="IN"
                offText="MISSING"
                offBad={anatomyMatters}
                onClick={() => toggle(p.id)}
              />
            ))}
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 4: THE FULL CODEX (one system, inoculation, the eight-step chain)
// ============================================================================
const CHAIN_STEPS = [
  {
    n: 1,
    name: "Focus and follow",
    short: "FOLLOW",
    signal: "An unusual opening; requests for small movements.",
    brk: "Decline the follow: change position on your own timing, take notes, slow down.",
  },
  {
    n: 2,
    name: "Letting go",
    short: "LET GO",
    signal: "Talk of gratitude, of being protected, of letting go.",
    brk: "Decline the letting-go frame by staying concrete.",
  },
  {
    n: 3,
    name: "Dissociation",
    short: "SPLIT",
    signal: "Invitations to talk about yourself in the third person.",
    brk: "Answer third-person questions in the first person.",
  },
  {
    n: 4,
    name: "Delivery",
    short: "DELIVER",
    signal: "Friend stories that carry the product.",
    brk: "Serialize: “There are three things on the table. Let's list them and go in order.”",
  },
  {
    n: 5,
    name: "Scarcity",
    short: "REGRET",
    signal: "Regret stories told just before an offer.",
    brk: "Verify the constraint: “What actually happens at nine tonight if we haven't signed?”",
  },
  {
    n: 6,
    name: "Deprogramming",
    short: "RULES",
    signal: "Remarks on how few people question where their thoughts come from.",
    brk: "Reset the space: stand, step back, move your chair, step outside.",
  },
  {
    n: 7,
    name: "Call to action",
    short: "CALL",
    signal: "A clear, simple instruction after confusion or fatigue.",
    brk: "The firewall: “We don't sign same-day. Send the terms and we'll answer by ten tomorrow.”",
  },
  {
    n: 8,
    name: "Install compliance",
    short: "INSTALL",
    signal: "A standing need to please the one who ran the session.",
    brk: "Take the decision out of the engineered room and review it there.",
  },
];
const STEP_WEIGHT = [6, 7, 8, 9, 10, 11, 12, 13];
const ACCELERANTS = [
  { id: "confusion", label: "Confusion" },
  { id: "overload", label: "Overload" },
  { id: "fatigue", label: "Fatigue" },
];
const ROOM_FAMILIES = ["JURY", "EVIDENCE", "BINDING", "CLOCK", "OFF-STAGE"];

export function Bk4Model() {
  const [breakAt, setBreakAt] = useState(1);
  const [accel, setAccel] = useState(["fatigue"]);
  const [group, setGroup] = useState(true);
  const [prebunked, setPrebunked] = useState(false);
  const [phase, setPhase] = useState("reversal");

  const mult =
    Math.pow(1.15, accel.length) * (group ? 1.2 : 1) * (prebunked ? 0.65 : 1);
  const cumulative = STEP_WEIGHT.reduce((acc, w, i) => {
    acc.push((i ? acc[i - 1] : 0) + w * mult);
    return acc;
  }, []).map((v) => Math.min(100, Math.round(v)));
  const fullWeight = cumulative[7];
  const cost = breakAt ? cumulative[breakAt - 1] : fullWeight;
  const early = breakAt >= 1 && breakAt <= 3;

  let statusTone = "equilibrium";
  let statusLabel = "EARLY CHAIN-BREAK: THE CHEAPEST LINK";
  if (breakAt === 0) {
    statusTone = "break";
    statusLabel = "CHAIN COMPLETE: THE CALL LANDS AT FULL WEIGHT";
  } else if (!early && cost >= 70) {
    statusTone = "break";
    statusLabel = "LATE BREAK: RESISTING THE WHOLE WEIGHT";
  } else if (!early) {
    statusTone = "tension";
    statusLabel = "MID-CHAIN BREAK: COSTLY, STILL POSSIBLE";
  }

  const step = breakAt ? CHAIN_STEPS[breakAt - 1] : null;
  const toggleAccel = (id) =>
    setAccel((cur) => (cur.includes(id) ? cur.filter((a) => a !== id) : [...cur, id]));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "One Chain",
      caption:
        "Each step depends on the state the earlier ones produced. In a room every step gains a multiplier: the most responsive member's following becomes proof for everyone else.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Waiting for the Call",
      caption:
        "Resisting at the call to action means resisting the whole program at its strongest point, with fatigue and confusion lowering everyone at once.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Break an Early Link",
      caption:
        "Steps one to three are the cheapest place to break the chain: decline the follow, stay concrete, answer in the first person.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Prebunk the Room",
      caption:
        "Before the session: forewarn, say why the room is vulnerable, give the move in weakened form, refute it, and hand out one response line. Agree that no one commits in the room.",
    },
  ];

  const setAll = (b, a, g, p) => {
    setBreakAt(b);
    setAccel(a);
    setGroup(g);
    setPrebunked(p);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAll(0, [], false, false);
    else if (id === "pressure") setAll(7, ["confusion", "fatigue"], true, false);
    else if (id === "reversal") setAll(1, ["fatigue"], true, false);
    else setAll(2, ["fatigue"], true, true);
  };

  const linkX = (i) => 24 + i * 48;

  return (
    <PictorialStage
      code="Module 4"
      title="The Full Codex: The Eight-Step Chain and the Early Break"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          {/* What the room adds */}
          {group ? (
            <g>
              <text x="16" y="16" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
                WHAT THE ROOM ADDS:
              </text>
              {ROOM_FAMILIES.map((f, i) => (
                <g key={f}>
                  <rect x={120 + i * 58} y="7" width="54" height="13" rx="4" fill="#F1F5F9" stroke={LINE} />
                  <text x={147 + i * 58} y="16.5" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
                    {f}
                  </text>
                </g>
              ))}
            </g>
          ) : (
            <text x="16" y="16" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={MUTED}>
              ONE-ON-ONE: NO AUDIENCE MULTIPLIER
            </text>
          )}
          {prebunked && (
            <g>
              <rect x="14" y="28" width="96" height="16" rx="5" fill={TEAL_LIGHT} stroke={TEAL} />
              <text x="62" y="39" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={TEAL_DARK}>
                ROOM PREBUNKED
              </text>
            </g>
          )}
          {accel.map((a, i) => (
            <g key={a}>
              <rect x={260 + i * 50} y="28" width="46" height="16" rx="5" fill={AMBER_LIGHT} stroke={AMBER} />
              <text x={283 + i * 50} y="39" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={AMBER_DARK}>
                {a.toUpperCase()}
              </text>
            </g>
          ))}

          {/* Chain links */}
          {CHAIN_STEPS.map((s, i) => {
            const x = linkX(i);
            const isBreak = breakAt === s.n;
            const after = breakAt && s.n > breakAt;
            const stroke = isBreak ? TEAL : after ? LINE : s.n >= 7 ? ROSE : INK;
            return (
              <g key={s.n}>
                {i < 7 && !isBreak && (
                  <line x1={x + 36} y1="76" x2={x + 48} y2="76" stroke={after ? LINE : INK} strokeWidth="3" />
                )}
                {isBreak ? (
                  <g>
                    <rect x={x} y="62" width="15" height="28" rx="7" fill="none" stroke={TEAL} strokeWidth="3" />
                    <rect x={x + 21} y="62" width="15" height="28" rx="7" fill="none" stroke={TEAL} strokeWidth="3" />
                  </g>
                ) : (
                  <rect x={x} y="62" width="36" height="28" rx="12" fill="none" stroke={stroke} strokeWidth="3" />
                )}
                <text x={x + 18} y="58" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={after ? LINE : MUTED}>
                  {s.n}
                </text>
                <text x={x + 18} y="102" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={isBreak ? TEAL_DARK : after ? LINE : SLATE}>
                  {s.short}
                </text>
                {/* accumulated weight */}
                <rect
                  x={x + 8}
                  y={170 - (cumulative[i] / 100) * 56}
                  width="20"
                  height={(cumulative[i] / 100) * 56}
                  rx="3"
                  fill={after ? SLATE_LIGHT : isBreak ? (early ? TEAL : cost >= 70 ? ROSE : AMBER) : s.n >= 7 ? ROSE_LIGHT : "#CBD5E1"}
                />
              </g>
            );
          })}
          <line x1="20" y1="170" x2="404" y2="170" stroke={LINE} />
          <text x="210" y="181" textAnchor="middle" fontSize="7" fontFamily="monospace" fill={MUTED}>
            WEIGHT ACCUMULATED BY EACH STEP
          </text>

          {/* Signal and break line */}
          <rect x="14" y="190" width="392" height="54" rx="6" fill={PAPER} stroke={LINE} />
          {step ? (
            <g>
              <text x="24" y="203" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
                {`STEP ${step.n} · ${step.name.toUpperCase()} · SIGNAL: `}
              </text>
              <WrapText x={24} y={215} anchor="start" text={step.signal} maxChars={86} fontSize={7.5} fill={MUTED} />
              <WrapText x={24} y={228} anchor="start" text={`BREAK: ${step.brk}`} maxChars={86} fontSize={7.5} fill={early ? TEAL_DARK : cost >= 70 ? ROSE_DARK : AMBER_DARK} fontWeight="700" />
            </g>
          ) : (
            <WrapText
              x={210}
              y={212}
              text="No link broken: the call to action arrives carrying every earlier step, and the decision is made in the room that was built for it."
              maxChars={80}
              fontSize={7.5}
              fill={ROSE_DARK}
              fontWeight="700"
            />
          )}
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Weight at your break" value={`${cost} / 100`} bad={!early} />
          <svg viewBox="0 0 180 110" className={MINI_SVG}>
            <line x1="16" y1="90" x2="164" y2="90" stroke={LINE} />
            <line x1="16" y1="14" x2="16" y2="90" stroke={LINE} />
            <polyline
              fill="none"
              stroke={SLATE}
              strokeWidth="2"
              points={cumulative.map((v, i) => `${18 + i * 20},${90 - (v / 100) * 72}`).join(" ")}
            />
            <circle
              cx={18 + ((breakAt || 8) - 1) * 20}
              cy={90 - (cost / 100) * 72}
              r="5"
              fill={early ? TEAL : cost >= 70 || !breakAt ? ROSE : AMBER}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill={MUTED}>
              STEP 1 → STEP 8
            </text>
          </svg>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {accel.includes("fatigue")
              ? "Against fatigue: no binding commitment after about ninety minutes, late at night, or on the day terms are presented."
              : accel.length
              ? "Against confusion and overload: serialize. Pull the items apart and take them one at a time."
              : "A move in a room has two targets: the person it lands on and the people who watch it land."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={5}
            options={[[0, "None"], ...CHAIN_STEPS.map((s) => [s.n, `Step ${s.n}`])]}
            value={breakAt}
            onChange={setBreakAt}
          />
          <div className="grid grid-cols-3 gap-1.5">
            {ACCELERANTS.map((a) => (
              <ToggleChip
                key={a.id}
                label={a.label}
                on={accel.includes(a.id)}
                onText="ON"
                offText="OFF"
                offBad={false}
                onBad
                onClick={() => toggleAccel(a.id)}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <ToggleChip label="Setting" on={group} onText="A ROOM" offText="ONE-ON-ONE" offBad={false} onBad onClick={() => setGroup((v) => !v)} />
            <ToggleChip label="Prebunked" on={prebunked} onText="YES" offText="NO" offBad={false} onClick={() => setPrebunked((v) => !v)} />
          </div>
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 5: DEADLOCK (who can deal without whom, the holdout, the walk-away)
// ============================================================================
const TABLE_PARTIES = [
  { id: "you", name: "You", angle: -90 },
  { id: "ally", name: "Ally", angle: -18 },
  { id: "holdout", name: "Holdout", angle: 54 },
  { id: "swing", name: "Swing", angle: 126 },
  { id: "rival", name: "Rival", angle: 198 },
];
const STANCE_NEXT = { for: "against", against: "open", open: "for" };
const WALKAWAYS = {
  exit: {
    label: "Exit",
    line: "“We've gone as far as we can on these terms. We're stepping out, and we won't stand in the way of whatever the rest of you decide.”",
  },
  side: {
    label: "Side deal",
    line: "“If the four of us can't settle the joint terms this month, your company and mine can sign the supply agreement on its own.”",
  },
  conditional: {
    label: "Conditional",
    line: "“If the indemnity clause stays as written, we'll withdraw, and the others can proceed without us.”",
  },
};

export function Bk5Model() {
  const [stances, setStances] = useState({
    you: "for",
    ally: "for",
    holdout: "against",
    swing: "for",
    rival: "for",
  });
  const [rule, setRule] = useState("unanimity");
  const [restructured, setRestructured] = useState(true);
  const [sacred, setSacred] = useState(true);
  const [offer, setOffer] = useState("recognition");
  const [walk, setWalk] = useState("conditional");
  const [phase, setPhase] = useState("reversal");

  const hardened = sacred && offer === "money";
  const effective = (id) => (id === "holdout" && hardened ? "against" : stances[id]);
  const seated = TABLE_PARTIES.filter((p) => !(restructured && p.id === "holdout"));
  const n = seated.length;
  const needed = rule === "unanimity" ? n : Math.floor(n / 2) + 1;
  const forCount = seated.filter((p) => effective(p.id) === "for").length;
  const againstCount = seated.filter((p) => effective(p.id) === "against").length;
  const wins = forCount >= needed;
  const blocked = rule === "unanimity" ? againstCount > 0 : againstCount >= n - needed + 1;
  // Under unanimity every party can be pivotal; under majority only the swing
  // votes are, so a party firmly against is not counted.
  const pivotal = seated.filter((p) => {
    if (rule === "majority" && effective(p.id) === "against") return false;
    const othersFor = seated.filter((q) => q.id !== p.id && effective(q.id) === "for").length;
    return othersFor + 1 >= needed && othersFor < needed;
  });

  let statusTone = "tension";
  let statusLabel = "NO WINNING COALITION YET";
  if (wins) {
    statusTone = "equilibrium";
    statusLabel = restructured
      ? "WINNING COALITION WITHOUT THE HOLDOUT"
      : "WINNING COALITION: THE DEAL CAN CLOSE";
  } else if (blocked) {
    statusTone = "break";
    statusLabel = `BLOCKED UNDER ${rule === "unanimity" ? "UNANIMITY" : "MAJORITY"}`;
  }

  const cycle = (id) => {
    if (id === "holdout" && restructured) return;
    setStances((s) => ({ ...s, [id]: STANCE_NEXT[s[id]] }));
  };

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Who Can Deal Without Whom",
      caption:
        "With several parties there is no single no-deal outcome. Mark the decision rule first; it decides which coalitions matter and who is pivotal.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "The Pivotal Holdout",
      caption:
        "Under unanimity the holdout's premium is capped only by what the others lose if it leaves. Money offered first for a line held as sacred hardens it.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Change the Structure",
      caption:
        "Don't bargain over the holdout's number; build a winning coalition that doesn't need it. Recognition offered first makes later trades possible.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "A Walk-Away for a Room",
      caption:
        "Under majority only the swing is pivotal. Write the walk-away in coalition form, as an exit, a side deal or a conditional withdrawal, and decide who sees it.",
    },
  ];

  const setAll = (st, r, re, sa, of, w) => {
    setStances(st);
    setRule(r);
    setRestructured(re);
    setSacred(sa);
    setOffer(of);
    setWalk(w);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise")
      setAll({ you: "for", ally: "for", holdout: "open", swing: "open", rival: "against" }, "unanimity", false, false, "recognition", "exit");
    else if (id === "pressure")
      setAll({ you: "for", ally: "for", holdout: "open", swing: "for", rival: "for" }, "unanimity", false, true, "money", "exit");
    else if (id === "reversal")
      setAll({ you: "for", ally: "for", holdout: "against", swing: "for", rival: "for" }, "unanimity", true, true, "recognition", "conditional");
    else
      setAll({ you: "for", ally: "for", holdout: "against", swing: "open", rival: "against" }, "majority", false, false, "recognition", "side");
  };

  const cx = 130;
  const cy = 108;
  const seatR = 76;
  const stanceFill = { for: TEAL_LIGHT, against: ROSE_LIGHT, open: "#FFFFFF" };
  const stanceStroke = { for: TEAL, against: ROSE, open: SLATE_MID };

  return (
    <PictorialStage
      code="Module 5"
      title="Deadlock: The Coalition Table and the Walk-Away"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          <circle cx={cx} cy={cy} r="48" fill="#F1F5F9" stroke={LINE} strokeWidth="2" />
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={INK}>
            {forCount} / {needed}
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill={MUTED}>
            FOR / NEEDED
          </text>
          {TABLE_PARTIES.map((p) => {
            const rad = (p.angle * Math.PI) / 180;
            const x = cx + seatR * Math.cos(rad);
            const y = cy + seatR * Math.sin(rad);
            const out = restructured && p.id === "holdout";
            const st = effective(p.id);
            const isPivot = pivotal.some((q) => q.id === p.id);
            return (
              <g key={p.id} onClick={() => cycle(p.id)} style={{ cursor: out ? "default" : "pointer" }}>
                {isPivot && <circle cx={x} cy={y} r="22" fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="3 3" />}
                <circle
                  cx={x}
                  cy={y}
                  r="17"
                  fill={out ? PAPER : stanceFill[st]}
                  stroke={out ? LINE : stanceStroke[st]}
                  strokeWidth="2"
                  strokeDasharray={out ? "3 3" : "none"}
                />
                <text x={x} y={y - 1} textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill={out ? LINE : INK}>
                  {p.name.toUpperCase()}
                </text>
                <text x={x} y={y + 8} textAnchor="middle" fontSize="6" fontFamily="monospace" fill={out ? LINE : MUTED}>
                  {out ? "NOT NEEDED" : p.id === "holdout" && hardened ? "HARDENED" : st.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Right panel */}
          <rect x="246" y="14" width="160" height="150" rx="8" fill={PAPER} stroke={LINE} />
          <text x="256" y="30" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            DECISION RULE
          </text>
          <text x="256" y="42" fontSize="8" fontFamily="monospace" fontWeight="700" fill={INK}>
            {rule === "unanimity" ? `UNANIMITY: ${n} OF ${n}` : `MAJORITY: ${needed} OF ${n}`}
          </text>
          <text x="256" y="60" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            PIVOTAL NOW
          </text>
          <WrapText
            x={256}
            y={72}
            anchor="start"
            text={pivotal.length ? pivotal.map((p) => p.name).join(", ") : "No one: no single move changes the result"}
            maxChars={30}
            fontSize={7.5}
            fill={pivotal.length ? AMBER_DARK : MUTED}
            fontWeight="700"
          />
          <text x="256" y="102" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            THE HOLDOUT'S LINE
          </text>
          <WrapText
            x={256}
            y={114}
            anchor="start"
            text={
              restructured
                ? "Structure changed: its alternative worsened and no one threatened it."
                : !sacred
                ? "Held as an ordinary trade: price can move it."
                : hardened
                ? "Sacred, and money came first: the offer reads as a taboo trade."
                : "Sacred, acknowledged first: trades can follow."
            }
            maxChars={30}
            fontSize={7}
            fill={hardened && !restructured ? ROSE_DARK : MUTED}
          />

          {/* Walk-away */}
          <rect x="14" y="190" width="392" height="54" rx="6" fill={PAPER} stroke={LINE} />
          <text x="24" y="203" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            {`YOUR WALK-AWAY · ${WALKAWAYS[walk].label.toUpperCase()}`}
          </text>
          <WrapText x={210} y={217} text={WALKAWAYS[walk].line} maxChars={84} lineHeight={10} fontSize={7.5} fill={INK} />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Coalition" value={wins ? "WINNING" : blocked ? "BLOCKED" : "SHORT"} bad={!wins} />
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px] leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            A party is worth roughly what the others lose if it leaves, and that is roughly the premium it can ask. Tap a seat to change its stance.
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {walk === "side"
              ? "Said publicly, a side deal is an exclusion threat aimed at everyone not named. Said privately to the party named, it is a proposal."
              : walk === "exit"
              ? "The promise not to block keeps the door open and costs nothing if your alternative is truly better."
              : "A conditional withdrawal names the term that would make you leave and leaves the decision with the room."}
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow
            cols={2}
            options={[
              ["unanimity", "Unanimity"],
              ["majority", "Majority"],
            ]}
            value={rule}
            onChange={setRule}
          />
          <ToggleChip
            label="Structure"
            on={restructured}
            onText="WORKS WITHOUT THE HOLDOUT"
            offText="NEEDS THE HOLDOUT"
            offBad={false}
            onClick={() => setRestructured((v) => !v)}
          />
          <div className="grid grid-cols-2 gap-1.5">
            <ToggleChip label="Holdout's line" on={sacred} onText="SACRED" offText="ORDINARY" offBad={false} onClick={() => setSacred((v) => !v)} />
            <ChoiceRow
              cols={2}
              options={[
                ["money", "Money first"],
                ["recognition", "Recognize first"],
              ]}
              value={offer}
              onChange={setOffer}
            />
          </div>
          <ChoiceRow cols={3} options={Object.entries(WALKAWAYS).map(([id, w]) => [id, w.label])} value={walk} onChange={setWalk} />
        </div>
      }
    />
  );
}

// ============================================================================
// MODULE 6: LIVE (the room you run: eight stages, chair habits, the post-mortem loop)
// ============================================================================
const SESSION_STAGES = [
  { id: "before", name: "Before", short: "BEFORE", desc: "Preparation and the conversations held ahead of the meeting, including the real meeting." },
  {
    id: "frame",
    name: "Frame",
    short: "FRAME",
    desc: "Stated before the first item and tested aloud: the purpose, the decision type, who decides and how, the time, how the group will talk.",
  },
  { id: "response", name: "First response", short: "RESPOND", desc: "An open invitation to react to the frame and the question, so people join and own the issue." },
  { id: "decision", name: "First decision", short: "DECIDE", desc: "One small, real decision taken early, so the room experiences itself deciding." },
  { id: "open", name: "Open it out", short: "OPEN", desc: "Implications, options and objections explored, often in subgroups or pairs." },
  { id: "lock", name: "Lock it in", short: "LOCK", desc: "Each decision written down with an owner and a date, read back before anyone leaves." },
  { id: "review", name: "Review the process", short: "REVIEW", desc: "A few minutes on how the meeting worked and what to change next time." },
  { id: "after", name: "After", short: "AFTER", desc: "The written follow-up, sent while the room still remembers." },
];
const CHAIRS = [
  { id: "full", label: "No default", breaks: null },
  {
    id: "forcing",
    label: "Forcing",
    breaks: "response",
    tell: "Decides and announces; urgency built into the agenda.",
    fix: "“Here's what I'm proposing and why. Tell me what would make it unworkable.”",
  },
  {
    id: "following",
    label: "Following",
    breaks: "frame",
    tell: "“Whatever works for everyone.” The loudest voice steers.",
    fix: "State one shared goal out loud before the room drifts.",
  },
  {
    id: "arguing",
    label: "Arguing",
    breaks: "response",
    tell: "Answers the first response with more evidence and more slides.",
    fix: "Stop the data and name the room's real tension in one sentence.",
  },
  {
    id: "closing",
    label: "Closing",
    breaks: "open",
    tell: "“In the spirit of partnership, let's lock this today.”",
    fix: "Invite dissent on the goal itself, not only on the details.",
  },
  {
    id: "openended",
    label: "Open-ended",
    breaks: "lock",
    tell: "Every perspective valid, none decisive; the room never comes back.",
    fix: "Pair the perspectives with one concrete proposal.",
  },
  {
    id: "diagnosing",
    label: "Diagnosing",
    breaks: "response",
    tell: "Names too many patterns too early, in a room not ready to hear them.",
    fix: "Cut the diagnosis in half and land one next step.",
  },
  {
    id: "reframing",
    label: "Reframing",
    breaks: "decision",
    tell: "Keeps questioning the premise and avoids a decision someone needs.",
    fix: "Follow every reframe with one concrete step.",
  },
];

export function Bk6Model() {
  const [chairId, setChairId] = useState("closing");
  const [fixed, setFixed] = useState(true);
  const [postMortem, setPostMortem] = useState(false);
  const [focusStage, setFocusStage] = useState("open");
  const [phase, setPhase] = useState("reversal");

  const chair = CHAIRS.find((c) => c.id === chairId);
  const brokenStage = chair.breaks && !fixed ? chair.breaks : null;
  const stagesRun = brokenStage ? 7 : 8;
  const focus = SESSION_STAGES.find((s) => s.id === focusStage);

  let statusTone = "equilibrium";
  let statusLabel = "ALL EIGHT STAGES RUN, AND REVIEWED";
  if (brokenStage) {
    statusTone = "break";
    statusLabel = `SESSION BREAKS AT ${SESSION_STAGES.find((s) => s.id === brokenStage).name.toUpperCase()}`;
  } else if (!postMortem) {
    statusTone = "tension";
    statusLabel = "SEQUENCE HELD, NOT REVIEWED";
  }

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "The Chair's Process Power",
      caption:
        "Whoever chairs controls the agenda, the order, who is called on, when discussion ends and what goes into the record. A room left unframed gets framed by whoever speaks first.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "A Habit Takes the Chair",
      caption:
        "Each default habit tends to break the sequence at a particular stage. A failed meeting usually failed at a stage it skipped.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Guard Your Stage",
      caption:
        "Your own default tells you which stage to guard, and each break has a corrective move you can rehearse before the room.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "The Post-Mortem Loop",
      caption:
        "The page before the room, the map after it, then four questions: what was supposed to happen, what happened, why the difference, and what you keep and change.",
    },
  ];

  const setAll = (c, f, p, s) => {
    setChairId(c);
    setFixed(f);
    setPostMortem(p);
    setFocusStage(s);
  };

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAll("full", false, false, "frame");
    else if (id === "pressure") setAll("closing", false, false, "open");
    else if (id === "reversal") setAll("closing", true, false, "open");
    else setAll("closing", true, true, "review");
  };

  const nodeX = (i) => 34 + i * 50;
  const nodeY = 92;

  return (
    <PictorialStage
      code="Module 6"
      title="Live: The Room You Run and the Review Loop"
      statusTone={statusTone}
      statusLabel={statusLabel}
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 250" className="w-full max-w-lg">
          <text x="16" y="18" fontSize="8" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            A SESSION IN EIGHT STAGES
          </text>
          {chair.breaks && (
            <text x="404" y="18" textAnchor="end" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={fixed ? TEAL_DARK : ROSE_DARK}>
              {`${chair.label.toUpperCase()} CHAIR${fixed ? " · CORRECTED" : ""}`}
            </text>
          )}

          {/* Track */}
          {SESSION_STAGES.map((s, i) => {
            if (i === SESSION_STAGES.length - 1) return null;
            const skipNext = SESSION_STAGES[i + 1].id === brokenStage || s.id === brokenStage;
            return (
              <line
                key={`l${s.id}`}
                x1={nodeX(i) + 15}
                y1={nodeY}
                x2={nodeX(i + 1) - 15}
                y2={nodeY}
                stroke={skipNext ? ROSE : INK}
                strokeWidth="2.5"
                strokeDasharray={skipNext ? "4 3" : "none"}
              />
            );
          })}
          {SESSION_STAGES.map((s, i) => {
            const x = nodeX(i);
            const broken = s.id === brokenStage;
            const guarded = chair.breaks === s.id && fixed;
            const isFocus = s.id === focusStage;
            const inMeeting = i > 0 && i < 7;
            return (
              <g key={s.id} onClick={() => setFocusStage(s.id)} style={{ cursor: "pointer" }}>
                {isFocus && <circle cx={x} cy={nodeY} r="19" fill="none" stroke={SLATE_MID} strokeWidth="1.5" strokeDasharray="2 3" />}
                <circle
                  cx={x}
                  cy={nodeY}
                  r="14"
                  fill={broken ? ROSE_LIGHT : guarded ? TEAL_LIGHT : inMeeting ? INK : "#FFFFFF"}
                  stroke={broken ? ROSE : guarded ? TEAL : INK}
                  strokeWidth="2"
                  strokeDasharray={broken ? "3 3" : "none"}
                />
                <text x={x} y={nodeY + 3} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={broken ? ROSE_DARK : guarded ? TEAL_DARK : inMeeting ? "#F8FAFC" : INK}>
                  {i + 1}
                </text>
                <text x={x} y={nodeY + 28} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={broken ? ROSE_DARK : SLATE}>
                  {s.short}
                </text>
                {broken && (
                  <text x={x} y={nodeY - 22} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={ROSE_DARK}>
                    SKIPPED
                  </text>
                )}
                {guarded && (
                  <text x={x} y={nodeY - 22} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill={TEAL_DARK}>
                    GUARDED
                  </text>
                )}
              </g>
            );
          })}
          {/* Meeting bracket */}
          <line x1={nodeX(1) - 14} y1="48" x2={nodeX(6) + 14} y2="48" stroke={LINE} />
          <text x={(nodeX(1) + nodeX(6)) / 2} y="44" textAnchor="middle" fontSize="7" fontFamily="monospace" fill={MUTED}>
            THE MEETING ITSELF
          </text>

          {/* Post-mortem loop */}
          <path
            d={`M ${nodeX(7)} ${nodeY + 34} Q ${nodeX(7)} 162 ${(nodeX(0) + nodeX(7)) / 2} 162 Q ${nodeX(0)} 162 ${nodeX(0)} ${nodeY + 34}`}
            fill="none"
            stroke={postMortem ? TEAL : LINE}
            strokeWidth={postMortem ? 2.5 : 1.5}
            strokeDasharray={postMortem ? "none" : "4 4"}
          />
          <path d={`M ${nodeX(0) - 4} ${nodeY + 40} l 4 -7 l 4 7`} fill="none" stroke={postMortem ? TEAL : LINE} strokeWidth="2" />
          <text x="210" y="157" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={postMortem ? TEAL_DARK : MUTED}>
            {postMortem ? "POST-MORTEM: KEEP ONE THING, CHANGE ONE THING" : "NO REVIEW: THE SAME BREAK RETURNS NEXT TIME"}
          </text>

          {/* Stage or corrective */}
          <rect x="14" y="178" width="392" height="66" rx="6" fill={PAPER} stroke={LINE} />
          <text x="24" y="191" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill={SLATE}>
            {`STAGE ${SESSION_STAGES.indexOf(focus) + 1} · ${focus.name.toUpperCase()}`}
          </text>
          <WrapText x={24} y={203} anchor="start" text={focus.desc} maxChars={86} fontSize={7.5} fill={MUTED} />
          {chair.breaks && (
            <WrapText
              x={24}
              y={226}
              anchor="start"
              text={fixed ? `CORRECTION: ${chair.fix}` : `TELL: ${chair.tell}`}
              maxChars={86}
              fontSize={7.5}
              fill={fixed ? TEAL_DARK : ROSE_DARK}
              fontWeight="700"
            />
          )}
        </svg>
      }
      readout={
        <div className="space-y-3">
          <ReadoutHead label="Stages run" value={`${stagesRun} of 8`} bad={Boolean(brokenStage)} />
          {postMortem ? (
            <ol className="list-decimal pl-4 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-0.5">
              <li>What was supposed to happen?</li>
              <li>What actually happened?</li>
              <li>Why was there a difference?</li>
              <li>What do you keep, and what do you change?</li>
            </ol>
          ) : (
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Not every meeting needs every stage: a short decision meeting may run frame, first decision, lock it in. Tap a stage to read it.
            </p>
          )}
          <p className="text-[11px] text-slate-500 leading-relaxed">
            The difference has four sources: the read was wrong, the move was wrong, the execution failed, or the room changed.
          </p>
        </div>
      }
      controls={
        <div className="space-y-3">
          <ChoiceRow cols={4} options={CHAIRS.map((c) => [c.id, c.label])} value={chairId} onChange={setChairId} />
          <div className="grid grid-cols-2 gap-1.5">
            <ToggleChip
              label="Correction"
              on={fixed}
              onText="APPLIED"
              offText="NOT YET"
              offBad={Boolean(chair.breaks)}
              onClick={() => setFixed((v) => !v)}
            />
            <ToggleChip label="Post-mortem" on={postMortem} onText="RUN" offText="SKIPPED" onClick={() => setPostMortem((v) => !v)} />
          </div>
        </div>
      }
    />
  );
}

export function BlackBeltModel({ weekId }) {
  switch (weekId) {
    case "Bk1":
      return <Bk1Model />;
    case "Bk2":
      return <Bk2Model />;
    case "Bk3":
      return <Bk3Model />;
    case "Bk4":
      return <Bk4Model />;
    case "Bk5":
      return <Bk5Model />;
    case "Bk6":
      return <Bk6Model />;
    default:
      return null;
  }
}
