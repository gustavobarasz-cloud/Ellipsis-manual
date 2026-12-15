"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ChevronsLeft,
  ChevronsRight,
  LocateFixed,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Smartphone,
  Volume2,
  X,
} from "lucide-react";
import { useReadAloud } from "../../context/ReadAloudContext";
import { SPEED_PRESETS } from "../../lib/speech/types";

const QUICK_RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];

export function ReadAloudPlayer() {
  const {
    activeSession,
    status,
    currentIndex,
    prefs,
    voices,
    wakeLockActive,
    error,
    engineInfo,
    togglePlayPause,
    stop,
    jumpToBlock,
    nextParagraph,
    prevParagraph,
    nextSection,
    prevSection,
    setRate,
    setVoiceId,
    setAutoScroll,
  } = useReadAloud();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const popoverRef = useRef(null);
  const settingsBtnRef = useRef(null);

  useEffect(() => {
    if (!activeSession) {
      setSettingsOpen(false);
    }
  }, [activeSession]);

  useEffect(() => {
    if (!settingsOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSettingsOpen(false);
      }
    };

    const handlePointerDown = (e) => {
      const inPopover = popoverRef.current && popoverRef.current.contains(e.target);
      const inBtn = settingsBtnRef.current && settingsBtnRef.current.contains(e.target);
      if (!inPopover && !inBtn) {
        setSettingsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [settingsOpen]);

  const blocks = useMemo(() => activeSession?.blocks || [], [activeSession]);
  const total = blocks.length;
  const currentBlock = blocks[currentIndex] || null;

  const headings = useMemo(
    () => blocks.filter((b) => b.kind === "heading"),
    [blocks]
  );

  const groupedVoices = useMemo(() => {
    const groups = {
      Recommended: [],
      English: [],
      Spanish: [],
      Other: [],
    };
    for (const v of voices) {
      const bucket = groups[v.group] || groups.Other;
      bucket.push(v);
    }
    return groups;
  }, [voices]);

  if (!activeSession || total === 0) return null;

  const progressPct = Math.min(100, Math.max(0, ((currentIndex + 1) / total) * 100));
  const hasPrevSection = headings.length > 0 && currentIndex > 0;
  const hasNextSection = blocks.some(
    (b) => b.index > currentIndex && b.kind === "heading"
  );

  const cycleQuickSpeed = () => {
    const idx = QUICK_RATES.findIndex((r) => Math.abs(r - prefs.rate) < 0.05);
    const next = QUICK_RATES[(idx + 1) % QUICK_RATES.length];
    setRate(next);
  };

  return (
    <div
      data-read-aloud-ignore="true"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-950/95 dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
      role="region"
      aria-label="Read aloud player"
    >
      {/* Top hairline progress bar */}
      <div className="h-[2.5px] w-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-teal-600 transition-all duration-200 dark:bg-teal-400"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-3 sm:px-6 py-2.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          {/* Track info */}
          <div className="min-w-0 flex-1 flex items-center justify-between gap-2">
            <div className="min-w-0">
              {activeSession.subtitle && (
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 truncate">
                  {activeSession.subtitle}
                </div>
              )}
              <div className="flex items-center gap-2 min-w-0">
                <span className="truncate text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {activeSession.title}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 truncate">
                <span>
                  {status === "paused" ? "Paused · " : ""}
                  Para {currentIndex + 1}/{total}
                </span>
                {currentBlock?.sectionTitle && (
                  <span className="hidden sm:inline truncate text-slate-400 dark:text-slate-500">
                    · {currentBlock.sectionTitle}
                  </span>
                )}
              </div>
            </div>

            {/* Mobile quick close button on top row */}
            <button
              type="button"
              onClick={stop}
              className="sm:hidden shrink-0 rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900"
              aria-label="Stop reading aloud"
              title="Stop & close player"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Transport + Utilities */}
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
            {/* Transport group */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={prevSection}
                disabled={!hasPrevSection}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 disabled:pointer-events-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Previous section"
                title="Previous section"
              >
                <ChevronsLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={prevParagraph}
                disabled={currentIndex <= 0 && status === "playing"}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 disabled:pointer-events-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Previous paragraph"
                title="Previous paragraph"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-white shadow-sm hover:bg-teal-500 transition"
                aria-label={status === "playing" ? "Pause reading" : "Resume reading"}
                title={status === "playing" ? "Pause" : "Resume"}
              >
                {status === "playing" ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" />
                )}
              </button>

              <button
                type="button"
                onClick={nextParagraph}
                disabled={currentIndex >= total - 1}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 disabled:pointer-events-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Next paragraph"
                title="Next paragraph"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={nextSection}
                disabled={!hasNextSection}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-35 disabled:pointer-events-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="Next section"
                title="Next section"
              >
                <ChevronsRight className="h-4 w-4" />
              </button>
            </div>

            {/* Utility group */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={cycleQuickSpeed}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700"
                title="Cycle playback speed"
                aria-label={`Playback speed ${prefs.rate}x`}
              >
                {prefs.rate}×
              </button>

              <button
                type="button"
                onClick={() => setAutoScroll(!prefs.autoScroll)}
                aria-pressed={prefs.autoScroll}
                className={`rounded-lg border p-2 transition ${
                  prefs.autoScroll
                    ? "border-teal-300 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                }`}
                title={
                  prefs.autoScroll
                    ? "Auto-scroll active paragraph: ON"
                    : "Auto-scroll active paragraph: OFF"
                }
                aria-label="Toggle auto-scroll"
              >
                <LocateFixed className="h-3.5 w-3.5" />
              </button>

              <button
                ref={settingsBtnRef}
                type="button"
                onClick={() => setSettingsOpen((v) => !v)}
                aria-expanded={settingsOpen}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
                  settingsOpen
                    ? "border-teal-500 bg-teal-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
                title="Voice, speed & section jump settings"
                aria-label="Open voice and reading settings"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Voice</span>
              </button>

              <button
                type="button"
                onClick={stop}
                className="hidden sm:inline-flex rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
                aria-label="Stop reading aloud"
                title="Stop & close player"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Settings & Section Jump Popover */}
        {settingsOpen && (
          <div
            ref={popoverRef}
            className="absolute bottom-full right-3 sm:right-6 mb-2.5 w-[min(22rem,calc(100vw-1.5rem))] max-h-[calc(100vh-11rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl space-y-4 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                <Volume2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                Voice &amp; Playback
              </div>
              <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                {engineInfo.label}
              </span>
            </div>

            {/* Speed Presets */}
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Speed
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {SPEED_PRESETS.map((preset) => {
                  const active = Math.abs(prefs.rate - preset) < 0.01;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRate(preset)}
                      className={`rounded-lg border py-1.5 font-mono text-xs tabular-nums transition ${
                        active
                          ? "border-teal-600 bg-teal-600 font-semibold text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      }`}
                    >
                      {preset}×
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Voice Dropdown */}
            <div className="space-y-1.5">
              <label
                htmlFor="read-aloud-voice-select"
                className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500"
              >
                Voice ({voices.length} available)
              </label>
              <select
                id="read-aloud-voice-select"
                value={prefs.voiceId || ""}
                onChange={(e) => setVoiceId(e.target.value || null)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="">Auto (Best available)</option>
                {Object.entries(groupedVoices).map(([groupName, list]) => {
                  if (!list || list.length === 0) return null;
                  return (
                    <optgroup key={groupName} label={groupName}>
                      {list.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </div>

            {/* Auto-Scroll Toggle */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div>
                <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  Auto-scroll active paragraph
                </div>
                <div className="text-[11px] text-slate-500">
                  Keeps the highlighted block centered
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.autoScroll}
                onClick={() => setAutoScroll(!prefs.autoScroll)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  prefs.autoScroll
                    ? "bg-teal-600"
                    : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                    prefs.autoScroll ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Jump to Section */}
            {headings.length >= 2 && (
              <div className="space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Jump to Section ({headings.length})
                </div>
                <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                  {headings.map((h) => {
                    const isCurrent =
                      currentIndex === h.index ||
                      currentBlock?.sectionIndex === h.index;
                    return (
                      <button
                        key={h.index}
                        type="button"
                        aria-current={isCurrent ? "true" : undefined}
                        onClick={() => jumpToBlock(h.index)}
                        className={`w-full text-left rounded-lg px-2.5 py-1.5 text-xs transition truncate ${
                          isCurrent
                            ? "bg-teal-50 font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                            : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                      >
                        {h.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Wake Lock / Mobile Note */}
            <div className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-snug text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              <Smartphone
                className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                  wakeLockActive ? "text-teal-600 dark:text-teal-400" : ""
                }`}
              />
              <span>
                {wakeLockActive
                  ? "Screen wake lock active — browser speech plays while the screen stays awake."
                  : "Browser speech stays active while the screen is awake (AI lock-screen audio can be plugged in later)."}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
