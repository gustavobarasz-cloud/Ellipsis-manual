"use client";
import React, { useState } from "react";
import { Eye, Hand, RotateCcw } from "lucide-react";

// Shared wrapper matching the app's dark-mode architectural atelier aesthetic
function VisualCard({ badge, title, subtitle, controls, caption, children }) {
  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-violet-200/80 bg-gradient-to-br from-slate-950 via-indigo-950/95 to-slate-950 text-slate-100 shadow-lg dark:border-violet-800/60">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300">
            <Eye className="h-3 w-3" />
            {badge}
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white">{title}</h4>
          {subtitle && <p className="text-[11px] sm:text-xs text-slate-300">{subtitle}</p>}
        </div>
        {controls && <div className="flex flex-wrap items-center gap-1.5">{controls}</div>}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      {caption && (
        <div className="border-t border-white/10 bg-black/25 px-4 py-2.5 text-[11px] sm:text-xs leading-relaxed text-slate-300 sm:px-5">
          {caption}
        </div>
      )}
    </div>
  );
}

function PillBtn({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold transition ${
        active
          ? "border-amber-400 bg-amber-400/20 text-amber-200"
          : "border-white/15 bg-white/5 text-slate-300 hover:border-violet-400 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

// ============================================================================
// 1. RULE OF THUMB HAND DIAGRAM (MM00 — Benjamin's 0–9 Silent Finger Register)
// ============================================================================
function SingleHandSvg({ digit, label, mirrored = false }) {
  // Anatomical pose mapping (palm facing viewer):
  // 0: fist (all curled)
  // 1: index up
  // 2: index + middle up
  // 3: index + middle + ring up
  // 4: index + middle + ring + pinky up
  // 5: all 5 up
  // 6: thumb touches pinky tip; index, middle, ring UP
  // 7: thumb touches ring tip; index, middle, pinky UP
  // 8: thumb touches middle tip; index, ring, pinky UP
  // 9: thumb touches index tip; middle, ring, pinky UP
  const ext = {
    thumb: digit === 5,
    index: [1, 2, 3, 4, 5, 6, 7, 8].includes(digit),
    middle: [2, 3, 4, 5, 6, 7, 9].includes(digit),
    ring: [3, 4, 5, 6, 8, 9].includes(digit),
    pinky: [4, 5, 7, 8, 9].includes(digit),
  };

  const touchTarget =
    digit === 6 ? "pinky" : digit === 7 ? "ring" : digit === 8 ? "middle" : digit === 9 ? "index" : null;

  const fingerBases = {
    index: { x: 86, y: 112, tipY: 36, curlY: 102, w: 18, name: "I" },
    middle: { x: 112, y: 106, tipY: 24, curlY: 96, w: 18, name: "M" },
    ring: { x: 138, y: 110, tipY: 34, curlY: 100, w: 17, name: "R" },
    pinky: { x: 162, y: 122, tipY: 56, curlY: 112, w: 15, name: "P" },
  };

  const touchPoints = {
    index: { x: 86, y: 98 },
    middle: { x: 112, y: 96 },
    ring: { x: 136, y: 104 },
    pinky: { x: 156, y: 116 },
  };

  const thumbPath =
    digit === 5
      ? "M 70 156 Q 36 126 30 92 Q 30 78 44 82 Q 56 88 70 124 Z"
      : touchTarget
        ? (() => {
            const tp = touchPoints[touchTarget];
            return `M 64 152 Q 86 130 ${tp.x} ${tp.y}`;
          })()
        : "M 64 152 Q 82 140 94 142";

  const poseText =
    digit === 0
      ? "Closed fist"
      : digit <= 5
        ? `${digit} finger${digit > 1 ? "s" : ""} raised`
        : `Thumb → ${touchTarget.charAt(0).toUpperCase() + touchTarget.slice(1)}`;

  return (
    <div className="flex flex-col items-center">
      {label && (
        <span className="mb-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-200">
          {label}
        </span>
      )}
      <svg
        viewBox="0 0 220 225"
        className="w-full max-w-[210px] rounded-xl border border-white/10 bg-slate-900/70"
        aria-label={`Hand gesture for digit ${digit}: ${poseText}`}
      >
        <g transform={mirrored ? "translate(220 0) scale(-1 1)" : undefined}>
          {/* Wrist */}
          <rect x="78" y="180" width="76" height="36" rx="10" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.8" />
          {/* 4 Fingers (drawn behind palm overlap) */}
          {Object.entries(fingerBases).map(([name, f]) => {
            const isUp = ext[name];
            const isTouched = touchTarget === name;
            const fill = isUp ? "#4c1d95" : isTouched ? "#78350f" : "#1e293b";
            const stroke = isUp ? "#a78bfa" : isTouched ? "#fbbf24" : "#475569";
            if (isUp) {
              return (
                <g key={name}>
                  <rect
                    x={f.x - f.w / 2}
                    y={f.tipY}
                    width={f.w}
                    height={f.y - f.tipY + 12}
                    rx={f.w / 2}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="2"
                  />
                  {/* Fingernail / pad highlight */}
                  <ellipse cx={f.x} cy={f.tipY + 11} rx={f.w / 3.4} ry="6" fill="#c4b5fd" opacity="0.45" />
                  {/* Knuckle crease */}
                  <line x1={f.x - 5} y1={f.tipY + (f.y - f.tipY) * 0.45} x2={f.x + 5} y2={f.tipY + (f.y - f.tipY) * 0.45} stroke="#ddd6fe" strokeWidth="1" opacity="0.45" />
                </g>
              );
            }
            // Curled or thumb-touching finger folded slightly over top of palm
            const foldY = isTouched ? touchPoints[name].y - 8 : f.curlY;
            return (
              <g key={name}>
                <rect
                  x={f.x - f.w / 2}
                  y={foldY}
                  width={f.w}
                  height={isTouched ? 34 : 26}
                  rx={f.w / 2}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="2"
                />
                {isTouched && (
                  <circle cx={f.x} cy={touchPoints[name].y} r="7" fill="#fbbf24" opacity="0.25" />
                )}
              </g>
            );
          })}

          {/* Palm */}
          <path
            d="M 66 122 C 66 108 172 104 172 128 L 166 168 C 164 186 146 192 116 192 C 84 192 66 180 64 156 Z"
            fill="#1e1b4b"
            stroke="#818cf8"
            strokeWidth="2"
          />
          {/* Subtle palm lines */}
          <path d="M 80 142 Q 116 136 154 146" fill="none" stroke="#818cf8" strokeWidth="1.2" opacity="0.35" />
          <path d="M 78 160 Q 108 158 124 182" fill="none" stroke="#818cf8" strokeWidth="1.2" opacity="0.35" />

          {/* Thumb */}
          {digit === 5 ? (
            <path d={thumbPath} fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
          ) : (
            <g>
              <path
                d={thumbPath}
                fill="none"
                stroke={touchTarget ? "#fbbf24" : "#64748b"}
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d={thumbPath}
                fill="none"
                stroke={touchTarget ? "#fef3c7" : "#94a3b8"}
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>
          )}

          {/* Glowing contact ring for 6–9 */}
          {touchTarget && (
            <g>
              <circle
                cx={touchPoints[touchTarget].x}
                cy={touchPoints[touchTarget].y}
                r="13"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeDasharray="3 2"
              />
              <circle
                cx={touchPoints[touchTarget].x}
                cy={touchPoints[touchTarget].y}
                r="5.5"
                fill="#fbbf24"
              />
            </g>
          )}

          {/* Digit readout inside palm */}
          <text
            x="116"
            y="174"
            textAnchor="middle"
            transform={mirrored ? "translate(232 0) scale(-1 1)" : undefined}
            className="fill-white font-mono text-[26px] font-bold"
          >
            {digit}
          </text>
        </g>

        {/* Finger tip labels (unmirrored text) */}
        {Object.entries(fingerBases).map(([name, f]) => {
          const lx = mirrored ? 220 - f.x : f.x;
          const ly = ext[name] ? f.tipY - 7 : (touchTarget === name ? touchPoints[name].y - 16 : f.curlY - 6);
          const code = name === "pinky" ? "6" : name === "ring" ? "7" : name === "middle" ? "8" : "9";
          const isTouched = touchTarget === name;
          return (
            <text
              key={`lbl-${name}`}
              x={lx}
              y={ly}
              textAnchor="middle"
              className={`font-mono text-[10px] font-bold ${isTouched ? "fill-amber-300" : "fill-slate-400"}`}
            >
              {isTouched ? `${f.name}=${code}` : f.name}
            </text>
          );
        })}
      </svg>
      <div className="mt-1.5 font-mono text-[11px] font-semibold text-amber-200">{poseText}</div>
    </div>
  );
}

function RuleOfThumbVisual() {
  const [digit, setDigit] = useState(7);
  const [twoHand, setTwoHand] = useState(false);

  return (
    <VisualCard
      badge="Interactive Hand Diagram · MM00"
      title="Arthur Benjamin's Rule of Thumb (0–9)"
      subtitle="Tap any digit 0–9 to see the exact hand pose — or switch to Two-Hand Demo to hold 76 silently."
      controls={
        <PillBtn active={twoHand} onClick={() => setTwoHand((v) => !v)}>
          <span className="inline-flex items-center gap-1">
            <Hand className="h-3 w-3" />
            {twoHand ? "Single Hand (0–9)" : "Two-Hand Demo (76)"}
          </span>
        </PillBtn>
      }
      caption={
        twoHand
          ? "Two-Hand Division Hold: Suppose 5,342 ÷ 7 → Left hand pins 7 (hundreds: thumb on ring finger), Right hand pins 6 (tens: thumb on pinky), while your mouth solves the ones digit (3 R1). You speak all at once: 'Seven hundred sixty-three, remainder one!'"
          : digit <= 5
            ? `Digits 0–5 require zero thumb pinches — just raise ${digit} finger${digit === 1 ? "" : "s"} quietly below waist or table level.`
            : `Digit ${digit}: pinch your thumb tip onto your ${digit === 6 ? "pinky (outer edge)" : digit === 7 ? "ring finger" : digit === 8 ? "middle finger" : "index finger (closest to thumb)"}. Notice 6 → 7 → 8 → 9 walks strictly pinky-to-index!`
      }
    >
      {twoHand ? (
        <div className="flex flex-wrap items-center justify-center gap-6">
          <SingleHandSvg digit={7} label="Left Hand · Hundreds (7)" mirrored />
          <div className="hidden sm:flex flex-col items-center gap-1 font-mono text-xs text-slate-400">
            <span className="text-2xl font-bold text-amber-300">76_</span>
            <span>+ solve ones (3 R1)</span>
            <span className="text-emerald-300 font-bold">→ 763 R1</span>
          </div>
          <SingleHandSvg digit={6} label="Right Hand · Tens (6)" />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <SingleHandSvg digit={digit} label={`Pose for Digit ${digit}`} />
          <div className="space-y-3 max-w-xs">
            <div className="grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setDigit(n)}
                  className={`h-10 rounded-xl border font-mono text-sm font-bold transition ${
                    digit === n
                      ? n >= 6
                        ? "border-amber-400 bg-amber-400/25 text-amber-200 shadow-sm"
                        : "border-violet-400 bg-violet-500/30 text-white shadow-sm"
                      : "border-white/15 bg-white/5 text-slate-300 hover:border-violet-400"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-xs space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase text-amber-300">
                Thumb-Pinch Memory Anchor (6–9)
              </div>
              <div className="grid grid-cols-2 gap-1 font-mono text-[11px] text-slate-200">
                <span className={digit === 6 ? "text-amber-300 font-bold" : ""}>6 → Pinky (P)</span>
                <span className={digit === 7 ? "text-amber-300 font-bold" : ""}>7 → Ring (R)</span>
                <span className={digit === 8 ? "text-amber-300 font-bold" : ""}>8 → Middle (M)</span>
                <span className={digit === 9 ? "text-amber-300 font-bold" : ""}>9 → Index (I)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 2. GIVE-AND-TAKE NUMBER LINE + NIKHILAM COMPLEMENTS (MM01)
// ============================================================================
function GiveTakeVisual() {
  const [mode, setMode] = useState("line"); // line | nikhilam
  const [step, setStep] = useState(2);

  return (
    <VisualCard
      badge="Visual Number Line · MM01"
      title={mode === "line" ? "Give-and-Take Subtraction: 632 − 487" : "Nikhilam Complements: Zero Borrowing"}
      subtitle={
        mode === "line"
          ? "See why jumping past 487 to a clean −500 and bouncing back +13 kills borrowing."
          : "Every digit subtracts straight down from 9 — only the last non-zero digit subtracts from 10."
      }
      controls={
        <>
          <PillBtn active={mode === "line"} onClick={() => setMode("line")}>Give &amp; Take</PillBtn>
          <PillBtn active={mode === "nikhilam"} onClick={() => setMode("nikhilam")}>Nikhilam (9s &amp; 10)</PillBtn>
        </>
      }
    >
      {mode === "line" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 0, label: "Start: 632" },
              { id: 1, label: "Step 1: −500" },
              { id: 2, label: "Step 2: +13 Refund" },
            ].map((s) => (
              <PillBtn key={s.id} active={step === s.id} onClick={() => setStep(s.id)}>
                {s.label}
              </PillBtn>
            ))}
          </div>
          <svg viewBox="0 0 560 155" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
            <line x1="40" y1="108" x2="520" y2="108" stroke="#475569" strokeWidth="3" />
            {/* Tick marks */}
            {[
              { x: 95, v: "132", c: step >= 1 ? "#a78bfa" : "#64748b" },
              { x: 185, v: "145", c: step >= 2 ? "#34d399" : "#64748b" },
              { x: 475, v: "632", c: "#fbbf24" },
            ].map((t) => (
              <g key={t.v}>
                <line x1={t.x} y1="98" x2={t.x} y2="118" stroke={t.c} strokeWidth="3" />
                <text x={t.x} y="138" textAnchor="middle" fill={t.c} className="font-mono text-sm font-bold">
                  {t.v}
                </text>
              </g>
            ))}
            {/* Step 1: Big sweep left −500 */}
            {step >= 1 && (
              <g>
                <path
                  d="M 475 96 Q 285 16 95 96"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="3.5"
                  markerEnd="url(#gtArrowV)"
                />
                <rect x="235" y="24" width="100" height="24" rx="8" fill="#4c1d95" stroke="#a78bfa" strokeWidth="1.5" />
                <text x="285" y="40" textAnchor="middle" fill="#ede9fe" className="font-mono text-xs font-bold">
                  Jump −500
                </text>
              </g>
            )}
            {/* Step 2: Refund +13 right */}
            {step >= 2 && (
              <g>
                <path
                  d="M 95 98 Q 140 60 185 98"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3.5"
                />
                <rect x="108" y="61" width="66" height="22" rx="7" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                <text x="141" y="76" textAnchor="middle" fill="#d1fae5" className="font-mono text-[11px] font-bold">
                  Refund +13
                </text>
                <circle cx="185" cy="108" r="7" fill="#34d399" />
              </g>
            )}
            <circle cx="475" cy="108" r="6" fill="#fbbf24" />
            <defs>
              <marker id="gtArrowV" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
              </marker>
            </defs>
          </svg>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4 space-y-2 text-center font-mono">
            <div className="text-[10px] uppercase tracking-wider text-violet-300">Standard: 1,000 − 556</div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {[{ top: "9", bot: "5", res: "4", hi: false }, { top: "9", bot: "5", res: "4", hi: false }, { top: "10", bot: "6", res: "4", hi: true }].map((col, i) => (
                <div key={i} className={`rounded-xl border p-2 ${col.hi ? "border-amber-400/60 bg-amber-500/15" : "border-violet-400/40 bg-violet-500/10"}`}>
                  <div className={`text-xs font-bold ${col.hi ? "text-amber-300" : "text-violet-300"}`}>{col.top}</div>
                  <div className="text-slate-300">− {col.bot}</div>
                  <div className="mt-1 border-t border-white/15 pt-1 text-xl font-bold text-emerald-300">{col.res}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-300">Read straight across → <strong className="text-emerald-300">444</strong></div>
          </div>

          <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4 space-y-2 text-center font-mono">
            <div className="text-[10px] uppercase tracking-wider text-amber-300">Trailing-Zero Trap: 1,000 − 340</div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {[{ top: "9", bot: "3", res: "6", mode: "norm" }, { top: "10", bot: "4", res: "6", mode: "last" }, { top: "copy", bot: "0", res: "0", mode: "skip" }].map((col, i) => (
                <div key={i} className={`rounded-xl border p-2 ${col.mode === "last" ? "border-amber-400/60 bg-amber-500/15" : col.mode === "skip" ? "border-slate-600 bg-slate-800/70" : "border-violet-400/40 bg-violet-500/10"}`}>
                  <div className={`text-xs font-bold ${col.mode === "last" ? "text-amber-300" : col.mode === "skip" ? "text-slate-400" : "text-violet-300"}`}>{col.top}</div>
                  <div className="text-slate-300">{col.mode === "skip" ? "keep" : `− ${col.bot}`}</div>
                  <div className="mt-1 border-t border-white/15 pt-1 text-xl font-bold text-emerald-300">{col.res}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-300">Last <em>non-zero</em> gets 10 → <strong className="text-emerald-300">660</strong></div>
          </div>
        </div>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 3. INTERACTIVE JAPANESE SOROBAN / FLASH ANZAN (MM01 — Directly upgrades screenshot!)
// ============================================================================
const ANZAN_SEQUENCE = [
  { label: "Start (0)", value: 0, delta: "Clear board", eyes: "Empty frame — all beads away from the center bar.", drop: "No words at all. Breath quiet, gaze soft." },
  { label: "1) Flash 24", value: 24, delta: "24", eyes: "Tens: 2 earth beads UP · Ones: 4 earth beads UP.", drop: "Don't say 'twenty-four'. Just see the bead shape." },
  { label: "2) +38 → 62", value: 62, delta: "+38", eyes: "+30 (use heaven 5, push 2 away → 6 tens) · +8 (+10−2 → 62).", drop: "Discard '24' and '38' immediately — only '62' survives." },
  { label: "3) +19 → 81", value: 81, delta: "+19", eyes: "Think +20, −1: push 2 earth beads up on tens, drop 1 on ones → 81.", drop: "Never narrate 'sixty-two plus nineteen equals eighty-one'." },
  { label: "4) −15 → 66", value: 66, delta: "−15", eyes: "−10 (drop 1 ten → 71) · −5 (trade −10 +5: 6 tens, gold 5 + 1 one → 66).", drop: "Stamp '66' still and hold for answer callout." },
];

function SorobanRod({ label, digit, x }) {
  const heavenActive = digit >= 5;
  const earthActive = digit % 5;

  return (
    <g>
      {/* Rod shaft */}
      <line x1={x} y1="26" x2={x} y2="210" stroke="#92400e" strokeWidth="4" />
      {/* Upper Heaven section (1 bead worth 5) */}
      <ellipse
        cx={x}
        cy={heavenActive ? 68 : 42}
        rx="28"
        ry="13"
        fill={heavenActive ? "#f59e0b" : "#334155"}
        stroke={heavenActive ? "#fef3c7" : "#64748b"}
        strokeWidth="2"
        className="transition-all duration-300"
      />
      <text
        x={x}
        y={heavenActive ? 72 : 46}
        textAnchor="middle"
        fill={heavenActive ? "#451a03" : "#cbd5e1"}
        className="font-mono text-[10px] font-bold pointer-events-none"
      >
        5
      </text>

      {/* Lower Earth section (4 beads worth 1 each) */}
      {[0, 1, 2, 3].map((idx) => {
        const isUp = idx < earthActive;
        const cy = isUp ? 105 + idx * 24 : 138 + idx * 24;
        return (
          <ellipse
            key={idx}
            cx={x}
            cy={cy}
            rx="28"
            ry="11"
            fill={isUp ? "#7c3aed" : "#1e293b"}
            stroke={isUp ? "#ddd6fe" : "#475569"}
            strokeWidth="2"
            className="transition-all duration-300"
          />
        );
      })}

      {/* Column readout */}
      <text x={x} y="232" textAnchor="middle" fill="#f8fafc" className="font-mono text-lg font-bold">
        {digit}
      </text>
      <text x={x} y="248" textAnchor="middle" fill="#94a3b8" className="font-mono text-[9px] uppercase tracking-wider">
        {label}
      </text>
    </g>
  );
}

function FlashAnzanSorobanVisual() {
  const [stepIdx, setStepIdx] = useState(1);
  const [sandboxVal, setSandboxVal] = useState(null);
  const [viewMode, setViewMode] = useState("soroban"); // soroban | screen

  const curVal = sandboxVal !== null ? sandboxVal : ANZAN_SEQUENCE[stepIdx].value;
  const clamped = Math.max(0, Math.min(999, curVal));
  const hundreds = Math.floor(clamped / 100);
  const tens = Math.floor((clamped % 100) / 10);
  const ones = clamped % 10;
  const curInfo = ANZAN_SEQUENCE[stepIdx];

  const nudge = (delta) => setSandboxVal((prev) => Math.max(0, Math.min(999, (prev ?? curVal) + delta)));

  return (
    <VisualCard
      badge="Interactive Japanese Soroban · MM01"
      title="Flash Anzan: See the Beads Move Instead of Hearing Words"
      subtitle="Step through 24 → +38 → +19 → −15, or tap +1/+5/+10 to feel how any digit 0–9 snaps onto the center bar."
      controls={
        <>
          <PillBtn active={viewMode === "soroban"} onClick={() => setViewMode("soroban")}>Soroban Beads</PillBtn>
          <PillBtn active={viewMode === "screen"} onClick={() => setViewMode("screen")}>Mental Screen</PillBtn>
        </>
      }
      caption={
        sandboxVal !== null
          ? `Sandbox mode: ${clamped} = (${hundreds}×100) + (${tens}×10) + ${ones}. Notice Heaven bead = 5 (gold), Earth beads = 1 each (violet). Once 6–9 snap visually, you read numbers like a single picture — no counting.`
          : `Step rule: ${curInfo.eyes}`
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {ANZAN_SEQUENCE.map((s, i) => (
            <PillBtn
              key={s.label}
              active={sandboxVal === null && stepIdx === i}
              onClick={() => {
                setSandboxVal(null);
                setStepIdx(i);
              }}
            >
              {s.label}
            </PillBtn>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] items-center">
          {viewMode === "soroban" ? (
            <svg viewBox="0 0 340 258" className="w-full max-w-md mx-auto rounded-xl border border-amber-500/30 bg-slate-950/90">
              {/* Outer wooden/brass frame */}
              <rect x="26" y="18" width="288" height="196" rx="12" fill="#0f172a" stroke="#b45309" strokeWidth="6" />
              {/* Center reckoning bar */}
              <rect x="26" y="84" width="288" height="10" fill="#d97706" />
              <text x="170" y="92" textAnchor="middle" fill="#451a03" className="font-mono text-[8px] font-bold tracking-widest">
                TOUCH BAR = COUNTED
              </text>
              <SorobanRod label="Hundreds" digit={hundreds} x={86} />
              <SorobanRod label="Tens" digit={tens} x={170} />
              <SorobanRod label="Ones" digit={ones} x={254} />
            </svg>
          ) : (
            <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-violet-400/40 bg-slate-950 p-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
                Internal Mental Screen (Silent Slate)
              </div>
              <div className="mt-2 font-mono text-7xl font-bold tracking-wider tabular-nums text-white drop-shadow-[0_0_24px_rgba(167,139,250,0.45)]">
                {String(clamped)}
              </div>
              {sandboxVal === null && stepIdx > 0 && (
                <div className="mt-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-0.5 font-mono text-xs font-bold text-amber-200">
                  Last Flash: {curInfo.delta}
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/30 p-3 space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">What Your Eyes Hold</div>
              <p className="text-xs leading-relaxed text-emerald-100">
                {sandboxVal !== null
                  ? `Hold the single picture of ${clamped} glowing against the center bar. Notice digits 6–9 light up the gold 5-bead plus 1–4 violet beads.`
                  : curInfo.eyes}
              </p>
            </div>
            <div className="rounded-xl border border-rose-400/30 bg-rose-950/25 p-3 space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase text-rose-300">What Your Inner Voice Drops</div>
              <p className="text-xs leading-relaxed text-rose-100">
                {sandboxVal !== null
                  ? "Don't count beads one by one — snap straight to the full pattern (e.g., 8 = gold 5 + 3 violet)."
                  : curInfo.drop}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {[1, 5, 10, -1, 25].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => nudge(d)}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-200 hover:border-amber-400 hover:text-amber-200"
                >
                  {d > 0 ? `+${d}` : d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setSandboxVal(0);
                  setStepIdx(0);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Zero
              </button>
            </div>
          </div>
        </div>
      </div>
    </VisualCard>
  );
}

// ============================================================================
// 4. PATTERN SHORTCUTS VISUAL PROOFS (MM02)
// ============================================================================
function ShortcutsVisual() {
  const [tab, setTab] = useState("diffsq"); // diffsq | x11 | dh
  const [diffStep, setDiffStep] = useState(1);

  return (
    <VisualCard
      badge="Geometric Visual Proofs · MM02"
      title="See WHY the Pattern Shortcuts Work"
      subtitle="Once you see the shapes move, you never have to memorize a brittle formula again."
      controls={
        <>
          <PillBtn active={tab === "diffsq"} onClick={() => setTab("diffsq")}>Diff of Squares</PillBtn>
          <PillBtn active={tab === "x11"} onClick={() => setTab("x11")}>×11 Slide</PillBtn>
          <PillBtn active={tab === "dh"} onClick={() => setTab("dh")}>Double &amp; Halve</PillBtn>
        </>
      }
    >
      {tab === "diffsq" && (
        <div className="space-y-3">
          <div className="flex gap-1.5">
            <PillBtn active={diffStep === 0} onClick={() => setDiffStep(0)}>1) 50 × 50 Square (2,500)</PillBtn>
            <PillBtn active={diffStep === 1} onClick={() => setDiffStep(1)}>2) Swing Strip → 47 × 53 (2,491)</PillBtn>
          </div>
          <svg viewBox="0 0 540 190" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
            {diffStep === 0 ? (
              <g transform="translate(150 20)">
                <rect x="0" y="0" width="140" height="122" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
                <text x="70" y="66" textAnchor="middle" fill="#ede9fe" className="font-mono text-xs font-bold">47 × 50</text>
                {/* Bottom strip of height 3 */}
                <rect x="0" y="122" width="122" height="22" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
                <text x="61" y="137" textAnchor="middle" fill="#fef3c7" className="font-mono text-[10px] font-bold">3 × 47</text>
                {/* Corner 3×3 */}
                <rect x="122" y="122" width="18" height="22" fill="#be123c" stroke="#fda4af" strokeWidth="2" />
                <text x="165" y="137" fill="#fda4af" className="font-mono text-xs font-bold">← 3×3 = 9 corner</text>
                <text x="70" y="-6" textAnchor="middle" fill="#cbd5e1" className="font-mono text-xs">50 wide</text>
                <text x="-10" y="74" textAnchor="end" fill="#cbd5e1" className="font-mono text-xs">50</text>
              </g>
            ) : (
              <g transform="translate(140 24)">
                <rect x="0" y="0" width="140" height="122" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
                <text x="70" y="65" textAnchor="middle" fill="#ede9fe" className="font-mono text-xs font-bold">47 × 50</text>
                {/* Swung strip on right side */}
                <rect x="140" y="0" width="22" height="122" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
                <text x="151" y="65" textAnchor="middle" fill="#fef3c7" className="font-mono text-[9px] font-bold" transform="rotate(-90 151 65)">47 × 3</text>
                {/* Missing 3×3 corner shown detached */}
                <rect x="184" y="100" width="22" height="22" fill="#be123c" stroke="#fda4af" strokeWidth="2" strokeDasharray="3 2" />
                <text x="214" y="115" fill="#fda4af" className="font-mono text-xs font-bold">Removed: 3² = 9</text>
                <text x="81" y="-8" textAnchor="middle" fill="#34d399" className="font-mono text-xs font-bold">53 wide (50 + 3)</text>
                <text x="-10" y="65" textAnchor="end" fill="#34d399" className="font-mono text-xs font-bold">47</text>
                <text x="81" y="148" textAnchor="middle" fill="#fbbf24" className="font-mono text-xs font-bold">
                  47 × 53 = 2,500 − 9 = 2,491
                </text>
              </g>
            )}
          </svg>
        </div>
      )}

      {tab === "x11" && (
        <div className="grid gap-4 sm:grid-cols-2 font-mono text-center">
          <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4 space-y-2">
            <div className="text-[10px] uppercase text-violet-300">2-Digit: 67 × 11 (Carry!)</div>
            <div className="text-lg tracking-[0.4em] text-slate-200">
              <div>6 7 <span className="text-slate-500">0</span></div>
              <div className="text-amber-300">+ <span className="text-slate-500">_</span> 6 7</div>
              <div className="border-t border-white/20 pt-1 text-2xl font-bold text-emerald-300">7 3 7</div>
            </div>
            <div className="text-[11px] text-slate-300">6+7 = 13 → write <strong>3</strong>, carry <strong>1</strong> left (6→7)</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4 space-y-2">
            <div className="text-[10px] uppercase text-amber-300">3-Digit: 478 × 11 (Double Carry!)</div>
            <div className="text-lg tracking-[0.35em] text-slate-200">
              <div>4 7 8 <span className="text-slate-500">0</span></div>
              <div className="text-amber-300">+ <span className="text-slate-500">_</span> 4 7 8</div>
              <div className="border-t border-white/20 pt-1 text-2xl font-bold text-emerald-300">5 2 5 8</div>
            </div>
            <div className="text-[11px] text-slate-300">4 | (4+7=11) | (7+8=15) | 8 → ripple carries left!</div>
          </div>
        </div>
      )}

      {tab === "dh" && (
        <svg viewBox="0 0 540 130" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
          <rect x="24" y="20" width="90" height="72" rx="6" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
          <line x1="24" y1="56" x2="114" y2="56" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
          <text x="69" y="110" textAnchor="middle" fill="#cbd5e1" className="font-mono text-xs font-bold">16 × 25 = 400</text>
          <text x="140" y="62" textAnchor="middle" fill="#fbbf24" className="font-mono text-xl">→</text>
          <rect x="166" y="38" width="145" height="38" rx="6" fill="#5b21b6" stroke="#c4b5fd" strokeWidth="2" />
          <text x="238" y="110" textAnchor="middle" fill="#cbd5e1" className="font-mono text-xs font-bold">8 × 50 = 400</text>
          <text x="336" y="62" textAnchor="middle" fill="#fbbf24" className="font-mono text-xl">→</text>
          <rect x="362" y="48" width="154" height="20" rx="5" fill="#065f46" stroke="#34d399" strokeWidth="2" />
          <text x="439" y="110" textAnchor="middle" fill="#34d399" className="font-mono text-xs font-bold">4 × 100 = 400</text>
        </svg>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 5. HANDLEY REFERENCE-NUMBER CIRCLES & CROSS-ARROWS (MM03)
// ============================================================================
function ReferenceCirclesVisual() {
  const cases = {
    below: { label: "Both Below (96 × 94)", base: 100, a: 96, b: 94, da: -4, db: -6, cross: 90, offProd: 24, ans: 9024, note: "(−4) × (−6) = +24 (same signs ADD!)" },
    above: { label: "Both Above (104 × 107)", base: 100, a: 104, b: 107, da: 4, db: 7, cross: 111, offProd: 28, ans: 11128, note: "(+4) × (+7) = +28 (same signs ADD!)" },
    mixed: { label: "Mixed Signs (104 × 97)", base: 100, a: 104, b: 97, da: 4, db: -3, cross: 101, offProd: -12, ans: 10088, note: "(+4) × (−3) = −12 (mixed signs SUBTRACT!)" },
  };
  const [key, setKey] = useState("mixed");
  const c = cases[key];
  const fmtSigned = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);

  return (
    <VisualCard
      badge="Handley Circles & Cross-Arrows · MM03"
      title={`Reference Base [100]: ${c.a} × ${c.b} = ${c.ans.toLocaleString("en-US")}`}
      subtitle="Both diagonal cross-adds ALWAYS give the exact same number. Watch how the circled offsets multiply."
      controls={
        <>
          <PillBtn active={key === "below"} onClick={() => setKey("below")}>96 × 94</PillBtn>
          <PillBtn active={key === "above"} onClick={() => setKey("above")}>104 × 107</PillBtn>
          <PillBtn active={key === "mixed"} onClick={() => setKey("mixed")}>104 × 97</PillBtn>
        </>
      }
      caption={c.note}
    >
      <svg viewBox="0 0 540 190" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
        {/* Base badge */}
        <rect x="26" y="72" width="66" height="36" rx="10" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
        <text x="59" y="95" textAnchor="middle" fill="#e0e7ff" className="font-mono text-sm font-bold">[{c.base}]</text>

        {/* Numbers */}
        <text x="160" y="72" textAnchor="middle" fill="#ffffff" className="font-mono text-3xl font-bold">{c.a}</text>
        <text x="160" y="128" textAnchor="middle" fill="#ffffff" className="font-mono text-3xl font-bold">{c.b}</text>

        {/* Offset Circles */}
        <circle cx="255" cy="62" r="24" fill={c.da >= 0 ? "#065f46" : "#7c2d12"} stroke={c.da >= 0 ? "#34d399" : "#fb923c"} strokeWidth="2.5" />
        <text x="255" y="68" textAnchor="middle" fill="#ffffff" className="font-mono text-base font-bold">{fmtSigned(c.da)}</text>
        <circle cx="255" cy="118" r="24" fill={c.db >= 0 ? "#065f46" : "#7c2d12"} stroke={c.db >= 0 ? "#34d399" : "#fb923c"} strokeWidth="2.5" />
        <text x="255" y="124" textAnchor="middle" fill="#ffffff" className="font-mono text-base font-bold">{fmtSigned(c.db)}</text>

        {/* Cross-add diagonal arrows */}
        <line x1="186" y1="68" x2="232" y2="112" stroke="#a78bfa" strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="186" y1="114" x2="232" y2="70" stroke="#a78bfa" strokeWidth="2.2" strokeDasharray="4 3" />

        {/* Result pipeline on right */}
        <rect x="318" y="34" width="196" height="44" rx="10" fill="#4c1d95" stroke="#a78bfa" strokeWidth="1.8" />
        <text x="416" y="52" textAnchor="middle" fill="#ddd6fe" className="font-mono text-[10px]">
          Cross-add: {c.a} {fmtSigned(c.db)} = {c.cross}
        </text>
        <text x="416" y="70" textAnchor="middle" fill="#ffffff" className="font-mono text-sm font-bold">
          × 100 → {(c.cross * 100).toLocaleString("en-US")}
        </text>

        <rect x="318" y="88" width="196" height="36" rx="10" fill={c.offProd >= 0 ? "#064e3b" : "#881337"} stroke={c.offProd >= 0 ? "#34d399" : "#fb7185"} strokeWidth="1.8" />
        <text x="416" y="111" textAnchor="middle" fill="#ffffff" className="font-mono text-xs font-bold">
          Offsets: ({fmtSigned(c.da)}) × ({fmtSigned(c.db)}) = {fmtSigned(c.offProd)}
        </text>

        <rect x="318" y="136" width="196" height="36" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
        <text x="416" y="159" textAnchor="middle" fill="#fde68a" className="font-mono text-base font-bold">
          = {c.ans.toLocaleString("en-US")}
        </text>
      </svg>
    </VisualCard>
  );
}

// ============================================================================
// 6. 2-DIGIT SQUARING AREA + CYCLIC SEVENTHS 142857 WHEEL (MM04)
// ============================================================================
function SquareAndSeventhsVisual() {
  const [tab, setTab] = useState("sevenths"); // sevenths | square
  const [num, setNum] = useState(3);
  const wheel = [1, 4, 2, 8, 5, 7];
  const startDigitMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8 };
  const startDigit = startDigitMap[num];
  const startIdx = wheel.indexOf(startDigit);
  const rotated = [...wheel.slice(startIdx), ...wheel.slice(0, startIdx)];

  return (
    <VisualCard
      badge="Interactive Visual · MM04"
      title={tab === "sevenths" ? "The Cyclic 142857 Sevenths Wheel" : "Squaring 46² Visually: (50 × 42) + 4²"}
      subtitle={
        tab === "sevenths"
          ? "Tap 1/7 through 6/7 — the exact same 6 digits simply start at a different spoke!"
          : "Move a 4-wide strip from the bottom to the right side; a 4×4 corner remains to be added."
      }
      controls={
        <>
          <PillBtn active={tab === "sevenths"} onClick={() => setTab("sevenths")}>1/7–6/7 Wheel</PillBtn>
          <PillBtn active={tab === "square"} onClick={() => setTab("square")}>46² Area Proof</PillBtn>
        </>
      }
      caption={
        tab === "sevenths"
          ? `Instant mental lookup: ${num} × 14 = ${num * 14} → jump straight to "${startDigit}" on the 1-4-2-8-5-7 circle and read clockwise: .${rotated.join("")}…`
          : "Notice the difference from Difference of Squares: here we ADD d² (4² = 16) because the 4×4 corner stays part of the original 46×46 square."
      }
    >
      {tab === "sevenths" ? (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <svg viewBox="0 0 240 240" className="w-full max-w-[220px]">
            <circle cx="120" cy="120" r="82" fill="none" stroke="#475569" strokeWidth="3" strokeDasharray="6 4" />
            {wheel.map((d, i) => {
              const angle = (-90 + i * 60) * (Math.PI / 180);
              const x = 120 + 82 * Math.cos(angle);
              const y = 120 + 82 * Math.sin(angle);
              const isStart = d === startDigit;
              return (
                <g key={d}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isStart ? 24 : 19}
                    fill={isStart ? "#d97706" : "#312e81"}
                    stroke={isStart ? "#fef3c7" : "#818cf8"}
                    strokeWidth={isStart ? 3 : 1.8}
                  />
                  <text x={x} y={y + 6} textAnchor="middle" fill="#fff" className="font-mono text-base font-bold">
                    {d}
                  </text>
                </g>
              );
            })}
            <text x="120" y="114" textAnchor="middle" fill="#fde68a" className="font-mono text-xs font-bold">
              {num}/7 =
            </text>
            <text x="120" y="134" textAnchor="middle" fill="#34d399" className="font-mono text-sm font-bold">
              .{rotated.join("")}…
            </text>
          </svg>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNum(n)}
                className={`rounded-xl border px-4 py-2.5 font-mono text-sm font-bold transition ${
                  num === n
                    ? "border-amber-400 bg-amber-400/20 text-amber-200"
                    : "border-white/15 bg-white/5 text-slate-300 hover:border-violet-400"
                }`}
              >
                {n}/7
              </button>
            ))}
          </div>
        </div>
      ) : (
        <svg viewBox="0 0 540 165" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
          <g transform="translate(55 20)">
            <rect x="0" y="0" width="96" height="96" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
            <rect x="0" y="96" width="96" height="22" fill="#065f46" stroke="#34d399" strokeWidth="2" />
            <rect x="96" y="0" width="22" height="96" fill="#065f46" stroke="#34d399" strokeWidth="1.5" opacity="0.55" />
            <rect x="96" y="96" width="22" height="22" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
            <text x="48" y="52" textAnchor="middle" fill="#fff" className="font-mono text-xs font-bold">42 × 42</text>
            <text x="48" y="111" textAnchor="middle" fill="#d1fae5" className="font-mono text-[9px] font-bold">4 × 42</text>
            <text x="107" y="111" textAnchor="middle" fill="#fef3c7" className="font-mono text-[9px] font-bold">4²</text>
          </g>
          <text x="220" y="84" textAnchor="middle" fill="#fbbf24" className="font-mono text-2xl font-bold">=</text>
          <g transform="translate(260 22)">
            <rect x="0" y="0" width="160" height="92" rx="6" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2" />
            <text x="80" y="42" textAnchor="middle" fill="#fff" className="font-mono text-sm font-bold">50 × 42</text>
            <text x="80" y="62" textAnchor="middle" fill="#ddd6fe" className="font-mono text-xs">= 2,100</text>
            <rect x="174" y="46" width="54" height="46" rx="6" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
            <text x="201" y="66" textAnchor="middle" fill="#fef3c7" className="font-mono text-xs font-bold">+ 4²</text>
            <text x="201" y="82" textAnchor="middle" fill="#fef3c7" className="font-mono text-[10px]">(+16)</text>
            <text x="114" y="122" textAnchor="middle" fill="#34d399" className="font-mono text-sm font-bold">
              2,100 + 16 = 2,116
            </text>
          </g>
        </svg>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 7. 4-GATE DEFENSIVE AUDIT PIPELINE (MM05)
// ============================================================================
function DefensiveGatesVisual() {
  const cases = {
    mod9: {
      expr: "91 × 18 = 1,538",
      gates: [
        { name: "1. Magnitude", ok: true, detail: "90×20 ≈ 1,800 (close)" },
        { name: "2. Last Digit", ok: true, detail: "1×8 = 8 (matches)" },
        { name: "3. Mod-9", ok: false, detail: "root 8 ≠ 9 (BUSTED!)" },
        { name: "4. Mod-11", ok: false, detail: "already caught" },
      ],
      truth: "True answer: 1,638 (root 9).",
    },
    swap11: {
      expr: "47 × 36 = 1,962",
      gates: [
        { name: "1. Magnitude", ok: true, detail: "50×36 ≈ 1,800 (close)" },
        { name: "2. Last Digit", ok: true, detail: "7×6 = 42 → 2" },
        { name: "3. Mod-9", ok: true, detail: "1+9+6+2 = 18 → 9!" },
        { name: "4. Mod-11", ok: false, detail: "4 ≠ 9 (SWAPPED!)" },
      ],
      truth: "Swapped digits fool Mod-9! Casting Out 11s catches 1,962 → true answer 1,692.",
    },
    mag: {
      expr: "47 × 36 = 2,592",
      gates: [
        { name: "1. Magnitude", ok: false, detail: "~1,800 vs 2,592!" },
        { name: "2. Last Digit", ok: true, detail: "ends in 2 (fooled)" },
        { name: "3. Mod-9", ok: true, detail: "root 9 (fooled)" },
        { name: "4. Mod-11", ok: false, detail: "diff 900 mod 11" },
      ],
      truth: "Inflating by +900 preserves BOTH last digit and Mod-9 — Magnitude stops it cold!",
    },
  };
  const [key, setKey] = useState("swap11");
  const cur = cases[key];

  return (
    <VisualCard
      badge="4-Gate Audit Pipeline · MM05"
      title={`Auditing: ${cur.expr}`}
      subtitle="See which gate catches each sneaky error type — including why Mod-9 alone misses swapped digits."
      controls={
        <>
          <PillBtn active={key === "mod9"} onClick={() => setKey("mod9")}>Mod-9 Trap</PillBtn>
          <PillBtn active={key === "swap11"} onClick={() => setKey("swap11")}>Swap Trap (11s)</PillBtn>
          <PillBtn active={key === "mag"} onClick={() => setKey("mag")}>Magnitude Trap</PillBtn>
        </>
      }
      caption={cur.truth}
    >
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {cur.gates.map((g) => (
          <div
            key={g.name}
            className={`rounded-xl border p-3.5 text-center space-y-1 ${
              g.ok
                ? "border-emerald-400/45 bg-emerald-950/35"
                : "border-rose-400/70 bg-rose-950/45 shadow-[0_0_16px_rgba(244,63,94,0.2)]"
            }`}
          >
            <div className={`font-mono text-[10px] font-bold uppercase ${g.ok ? "text-emerald-300" : "text-rose-300"}`}>
              {g.ok ? "PASS ✓" : "STOP ✗"}
            </div>
            <div className="text-xs font-bold text-white">{g.name}</div>
            <div className="font-mono text-[11px] text-slate-200">{g.detail}</div>
          </div>
        ))}
      </div>
    </VisualCard>
  );
}

// ============================================================================
// 8. DOOMSDAY 12-MONTH ANCHOR WHEEL & 12-YEAR LADDER (MM06)
// ============================================================================
const DOOMSDAY_MONTHS = [
  { m: "Jan", c: "1/3", l: "1/4", fam: "winter", tip: "3 yrs Jan 3; leap yr Jan 4" },
  { m: "Feb", c: "2/28", l: "2/29", fam: "winter", tip: "Last day of Feb" },
  { m: "Mar", c: "3/14", l: "3/14", fam: "winter", tip: "Pi Day (3.14)" },
  { m: "Apr", c: "4/4", l: "4/4", fam: "even", tip: "Even pair 4/4" },
  { m: "May", c: "5/9", l: "5/9", fam: "odd", tip: "Working 9-to-5" },
  { m: "Jun", c: "6/6", l: "6/6", fam: "even", tip: "Even pair 6/6" },
  { m: "Jul", c: "7/11", l: "7/11", fam: "odd", tip: "at 7-Eleven" },
  { m: "Aug", c: "8/8", l: "8/8", fam: "even", tip: "Even pair 8/8" },
  { m: "Sep", c: "9/5", l: "9/5", fam: "odd", tip: "Working 9-to-5" },
  { m: "Oct", c: "10/10", l: "10/10", fam: "even", tip: "Even pair 10/10" },
  { m: "Nov", c: "11/7", l: "11/7", fam: "odd", tip: "at 7-Eleven" },
  { m: "Dec", c: "12/12", l: "12/12", fam: "even", tip: "Even pair 12/12" },
];

function DoomsdayWheelVisual() {
  const [tab, setTab] = useState("wheel"); // wheel | ladder
  const [leap, setLeap] = useState(false);
  const [selIdx, setSelIdx] = useState(0);
  const sel = DOOMSDAY_MONTHS[selIdx];

  const famColor = (fam) =>
    fam === "even"
      ? { fill: "#4c1d95", stroke: "#a78bfa" }
      : fam === "odd"
        ? { fill: "#92400e", stroke: "#fbbf24" }
        : { fill: "#065f46", stroke: "#34d399" };

  return (
    <VisualCard
      badge="Interactive Calendar Compass · MM06"
      title={tab === "wheel" ? "12-Month Doomsday Anchor Dial" : "The 12-Year Dozen Stepping Ladder"}
      subtitle={
        tab === "wheel"
          ? "Tap any month or toggle Leap Year to see Jan 3 → Jan 4 and Feb 28 → Feb 29 shift."
          : "Every 12 years simply advances a year's Doomsday by +1 weekday!"
      }
      controls={
        <>
          <PillBtn active={tab === "wheel"} onClick={() => setTab("wheel")}>Month Wheel</PillBtn>
          <PillBtn active={tab === "ladder"} onClick={() => setTab("ladder")}>12-Yr Ladder</PillBtn>
          {tab === "wheel" && (
            <PillBtn active={leap} onClick={() => setLeap((v) => !v)}>
              {leap ? "Leap Year ON" : "Common Year"}
            </PillBtn>
          )}
        </>
      }
    >
      {tab === "wheel" ? (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
          <svg viewBox="0 0 280 280" className="w-full max-w-[260px]">
            <circle cx="140" cy="140" r="102" fill="none" stroke="#334155" strokeWidth="2.5" />
            {DOOMSDAY_MONTHS.map((item, i) => {
              const angle = (-90 + i * 30) * (Math.PI / 180);
              const x = 140 + 102 * Math.cos(angle);
              const y = 140 + 102 * Math.sin(angle);
              const fc = famColor(item.fam);
              const isSel = i === selIdx;
              const isLeapShifted = leap && (i === 0 || i === 1);
              return (
                <g key={item.m} onClick={() => setSelIdx(i)} className="cursor-pointer">
                  <circle
                    cx={x}
                    cy={y}
                    r={isSel ? 26 : 21}
                    fill={isLeapShifted ? "#be123c" : fc.fill}
                    stroke={isSel ? "#fde68a" : isLeapShifted ? "#fda4af" : fc.stroke}
                    strokeWidth={isSel ? 3 : 1.6}
                  />
                  <text x={x} y={y - 2} textAnchor="middle" fill="#fff" className="font-mono text-[9px] font-bold">
                    {item.m}
                  </text>
                  <text x={x} y={y + 10} textAnchor="middle" fill="#fef3c7" className="font-mono text-[9px] font-bold">
                    {leap ? item.l : item.c}
                  </text>
                </g>
              );
            })}
            <text x="140" y="132" textAnchor="middle" fill="#fde68a" className="font-mono text-sm font-bold">
              {sel.m}: {leap ? sel.l : sel.c}
            </text>
            <text x="140" y="150" textAnchor="middle" fill="#cbd5e1" className="font-mono text-[10px]">
              {sel.tip}
            </text>
          </svg>
          <div className="space-y-2 text-xs max-w-xs">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-violet-700 border border-violet-300" />
              <span><strong>Violet (Even):</strong> 4/4, 6/6, 8/8, 10/10, 12/12</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-amber-700 border border-amber-300" />
              <span><strong>Amber (9-to-5 at 7-11):</strong> 5/9, 9/5, 7/11, 11/7</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-emerald-700 border border-emerald-300" />
              <span><strong>Green (Winter/Pi):</strong> 1/3(4*), 2/28(29*), 3/14</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 font-mono text-center">
            {[
              { yy: "'00", add: "+0" },
              { yy: "'12", add: "+1" },
              { yy: "'24", add: "+2" },
              { yy: "'36", add: "+3" },
              { yy: "'48", add: "+4" },
              { yy: "'60", add: "+5" },
              { yy: "'72", add: "+6" },
              { yy: "'84", add: "+0" },
              { yy: "'96", add: "+1" },
            ].map((step) => (
              <div key={step.yy} className="rounded-xl border border-violet-400/35 bg-violet-950/40 p-2.5">
                <div className="text-xs font-bold text-white">{step.yy}</div>
                <div className="mt-0.5 text-sm font-bold text-amber-300">{step.add}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-300 text-center">
            Example: <strong>2026</strong> = 2024 (+2) + 2 yrs + 0 leap days + Tue(2) = <strong>6 (Saturday)</strong>!
          </p>
        </div>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 9. MATHEMAGIC VISUALS: CUBE SWAP ARC, x5² MIDPOINT BAR, BASE-34 GRID (MM07)
// ============================================================================
const BASE_34 = [
  [8, 11, 14, 1],
  [13, 2, 7, 12],
  [3, 16, 9, 6],
  [10, 5, 4, 15],
];

const MAGIC_HIGHLIGHTS = {
  rows: { label: "Row 1", cells: [[0, 0], [0, 1], [0, 2], [0, 3]] },
  cols: { label: "Col 3", cells: [[0, 2], [1, 2], [2, 2], [3, 2]] },
  diag: { label: "Diagonal", cells: [[0, 0], [1, 1], [2, 2], [3, 3]] },
  quad: { label: "TL 2×2", cells: [[0, 0], [0, 1], [1, 0], [1, 1]] },
  center: { label: "Center 2×2", cells: [[1, 1], [1, 2], [2, 1], [2, 2]] },
  corners: { label: "4 Corners", cells: [[0, 0], [0, 3], [3, 0], [3, 3]] },
};

function MathemagicVisual() {
  const [tab, setTab] = useState("magic"); // cube | sqrt | magic
  const [mgKey, setMgKey] = useState("quad");
  const activeCells = new Set(MAGIC_HIGHLIGHTS[mgKey].cells.map(([r, c]) => `${r}-${c}`));

  return (
    <VisualCard
      badge="Stage-Feat Visuals · MM07"
      title={
        tab === "cube"
          ? "Cube-Root Last-Digit Swap Map (Only 2↔8 & 3↔7!)"
          : tab === "sqrt"
            ? "Exact Square-Root Midpoint Bracket: √7,569"
            : "Base-34 Pan-Magic Square: Every Group Holds ONE Gold Cell"
      }
      controls={
        <>
          <PillBtn active={tab === "cube"} onClick={() => setTab("cube")}>Cube Swap</PillBtn>
          <PillBtn active={tab === "sqrt"} onClick={() => setTab("sqrt")}>√ Midpoint</PillBtn>
          <PillBtn active={tab === "magic"} onClick={() => setTab("magic")}>Base-34 Grid</PillBtn>
        </>
      }
    >
      {tab === "cube" && (
        <svg viewBox="0 0 540 135" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
            const x = 42 + d * 50;
            const isSwap = [2, 3, 7, 8].includes(d);
            const target = d === 2 ? 8 : d === 8 ? 2 : d === 3 ? 7 : d === 7 ? 3 : d;
            return (
              <g key={d}>
                <circle cx={x} cy="40" r="16" fill={isSwap ? "#b45309" : "#065f46"} stroke={isSwap ? "#fbbf24" : "#34d399"} strokeWidth="2" />
                <text x={x} y="45" textAnchor="middle" fill="#fff" className="font-mono text-sm font-bold">{d}</text>
                <text x={x} y="106" textAnchor="middle" fill={isSwap ? "#fde68a" : "#6ee7b7"} className="font-mono text-sm font-bold">{target}</text>
                {!isSwap && <line x1={x} y1="58" x2={x} y2="88" stroke="#34d399" strokeWidth="2" />}
              </g>
            );
          })}
          {/* Crossing arcs for 2<->8 and 3<->7 */}
          <path d="M 142 56 Q 292 122 442 56" fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 3" />
          <path d="M 192 56 Q 292 98 392 56" fill="none" stroke="#f97316" strokeWidth="2.5" />
          <text x="292" y="128" textAnchor="middle" fill="#fde68a" className="font-mono text-[10px] font-bold">
            Both swapped pairs sum to 10 (2+8 = 10 · 3+7 = 10)
          </text>
        </svg>
      )}

      {tab === "sqrt" && (
        <svg viewBox="0 0 540 135" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
          <line x1="55" y1="74" x2="485" y2="74" stroke="#475569" strokeWidth="4" />
          {[
            { x: 65, lbl: "80²", val: "6,400", col: "#94a3b8" },
            { x: 270, lbl: "85² MIDPOINT", val: "7,225", col: "#fbbf24" },
            { x: 475, lbl: "90²", val: "8,100", col: "#94a3b8" },
          ].map((t) => (
            <g key={t.lbl}>
              <line x1={t.x} y1="60" x2={t.x} y2="88" stroke={t.col} strokeWidth="3" />
              <text x={t.x} y="50" textAnchor="middle" fill={t.col} className="font-mono text-[10px] font-bold">{t.lbl}</text>
              <text x={t.x} y="108" textAnchor="middle" fill={t.col} className="font-mono text-xs font-bold">{t.val}</text>
            </g>
          ))}
          {/* Highlighted pin for 7,569 */}
          <circle cx="350" cy="74" r="9" fill="#34d399" stroke="#ecfdf5" strokeWidth="2" />
          <text x="350" y="28" textAnchor="middle" fill="#6ee7b7" className="font-mono text-xs font-bold">
            7,569 &gt; 7,225 → pick 87!
          </text>
          <line x1="350" y1="34" x2="350" y2="62" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      )}

      {tab === "magic" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(MAGIC_HIGHLIGHTS).map(([k, v]) => (
              <PillBtn key={k} active={mgKey === k} onClick={() => setMgKey(k)}>
                {v.label}
              </PillBtn>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-[auto_1fr] items-center justify-center">
            <div className="grid grid-cols-4 gap-1.5 mx-auto">
              {BASE_34.map((row, r) =>
                row.map((val, c) => {
                  const isGold = val >= 13;
                  const isHi = activeCells.has(`${r}-${c}`);
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-base font-bold transition ${
                        isHi
                          ? isGold
                            ? "border-amber-300 bg-amber-500/85 text-slate-950 scale-105 shadow-md"
                            : "border-emerald-300 bg-emerald-600/80 text-white scale-105 shadow-md"
                          : isGold
                            ? "border-amber-500/35 bg-amber-950/35 text-amber-300 opacity-65"
                            : "border-white/10 bg-slate-900/70 text-slate-400 opacity-65"
                      }`}
                    >
                      {val}
                    </div>
                  );
                })
              )}
            </div>
            <div className="space-y-2 text-xs text-slate-200 max-w-xs">
              <div className="font-mono text-sm font-bold text-emerald-300">
                {MAGIC_HIGHLIGHTS[mgKey].label} sum = 34 (exactly ONE gold cell!)
              </div>
              <p className="leading-relaxed text-slate-300">
                Because <strong>13, 14, 15, and 16</strong> sit at one-per-row, one-per-column, and one-per-quadrant, adding your remainder <strong>r</strong> ONLY to those four gold cells boosts every single group simultaneously!
              </p>
            </div>
          </div>
        </div>
      )}
    </VisualCard>
  );
}

// ============================================================================
// 10. PHONOLOGICAL COLLISION VS. PAO PARALLEL LANES (MM08)
// ============================================================================
function PaoChannelVisual() {
  const [mode, setMode] = useState("pao"); // crash | pao | carry

  return (
    <VisualCard
      badge="Dual-Channel Cognitive Map · MM08"
      title={
        mode === "crash"
          ? "Verbal Rehearsal: Why Your Brain Drops 98,400"
          : mode === "pao"
            ? "PAO Spatial Offloading: 314² in Parallel Lanes"
            : "Hard Carry Case: 467² = 217,000 + 1,089 = 218,089"
      }
      controls={
        <>
          <PillBtn active={mode === "crash"} onClick={() => setMode("crash")}>Verbal Crash</PillBtn>
          <PillBtn active={mode === "pao"} onClick={() => setMode("pao")}>PAO Lanes (314²)</PillBtn>
          <PillBtn active={mode === "carry"} onClick={() => setMode("carry")}>Hard Carry (467²)</PillBtn>
        </>
      }
    >
      {mode === "crash" ? (
        <svg viewBox="0 0 540 120" className="w-full rounded-xl border border-rose-500/40 bg-slate-900/70">
          <rect x="28" y="34" width="484" height="52" rx="12" fill="#4c0519" stroke="#fb7185" strokeWidth="2" />
          <text x="118" y="65" textAnchor="middle" fill="#fecdd3" className="font-mono text-xs font-bold">
            &quot;98,400… 98,400…&quot;
          </text>
          <text x="270" y="66" textAnchor="middle" fill="#fb7185" className="font-mono text-xl font-bold">💥</text>
          <text x="412" y="65" textAnchor="middle" fill="#fecdd3" className="font-mono text-xs font-bold">
            &quot;14 × 14 = 196…&quot;
          </text>
          <text x="270" y="106" textAnchor="middle" fill="#fda4af" className="font-mono text-[11px]">
            Both compete for the SAME verbal loop → total wipeout
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 540 148" className="w-full rounded-xl border border-white/10 bg-slate-900/70">
          {/* Top Lane: Visuospatial PAO */}
          <rect x="24" y="16" width="320" height="48" rx="10" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
          <text x="38" y="34" fill="#ddd6fe" className="font-mono text-[9px] font-bold uppercase">
            Visuospatial Lane (Silent Picture)
          </text>
          <text x="38" y="54" fill="#fde68a" className="font-mono text-sm font-bold">
            {mode === "carry" ? "PARK: '217' (PAO scene, quiet)" : "PARK: '984' (PAO scene, quiet)"}
          </text>

          {/* Bottom Lane: Arithmetic */}
          <rect x="24" y="78" width="320" height="48" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="38" y="96" fill="#a7f3d0" className="font-mono text-[9px] font-bold uppercase">
            Arithmetic Lane (Uninterrupted)
          </text>
          <text x="38" y="116" fill="#ffffff" className="font-mono text-sm font-bold">
            {mode === "carry" ? "33² = 1,089  (carry +1 left!)" : "14² = 196  (no carry)"}
          </text>

          {/* Merge Arrows */}
          <line x1="344" y1="40" x2="386" y2="66" stroke="#a78bfa" strokeWidth="2.5" />
          <line x1="344" y1="102" x2="386" y2="76" stroke="#34d399" strokeWidth="2.5" />

          {/* Output box */}
          <rect x="388" y="42" width="128" height="58" rx="12" fill="#1e293b" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="452" y="64" textAnchor="middle" fill="#cbd5e1" className="font-mono text-[9px] uppercase">
            {mode === "carry" ? "Bump 217→218" : "Fuse Cleanly"}
          </text>
          <text x="452" y="86" textAnchor="middle" fill="#fde68a" className="font-mono text-lg font-bold">
            {mode === "carry" ? "218,089" : "98,596"}
          </text>
        </svg>
      )}
    </VisualCard>
  );
}

const DIAGRAM_MAP = {
  "rule-of-thumb-hand": RuleOfThumbVisual,
  "give-take-visual": GiveTakeVisual,
  "flash-anzan-soroban": FlashAnzanSorobanVisual,
  "shortcuts-visual": ShortcutsVisual,
  "reference-circles-visual": ReferenceCirclesVisual,
  "square-and-sevenths-visual": SquareAndSeventhsVisual,
  "defensive-gates-visual": DefensiveGatesVisual,
  "doomsday-wheel-visual": DoomsdayWheelVisual,
  "mathemagic-visual": MathemagicVisual,
  "pao-channel-visual": PaoChannelVisual,
};

export default function MathVisualDiagram({ visualId }) {
  const Comp = DIAGRAM_MAP[visualId];
  if (!Comp) return null;
  return <Comp />;
}
