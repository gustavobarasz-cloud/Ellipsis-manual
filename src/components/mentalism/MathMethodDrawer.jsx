"use client";
import React, { useEffect, useState } from "react";
import { AlertTriangle, ArrowRight, BookOpen, Square, Volume2, X } from "lucide-react";
import { METHOD_CHEAT_CARDS } from "../../data/mathCurriculum";
import { speakMathText, stopMathSpeech } from "../../lib/forgeAudio";

export default function MathMethodDrawer({ cardKey, open, onClose, onOpenLesson }) {
  const card = cardKey ? METHOD_CHEAT_CARDS[cardKey] : null;
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!open) {
      stopMathSpeech();
      setSpeaking(false);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    stopMathSpeech();
    setSpeaking(false);
  }, [cardKey]);

  useEffect(() => () => stopMathSpeech(), []);

  if (!open || !card) return null;

  const handleToggleSpeak = () => {
    if (speaking) {
      stopMathSpeech();
      setSpeaking(false);
      return;
    }
    const script = `${card.title}. Core rule: ${card.rule}. Steps: ${card.steps.join(". ")}. Worked example: ${card.example}. Common trap: ${card.trap}`;
    setSpeaking(true);
    speakMathText(script, null, { onEnd: () => setSpeaking(false) });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${card.title} method card`}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
              <BookOpen className="h-3.5 w-3.5" />
              Method Cheat-Card · {card.moduleId}
            </div>
            <h2 className="text-base font-bold text-slate-950 dark:text-white">
              {card.title}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleSpeak}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                speaking
                  ? "border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300 hover:text-violet-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-600"
              }`}
              aria-label={speaking ? "Stop reading method card" : "Listen to method card"}
            >
              {speaking ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  Stop
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  Listen
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Close method card"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div className="rounded-xl border border-violet-200 bg-violet-50/80 p-3.5 dark:border-violet-800/70 dark:bg-violet-950/40">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              Core Rule
            </div>
            <p className="mt-1 font-mono text-xs sm:text-sm font-semibold leading-relaxed text-violet-950 dark:text-violet-100">
              {card.rule}
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Step-by-Step Execution
            </div>
            <ol className="space-y-2">
              {card.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 font-mono text-[10px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/35">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Worked Example
            </div>
            <p className="mt-1 font-mono text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
              {card.example}
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-800/70 dark:bg-amber-950/35">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              Common Trap
            </div>
            <p className="mt-1 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
              {card.trap}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Back to Drill
          </button>
          {onOpenLesson && (
            <button
              type="button"
              onClick={() => {
                const modId = card.moduleId;
                onClose?.();
                onOpenLesson(modId);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition"
            >
              Open Full Lesson ({card.moduleId})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
