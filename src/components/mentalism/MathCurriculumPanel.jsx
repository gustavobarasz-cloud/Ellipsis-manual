"use client";
import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  GraduationCap,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import {
  MATH_CURRICULUM_MODULES,
  MATH_MODULE_BY_ID,
  MATH_PILLAR_STYLES,
} from "../../data/mathCurriculum";
import { playCelebrationChord, playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";
import MathVisualDiagram from "./MathVisualModels";
import { ReadAloudSection } from "../shared/ReadAloudSection";

function countSentences(text) {
  const clean = String(text || "").trim();
  if (!clean) return 0;
  return clean.split(/[.!?]+/).filter((s) => s.trim().length >= 5).length;
}

// Bespoke architectural atelier vector fallback when custom JPEG banner is not yet generated.
function MotifSvg({ motif }) {
  const common = "absolute right-4 top-1/2 -translate-y-1/2 h-40 w-40 opacity-25 pointer-events-none";
  if (motif === "abacus-stream") {
    return (
      <svg viewBox="0 0 120 120" className={common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="14" y="18" width="92" height="84" rx="8" />
        <line x1="14" y1="42" x2="106" y2="42" />
        {[34, 54, 74, 90].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="102" opacity="0.6" />
        ))}
        <circle cx="34" cy="30" r="6" fill="currentColor" />
        <circle cx="54" cy="56" r="6" fill="currentColor" />
        <circle cx="74" cy="70" r="6" fill="currentColor" />
        <circle cx="90" cy="84" r="6" fill="currentColor" />
      </svg>
    );
  }
  if (motif === "magic-square") {
    return (
      <svg viewBox="0 0 120 120" className={common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="18" y="18" width="84" height="84" rx="6" />
        {[39, 60, 81].map((p) => (
          <g key={p}>
            <line x1={p} y1="18" x2={p} y2="102" />
            <line x1="18" y1={p} x2="102" y2={p} />
          </g>
        ))}
        <rect x="60" y="18" width="21" height="21" fill="currentColor" opacity="0.35" />
        <rect x="18" y="39" width="21" height="21" fill="currentColor" opacity="0.35" />
        <rect x="39" y="60" width="21" height="21" fill="currentColor" opacity="0.35" />
        <rect x="81" y="81" width="21" height="21" fill="currentColor" opacity="0.35" />
      </svg>
    );
  }
  if (motif === "astrolabe-dial") {
    return (
      <svg viewBox="0 0 120 120" className={common} fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="60" cy="60" r="46" />
        <circle cx="60" cy="60" r="32" strokeDasharray="5 4" />
        <circle cx="60" cy="60" r="12" />
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line key={deg} x1="60" y1="14" x2="60" y2="106" transform={`rotate(${deg} 60 60)`} opacity="0.45" />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className={common} fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="60" cy="60" r="44" opacity="0.6" />
      <circle cx="60" cy="60" r="28" strokeDasharray="6 4" />
      <polygon points="60,18 98,60 60,102 22,60" />
      <circle cx="60" cy="60" r="7" fill="currentColor" />
    </svg>
  );
}

export default function MathCurriculumPanel({
  state,
  updateMentalism,
  selectedModuleId,
  onSelectModule,
  onLaunchPractice,
}) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const mc = state?.mathCurriculum || {
    completedModules: {},
    microChecks: {},
    feynmanNotes: {},
  };

  const activeId = MATH_MODULE_BY_ID[selectedModuleId] ? selectedModuleId : "MM00";
  const mod = MATH_MODULE_BY_ID[activeId];
  const modIdx = MATH_CURRICULUM_MODULES.findIndex((m) => m.id === activeId);
  const prevMod = modIdx > 0 ? MATH_CURRICULUM_MODULES[modIdx - 1] : null;
  const nextMod =
    modIdx >= 0 && modIdx < MATH_CURRICULUM_MODULES.length - 1
      ? MATH_CURRICULUM_MODULES[modIdx + 1]
      : null;

  const [imgErr, setImgErr] = useState(false);
  const [checkSelections, setCheckSelections] = useState({});

  useEffect(() => {
    setImgErr(false);
    setCheckSelections({});
  }, [activeId]);

  const completedCount = MATH_CURRICULUM_MODULES.filter((m) =>
    Boolean(mc.completedModules?.[m.id])
  ).length;
  const progressPct = Math.round((completedCount / MATH_CURRICULUM_MODULES.length) * 100);

  const isCompleted = Boolean(mc.completedModules?.[mod.id]);
  const feynmanVal = mc.feynmanNotes?.[mod.id] || "";
  const feynmanSentences = countSentences(feynmanVal);
  const correctChecksCount = mod.microChecks.filter((q) => Boolean(mc.microChecks?.[q.id])).length;

  const handleSelectCheck = (check, opt) => {
    const isCorrect = opt === check.answer;
    setCheckSelections((prev) => ({ ...prev, [check.id]: opt }));
    if (soundEnabled) {
      if (isCorrect) playHitChime(4);
      else playMissThud();
    }
    if (isCorrect && !mc.microChecks?.[check.id]) {
      awardMentalismProgress(updateMentalism, {
        xpGain: 15,
        questId: "math",
        patchState: (prev) => ({
          ...prev,
          mathCurriculum: {
            ...prev.mathCurriculum,
            microChecks: {
              ...(prev.mathCurriculum?.microChecks || {}),
              [check.id]: true,
            },
          },
        }),
      });
    }
  };

  const handleFeynmanChange = (value) => {
    updateMentalism((prev) => ({
      ...prev,
      mathCurriculum: {
        ...prev.mathCurriculum,
        feynmanNotes: {
          ...(prev.mathCurriculum?.feynmanNotes || {}),
          [mod.id]: value,
        },
      },
    }));
  };

  const handleMarkComplete = () => {
    if (soundEnabled && !isCompleted) playCelebrationChord();
    awardMentalismProgress(updateMentalism, {
      xpGain: isCompleted ? 0 : 75,
      questId: "math",
      patchState: (prev) => ({
        ...prev,
        mathCurriculum: {
          ...prev.mathCurriculum,
          completedModules: {
            ...(prev.mathCurriculum?.completedModules || {}),
            [mod.id]: {
              completedAt: new Date().toISOString(),
              feynmanText: prev.mathCurriculum?.feynmanNotes?.[mod.id] || "",
            },
          },
        },
      }),
    });
  };

  const pillarStyle = MATH_PILLAR_STYLES[mod.pillar] || MATH_PILLAR_STYLES.Foundation;

  return (
    <div className="space-y-5">
      {/* Progress Overview + 9-Module Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Mental Math Curriculum (MM00–MM08)
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tabular-nums text-violet-700 dark:text-violet-300">
              {completedCount} / {MATH_CURRICULUM_MODULES.length} Mastered
            </span>
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-amber-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {MATH_CURRICULUM_MODULES.map((m) => {
            const active = m.id === activeId;
            const done = Boolean(mc.completedModules?.[m.id]);
            const st = MATH_PILLAR_STYLES[m.pillar] || MATH_PILLAR_STYLES.Foundation;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectModule?.(m.id)}
                className={`flex flex-col rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-violet-500 bg-violet-50/90 shadow-sm dark:border-violet-400 dark:bg-violet-950/45"
                    : "border-slate-200 bg-slate-50/60 hover:border-violet-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-violet-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold text-violet-700 dark:text-violet-300">
                      {m.id}
                    </span>
                    <span className={`rounded border px-1.5 py-0.2 font-mono text-[9px] font-semibold ${st.badge}`}>
                      {m.pillar}
                    </span>
                  </div>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                </div>
                <div className="mt-1 line-clamp-1 text-xs font-bold text-slate-900 dark:text-white">
                  {m.title}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Module Hero Banner */}
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-950 px-6 py-7 sm:px-8 sm:py-9 text-white">
          {!imgErr && mod.bannerPath && (
            <img
              src={mod.bannerPath}
              alt={mod.title}
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              onError={() => setImgErr(true)}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-violet-950/55" />
          <div className="text-amber-300">
            <MotifSvg motif={mod.bannerMotif} />
          </div>
          <div className="relative z-10 max-w-3xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-violet-500/25 border border-violet-300/35 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-violet-200">
                {mod.id}
              </span>
              <span className="rounded-md bg-white/10 border border-white/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                {mod.pillar}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-300">
                <Clock className="h-3 w-3" />
                ~{mod.estimatedMinutes} min
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  <CheckCircle2 className="h-3 w-3" />
                  Mastered
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {mod.title}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {mod.subtitle}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {mod.sources.map((src) => (
                <span
                  key={src}
                  className="rounded-md bg-slate-900/65 border border-slate-700/70 px-2 py-0.5 text-[10px] text-slate-300"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-7">
          <ReadAloudSection
            id={`math-curriculum-${mod.id}`}
            title={`${mod.id}: ${mod.title}`}
            subtitle={`Mental Math · ${mod.pillar}`}
            contentKey={mod.id}
          >
            <div className="space-y-7">
              {/* 80/20 MVE Banner */}
              <div className="rounded-2xl border border-amber-300/70 bg-amber-50/80 p-4 sm:p-5 dark:border-amber-700/60 dark:bg-amber-950/30">
                <div
                  data-speak-block="heading"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  80/20 Minimum Viable Rule
                </div>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-amber-950 dark:text-amber-100">
                  {mod.mveRule}
                </p>
              </div>

              {/* Mental Model Prose */}
              <section className="space-y-3">
                <div
                  data-speak-block="heading"
                  className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  The Mental Model (Why It Works)
                </div>
                <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {mod.mentalModel.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>

              {/* Technique Sections + Worked Examples */}
              <div className="space-y-6">
                {mod.sections.map((sec, sIdx) => (
                  <section
                    key={sIdx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">
                      {sec.heading}
                    </h3>
                    <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {(Array.isArray(sec.paragraphs) && sec.paragraphs.length > 0
                        ? sec.paragraphs
                        : [sec.prose]
                      ).map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                    {sec.visualId && (
                      <div data-read-aloud-ignore="true" className="pt-1 overflow-x-auto">
                        <MathVisualDiagram visualId={sec.visualId} />
                      </div>
                    )}
                    {sec.visualizeCue && (
                      <div
                        data-speak-block="paragraph"
                        className="flex items-start gap-2.5 rounded-xl border border-indigo-200/80 bg-indigo-50/75 px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed text-indigo-950 dark:border-indigo-700/60 dark:bg-indigo-950/40 dark:text-indigo-100"
                      >
                        <Eye className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                        <span>
                          <strong className="font-mono text-[10px] uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mr-1.5">
                            Pause &amp; Picture This
                          </strong>
                          {sec.visualizeCue}
                        </span>
                      </div>
                    )}
                    {sec.formula && (
                      <div
                        data-speak-block="paragraph"
                        className="inline-block rounded-xl border border-violet-200 bg-white px-3.5 py-2 font-mono text-xs sm:text-sm font-bold text-violet-900 shadow-sm dark:border-violet-800 dark:bg-slate-900 dark:text-violet-200"
                      >
                        {sec.formula}
                      </div>
                    )}

                    {sec.workedExamples?.map((ex, eIdx) => (
                      <div
                        key={eIdx}
                        className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            data-speak-block="heading"
                            className="font-mono text-xs font-bold text-slate-950 dark:text-white"
                          >
                            Worked Example: {ex.problem}
                          </span>
                          <span
                            data-read-aloud-ignore="true"
                            className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${pillarStyle.badge}`}
                          >
                            Mental Screen
                          </span>
                        </div>
                        <ol className="space-y-1.5">
                          {ex.steps.map((step, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-0.5 flex h-4.5 w-4.5 min-w-[18px] shrink-0 items-center justify-center rounded-full bg-violet-100 font-mono text-[10px] font-bold text-violet-800 dark:bg-violet-900/70 dark:text-violet-200"
                              >
                                {idx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        {ex.mentalScreenNote && (
                          <div
                            data-speak-block="paragraph"
                            className="flex items-start gap-2 rounded-lg border border-indigo-200/70 bg-indigo-50/70 px-3 py-2 text-xs text-indigo-900 dark:border-indigo-800/60 dark:bg-indigo-950/35 dark:text-indigo-200"
                          >
                            <Eye className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            <span>{ex.mentalScreenNote}</span>
                          </div>
                        )}
                      </div>
                    ))}

                    {sec.watchOut && (
                      <div
                        data-speak-block="paragraph"
                        className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200"
                      >
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>
                          <strong>Watch out:</strong> {sec.watchOut}
                        </span>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Quick Reference Table */}
              {mod.referenceTable && (
                <section data-read-aloud-ignore="true" className="space-y-2.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Quick Reference · {mod.referenceTable.caption}
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 font-mono text-[10px] uppercase text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                        <tr>
                          {mod.referenceTable.headers.map((h) => (
                            <th key={h} className="px-3.5 py-2.5 whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {mod.referenceTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-slate-900">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 leading-relaxed ${
                                  cIdx === 0
                                    ? "font-semibold text-slate-900 dark:text-white"
                                    : "font-mono text-[11px] text-slate-700 dark:text-slate-300"
                                }`}
                              >
                                {cell.replace(/\*\*/g, "")}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Inline Active-Recall Micro-Checks */}
              <section data-read-aloud-ignore="true" className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                    <Target className="h-3.5 w-3.5" />
                    Active-Recall Micro-Checks (+15 XP each)
                  </div>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {correctChecksCount} / {mod.microChecks.length} cleared
                  </span>
                </div>

                <div className="space-y-3">
                  {mod.microChecks.map((check, qIdx) => {
                    const cleared = Boolean(mc.microChecks?.[check.id]);
                    const picked = checkSelections[check.id] || (cleared ? check.answer : null);
                    const answered = Boolean(picked);
                    const isCorrect = picked === check.answer;
                    return (
                      <div
                        key={check.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                            {qIdx + 1}. {check.prompt}
                          </p>
                          {cleared && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          )}
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {check.options.map((opt) => {
                            const selectedThis = picked === opt;
                            const optIsRight = opt === check.answer;
                            let cls =
                              "border-slate-200 bg-white text-slate-800 hover:border-violet-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";
                            if (answered && selectedThis && isCorrect) {
                              cls =
                                "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200";
                            } else if (answered && selectedThis && !isCorrect) {
                              cls =
                                "border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-200";
                            } else if (answered && !isCorrect && optIsRight) {
                              cls =
                                "border-emerald-400 bg-emerald-50/60 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300";
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleSelectCheck(check, opt)}
                                className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <p
                            className={`text-xs leading-relaxed ${
                              isCorrect
                                ? "text-emerald-800 dark:text-emerald-300"
                                : "text-rose-700 dark:text-rose-300"
                            }`}
                          >
                            <strong>{isCorrect ? "Spot on." : "Try again / Key idea:"}</strong>{" "}
                            {check.explanation}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 2-Sentence Feynman Teach-Back Gate */}
              <section
                data-read-aloud-ignore="true"
                className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 sm:p-5 space-y-3 dark:border-indigo-800/70 dark:bg-indigo-950/25"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                    Feynman Teach-Back Gate (2 Plain Sentences)
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-indigo-700 dark:text-indigo-300">
                    {feynmanSentences} / 2 sentences
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                  {mod.feynmanPrompt}
                </p>
                <textarea
                  rows={3}
                  value={feynmanVal}
                  onChange={(e) => handleFeynmanChange(e.target.value)}
                  placeholder="Explain the core rule in your own plain words..."
                  className="w-full rounded-xl border border-indigo-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:border-indigo-800 dark:bg-slate-950 dark:text-slate-100"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Saved automatically. Marking mastered awards +75 XP.
                  </span>
                  <button
                    type="button"
                    onClick={handleMarkComplete}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-violet-600 text-white hover:bg-violet-500"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {isCompleted ? "Module Mastered" : "Mark Module Mastered (+75 XP)"}
                  </button>
                </div>
              </section>

              {/* Direct Practice Links ("Train This Now") */}
              <section data-read-aloud-ignore="true" className="space-y-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Train This Now — Jump Straight Into Drills
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {mod.practiceLinks.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => onLaunchPractice?.(link.target)}
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/80 to-white p-4 text-left hover:border-violet-500 hover:shadow-sm transition dark:border-violet-900/70 dark:from-violet-950/40 dark:to-slate-900 dark:hover:border-violet-500"
                    >
                      <div className="space-y-1">
                        <div className="text-xs sm:text-sm font-bold text-slate-950 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
                          {link.label}
                        </div>
                        <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                          {link.desc}
                        </p>
                      </div>
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white group-hover:bg-violet-500">
                        <Play className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Prev / Next Module Footer */}
              <div
                data-read-aloud-ignore="true"
                className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800"
              >
                {prevMod ? (
                  <button
                    type="button"
                    onClick={() => onSelectModule?.(prevMod.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {prevMod.id}: {prevMod.title}
                  </button>
                ) : (
                  <span />
                )}
                {nextMod && (
                  <button
                    type="button"
                    onClick={() => onSelectModule?.(nextMod.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-600 transition dark:bg-violet-600 dark:hover:bg-violet-500"
                  >
                    {nextMod.id}: {nextMod.title}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </ReadAloudSection>
        </div>
      </article>
    </div>
  );
}
