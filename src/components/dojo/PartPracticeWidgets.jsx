"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mic,
  Pin,
  RotateCcw,
  Sparkles,
  Square,
  Timer,
  Wrench,
} from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { getBeltWeekData } from "../../lib/rungs";
import { RichInline } from "../shared/RichMarkdown";
import { loadDefaultCurriculum } from "../../data/loadCurriculum";
import { NEW_GLOSSARY_TERMS } from "../../data/dojo/chaseHughesIntegration";

function useLocalGlossaryTerms() {
  return useMemo(() => {
    const db = loadDefaultCurriculum();
    return Object.values({
      ...(db.masterGlossary || {}),
      ...NEW_GLOSSARY_TERMS,
    });
  }, []);
}

export function PartModeToggle({ mode = "read", onChange, practiceSummary = "" }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 dark:border-slate-800 dark:bg-slate-950/70">
      <div
        role="tablist"
        aria-label="Part view mode"
        className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "read"}
          onClick={() => onChange("read")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition ${
            mode === "read"
              ? "bg-slate-900 text-white shadow-sm dark:bg-blue-600"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Read
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "practice"}
          onClick={() => onChange("practice")}
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition ${
            mode === "practice"
              ? "bg-teal-600 text-white shadow-sm dark:bg-teal-600"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          }`}
        >
          <Wrench className="h-3.5 w-3.5" />
          Practice
        </button>
      </div>

      {practiceSummary && (
        <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-teal-700 dark:text-teal-400 mr-1">
            Practice includes:
          </span>
          {practiceSummary}
        </div>
      )}
    </div>
  );
}

export function InlineRungStepper({ belt = "white", weekId = "W1", partIndex = 0 }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    openRungFocus,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [rungIndex, setRungIndex] = useState(0);

  useEffect(() => {
    setRungIndex(0);
  }, [belt, weekId, partIndex]);

  const weekData = useMemo(() => getBeltWeekData(belt, weekId), [belt, weekId]);
  const parts = weekData.parts || [];
  const resolvedPartIndex = Math.min(partIndex ?? 0, Math.max(0, parts.length - 1));
  const activePart = parts[resolvedPartIndex] || parts[0];
  const rungs = activePart?.rungs || [];
  const resolvedRungIndex = Math.min(rungIndex, Math.max(0, rungs.length - 1));
  const currentRung = rungs[resolvedRungIndex] || rungs[0];

  if (!activePart || rungs.length === 0) return null;
  const weekLabel =
    weekData.beltId === "white" && /^W\d+$/.test(weekData.weekId || "")
      ? `Module ${weekData.weekId.slice(1)}`
      : weekData.weekId;

  const noteKey = `${weekData.beltId}:${weekData.weekId}:${resolvedPartIndex}:${resolvedRungIndex}`;
  const noteVal = personalState?.rungNotes?.[noteKey] || "";
  const isPinned =
    authenticated &&
    (personalState?.pinnedSeed?.belt || "white") === weekData.beltId &&
    personalState?.pinnedSeed?.weekId === weekData.weekId &&
    (personalState?.pinnedSeed?.partIndex ?? 0) === resolvedPartIndex &&
    (personalState?.pinnedSeed?.rungIndex ?? 0) === resolvedRungIndex;

  const handlePinSeed = () => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      pinnedSeed: {
        belt: weekData.beltId,
        weekId: weekData.weekId,
        partIndex: resolvedPartIndex,
        rungIndex: resolvedRungIndex,
      },
    }));
  };

  return (
    <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 space-y-4 shadow-sm dark:border-indigo-900/60 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
            Practice Steps · {weekLabel} · Part {resolvedPartIndex + 1}
          </div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {activePart.title}
          </h4>
        </div>
        <button
          type="button"
          onClick={() =>
            openRungFocus({
              belt: weekData.beltId,
              weekId: weekData.weekId,
              partIndex: resolvedPartIndex,
              rungIndex: resolvedRungIndex,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Open Full Studio
        </button>
      </div>

      {/* 0..8 Pill Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {rungs.map((r, idx) => {
          const k = `${weekData.beltId}:${weekData.weekId}:${resolvedPartIndex}:${idx}`;
          const hasNote = Boolean(personalState?.rungNotes?.[k]?.trim());
          const active = idx === resolvedRungIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setRungIndex(idx)}
              aria-label={`Rung ${idx}: ${r.name}`}
              className={`relative flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs font-semibold transition ${
                active
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              }`}
            >
              {idx}
              {hasNote && (
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-500 dark:border-slate-900" />
              )}
            </button>
          );
        })}
        <span className="ml-auto font-mono text-[11px] text-slate-500 tabular-nums">
          Rung {resolvedRungIndex} / {Math.max(0, rungs.length - 1)}
        </span>
      </div>

      {currentRung && (
        <div className="rounded-xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/50 to-white p-4 space-y-2.5 dark:border-indigo-900/50 dark:from-indigo-950/30 dark:to-slate-950">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {currentRung.name}
            </div>
            <button
              type="button"
              onClick={handlePinSeed}
              className={`shrink-0 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                isPinned
                  ? "border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-200"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <Pin className="h-3 w-3" />
              {isPinned ? "Pinned Seed" : "Pin Seed"}
            </button>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {currentRung.md}
          </p>
        </div>
      )}

      {/* Reflection Note Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Step {resolvedRungIndex} Note ({weekLabel} · Part {resolvedPartIndex + 1})
          </label>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={resolvedRungIndex <= 0}
              onClick={() => setRungIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <ChevronLeft className="h-3 w-3" />
              Prev Rung
            </button>
            <button
              type="button"
              disabled={resolvedRungIndex >= rungs.length - 1}
              onClick={() => setRungIndex((i) => Math.min(rungs.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 font-mono text-[11px] font-medium text-white hover:bg-indigo-500 disabled:opacity-40"
            >
              Next Rung
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {authenticated ? (
          <textarea
            rows={3}
            value={noteVal}
            onChange={(e) => {
              const val = e.target.value;
              updatePersonalState((prev) => ({
                ...prev,
                rungNotes: {
                  ...prev.rungNotes,
                  [noteKey]: val,
                },
              }));
            }}
            placeholder="Write your episode, observation, or meditation seed note for this rung..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPasscodeModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
          >
            <Lock className="h-3 w-3" />
            Unlock Personal Notes to Save Rung Reflections
          </button>
        )}
      </div>
    </div>
  );
}

const WHITE_TRIAGE_TREE = {
  start: "t0",
  nodes: {
    t0: {
      title: "Start the triage",
      text: "*Diagnose what just happened before you choose a response.* Treating a style clash as a tactic makes you the aggressor in the room.",
      options: [{ label: "Run the triage", to: "t1" }],
    },
    t1: {
      title: "Whose topic survives?",
      text: "After an overlap or interruption, check **whose topic survives**. Cooperative overlap keeps your point alive; a hostile interruption takes the floor and moves the conversation somewhere else.",
      options: [
        { label: "My point survived the overlap", to: "style" },
        { label: "The interruption took the floor and changed the subject", to: "t2" },
      ],
    },
    style: {
      title: "Reading · Style",
      outcome: true,
      text: "This is most likely a difference in conversational style. Adjust your own pace or tone by one notch before you say anything about theirs.",
    },
    t2: {
      title: "Name it lightly",
      text: "Give a first incident one plain, neutral check that sticks to facts (\"I want to make sure we're still on for Friday\"). Then watch what comes back.",
      options: [
        { label: "They own it and adjust", to: "blind" },
        { label: "They deflect, forget conveniently, or turn it back on me", to: "t3" },
      ],
    },
    blind: {
      title: "Reading · Style or blind spot",
      outcome: true,
      lead: "Surprise followed by a change in behavior points to style or a blind spot, not a tactic.",
      text: "Name what you saw in proportion to the relationship. With a peer, keep it plain (\"I noticed X, and I'd like us to decide how we handle it\"). With someone above you, anchor it in a shared goal and one observable fact, and leave room for a constraint you may not know about (\"I want to support the goal on X; I saw we finalized Y. Am I missing something?\").",
    },
    t3: {
      title: "Reading · Tactic. Match the response to the push",
      lead: "Denial, evasion, or turning your check into a complaint about your tone confirms a tactic.",
      text: "Keep three counter-moves running under everything you say: **judge actions, not intentions**; **stay in the here and now**; **keep responsibility where it belongs**. Then choose the response that fits the kind of push:",
      options: [
        { label: "They dodge my *request* with a vague \"maybe\"", to: "m2" },
        { label: "They push back on my *no* with excuses, flattery, or guilt", to: "m3" },
        { label: "They keep crossing the line after three calm repeats", to: "m4" },
        { label: "Harassment, discrimination, threats, or abuse", to: "r9" },
      ],
    },
    m2: {
      title: "Make a direct request",
      outcome: true,
      text: "When someone dodges your request with a vague \"maybe,\" make **a direct request for a clear yes or no**, with a time attached.",
    },
    m3: {
      title: "Fog, then repeat",
      outcome: true,
      text: "When someone pushes back on your no, use **fogging** to agree with whatever is true in what they said, then **repeat your position**, up to three times, in the same words.",
    },
    m4: {
      title: "Set a boundary with a consequence",
      outcome: true,
      text: "When the line keeps getting crossed, state **a consequence** that passes three tests: you can carry it out entirely on your own, it protects you rather than punishes them, and you are ready to carry it out today.",
    },
    r9: {
      title: "Take it outside the conversation",
      outcome: true,
      warn: true,
      text: "Harassment, discrimination, threats, or abuse are not handled with everyday scripts. Keep a written record and take it to HR, legal counsel, or outside support.",
    },
  },
};

export function WhiteTriageTreeWidget() {
  const glossaryTerms = useLocalGlossaryTerms();
  const [path, setPath] = useState([WHITE_TRIAGE_TREE.start]);

  const pick = (depth, to) => {
    setPath((prev) => [...prev.slice(0, depth + 1), to]);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Interactive Decision Tree
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Style, Blind Spot, or Tactic?
          </h3>
        </div>
        {path.length > 1 && (
          <button
            type="button"
            onClick={() => setPath([WHITE_TRIAGE_TREE.start])}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" />
            Start over
          </button>
        )}
      </div>

      <div className="space-y-3" aria-live="polite">
        {path.map((id, depth) => {
          const n = WHITE_TRIAGE_TREE.nodes[id];
          if (!n) return null;
          const chosen = path[depth + 1];
          const cardClass = n.warn
            ? "border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/40"
            : n.outcome
            ? "border-teal-300 bg-teal-50/60 dark:border-teal-800 dark:bg-teal-950/40"
            : "border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950";

          return (
            <div key={`${id}-${depth}`} className={`rounded-xl border p-4 space-y-2.5 text-xs ${cardClass}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                  Step {depth + 1} · {n.title}
                </span>
              </div>

              {n.lead && (
                <p className="text-sm font-medium text-slate-800 leading-relaxed dark:text-slate-200">
                  <RichInline text={n.lead} glossaryTerms={glossaryTerms} />
                </p>
              )}

              <p className="text-sm text-slate-700 leading-relaxed dark:text-slate-300">
                <RichInline text={n.text} glossaryTerms={glossaryTerms} />
              </p>

              {n.options && (
                <div className="grid gap-2 sm:grid-cols-2 pt-1">
                  {n.options.map((o) => {
                    const isPicked = chosen === o.to;
                    return (
                      <button
                        key={o.to}
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() => pick(depth, o.to)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                          isPicked
                            ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                            : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        }`}
                      >
                        <RichInline text={o.label} />
                      </button>
                    );
                  })}
                </div>
              )}

              {n.outcome && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setPath([WHITE_TRIAGE_TREE.start])}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Start over
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const DIALECT_BR1 = {
  office_us: {
    label: "Office US",
    autonomy:
      "“I know Q3 budgets are tightly scoped and I don't want to surprise your plan. I'd like to be considered for Senior Analyst this cycle based on the two audit leads I delivered. What would you need to see to support that?”",
    solidarity:
      "“We've built a great rhythm on this close, and I want to keep that momentum—so I can't take on the ad-hoc deck this week.”",
  },
  personal_us: {
    label: "Personal US",
    autonomy:
      "“Could you help me move two boxes Saturday morning? Totally fine if your weekend is packed.”",
    solidarity:
      "“I love catching up with you, and I'd rather pick somewhere quieter tonight so we can actually hear each other.”",
  },
  rioplatense: {
    label: "Rioplatense",
    autonomy:
      "“Sé que el presupuesto está ajustado. Me gustaría que evaluemos mi pase a Senior este ciclo por los dos cierres que lideré. ¿Qué necesitarías ver para apoyarlo?”",
    solidarity:
      "“¡Qué bueno venir laburando tan bien juntos! Justamente para cuidar la calidad, esta semana no puedo sumar el reporte extra.”",
  },
  espana: {
    label: "España",
    autonomy:
      "“Sé que el presupuesto está muy ajustado. Me gustaría optar al puesto de Senior en este ciclo por los dos proyectos que he liderado. ¿Qué necesitarías ver para apoyarlo?”",
    solidarity:
      "“Me encanta cómo estamos sacando adelante el trimestre; precisamente por eso, esta semana no puedo asumir este informe adicional.”",
  },
};

const ASK_TREE_BANDS = [
  {
    strategy: "Bald On-Record",
    weight: "Low (3–5)",
    min: 3,
    max: 5,
    best: "Emergencies, tiny asks, agreed efficiency.",
    risk: "Reads as dominance if P or R is high.",
  },
  {
    strategy: "Positive Politeness (Solidarity Wrap)",
    weight: "Med (6–9)",
    min: 6,
    max: 9,
    best: "Critique or no to someone who values belonging.",
    risk: "Overused = flattering or weak.",
  },
  {
    strategy: "Negative Politeness (Autonomy Wrap)",
    weight: "High (10–12)",
    min: 10,
    max: 12,
    best: "Asking someone senior/proud; high P or R.",
    risk: "Overused = asking from below.",
  },
  {
    strategy: "Off-Record",
    weight: "Very High (13–15)",
    min: 13,
    max: 15,
    best: "Plausible deniability protects both sides.",
    risk: "Slides into passive aggression.",
  },
];

export function FaceWeightAndAskTreeWidget() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const glossaryTerms = useLocalGlossaryTerms();

  const [localCalc, setLocalCalc] = useState({
    D: 3,
    P: 4,
    R: 4,
    face: "autonomy",
    dialect: "office_us",
  });

  const savedCalc = authenticated
    ? personalState?.brownBelt?.br1FaceWeight || localCalc
    : localCalc;

  const D = Number(savedCalc.D) || 3;
  const P = Number(savedCalc.P) || 4;
  const R = Number(savedCalc.R) || 4;
  const face = savedCalc.face || "autonomy";
  const dialect = savedCalc.dialect || "office_us";

  const setField = (patch) => {
    setLocalCalc((prev) => ({ ...prev, ...patch }));
    if (authenticated) {
      updatePersonalState((prev) => ({
        ...prev,
        brownBelt: {
          ...prev.brownBelt,
          br1FaceWeight: {
            ...prev.brownBelt?.br1FaceWeight,
            ...patch,
          },
        },
      }));
    }
  };

  const W = D + P + R;
  const dl = DIALECT_BR1[dialect] || DIALECT_BR1.office_us;
  const spanish = dialect === "rioplatense" || dialect === "espana";

  let strat = "";
  let why = "";
  let sample = "";
  if (W <= 5) {
    strat = `Bald On-Record (W = ${W}/15)`;
    why = "Low distance, power, and imposition. Extra wrapping sounds stiff or evasive.";
    sample = spanish
      ? "“Envíamelo antes de las 5, gracias.”"
      : "“Please send the Q3 tab by 5pm—thanks.”";
  } else if (W <= 9) {
    strat = `${
      face === "belonging"
        ? "Positive Politeness · Solidarity Wrap"
        : "Light Negative Politeness · Autonomy Wrap"
    } (W = ${W}/15)`;
    why =
      face === "belonging"
        ? "Belonging/approval is at stake—affirm the bond first, then state the ask/no."
        : "Moderate imposition—acknowledge their autonomy briefly, keep proposal crisp.";
    sample = face === "belonging" ? dl.solidarity : dl.autonomy;
  } else if (W <= 12) {
    strat = `Negative Politeness · Full Autonomy Wrap (W = ${W}/15)`;
    why =
      "High power gap or high imposition (a large request to someone senior). Protect their freedom to choose while keeping your proposal verb unhedged.";
    sample = dl.autonomy;
  } else {
    strat = `Off-Record Probe or Pre-Framing (W = ${W}/15)`;
    why =
      "Maximum weight. Test the waters or frame the conversation purpose in advance before dropping the full ask.";
    sample = spanish
      ? "“Quisiera agendar 20 minutos la próxima semana para alinear alcance y crecimiento; ¿el jueves te funciona?”"
      : "“I'd like to schedule 20 minutes next week to discuss my scope and growth trajectory—does Thursday work?”";
  }

  const activeBand =
    ASK_TREE_BANDS.find((b) => W >= b.min && W <= b.max) || ASK_TREE_BANDS[2];

  const sliders = [
    ["D", "Distance (D · 1 = close, 5 = stranger)", D],
    ["P", "Their Power Over You (P · 1 = low, 5 = high)", P],
    ["R", "Size of Imposition (R · 1 = tiny, 5 = major)", R],
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Br1 Part 2 Interactive · Brown Ask Tree &amp; Calculator
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Face-Weight Calculator (W = D + P + R)
          </h3>
        </div>
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-xs font-bold text-amber-800 tabular-nums dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          Weight W = {W} / 15
        </span>
      </div>

      <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">
        <RichInline
          text="By weighing Distance (**D**), Power (**P**), and Imposition (**R**), you stop wrapping asks by anxious reflex and choose the exact shock absorber the room requires."
          glossaryTerms={glossaryTerms}
        />
      </p>

      {/* Sliders + quick 1-5 buttons */}
      <div className="grid gap-4 md:grid-cols-3 text-xs">
        {sliders.map(([key, label, val]) => (
          <div
            key={key}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{label}</span>
              <span className="font-mono text-sm font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                {val}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={val}
              aria-label={label}
              onChange={(e) => setField({ [key]: Number(e.target.value) })}
              className="w-full accent-amber-600"
            />
            <div className="grid grid-cols-5 gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setField({ [key]: n })}
                  className={`rounded-md border py-1 font-mono text-[11px] font-semibold transition ${
                    val === n
                      ? "border-slate-900 bg-slate-900 text-white dark:border-amber-500 dark:bg-amber-600"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Face at Stake + Dialect Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Face at stake">
          {[
            ["autonomy", "Autonomy / Freedom (Ask / Request)"],
            ["belonging", "Belonging / Approval (Critique / No)"],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              aria-pressed={face === k}
              onClick={() => setField({ face: k })}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                face === k
                  ? "border-amber-600 bg-amber-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1" role="group" aria-label="Phrasing dialect">
          {Object.entries(DIALECT_BR1).map(([k, info]) => (
            <button
              key={k}
              type="button"
              onClick={() => setField({ dialect: k })}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                dialect === k
                  ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {info.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Strategy Output */}
      <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-2 text-xs dark:border-teal-900 dark:bg-teal-950/30">
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
          Recommended Strategy · {strat}
        </div>
        <p className="text-slate-700 leading-relaxed dark:text-slate-200">{why}</p>
        <p className="text-sm text-slate-900 leading-relaxed dark:text-slate-100">
          <strong className="font-mono text-[11px] uppercase text-blue-700 dark:text-blue-300 mr-1.5">
            Dialect Phrasing ({dl.label}):
          </strong>
          {sample}
        </p>
      </div>

      {/* Brown Ask Tree 4 Strategy Bands */}
      <div className="space-y-2">
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Brown Ask Tree Strategy Bands (W = {W})
        </div>
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          {ASK_TREE_BANDS.map((b) => {
            const isActive = activeBand.strategy === b.strategy;
            return (
              <div
                key={b.strategy}
                className={`rounded-xl border p-3 space-y-1 transition ${
                  isActive
                    ? "border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/30 dark:border-blue-600 dark:bg-blue-950/40"
                    : "border-slate-200 bg-slate-50/60 opacity-75 dark:border-slate-800 dark:bg-slate-950"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {b.strategy}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
                    {b.weight}
                  </span>
                </div>
                {isActive && (
                  <div className="pt-1 space-y-0.5 text-slate-700 dark:text-slate-300">
                    <div>
                      <b>Best Used When:</b> {b.best}
                    </div>
                    <div className="text-rose-700 dark:text-rose-300">
                      <b>Backfire Risk:</b> {b.risk}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Surviving-Ask Test */}
      <div className="rounded-xl border-l-2 border-indigo-500 bg-indigo-50/40 pl-4 pr-3 py-2.5 text-xs space-y-1 dark:bg-indigo-950/20">
        <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">
          The 3-Second Surviving-Ask Test
        </div>
        <p className="text-slate-700 leading-relaxed dark:text-slate-300">
          Read your drafted ask and delete the wrap mentally. Is there a single, unambiguous
          proposal left standing (<em>what you want + by when</em>)? If not, the wrap
          swallowed the ask. (Test your draft in Part 3&apos;s Face-Wrap &amp; Hedge Linter.)
        </p>
      </div>
    </div>
  );
}

export function SafetyCandorRadarWidget() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const [localRadar, setLocalRadar] = useState({ safety: 3, candor: 3 });

  const radar = authenticated
    ? personalState?.blackBelt?.bk1Radar || localRadar
    : localRadar;
  const s = Number(radar.safety) || 3;
  const c = Number(radar.candor) || 3;

  const setRadar = (patch) => {
    setLocalRadar((prev) => ({ ...prev, ...patch }));
    if (authenticated) {
      updatePersonalState((prev) => ({
        ...prev,
        blackBelt: {
          ...prev.blackBelt,
          bk1Radar: {
            ...prev.blackBelt?.bk1Radar,
            ...patch,
          },
        },
      }));
    }
  };

  let zoneId = "learning";
  let verdict = "Balanced Learning Zone (High Safety + High Candor)";
  let guidance =
    "High interpersonal safety paired with high accountability. Direct inquiry, constructive dissent, and transparent failure analysis are sustainable here.";
  if (s <= 2 && c <= 2) {
    zoneId = "apathy";
    verdict = "Apathy / Polite Avoidance (Low Safety + Low Candor)";
    guidance =
      "Low engagement and low accountability. Surface harmony hides disengagement—test small shared stakes before pushing major accountability.";
  } else if (s <= 2 && c >= 3) {
    zoneId = "anxiety";
    verdict =
      "Anxiety / Defense Zone (Low Safety + High Pressure — use narrow low-risk checks & written trail)";
    guidance =
      "High standards without psychological safety turn candor into self-protection or blame. Keep disclosures narrow, verifiable, and backed by written agreements.";
  } else if (s >= 3 && c <= 2) {
    zoneId = "comfort";
    verdict = "Comfort / Minimization Zone (Polite but surface — test candor lightly)";
    guidance =
      "Warmth is high, yet standards stay polite and unchallenged. Introduce one small concrete benchmark or gentle disconfirming question.";
  }

  const zones = [
    { id: "anxiety", label: "Anxiety / Defense", sub: "Low Safety · High Candor" },
    { id: "learning", label: "Learning Zone", sub: "High Safety · High Candor" },
    { id: "apathy", label: "Apathy Zone", sub: "Low Safety · Low Candor" },
    { id: "comfort", label: "Comfort Zone", sub: "High Safety · Low Candor" },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Bk1 Part 3 Interactive · Edmondson Room Diagnostic
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Safety vs. Candor Radar
          </h3>
        </div>
        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
          Safety {s}/5 · Candor {c}/5
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 text-xs">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-slate-100">
            <span>Interpersonal Safety (1–5)</span>
            <span className="font-mono text-teal-700 dark:text-teal-300 tabular-nums">
              {s}/5
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={s}
            aria-label="Interpersonal Safety"
            onChange={(e) => setRadar({ safety: Number(e.target.value) })}
            className="w-full accent-teal-600"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-slate-100">
            <span>Performance / Candor Standards (1–5)</span>
            <span className="font-mono text-blue-700 dark:text-blue-300 tabular-nums">
              {c}/5
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={c}
            aria-label="Performance or Candor Standards"
            onChange={(e) => setRadar({ candor: Number(e.target.value) })}
            className="w-full accent-blue-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        {zones.map((z) => {
          const active = zoneId === z.id;
          return (
            <div
              key={z.id}
              className={`rounded-xl border p-3 transition ${
                active
                  ? z.id === "learning"
                    ? "border-teal-400 bg-teal-50/80 ring-1 ring-teal-500/30 dark:border-teal-700 dark:bg-teal-950/40"
                    : z.id === "anxiety"
                    ? "border-rose-400 bg-rose-50/80 ring-1 ring-rose-500/30 dark:border-rose-700 dark:bg-rose-950/40"
                    : "border-amber-400 bg-amber-50/80 ring-1 ring-amber-500/30 dark:border-amber-700 dark:bg-amber-950/40"
                  : "border-slate-200 bg-slate-50/50 opacity-60 dark:border-slate-800 dark:bg-slate-950"
              }`}
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100">{z.label}</div>
              <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                {z.sub}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-1 text-xs dark:border-slate-800 dark:bg-slate-950">
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
          Edmondson Climate Read
        </div>
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {verdict}
        </div>
        <p className="text-slate-600 leading-relaxed dark:text-slate-300">{guidance}</p>
      </div>
    </div>
  );
}

export function VoicePitchCheckWidget({
  title = "Voice & Pitch Check",
  prompt = "Deliver your line slowly, finish on a downward pitch inflection, and hold clean silence.",
  targetSeconds = 0,
}) {
  const target = Number(targetSeconds) || 0;
  const [supported, setSupported] = useState(null);
  const [mode, setMode] = useState("idle"); // idle | rec | done
  const [t, setT] = useState(0);
  const [url, setUrl] = useState(null);
  const [err, setErr] = useState(null);
  const [timerOnly, setTimerOnly] = useState(false);

  const rec = useRef(null);
  const stream = useRef(null);
  const startRef = useRef(0);

  useEffect(() => {
    setSupported(
      typeof window !== "undefined" &&
        typeof window.MediaRecorder === "function" &&
        Boolean(navigator.mediaDevices?.getUserMedia)
    );
  }, []);

  const stop = () => {
    if (rec.current && rec.current.state !== "inactive") {
      try {
        rec.current.stop();
      } catch {}
    }
    rec.current = null;
    if (stream.current) {
      stream.current.getTracks().forEach((x) => x.stop());
      stream.current = null;
    }
    setMode("done");
  };

  useEffect(() => {
    if (mode !== "rec") return;
    const id = setInterval(() => {
      const s = (Date.now() - startRef.current) / 1000;
      setT(s);
      if (target && s >= target && timerOnly) {
        stop();
      }
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, target, timerOnly]);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  useEffect(() => {
    return () => {
      if (stream.current) {
        stream.current.getTracks().forEach((x) => x.stop());
        stream.current = null;
      }
      if (rec.current && rec.current.state !== "inactive") {
        try {
          rec.current.stop();
        } catch {}
      }
    };
  }, []);

  const begin = async () => {
    setErr(null);
    if (url) {
      URL.revokeObjectURL(url);
      setUrl(null);
    }
    const startTimerFallback = () => {
      setTimerOnly(true);
      startRef.current = Date.now();
      setT(0);
      setMode("rec");
    };
    if (!supported) return startTimerFallback();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s;
      const r = new MediaRecorder(s);
      const chunks = [];
      r.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      r.onstop = () => {
        s.getTracks().forEach((x) => x.stop());
        stream.current = null;
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || "audio/webm" })));
      };
      rec.current = r;
      r.start();
      setTimerOnly(false);
      startRef.current = Date.now();
      setT(0);
      setMode("rec");
    } catch {
      setErr("Microphone isn't available here, so this runs as a visual timer only.");
      startTimerFallback();
    }
  };

  const discard = () => {
    if (url) URL.revokeObjectURL(url);
    setUrl(null);
    setMode("idle");
    setT(0);
  };

  const over = target > 0 && t > target;
  const pct = target > 0 ? Math.min(100, (t / target) * 100) : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
            In-Memory Voice &amp; Pitch Check
          </div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h4>
        </div>
        <div
          aria-live="polite"
          className={`font-mono text-xl font-bold tabular-nums ${
            over ? "text-rose-600 dark:text-rose-400" : "text-slate-900 dark:text-white"
          }`}
        >
          {t.toFixed(1)}s
          {target > 0 && (
            <span className="text-xs font-normal text-slate-500 ml-1">/ {target}s</span>
          )}
        </div>
      </div>

      {prompt && (
        <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-300">
          {prompt}
        </p>
      )}

      {target > 0 && (
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
          <div
            className={`h-full transition-all duration-100 ${
              over ? "bg-rose-500" : "bg-teal-600"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {mode === "rec" ? (
          <button
            type="button"
            onClick={stop}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-rose-500"
          >
            <Square className="h-3.5 w-3.5" />
            Stop
          </button>
        ) : (
          <button
            type="button"
            onClick={begin}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            {supported === false ? (
              <Timer className="h-3.5 w-3.5" />
            ) : (
              <Mic className="h-3.5 w-3.5" />
            )}
            {supported === false
              ? "Start the timer"
              : mode === "done"
              ? "Record again"
              : "Record"}
          </button>
        )}

        {mode === "done" && url && (
          <button
            type="button"
            onClick={discard}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            Discard
          </button>
        )}
      </div>

      {url && <audio className="w-full pt-1" controls src={url} />}

      {err && (
        <p className="text-xs text-amber-700 dark:text-amber-300" role="status">
          {err}
        </p>
      )}

      <p className="font-mono text-[10px] text-slate-400">
        {supported === false
          ? "This browser cannot record audio, so it runs as a visual timer."
          : "Stays in this tab's memory only. Nothing is saved or uploaded, and it disappears when you leave."}
      </p>
    </div>
  );
}
