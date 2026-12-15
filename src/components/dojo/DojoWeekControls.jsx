"use client";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Map as MapIcon } from "lucide-react";
import { RichInline } from "../shared/RichMarkdown";

/**
 * Clickable Week Map toggle replacing dead non-interactive assembly boxes.
 * Highlights ONLY the currently active day/part (`activeDay`), never misleadingly.
 */
export function DojoWeekRoadmapToggle({ items = [], activeDay, onSelectDay }) {
  const [open, setOpen] = useState(false);
  if (!items || items.length === 0) return null;

  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
      >
        <MapIcon className="h-3 w-3 text-slate-400" />
        Module Map ({items.length} parts)
        <ChevronDown
          className={`h-3 w-3 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isActive = item.id === activeDay;
            return (
              <button
                key={item.key || item.id}
                type="button"
                onClick={() => {
                  onSelectDay(item.id);
                  setOpen(false);
                }}
                className={`text-left rounded-xl border p-2.5 text-[11px] transition ${
                  isActive
                    ? "border-blue-500 bg-blue-50/70 ring-1 ring-blue-500/30 dark:border-blue-500 dark:bg-blue-950/40"
                    : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono font-bold ${
                      isActive
                        ? "text-blue-700 dark:text-blue-300"
                        : "text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.isExtended && (
                    <span className="font-mono text-[9px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      6MX · EM
                    </span>
                  )}
                </div>
                {item.summary && (
                  <div className="mt-0.5 text-slate-600 dark:text-slate-400 leading-snug">
                    {item.summary}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Single unified Day Sub-Tab strip placed directly above the lesson content.
 */
export function DojoDayTabBar({ dayTabs = [], activeDay, onSelectDay }) {
  return (
    <div className="no-print flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
      {dayTabs.map((dt) => {
        const active = activeDay === dt.id;
        return (
          <button
            key={dt.id}
            type="button"
            onClick={() => onSelectDay(dt.id)}
            className={`shrink-0 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
              active
                ? "border-blue-600 bg-blue-600 font-semibold text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {dt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Bottom Previous / Next part stepper for comfortable mobile reading.
 */
export function DojoPartPager({ dayTabs = [], activeDay, onSelectDay }) {
  const idx = dayTabs.findIndex((d) => d.id === activeDay);
  if (idx === -1 || dayTabs.length < 2) return null;
  const prev = idx > 0 ? dayTabs[idx - 1] : null;
  const next = idx < dayTabs.length - 1 ? dayTabs[idx + 1] : null;

  return (
    <div className="no-print flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
      {prev ? (
        <button
          type="button"
          onClick={() => onSelectDay(prev.id)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
          <span className="truncate max-w-[140px] sm:max-w-none">{prev.label}</span>
        </button>
      ) : (
        <span />
      )}

      {next ? (
        <button
          type="button"
          onClick={() => onSelectDay(next.id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <span className="truncate max-w-[140px] sm:max-w-none">{next.label}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}

const CALLOUT_TONES = {
  teal: {
    wrap: "border-l-2 border-teal-600 pl-4 py-1 text-slate-800 dark:border-teal-400 dark:text-slate-200",
    label: "text-teal-700 dark:text-teal-400",
  },
  rose: {
    wrap: "border-l-2 border-rose-500 bg-rose-50/40 pl-4 pr-3 py-2 text-rose-950 dark:border-rose-400 dark:bg-rose-950/20 dark:text-rose-200",
    label: "text-rose-700 dark:text-rose-300",
  },
  amber: {
    wrap: "border-l-2 border-amber-500 bg-amber-50/40 pl-4 pr-3 py-2 text-amber-950 dark:border-amber-400 dark:bg-amber-950/20 dark:text-amber-200",
    label: "text-amber-700 dark:text-amber-300",
  },
  indigo: {
    wrap: "border-l-2 border-indigo-500 pl-4 py-1 text-slate-800 dark:border-indigo-400 dark:text-slate-200",
    label: "text-indigo-700 dark:text-indigo-300",
  },
  slate: {
    wrap: "border-l-2 border-slate-300 pl-4 py-1 text-slate-700 dark:border-slate-700 dark:text-slate-300",
    label: "text-slate-500 dark:text-slate-400",
  },
};

export function EditorialCallout({ tone = "teal", label, children }) {
  if (!children) return null;
  const st = CALLOUT_TONES[tone] || CALLOUT_TONES.teal;

  return (
    <div className={`${st.wrap} text-sm leading-relaxed`}>
      {label && (
        <div
          data-speak-block="heading"
          className={`font-mono text-[10px] font-bold uppercase tracking-wider mb-1 ${st.label}`}
        >
          {label}
        </div>
      )}
      <div data-speak-leaf="paragraph">{children}</div>
    </div>
  );
}

export function EditorialTransfers({
  office,
  personal,
  officeLabel = "At Work",
  personalLabel = "Personal Life",
  glossaryTerms = null,
}) {
  if (!office && !personal) return null;

  return (
    <div className="border-y border-slate-200 py-4 grid gap-5 md:grid-cols-2 md:divide-x md:divide-slate-200 dark:border-slate-800 dark:md:divide-slate-800">
      {office && (
        <div className="space-y-1">
          <div
            data-speak-block="heading"
            className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300"
          >
            {officeLabel}
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <RichInline text={office} glossaryTerms={glossaryTerms} />
          </p>
        </div>
      )}
      {personal && (
        <div className="space-y-1 md:pl-5">
          <div
            data-speak-block="heading"
            className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300"
          >
            {personalLabel}
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <RichInline text={personal} glossaryTerms={glossaryTerms} />
          </p>
        </div>
      )}
    </div>
  );
}

export function EditorialAccordion({
  title,
  badge,
  badgeClassName,
  defaultOpen = false,
  children,
}) {
  if (!children) return null;

  return (
    <details
      open={defaultOpen || undefined}
      className="group border-t border-slate-200 pt-3 dark:border-slate-800"
    >
      <summary className="cursor-pointer list-none flex items-center justify-between gap-2 py-1 text-xs sm:text-sm font-semibold text-slate-800 hover:text-blue-700 dark:text-slate-200 dark:hover:text-blue-300">
        <span className="flex flex-wrap items-center gap-2">
          {badge && (
            <span
              data-read-aloud-ignore="true"
              className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                badgeClassName ||
                "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
              }`}
            >
              {badge}
            </span>
          )}
          <span>{title}</span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
      </summary>
      <div
        data-speak-leaf="paragraph"
        className="pt-3 pb-1 text-sm text-slate-700 leading-relaxed dark:text-slate-300"
      >
        {children}
      </div>
    </details>
  );
}
