"use client";
import React, { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, Square } from "lucide-react";
import { useReadAloud } from "../../context/ReadAloudContext";
import {
  collectSpeakableBlocks,
  formatListenEstimate,
} from "../../lib/speech/textSanitizer";

export function ReadAloudSection({
  id,
  title,
  subtitle = "",
  contentKey = id,
  compact = false,
  quiet = false,
  className = "",
  children,
}) {
  const containerRef = useRef(null);
  const blocksRef = useRef([]);
  const [blockCount, setBlockCount] = useState(0);
  const [durationLabel, setDurationLabel] = useState("");

  const {
    isSupported,
    activeSession,
    status,
    currentIndex,
    prefs,
    startSession,
    updateSessionBlocks,
    clearIfActive,
    togglePlayPause,
    stop,
    jumpToBlock,
  } = useReadAloud();

  const isThisActive = activeSession?.id === id;
  const isThisActiveRef = useRef(isThisActive);
  isThisActiveRef.current = isThisActive;
  const prefsRateRef = useRef(prefs.rate);
  prefsRateRef.current = prefs.rate;

  // Scan speakable DOM blocks on mount or when contentKey changes
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const blocks = collectSpeakableBlocks(root);
    blocksRef.current = blocks;
    setBlockCount(blocks.length);
    setDurationLabel(formatListenEstimate(blocks, prefsRateRef.current));
  }, [id, contentKey]);

  // Update duration estimate when playback rate changes
  useEffect(() => {
    setDurationLabel(formatListenEstimate(blocksRef.current, prefs.rate));
  }, [prefs.rate]);

  // Re-scan if an inner <details> / EditorialAccordion opens or closes
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return undefined;

    const handleToggle = () => {
      const blocks = collectSpeakableBlocks(root);
      blocksRef.current = blocks;
      setBlockCount(blocks.length);
      setDurationLabel(formatListenEstimate(blocks, prefsRateRef.current));
      if (isThisActiveRef.current) {
        updateSessionBlocks(id, blocks);
      }
    };

    root.addEventListener("toggle", handleToggle, true);
    return () => root.removeEventListener("toggle", handleToggle, true);
  }, [id, updateSessionBlocks]);

  // Stop playback if this reading view unmounts or changes section ID
  useEffect(() => {
    return () => {
      clearIfActive(id);
    };
  }, [id, clearIfActive]);

  // Apply live highlight and optional auto-scroll to the active block
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const previous = root.querySelectorAll('[data-speak-active="true"]');
    for (let i = 0; i < previous.length; i += 1) {
      previous[i].removeAttribute("data-speak-active");
    }

    if (!isThisActive || status === "idle") return;

    const target = root.querySelector(`[data-speak-index="${currentIndex}"]`);
    if (!target) return;

    target.setAttribute("data-speak-active", "true");

    if (prefs.autoScroll) {
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  }, [isThisActive, status, currentIndex, prefs.autoScroll, blockCount]);

  const handlePrimaryClick = () => {
    if (isThisActive) {
      togglePlayPause();
      return;
    }
    const root = containerRef.current;
    if (!root) return;
    const blocks = collectSpeakableBlocks(root);
    blocksRef.current = blocks;
    setBlockCount(blocks.length);
    if (blocks.length === 0) return;
    startSession({ id, title, subtitle, blocks }, 0);
  };

  const handleContainerClick = (e) => {
    if (e.defaultPrevented) return;
    if (!isSupported) return;

    // Preserve text selection
    if (typeof window !== "undefined" && window.getSelection) {
      const sel = window.getSelection().toString().trim();
      if (sel.length > 0) return;
    }

    // Never intercept interactive controls, links, glossary chips, or ignored subtrees
    if (
      e.target?.closest?.(
        'a, button, input, textarea, select, label, summary, [data-read-aloud-ignore="true"]'
      )
    ) {
      return;
    }

    const root = containerRef.current;
    if (!root) return;

    const targetBlock = e.target?.closest?.("[data-speak-index]");
    if (!targetBlock || !root.contains(targetBlock)) return;

    const blocks = collectSpeakableBlocks(root);
    blocksRef.current = blocks;
    setBlockCount(blocks.length);

    const clickedIdx = blocks.findIndex((b) => b.el === targetBlock);
    if (clickedIdx === -1) return;

    if (isThisActive && clickedIdx === currentIndex) {
      togglePlayPause();
    } else if (isThisActive) {
      updateSessionBlocks(id, blocks);
      jumpToBlock(clickedIdx);
    } else {
      startSession({ id, title, subtitle, blocks }, clickedIdx);
    }
  };

  const totalInSession = activeSession?.blocks?.length || blockCount;

  return (
    <div
      ref={containerRef}
      data-read-aloud-root={id}
      onClick={handleContainerClick}
      className={className}
    >
      {isSupported && blockCount > 0 && (
        <div
          data-read-aloud-ignore="true"
          className={`no-print flex flex-wrap items-center justify-between gap-2.5 rounded-xl border transition ${
            compact ? "mb-4 px-3 py-2" : "mb-5 px-3.5 py-2.5"
          } ${
            isThisActive
              ? "border-teal-300 bg-teal-50/70 dark:border-teal-800/80 dark:bg-teal-950/30"
              : "border-slate-200/90 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/60"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                isThisActive
                  ? "bg-teal-600 text-white hover:bg-teal-500"
                  : "border border-slate-200 bg-white text-slate-800 hover:border-teal-300 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-700 dark:hover:text-teal-300"
              }`}
            >
              {isThisActive ? (
                status === "playing" ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Resume
                  </>
                )
              ) : (
                <>
                  <Headphones className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  Listen
                </>
              )}
            </button>

            {!quiet && (
            <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {isThisActive
                ? `${status === "paused" ? "Paused" : "Reading"} ${currentIndex + 1} / ${totalInSession}`
                : durationLabel}
            </span>
            )}

            {isThisActive && (
              <button
                type="button"
                onClick={stop}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Stop reading aloud"
              >
                <Square className="h-3 w-3 fill-current" />
                Stop
              </button>
            )}
          </div>

          <span className="hidden sm:inline text-[11px] text-slate-400 dark:text-slate-500">
            Click any heading or paragraph to start there
          </span>
        </div>
      )}

      {children}
    </div>
  );
}
