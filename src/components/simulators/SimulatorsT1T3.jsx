"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";

// ============================================================================
// M01: THE ZEROED SEISMOGRAPH & FOUR-LENS DIAL
// ============================================================================
const LENS_DATA = [
  {
    id: 1,
    name: "Lens one: broken",
    tag: "A verdict",
    color:
      "text-rose-800 border-rose-200 bg-rose-50 dark:text-rose-200 dark:border-rose-800 dark:bg-rose-950/60",
    output: '"Stonewalling. Defensive. Typical of that team."',
    audit:
      "A moral verdict on the person. It ends the inquiry, and every later act gets filed as proof.",
  },
  {
    id: 2,
    name: "Lens two: different",
    tag: "Your own standard",
    color:
      "text-amber-800 border-amber-200 bg-amber-50 dark:text-amber-200 dark:border-amber-800 dark:bg-amber-950/60",
    output: '"They handle blame more defensively than I would."',
    audit:
      "Cools the heat, but keeps you as the hidden standard the other person is measured against.",
  },
  {
    id: 3,
    name: "Lens three: facts",
    tag: "Camera terms",
    color:
      "text-blue-800 border-blue-200 bg-blue-50 dark:text-blue-200 dark:border-blue-800 dark:bg-blue-950/60",
    output:
      'Asked when the data would arrive, they said "That\'s not really on our side," pushed their chair back and did not speak for the rest of the item.',
    audit:
      "Only what a camera and a microphone could verify. This is the lens your log is written in.",
  },
  {
    id: 4,
    name: "Lens four: reasons",
    tag: "More than one reason",
    color:
      "text-teal-800 border-teal-200 bg-teal-50 dark:text-teal-200 dark:border-teal-800 dark:bg-teal-950/60",
    output:
      "They were told not to commit to dates. Or they are avoiding blame for a slip. Or a dependency on another team really did move.",
    audit:
      "Hold two or three explanations at once until something you observe, or a calm question, rules one out.",
  },
];

export function M01Simulator({ view = "both" }) {
  const showZero = view !== "lenses";
  const showLenses = view !== "zero";
  const [arousal, setArousal] = useState(18);
  const [activeLens, setActiveLens] = useState(3);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [tick, setTick] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setVisible(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    let rafId;
    let last = performance.now();
    const step = (now) => {
      if (now - last >= 75) {
        last = now;
        setTick((t) => (t + 1) % 360);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing, visible]);

  const snr = Math.max(5, Math.round(100 - arousal * 0.88));
  const lens = LENS_DATA[activeLens - 1];

  const wavePath = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60) * 300;
      const subjectSignal =
        i > 24 && i < 36 ? Math.sin(((i - 24) / 12) * Math.PI) * 22 : 0;
      const noiseAmp = (arousal / 100) * 28;
      const noise =
        Math.sin(i * 1.7 + tick * 0.45) * noiseAmp +
        Math.cos(i * 3.1 - tick * 0.7) * (noiseAmp * 0.55);
      const y = 50 - subjectSignal + noise;
      pts.push(
        `${i === 0 ? "M" : "L"}${x.toFixed(1)},${Math.max(6, Math.min(94, y)).toFixed(1)}`
      );
    }
    return pts.join(" ");
  }, [arousal, tick]);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Interactive Lab
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {view === "zero"
              ? "Zero Yourself Before You Read"
              : view === "lenses"
              ? "The Four Lenses Dial"
              : "Zero Yourself, Then Use the Lenses"}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          {showZero && (<>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {playing ? "Pause Trace" : "Play Trace"}
          </button>
          <div
            className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold tabular-nums ${
              snr >= 75
                ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                : snr >= 45
                ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
            }`}
          >
            Reading clarity: {snr}%
          </div>
          </>)}
        </div>
      </div>

      <div className={`grid gap-5 ${showZero && showLenses ? "md:grid-cols-2" : ""}`}>
        {/* Seismograph */}
        {showZero && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-slate-500">YOUR OWN AROUSAL</span>
            <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-300">
              {arousal}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={arousal}
            onChange={(e) => setArousal(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
          <svg
            viewBox="0 0 300 100"
            className="h-28 w-full rounded-lg bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800"
          >
            <line x1="0" y1="50" x2="300" y2="50" stroke="#CBD5E1" strokeDasharray="4 4" />
            <rect x="120" y="6" width="60" height="88" fill="#2563EB" fillOpacity="0.07" />
            <text
              x="150"
              y="16"
              textAnchor="middle"
              fill="#2563EB"
              fontSize="8"
              fontFamily="monospace"
              fontWeight="700"
            >
              THEIR REACTION
            </text>
            <path
              d={wavePath}
              fill="none"
              stroke={arousal > 55 ? "#E11D48" : arousal > 25 ? "#D97706" : "#0D9488"}
              strokeWidth="2.2"
            />
          </svg>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {arousal <= 25
              ? "Zeroed: your own instrument is quiet, so their reaction stands out clearly."
              : arousal <= 55
              ? "Some noise: your tension is starting to blur their reaction. Run the self-audit and one slow exhale."
              : "Observer distortion: your alarm is writing over what you see. Hold any reading loosely until the slow tail passes."}
          </p>
        </div>
        )}

        {/* Four-Lens Dial */}
        {showLenses && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-slate-500">THE FOUR LENSES</span>
            <span className="font-mono text-indigo-700 font-semibold dark:text-indigo-300">
              {lens.tag}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {LENS_DATA.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setActiveLens(l.id)}
                className={`rounded-md border px-2 py-1.5 text-xs font-mono transition ${
                  activeLens === l.id
                    ? "border-indigo-500 bg-indigo-50 font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                }`}
              >
                {["One", "Two", "Three", "Four"][l.id - 1]}
              </button>
            ))}
          </div>
          <div className={`rounded-lg border p-3 text-xs leading-relaxed ${lens.color}`}>
            <div className="mb-1 font-mono font-semibold">{lens.name}</div>
            <div>{lens.output}</div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">{lens.audit}</p>
        </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// M02: THE GRAVITY VS. THRUST QUADRANT
// ============================================================================
export function M02Simulator() {
  const [tempo, setTempo] = useState(35);
  const [pauseSec, setPauseSec] = useState(2.0);
  const [threat, setThreat] = useState(20);

  const calmMass = Math.min(100, Math.max(0, Math.round((100 - tempo) * 0.6 + pauseSec * 15)));
  const threatPressure = threat;

  const quadrant = useMemo(() => {
    if (calmMass >= 50 && threatPressure < 50)
      return {
        label: "Calm Mass",
        tone: "text-teal-800 border-teal-200 bg-teal-50 dark:text-teal-300 dark:border-teal-800 dark:bg-teal-950/60",
        note: "Settled and unhurried, with little push. You report your position rather than defend it, and they keep room to agree.",
      };
    if (calmMass >= 50 && threatPressure >= 50)
      return {
        label: "Dominance Overplay",
        tone: "text-rose-700 border-rose-200 bg-rose-50 dark:text-rose-300 dark:border-rose-800 dark:bg-rose-950/60",
        note: "Past their autonomy margin: the stance turns your no into a confrontation, and you get pushback instead of agreement.",
      };
    if (calmMass < 50 && threatPressure >= 50)
      return {
        label: "Thrust",
        tone: "text-amber-800 border-amber-200 bg-amber-50 dark:text-amber-300 dark:border-amber-800 dark:bg-amber-950/60",
        note: "Fast and pressing. A lot of force, and resistance in proportion to the push.",
      };
    return {
      label: "Hurried and Pleading",
      tone: "text-slate-700 border-slate-300 bg-slate-100 dark:text-slate-300 dark:border-slate-700 dark:bg-slate-800",
      note: "Rushed words, a rising pitch and no pause leak that you need their yes.",
    };
  }, [calmMass, threatPressure]);

  const baselineClarity = Math.max(
    10,
    Math.min(98, Math.round(95 - threatPressure * 0.75 - Math.max(0, 40 - calmMass) * 0.4))
  );
  const complianceFriction = Math.max(
    8,
    Math.min(96, Math.round(threatPressure * 0.65 + (100 - calmMass) * 0.45))
  );

  const dotX = 20 + (calmMass / 100) * 220;
  const dotY = 160 - (threatPressure / 100) * 140;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-700 dark:text-teal-400">
            Interactive Lab
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Calm Mass or Thrust
          </h4>
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold ${quadrant.tone}`}>
          {quadrant.label}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 260 180" className="w-full h-48 rounded-lg bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
            <rect x="20" y="20" width="110" height="70" fill="#F59E0B" fillOpacity="0.10" />
            <rect x="130" y="20" width="110" height="70" fill="#E11D48" fillOpacity="0.12" />
            <rect x="20" y="90" width="110" height="70" fill="#64748B" fillOpacity="0.08" />
            <rect x="130" y="90" width="110" height="70" fill="#0D9488" fillOpacity="0.12" />
            <line x1="130" y1="20" x2="130" y2="160" stroke="#CBD5E1" strokeDasharray="3 3" />
            <line x1="20" y1="90" x2="240" y2="90" stroke="#CBD5E1" strokeDasharray="3 3" />
            <text x="75" y="34" textAnchor="middle" fill="#B45309" fontSize="8" fontFamily="monospace" fontWeight="700">THRUST</text>
            <text x="185" y="34" textAnchor="middle" fill="#BE123C" fontSize="8" fontFamily="monospace" fontWeight="700">OVERPLAY</text>
            <text x="75" y="152" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="monospace" fontWeight="700">HURRIED</text>
            <text x="185" y="152" textAnchor="middle" fill="#0F766E" fontSize="8" fontFamily="monospace" fontWeight="700">CALM MASS</text>
            <circle cx={dotX} cy={dotY} r="8" fill="#0D9488" fillOpacity="0.22" />
            <circle cx={dotX} cy={dotY} r="4.5" fill="#0D9488" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Speaking pace (lower is unhurried)</span>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{tempo}%</span>
            </div>
            <input type="range" min={10} max={100} value={tempo} onChange={(e) => setTempo(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Pause before you answer</span>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{pauseSec.toFixed(1)}s</span>
            </div>
            <input type="range" min={0} max={3} step={0.5} value={pauseSec} onChange={(e) => setPauseSec(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
              <span>Directive push</span>
              <span className="font-semibold text-rose-700 tabular-nums dark:text-rose-300">{threat}%</span>
            </div>
            <input type="range" min={0} max={100} value={threat} onChange={(e) => setThreat(Number(e.target.value))} className="w-full accent-rose-600" />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-[10px] font-mono text-slate-500">ROOM TO AGREE</div>
              <div className="text-sm font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-300">{baselineClarity}%</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-[10px] font-mono text-slate-500">PUSHBACK</div>
              <div className="text-sm font-mono font-semibold text-amber-700 tabular-nums dark:text-amber-300">{complianceFriction}%</div>
            </div>
          </div>
          <p className="text-slate-600 leading-relaxed dark:text-slate-400">{quadrant.note}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// M03: SCORING A CLUSTER ACROSS ONE RESPONSE
// ============================================================================
const BTOE_CUES = [
  { id: "lip", zone: "Face", label: "Lips press together", weight: 3 },
  { id: "blink", zone: "Face", label: "Blink rate freezes", weight: 2 },
  { id: "neck", zone: "Throat", label: "Hand goes to the neck", weight: 3 },
  { id: "voice", zone: "Throat", label: "Pitch tightens", weight: 3 },
  { id: "arm", zone: "Arms and torso", label: "One arm wraps the body", weight: 2 },
  { id: "torso", zone: "Arms and torso", label: "Torso turns away", weight: 3 },
  { id: "hands", zone: "Hands and feet", label: "Gestures stop, hands flat", weight: 2 },
  { id: "feet", zone: "Hands and feet", label: "Feet point to the exit", weight: 2 },
];

export function M03Simulator() {
  const [selected, setSelected] = useState(["lip", "neck", "torso"]);
  const [latency, setLatency] = useState(3.5);
  const [kinematicIndependent, setKinematicIndependent] = useState(true);
  const [timeframe, setTimeframe] = useState("D");

  const toggleCue = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const activeCues = BTOE_CUES.filter((c) => selected.includes(c.id));
  const uniqueZones = new Set(activeCues.map((c) => c.zone)).size;
  const rawScore = activeCues.reduce((s, c) => s + c.weight, 0);
  const inWindow = latency >= 0.5 && latency <= 5.0;
  const clusterValid =
    kinematicIndependent && inWindow && activeCues.length >= 3 && uniqueZones >= 2;
  const highSignalGroup = clusterValid && rawScore > 11;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Interactive Lab · Scoring a Cluster
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Stress Load Across One Response
          </h4>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold tabular-nums ${
            highSignalGroup
              ? "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
              : clusterValid
              ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
              : "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
          }`}
        >
          {highSignalGroup
            ? `Over the line · ${rawScore} points`
            : clusterValid
            ? `Cluster, under the line · ${rawScore} points`
            : `No cluster · ${rawScore} points`}
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {BTOE_CUES.map((c) => {
          const on = selected.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => toggleCue(c.id)}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                on
                  ? "border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-200"
                  : "border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              }`}
            >
              <div>
                <div className="font-medium">{c.label}</div>
                <div className="text-[10px] font-mono text-slate-500">{c.zone}</div>
              </div>
              <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-300">
                +{c.weight}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
        <div>
          <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
            <span>Seconds after the question</span>
            <span className={`font-semibold tabular-nums ${inWindow ? "text-teal-700 dark:text-teal-300" : "text-rose-700 dark:text-rose-300"}`}>
              {latency.toFixed(1)}s
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={latency}
            onChange={(e) => setLatency(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono font-medium text-slate-800 dark:text-slate-200">
              Window
            </div>
            <div className="text-[11px] text-slate-500">
              {timeframe === "B" ? "Before speech" : timeframe === "D" ? "During statement" : "After statement"}
            </div>
          </div>
          <div className="flex gap-1 font-mono text-[11px]">
            {[["B", "Before"], ["D", "During"], ["A", "After"]].map(([tf, tfLabel]) => (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`rounded-md border px-2 py-1 font-semibold ${
                  timeframe === tf
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {tfLabel}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-mono font-medium text-slate-800 dark:text-slate-200">
              Kinematic independence
            </div>
            <div className="text-[11px] text-slate-500">
              {kinematicIndependent ? "Separate movements, each counted" : "One movement dragging others: counts once"}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setKinematicIndependent((v) => !v)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${
              kinematicIndependent
                ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
            }`}
          >
            {kinematicIndependent ? "Independent" : "Linked"}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] font-mono text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        A cluster needs three or more independent behaviors from two or more regions within a few seconds of one question. The
        author&apos;s line is <strong>more than 11 points</strong> for one question and answer. Ratings here are examples on the
        table&apos;s 1 to 4 scale.
      </div>

      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-200">
        <strong>Stress is not a lie.</strong> A cluster shows load tied to a topic. A truthful person who expects to be blamed can
        produce the same cluster, so the score tells you where to look next, not what happened.
      </div>
    </div>
  );
}

// ============================================================================
// M04: FELT AND PERFORMED EXPRESSIONS OVER TIME
// ============================================================================
export function M04Simulator() {
  const [mode, setMode] = useState("manual");
  const [upperFace, setUpperFace] = useState(false);
  const [leakage, setLeakage] = useState(true);
  const [lagMs, setLagMs] = useState(320);

  const path = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const x = 10 + t * 280;
      let amp = 0;
      if (leakage && t >= 0.08 && t <= 0.18) {
        amp = -24 * Math.sin(((t - 0.08) / 0.1) * Math.PI);
      } else if (mode === "hydraulic") {
        if (t >= 0.15 && t <= 0.4) amp = 50 * ((t - 0.15) / 0.25);
        else if (t > 0.4) amp = 50 * Math.exp(-(t - 0.4) * 3.8);
      } else {
        const onset = 0.18 + (lagMs / 1000) * 0.25;
        if (t >= onset && t <= onset + 0.05) amp = 46 * ((t - onset) / 0.05);
        else if (t > onset + 0.05 && t <= 0.72) amp = 46;
        else if (t > 0.72 && t <= 0.74) amp = 46 * (1 - (t - 0.72) / 0.02);
      }
      const y = 72 - amp;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [mode, leakage, lagMs]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Interactive Lab · The Face
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Felt and Performed Expressions Over Time
          </h4>
        </div>
        <div className="flex gap-1.5">
          {["hydraulic", "manual"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setUpperFace(m === "hydraulic");
              }}
              className={`rounded-md border px-2.5 py-1 text-xs font-mono uppercase ${
                mode === m
                  ? "border-blue-300 bg-blue-50 font-semibold text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-200"
                  : "border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              }`}
            >
              {m === "hydraulic" ? "Felt" : "Performed"}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 300 105"
        className="h-32 w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
      >
        <line x1="10" y1="72" x2="290" y2="72" stroke="#CBD5E1" strokeDasharray="3 3" />
        <path
          d={path}
          fill="none"
          stroke={mode === "hydraulic" ? "#0D9488" : "#D97706"}
          strokeWidth="2.5"
        />
        {leakage && (
          <text x="52" y="98" textAnchor="middle" fill="#E11D48" fontSize="8" fontFamily="monospace" fontWeight="700">
            MICROEXPRESSION
          </text>
        )}
        <text
          x="220"
          y="20"
          textAnchor="middle"
          fill={mode === "hydraulic" ? "#0F766E" : "#B45309"}
          fontSize="8"
          fontFamily="monospace"
          fontWeight="700"
        >
          {mode === "hydraulic" ? "FADE: THE FEELING EBBS" : "STOP: DROPS OFF IN ONE STEP"}
        </text>
      </svg>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <button
          type="button"
          onClick={() => setUpperFace((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            upperFace
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
              : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
          }`}
        >
          <div className="text-[10px] text-slate-500">THE EYES</div>
          <div className="font-semibold">{upperFace ? "Crinkled: felt smile" : "Flat: mouth only"}</div>
        </button>
        <button
          type="button"
          onClick={() => setLeakage((v) => !v)}
          className={`rounded-xl border p-2.5 text-left font-mono ${
            leakage
              ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
          }`}
        >
          <div className="text-[10px] text-slate-500">LEAKAGE</div>
          <div className="font-semibold">{leakage ? "Microexpression flashes" : "No leak"}</div>
        </button>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex justify-between font-mono text-[10px] text-slate-500">
            <span>VERBAL LAG (FACE TRAILS WORDS)</span>
            <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{lagMs}ms</span>
          </div>
          <input
            type="range"
            min={0}
            max={600}
            step={40}
            value={lagMs}
            onChange={(e) => setLagMs(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// M05: THE NEED-FEAR CANTILEVER BEAM
// ============================================================================
const SOCIAL_NEEDS = [
  { name: "Significance", fear: "Being ordinary, invisible, or replaceable", tell: "Heat-to-Stakes Disproportion toward uncredited work" },
  { name: "Approval", fear: "Criticism, disappointment, or falling out of favor", tell: "Frequent reassurance checks & conflict avoidance" },
  { name: "Acceptance", fear: "Exile, awkwardness, or outsider status", tell: "Conversational gravity orbiting group warmth & inclusion" },
  { name: "Intelligence", fear: "Appearing ignorant, naive, or outmatched", tell: "Unprompted didactic lectures & precision policing" },
  { name: "Pity", fear: "Full accountability or abandonment", tell: "Recurring hardship framing to lower expectations" },
  { name: "Strength / Power", fear: "Helplessness, vulnerability, or being dictated to", tell: "Sharp reactance to uninvited oversight or directives" },
];

// Reading-only view of the same lab (Blue Belt, Module 4 Part 1): the need,
// the fear it guards, and what the need looks like in another person.
const NEED_READS = [
  {
    need: "Significance",
    fear: "Being ignored, ridiculed or made to feel small",
    tell: "Scale and position added to answers; stories that end in the teller's impact",
    whenTouched: "Adds another credential, or withdraws from the conversation",
  },
  {
    need: "Approval",
    fear: "Dismissal, disapproval, contempt, being left out",
    tell: "Self-deprecation that waits for contradiction; permission asked where none is needed",
    whenTouched: "Apologizes, qualifies, checks the senior person's face",
  },
  {
    need: "Acceptance",
    fear: "Social criticism, gossip, not matching one's peers",
    tell: "Group words in every topic; visible adjustment to whoever is present",
    whenTouched: "Reverses position quickly and reaches for \"we\"",
  },
  {
    need: "Intelligence",
    fear: "Being seen as dumb, questioned or called out",
    tell: "Elevated vocabulary, institutions named, stories that end in a correction",
    whenTouched: "Sharper vocabulary, a credential, or a question turned back",
  },
  {
    need: "Pity",
    fear: "Being disregarded, misunderstood or disbelieved",
    tell: "Hardship added to neutral answers; complaints whose point is their size",
    whenTouched: "Retells the story bigger when given advice",
  },
  {
    need: "Strength / Power",
    fear: "Being punked, disrespected, unacknowledged or challenged",
    tell: "Declaratives without softeners; stories of defiance and getting one over",
    whenTouched: "Gets louder and blunter, or goes still and cold",
  },
];

function NeedReadPanel() {
  const [idx, setIdx] = useState(3);
  const active = NEED_READS[idx];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
        <span className="text-[11px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400">
          Interactive Lab · Needs in Others
        </span>
        <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Need, Hidden Fear and the Visible Tell
        </h4>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Select a need to see the fear it guards and what that need looks like in another person.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {NEED_READS.map((n, i) => (
          <button
            key={n.need}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-md border px-2.5 py-1 text-xs font-mono transition ${
              idx === i
                ? "border-amber-300 bg-amber-50 font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
            }`}
          >
            {n.need}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <svg viewBox="0 0 320 60" className="w-full h-16 rounded-lg bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
          <rect x="10" y="18" width="88" height="24" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <text x="54" y="33" textAnchor="middle" fill="#B45309" fontSize="7.5" fontFamily="monospace" fontWeight="700">
            {active.need.toUpperCase()}
          </text>
          <line x1="100" y1="30" x2="114" y2="30" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="114,26 120,30 114,34" fill="#94A3B8" />
          <rect x="122" y="18" width="88" height="24" rx="4" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.5" />
          <text x="166" y="33" textAnchor="middle" fill="#BE123C" fontSize="7.5" fontFamily="monospace" fontWeight="700">
            HIDDEN FEAR
          </text>
          <line x1="212" y1="30" x2="224" y2="30" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="224,26 230,30 224,34" fill="#94A3B8" />
          <rect x="232" y="18" width="78" height="24" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="271" y="33" textAnchor="middle" fill="#1D4ED8" fontSize="7.5" fontFamily="monospace" fontWeight="700">
            VISIBLE TELL
          </text>
        </svg>
        <div className="grid gap-2 sm:grid-cols-3 text-xs mt-2">
          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 dark:border-rose-900 dark:bg-rose-950/40">
            <span className="font-mono text-[10px] font-semibold text-rose-700 dark:text-rose-300">HIDDEN FEAR: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.fear}</span>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-2.5 dark:border-blue-900 dark:bg-blue-950/40">
            <span className="font-mono text-[10px] font-semibold text-blue-700 dark:text-blue-300">VISIBLE TELL: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.tell}</span>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900 dark:bg-amber-950/40">
            <span className="font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">WHEN TOUCHED: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.whenTouched}</span>
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        A touched fear shows as a stress cluster within seconds, then a recovery move. The recovery says what was being protected.
      </p>
    </div>
  );
}

export function M05Simulator({ view } = {}) {
  const [needIdx, setNeedIdx] = useState(3);
  const [dosage, setDosage] = useState(65);
  const [factAnchored, setFactAnchored] = useState(true);

  const active = SOCIAL_NEEDS[needIdx];
  const zone = useMemo(() => {
    if (dosage < 30) return { label: "BREAK STATE: FEAR-SEAM THREAT", color: "text-rose-700 dark:text-rose-300", candor: 18, tilt: -14 };
    if (dosage < 52) return { label: "NEUTRAL", color: "text-slate-600 dark:text-slate-300", candor: 50, tilt: 0 };
    if (dosage <= 78 && factAnchored) return { label: "SURGICAL IMPACT VALIDATION", color: "text-teal-700 dark:text-teal-300", candor: 92, tilt: 2 };
    return { label: "BREAK STATE: SYCOPHANTIC OVERFEED", color: "text-amber-700 dark:text-amber-300", candor: 32, tilt: 14 };
  }, [dosage, factAnchored]);

  if (view === "read") return <NeedReadPanel />;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-400">
            M05 Interactive Lab · Engine Room
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The Need–Fear Cantilever Beam
          </h4>
        </div>
        <span className={`font-mono text-xs font-semibold tabular-nums ${zone.color}`}>
          {zone.label} · Candor {zone.candor}%
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SOCIAL_NEEDS.map((n, idx) => (
          <button
            key={n.name}
            type="button"
            onClick={() => setNeedIdx(idx)}
            className={`rounded-md border px-2.5 py-1 text-xs font-mono transition ${
              needIdx === idx
                ? "border-amber-300 bg-amber-50 font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
            }`}
          >
            {n.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <svg viewBox="0 0 320 90" className="w-full h-24 rounded-lg bg-white border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
          <polygon points="150,82 170,82 160,52" fill="#475569" />
          <g transform={`rotate(${zone.tilt} 160 52)`}>
            <line x1="35" y1="52" x2="285" y2="52" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <rect x="25" y="24" width="90" height="24" rx="4" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.5" />
            <text x="70" y="39" textAnchor="middle" fill="#BE123C" fontSize="8" fontFamily="monospace" fontWeight="700">HIDDEN FEAR</text>
            <rect x="205" y="24" width="90" height="24" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <text x="250" y="39" textAnchor="middle" fill="#B45309" fontSize="8" fontFamily="monospace" fontWeight="700">{active.name.toUpperCase()}</text>
          </g>
        </svg>
        <div className="grid gap-2 sm:grid-cols-2 text-xs mt-2">
          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 dark:border-rose-900 dark:bg-rose-950/40">
            <span className="font-mono text-[10px] font-semibold text-rose-700 dark:text-rose-300">INVERSE FEAR: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.fear}</span>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-2.5 dark:border-blue-900 dark:bg-blue-950/40">
            <span className="font-mono text-[10px] font-semibold text-blue-700 dark:text-blue-300">DIAGNOSTIC TELL: </span>
            <span className="text-slate-700 dark:text-slate-300">{active.tell}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        <div>
          <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
            <span>Calibration Dosage (Threaten → Overfeed)</span>
            <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{dosage}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={dosage}
            onChange={(e) => setDosage(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950">
          <span className="font-mono text-slate-700 dark:text-slate-300">Specificity Mode</span>
          <button
            type="button"
            onClick={() => setFactAnchored((v) => !v)}
            className={`rounded-md border px-2.5 py-1 font-mono font-semibold ${
              factAnchored
                ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
            }`}
          >
            {factAnchored ? "FACT-ANCHORED" : "GENERIC FLATTERY"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// M06: THE FATE SWITCHYARD SIMULATOR
// ============================================================================
export function M06Simulator() {
  const [switches, setSwitches] = useState({
    focus: true,
    authority: true,
    tribe: false,
    emotion: true,
  });
  const [dataQuality, setDataQuality] = useState(85);
  const [centralRoute, setCentralRoute] = useState(false);

  const toggle = (k) => setSwitches((s) => ({ ...s, [k]: !s[k] }));
  const allAligned = Object.values(switches).every(Boolean);
  const openCount = Object.values(switches).filter(Boolean).length;
  const logicClears = !centralRoute || dataQuality >= 70;
  const routedApproach = allAligned && logicClears;

  const deployResetValve = () =>
    setSwitches({ focus: true, authority: true, tribe: true, emotion: true });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            M06 Interactive Lab · Decision Architecture
          </span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            The FATE Switchyard Simulator
          </h4>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-mono font-semibold ${
            routedApproach
              ? "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
              : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
          }`}
        >
          {routedApproach ? "RATCHET: APPROACH TRACK" : "BREAK STATE: AVOID SIDING"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["focus", "F · Focus"],
          ["authority", "A · Authority"],
          ["tribe", "T · Tribe"],
          ["emotion", "E · Emotion"],
        ].map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => toggle(k)}
            className={`rounded-xl border px-3 py-2 text-xs font-mono transition ${
              switches[k]
                ? "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
            }`}
          >
            <div className="font-semibold">{label}</div>
            <div className="text-[10px] opacity-80">{switches[k] ? "ALIGNED" : "TRIPPED"}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
        <div>
          <div className="flex justify-between font-mono text-slate-600 dark:text-slate-400">
            <span>Logical Data Quality</span>
            <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-200">{dataQuality}/100</span>
          </div>
          <input
            type="range"
            min={20}
            max={100}
            value={dataQuality}
            onChange={(e) => setDataQuality(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setCentralRoute((v) => !v)}
            className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold ${
              centralRoute
                ? "border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
                : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {centralRoute ? "CENTRAL-ROUTE SCRUTINY ON" : "PERIPHERAL ROUTE"}
          </button>
          {!allAligned && (
            <button
              type="button"
              onClick={deployResetValve}
              className="rounded-lg border border-teal-300 bg-teal-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-teal-800 hover:bg-teal-100"
            >
              Deploy Reset Valve
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {routedApproach
          ? `All 4 FATE switches aligned (${openCount}/4) and logic clears scrutiny—proposal enters the Approach track cleanly.`
          : !allAligned
          ? `Early switch tripped (${openCount}/4). Adding more slides only wedges the Avoid ratchet tighter—deploy the Reset Valve to return agenda control.`
          : "FATE opened the door, but Central-Route Scrutiny rejected weak data quality (<70). Emotion opens the track; logic keeps the train on the rails."}
      </p>
    </div>
  );
}
