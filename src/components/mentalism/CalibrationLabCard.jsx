"use client";
import React from "react";
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Eye,
  MessageSquare,
  RotateCcw,
  Scale,
  Sparkles,
} from "lucide-react";
import { RichInline } from "../shared/RichMarkdown";

const ARCHETYPE_ICONS = {
  observation: Eye,
  dialogue: MessageSquare,
  briefing: Briefcase,
  stage: Sparkles,
  negotiation: Scale,
};

export default function CalibrationLabCard({
  lab,
  savedProgress = null,
  onSelectOption,
  onReset,
}) {
  if (!lab) return null;

  const selectedKey = savedProgress?.selectedKey || null;
  const selectedOpt = (lab.options || []).find((o) => o.key === selectedKey) || null;
  const status = !selectedOpt
    ? "neutral"
    : selectedOpt.isCorrect
      ? "calibrated"
      : "triggered";

  const Icon = ARCHETYPE_ICONS[lab.archetype] || Eye;

  const ringClass =
    status === "calibrated"
      ? "border-emerald-400 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-400/35 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300"
      : status === "triggered"
        ? "border-rose-400 bg-rose-50 text-rose-700 ring-4 ring-rose-500/35 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-300"
        : "border-violet-300 bg-violet-50 text-violet-700 ring-4 ring-violet-400/20 dark:border-violet-700 dark:bg-violet-950/60 dark:text-violet-300";

  return (
    <div
      data-read-aloud-ignore="true"
      className="my-6 rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50/60 via-white to-slate-50 p-5 shadow-sm dark:border-violet-900/60 dark:from-violet-950/25 dark:via-slate-900 dark:to-slate-950"
    >
      {/* Header with Reactive Vector Signal Medallion */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${ringClass}`}
            aria-label={`Calibration state: ${status}`}
          >
            <Icon className="h-5 w-5" />
            {status === "calibrated" && (
              <CheckCircle2 className="absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-full bg-white text-emerald-600 dark:bg-slate-900 dark:text-emerald-400" />
            )}
            {status === "triggered" && (
              <AlertTriangle className="absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-full bg-white text-rose-600 dark:bg-slate-900 dark:text-rose-400" />
            )}
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
              Pass 2 Calibration Lab · {lab.id}
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {lab.actorLabel}
            </h3>
            <div className="font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Signal state:{" "}
              <span
                className={
                  status === "calibrated"
                    ? "font-bold text-emerald-700 dark:text-emerald-400"
                    : status === "triggered"
                      ? "font-bold text-rose-700 dark:text-rose-400"
                      : "text-slate-600 dark:text-slate-300"
                }
              >
                {status === "calibrated"
                  ? "CALIBRATED"
                  : status === "triggered"
                    ? "TRIGGERED"
                    : "NEUTRAL"}
              </span>
            </div>
          </div>
        </div>

        {selectedOpt && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            Retry
          </button>
        )}
      </div>

      {/* Scenario */}
      <div className="mt-4 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
        <RichInline text={lab.scenario} />
      </div>

      {/* Prompt */}
      <div className="mt-3.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
        <RichInline text={lab.prompt} />
      </div>

      {/* Options */}
      <div className="mt-2.5 space-y-2">
        {(lab.options || []).map((opt) => {
          const isPicked = selectedKey === opt.key;
          const style = !isPicked
            ? "border-slate-200 bg-white hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700"
            : opt.isCorrect
              ? "border-emerald-400 bg-emerald-50/80 dark:border-emerald-600 dark:bg-emerald-950/40"
              : "border-rose-400 bg-rose-50/80 dark:border-rose-600 dark:bg-rose-950/40";

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelectOption(lab.id, opt)}
              className={`w-full rounded-xl border p-3.5 text-left transition ${style}`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                    !isPicked
                      ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      : opt.isCorrect
                        ? "bg-emerald-600 text-white"
                        : "bg-rose-600 text-white"
                  }`}
                >
                  {opt.key}
                </span>
                <div className="flex-1 space-y-1">
                  <div className="text-[13px] leading-relaxed text-slate-800 dark:text-slate-200">
                    <RichInline text={opt.text} />
                  </div>
                  {isPicked && (
                    <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-700/70 space-y-0.5">
                      <div
                        className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                          opt.isCorrect
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-rose-700 dark:text-rose-400"
                        }`}
                      >
                        {opt.tag}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <RichInline text={opt.feedback} />
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
