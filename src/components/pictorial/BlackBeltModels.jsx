"use client";
import React, { useState } from "react";
import PictorialStage from "./PictorialStage";

// ============================================================================
// Bk1: THE ROOM CULTURE STRATA CUTAWAY (Bennett DMIS + Schein 3 Layers)
// ============================================================================
export function Bk1Model() {
  const [stance, setStance] = useState(74); // 0=superior diagnosis ranking, 100=humble calibrated room read
  const [phase, setPhase] = useState("reversal");

  const breakState = stance < 34;
  const strataDepth = Math.max(12, Math.round(stance * 0.96));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Three Cultural Layers",
      caption:
        "Visible artifacts sit atop espoused slogans—yet tacit unspoken assumptions run the room.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Diagnosing From Above",
      caption:
        "Labeling a team 'ethnocentric' triggers your own superiority and blind-spots real insight.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Read the Room, Not Souls",
      caption:
        "Track what deviations cost here (Edmondson safety) and treat Bennett positions as weather.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Accurate Entry Calibration",
      caption:
        "You enter a Minimization room by anchoring shared goals before proposing novel structure.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setStance(48);
    else if (id === "pressure") setStance(14);
    else if (id === "reversal") setStance(76);
    else setStance(90);
  };

  return (
    <PictorialStage
      code="Bk1"
      title="The Room Culture Strata Cutaway"
      statusTone={breakState ? "break" : stance < 58 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: SUPERIORITY LABELING TRAP"
          : stance < 58
          ? "SURFACE ARTIFACTS ONLY"
          : "TACIT ROOM RULES READ CLEANLY"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Schein 3 Strata */}
          <rect x="44" y="28" width="248" height="40" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="58" y="52" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            1. ARTIFACTS (Dress · Slides · Pace)
          </text>

          <rect x="44" y="76" width="248" height="44" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
          <text x="58" y="102" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
            2. ESPOUSED (“We love candor!”)
          </text>

          <rect
            x="44"
            y="128"
            width="248"
            height="58"
            rx="8"
            fill={breakState ? "#FFE4E6" : "#CCFBF1"}
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="2"
          />
          <text x="58" y="152" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0F766E"}>
            3. TACIT ASSUMPTIONS + SAFETY
          </text>
          <text x="58" y="170" fontSize="8" fontFamily="monospace" fill="#475569">
            (“What happens when someone dissents?”)
          </text>

          {/* Depth gauge */}
          <rect x="318" y="28" width="60" height="158" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <circle
            cx="348"
            cy={46 + (stance / 100) * 124}
            r="10"
            fill={breakState ? "#E11D48" : "#2563EB"}
            stroke="#ffffff"
            strokeWidth="2"
          />
          <text x="348" y="202" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#475569">
            HUMILITY
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Diagnostic Accuracy
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {strataDepth}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 L 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (stance / 100) * 140} cy={90 - (strataDepth / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              RANKING EGO → BEGINNER’S MIND
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">BEGINNER’S MIND STANCE</span>
              <span className="font-semibold tabular-nums">{stance}%</span>
            </div>
            <input type="range" min={5} max={95} value={stance} onChange={(e) => setStance(Number(e.target.value))} className="w-full accent-blue-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Treating Bennett as room climate avoids turning culture reading into status ranking.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Bk2: CULTURAL BROKERAGE DOWNSHIFT GEARBOX (Sequence & Proposal Translation)
// ============================================================================
export function Bk2Model() {
  const [sync, setSync] = useState(74); // 0=forcing task straight into relational gear, 100=clean downshift sequence
  const [phase, setPhase] = useState("reversal");

  const breakState = sync < 35;
  const torqueTransfer = Math.max(10, Math.round(sync * 0.96));

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Two Unsynced Institutional Gears",
      caption:
        "Task-first rooms lead with KPIs; relationship-first rooms require trust alignment first.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Direct Gear Clash / Token Broker",
      caption:
        "Forcing raw spreadsheets straight across mismatched norms strips trust gears loudly.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Downshift Clutch & Translate",
      caption:
        "Downshift pace, honor sequence (warmth before numbers or risk before pitch), then translate.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Both Worlds Hear the Same Truth",
      caption:
        "You translate proposals without selling out either tribe or exhausting yourself.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setSync(50);
    else if (id === "pressure") setSync(12);
    else if (id === "reversal") setSync(76);
    else setSync(92);
  };

  const gap = Math.max(0, (100 - sync) * 0.45);

  return (
    <PictorialStage
      code="Bk2"
      title="Cultural Brokerage Downshift Gearbox"
      statusTone={breakState ? "break" : sync < 60 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: STRIPPED GEARS (SEQUENCE VIOLATED)"
          : sync < 60
          ? "ENGAGING DOWNSHIFT CLUTCH"
          : "SYNCHRONIZED CULTURAL BROKERAGE"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Left Gear: Finance / Low-Context */}
          <circle cx={128 - gap} cy="108" r="46" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" strokeDasharray="10 6" />
          <text x={128 - gap} y="104" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
            WORLD A
          </text>
          <text x={128 - gap} y="118" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#475569">
            Task / Risk
          </text>

          {/* Center Downshift Clutch */}
          <rect
            x="184"
            y="62"
            width="52"
            height="92"
            rx="10"
            fill={breakState ? "#FFE4E6" : "#CCFBF1"}
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="2.5"
          />
          <text x="210" y="104" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0F766E"}>
            CLUTCH
          </text>
          <text x="210" y="118" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#475569">
            Downshift
          </text>

          {/* Right Gear: High-Context / Relational */}
          <circle cx={292 + gap} cy="108" r="46" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" strokeDasharray="10 6" />
          <text x={292 + gap} y="104" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#3730A3">
            WORLD B
          </text>
          <text x={292 + gap} y="118" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#475569">
            Trust / Pace
          </text>

          <text x="210" y="196" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0F766E"}>
            {breakState ? "CLASH: WRONG SEQUENCE STRIPS TRUST" : "TRANSLATION SEQUENCE HONORED BOTH SIDES"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Brokerage Transfer
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {torqueTransfer}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 L 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (sync / 100) * 140} cy={90 - (torqueTransfer / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CLUTCH SYNCHRONIZATION →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">SEQUENCE DOWNSHIFT</span>
              <span className="font-semibold tabular-nums">{sync}%</span>
            </div>
            <input type="range" min={5} max={95} value={sync} onChange={(e) => setSync(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Downshifting matches the room's tempo and entry ritual before presenting proposals.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Bk3: CONSTRUCTIVE MARGINALITY SUSPENSION BRIDGE (Bridge Self vs. Chameleon)
// ============================================================================
export function Bk3Model() {
  const [anchor, setAnchor] = useState(76); // 0=encapsulated chameleon collapse, 100=self-authored constructive marginality
  const [phase, setPhase] = useState("reversal");

  const breakState = anchor < 35;
  const deckStability = Math.max(12, Math.round(anchor * 0.96));
  const sag = Math.max(0, (100 - anchor) * 0.55);

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Standing Between Worlds",
      caption:
        "Bilingual cross-cultural professionals walk a span connecting two distinct shores.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Encapsulated Chameleon",
      caption:
        "Without an inner anchor, adapting to every room fragments your identity into homelessness.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Constructive Marginality Pylon",
      caption:
        "Anchor the bridge in Kegan Self-Authorship: fluent in many codes, owned by none.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Calm Cross-World Presence",
      caption:
        "Your values remain steady whether in Rioplatense family rooms or corporate director reviews.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAnchor(52);
    else if (id === "pressure") setAnchor(14);
    else if (id === "reversal") setAnchor(78);
    else setAnchor(92);
  };

  return (
    <PictorialStage
      code="Bk3"
      title="The Constructive Marginality Suspension Bridge"
      statusTone={breakState ? "break" : anchor < 60 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: ENCAPSULATED CHAMELEON COLLAPSE"
          : anchor < 60
          ? "FLEXING CENTER ANCHOR"
          : "CONSTRUCTIVE MARGINALITY ANCHORED"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Shores */}
          <rect x="28" y="138" width="70" height="58" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <text x="63" y="170" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
            HOME
          </text>
          <rect x="322" y="138" width="70" height="58" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="357" y="170" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#3730A3">
            CORP
          </text>

          {/* Central Self-Authoring Pylon */}
          <rect
            x="196"
            y={42 + sag * 0.4}
            width="28"
            height={152 - sag * 0.4}
            rx="6"
            fill={breakState ? "#FFE4E6" : "#0F172A"}
            stroke={breakState ? "#E11D48" : "#0F172A"}
            strokeWidth="2"
          />
          <text x="210" y={30 + sag * 0.4} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0F766E"}>
            {breakState ? "CHAMELEON DRIFT" : "SELF-AUTHORED PYLON"}
          </text>

          {/* Deck */}
          <path
            d={`M 98 140 Q 210 ${140 + sag} 322 140`}
            fill="none"
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="6"
          />
          {/* Suspension Cables */}
          <line x1="98" y1="140" x2="210" y2={52 + sag * 0.4} stroke="#2563EB" strokeWidth="2" />
          <line x1="322" y1="140" x2="210" y2={52 + sag * 0.4} stroke="#2563EB" strokeWidth="2" />
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Identity Coherence
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {deckStability}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 82 L 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (anchor / 100) * 140} cy={90 - (deckStability / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              SELF-AUTHORSHIP ANCHOR →
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">CENTER PYLON ANCHOR</span>
              <span className="font-semibold tabular-nums">{anchor}%</span>
            </div>
            <input type="range" min={5} max={95} value={anchor} onChange={(e) => setAnchor(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Code-switching erases center; a bridge stands anchored in self-authored values.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Bk4: THE SYSTEMIC FRAME-SHIFT FULCRUM (Pattern Naming Over Content Wrestling)
// ============================================================================
export function Bk4Model() {
  const [altitude, setAltitude] = useState(74); // 0=arguing inside rigged loop, 100=tentative systemic frame-name
  const [phase, setPhase] = useState("reversal");

  const breakState = altitude < 34;
  const leverage = Math.max(12, Math.round(altitude * 0.96));
  const fulcrumX = 88 + (altitude / 100) * 198;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Symmetrical Escalation Loop",
      caption:
        "Debating deadlines inside an unexamined political loop produces endless wheel-spin.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Wrestling Content Inside Rigged Frame",
      caption:
        "Trying harder inside an unstated frame multiplies effort with near-zero movement.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Move Fulcrum to Systemic Pattern",
      caption:
        "Tentatively name the pattern ('I wonder if we're stuck on priority order rather than date...').",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Room Re-Designs Shared Problem",
      caption:
        "Pairs cleanly with immediate concrete next step so naming feels helpful, never clinical.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setAltitude(45);
    else if (id === "pressure") setAltitude(12);
    else if (id === "reversal") setAltitude(76);
    else setAltitude(92);
  };

  return (
    <PictorialStage
      code="Bk4"
      title="The Systemic Frame-Shift Fulcrum"
      statusTone={breakState ? "break" : altitude < 58 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: ARGUING INSIDE RIGGED LOOP"
          : altitude < 58
          ? "LOW-LEVERAGE CONTENT EFFORT"
          : "SYSTEMIC PATTERN NAMED TENTATIVELY"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Rigid Inertia Block */}
          <rect
            x="298"
            y={breakState ? "102" : "58"}
            width="78"
            height="58"
            rx="8"
            fill={breakState ? "#FFE4E6" : "#CCFBF1"}
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="2.5"
          />
          <text x="337" y={breakState ? "134" : "90"} textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            {breakState ? "DEADLOCK" : "SHIFTED!"}
          </text>

          {/* Lever Arm */}
          <line
            x1="48"
            y1={breakState ? "118" : "152"}
            x2="338"
            y2={breakState ? "132" : "96"}
            stroke="#0F172A"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Movable Fulcrum */}
          <polygon
            points={`${fulcrumX},132 ${fulcrumX - 16},170 ${fulcrumX + 16},170`}
            fill="#2563EB"
          />
          <text x={fulcrumX} y="188" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#1D4ED8">
            {breakState ? "CONTENT FULCRUM" : "PATTERN-NAME FULCRUM"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              System Leverage
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {leverage}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 Q 100 72 160 16" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (altitude / 100) * 140} cy={90 - (leverage / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              CONTENT WRESTLE → PATTERN REFRAME
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">FULCRUM SHIFT POSITION</span>
              <span className="font-semibold tabular-nums">{altitude}%</span>
            </div>
            <input type="range" min={5} max={95} value={altitude} onChange={(e) => setAltitude(Number(e.target.value))} className="w-full accent-blue-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            High leverage comes from naming the shared loop tentatively + offering one 5-minute next step.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Bk5: THE DROP-THE-ROPE PULLEY RIG (Refusing Covert Games Cleanly)
// ============================================================================
export function Bk5Model() {
  const [pullForce, setPullForce] = useState(12); // high=you pull back and feed trap; low=drop rope calmly
  const [phase, setPhase] = useState("reversal");

  const breakState = pullForce > 52;
  const autonomyKept = Math.max(8, Math.round(100 - pullForce * 0.94));
  const counterTension = pullForce;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "The Invited Tug-of-War",
      caption:
        "Flattery, false urgency, or guilt-trips hand you one end of a rigged pulley rope.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Counter-Pulling Escalates Trap",
      caption:
        "Debating, defending, or striking back supplies the exact tension the manipulator needs.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Drop the Rope Without Drama",
      caption:
        "Relax your body, thank them neutrally if needed, and state one calm next time-horizon.",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Trap Collapses on Its Own",
      caption:
        "Without your counter-weight, the coercive lever hangs slack while you step outside the game.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setPullForce(42);
    else if (id === "pressure") setPullForce(86);
    else if (id === "reversal") setPullForce(8);
    else setPullForce(0);
  };

  return (
    <PictorialStage
      code="Bk5"
      title="The Drop-the-Rope Pulley Rig"
      statusTone={breakState ? "break" : pullForce > 25 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: FEEDING COVERT COUNTER-WEIGHT"
          : pullForce > 25
          ? "STILL HOLDING TENSION ON ROPE"
          : "ROPE DROPPED — ZERO GAME FUEL"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Top Pulley */}
          <circle cx="210" cy="40" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <circle cx="210" cy="40" r="5" fill="#2563EB" />

          {/* Left Weight: Manipulative Tactic */}
          <line x1="194" y1="44" x2="112" y2={92 + (100 - counterTension) * 0.4} stroke="#E11D48" strokeWidth="3" />
          <rect
            x="66"
            y={92 + (100 - counterTension) * 0.4}
            width="92"
            height="44"
            rx="8"
            fill="#FFE4E6"
            stroke="#E11D48"
            strokeWidth="2"
          />
          <text x="112" y={114 + (100 - counterTension) * 0.4} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#BE123C">
            TACTIC BAIT
          </text>
          <text x="112" y={128 + (100 - counterTension) * 0.4} textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#9F1239">
            {pullForce < 15 ? "(Hangs Slack)" : "(Powered!)"}
          </text>

          {/* Right Side: Your End of Rope */}
          <line
            x1="226"
            y1="44"
            x2="308"
            y2={98 + (100 - counterTension) * 0.35}
            stroke={breakState ? "#E11D48" : "#0D9488"}
            strokeWidth="3"
            strokeDasharray={pullForce < 15 ? "4 5" : "none"}
          />
          <rect
            x="262"
            y={98 + (100 - counterTension) * 0.35}
            width="96"
            height="44"
            rx="8"
            fill={breakState ? "#FEF3C7" : "#CCFBF1"}
            stroke={breakState ? "#D97706" : "#0D9488"}
            strokeWidth="2"
          />
          <text x="310" y={122 + (100 - counterTension) * 0.35} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0F172A">
            {pullForce < 15 ? "DROPPED ROPE ✓" : `PULLING ${pullForce}%`}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Autonomy Retained
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {autonomyKept}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 18 L 160 84" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (pullForce / 100) * 140} cy={90 - (autonomyKept / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              DROPPED ← YOUR TUG FORCE → HOOKED
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">DEFENSIVE TUG FORCE</span>
              <span className="font-semibold tabular-nums">{pullForce}%</span>
            </div>
            <input type="range" min={0} max={95} value={pullForce} onChange={(e) => setPullForce(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Drag to 0% to release the pulley cleanly: notice how the bait drops harmlessly.
          </p>
        </div>
      }
    />
  );
}

// ============================================================================
// Bk6: THE DEADLOCK DISSOLVER & CONFIDANT PRISM (Third-Order Horizon)
// ============================================================================
export function Bk6Model() {
  const [horizon, setHorizon] = useState(76); // 0=binary stalemate, 100=shared double-loop horizon
  const [phase, setPhase] = useState("reversal");

  const breakState = horizon < 34;
  const synthesis = Math.max(12, Math.round(horizon * 0.96));
  const vectorY = 148 - (horizon / 100) * 94;

  const phases = [
    {
      id: "premise",
      step: "Premise",
      label: "Locked Opposing Vectors",
      caption:
        "Two valid competing truths crash head-on whenever both stay stuck on a binary flat plane.",
    },
    {
      id: "pressure",
      step: "Trap",
      label: "Deadlocked Win/Lose Tug",
      caption:
        "Pushing harder on the same line guarantees resentment, stalemate, or silent compliance.",
    },
    {
      id: "reversal",
      step: "Reversal",
      label: "Elevate to Shared Design Problem",
      caption:
        "Step into non-anxious double-loop curiosity ('What experiment tests both truths safely?').",
    },
    {
      id: "ripple",
      step: "Ripple",
      label: "Co-Authored Ecosystem & Teaching",
      caption:
        "Pairs cleanly with Sanctuary L4 radical acceptance—holding strength with zero compulsion to win.",
    },
  ];

  const handlePhase = (id) => {
    setPhase(id);
    if (id === "premise") setHorizon(46);
    else if (id === "pressure") setHorizon(12);
    else if (id === "reversal") setHorizon(78);
    else setHorizon(94);
  };

  return (
    <PictorialStage
      code="Bk6"
      title="The Deadlock Dissolver & Confidant Prism"
      statusTone={breakState ? "break" : horizon < 60 ? "tension" : "equilibrium"}
      statusLabel={
        breakState
          ? "BREAK STATE: BINARY STALEMATE COLLISION"
          : horizon < 60
          ? "SEEKING SHARED FRAME"
          : "THIRD-ORDER CO-AUTHORSHIP OPEN"
      }
      phases={phases}
      activePhase={phase}
      onSelectPhase={handlePhase}
      onReset={() => handlePhase("reversal")}
      scene={
        <svg viewBox="0 0 420 220" className="w-full max-w-lg">
          {/* Left Side Vector */}
          <line x1="60" y1="148" x2="210" y2={vectorY} stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="148" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <text x="60" y="151" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
            YOU
          </text>

          {/* Right Side Vector */}
          <line x1="360" y1="148" x2="210" y2={vectorY} stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
          <circle cx="360" cy="148" r="14" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" />
          <text x="360" y="151" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#0F766E">
            THEM
          </text>

          {/* Apex Node */}
          <circle
            cx="210"
            cy={vectorY}
            r="22"
            fill={breakState ? "#FFE4E6" : "#FFFFFF"}
            stroke={breakState ? "#E11D48" : "#2563EB"}
            strokeWidth="2.5"
          />
          <text x="210" y={vectorY + 3} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#1E40AF"}>
            {breakState ? "CRASH!" : "3RD WAY"}
          </text>

          <rect x="64" y="182" width="292" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="210" y="198" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill={breakState ? "#BE123C" : "#0F766E"}>
            {breakState ? "HEAD-ON STALEMATE: WHO LOSES?" : "DOUBLE-LOOP INQUIRY DISSOLVES POLARITY"}
          </text>
        </svg>
      }
      readout={
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-slate-500">
              Synthesis Openness
            </span>
            <span className={`font-bold tabular-nums ${breakState ? "text-rose-600" : "text-teal-700 dark:text-teal-300"}`}>
              {synthesis}%
            </span>
          </div>
          <svg viewBox="0 0 180 110" className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <line x1="16" y1="90" x2="164" y2="90" stroke="#CBD5E1" />
            <line x1="16" y1="14" x2="16" y2="90" stroke="#CBD5E1" />
            <path d="M 18 84 L 160 18" fill="none" stroke="#2563EB" strokeWidth="2" />
            <circle cx={18 + (horizon / 100) * 140} cy={90 - (synthesis / 100) * 70} r="5" fill={breakState ? "#E11D48" : "#0D9488"} stroke="#ffffff" strokeWidth="1.5" />
            <text x="90" y="103" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fill="#64748B">
              FLAT STALEMATE → THIRD HORIZON
            </text>
          </svg>
        </div>
      }
      controls={
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-500">FRAME ALTITUDE</span>
              <span className="font-semibold tabular-nums">{horizon}%</span>
            </div>
            <input type="range" min={5} max={95} value={horizon} onChange={(e) => setHorizon(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Elevation turns two irreconcilable positions into a testable third-order design problem.
          </p>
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
