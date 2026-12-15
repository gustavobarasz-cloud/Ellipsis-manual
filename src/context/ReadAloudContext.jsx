"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_PREFS,
  PREFS_STORAGE_KEY,
} from "../lib/speech/types";
import { getSpeechEngine } from "../lib/speech/engineRegistry";
import { createWakeLockController } from "../lib/speech/wakeLock";

const ReadAloudContext = createContext(null);

function loadStoredPrefs() {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    const rate = Number(parsed?.rate);
    return {
      rate: Number.isFinite(rate) ? Math.min(2.5, Math.max(0.5, rate)) : 1,
      voiceId: typeof parsed?.voiceId === "string" ? parsed.voiceId : null,
      autoScroll:
        typeof parsed?.autoScroll === "boolean"
          ? parsed.autoScroll
          : DEFAULT_PREFS.autoScroll,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function saveStoredPrefs(prefs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore quota / private mode errors
  }
}

export function ReadAloudProvider({ children }) {
  const pathname = usePathname();
  const engine = useMemo(() => getSpeechEngine("web-speech"), []);

  // SSR-safe defaults; populated on client mount
  const [isSupported, setIsSupported] = useState(true);
  const [voices, setVoices] = useState([]);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [activeSession, setActiveSession] = useState(null);
  const [status, setStatus] = useState("idle"); // "idle" | "playing" | "paused"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const [error, setError] = useState(null);

  const sessionRef = useRef(null);
  const statusRef = useRef("idle");
  const currentIndexRef = useRef(0);
  const prefsRef = useRef(DEFAULT_PREFS);
  const playbackRunRef = useRef(0);
  const wakeLockRef = useRef(null);
  const prevPathnameRef = useRef(pathname);

  const engineInfo = useMemo(
    () => ({
      id: engine.id,
      label: engine.label,
      supportsBackgroundAudio: Boolean(engine.supportsBackgroundAudio),
    }),
    [engine]
  );

  // Initialize support, stored prefs, voices, and wake lock controller on client
  useEffect(() => {
    const supported = engine.isSupported();
    setIsSupported(supported);

    const loadedPrefs = loadStoredPrefs();
    prefsRef.current = loadedPrefs;
    setPrefs(loadedPrefs);

    if (supported) {
      setVoices(engine.getVoices());
    }
    const unsubVoices = engine.onVoicesChanged((nextVoices) => {
      setVoices(nextVoices);
    });
    const fallbackTimer = setTimeout(() => {
      if (supported) {
        setVoices(engine.getVoices());
      }
    }, 300);

    const wl = createWakeLockController((active) => {
      setWakeLockActive(active);
    });
    wakeLockRef.current = wl;

    return () => {
      clearTimeout(fallbackTimer);
      unsubVoices?.();
      playbackRunRef.current += 1;
      engine.stop();
      wl.destroy();
      wakeLockRef.current = null;
    };
  }, [engine]);

  const updateMediaSession = useCallback((session, playbackState) => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    try {
      if (session && typeof MediaMetadata === "function") {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: session.title || "Reading Aloud",
          artist: session.subtitle || "Behavioral Atlas",
          album: "Behavioral Intelligence Atlas",
        });
      } else if (!session) {
        navigator.mediaSession.metadata = null;
      }
      navigator.mediaSession.playbackState = playbackState || "none";
    } catch {
      // ignore unsupported MediaSession operations
    }
  }, []);

  const stop = useCallback(() => {
    playbackRunRef.current += 1;
    engine.stop();
    wakeLockRef.current?.release();
    sessionRef.current = null;
    statusRef.current = "idle";
    currentIndexRef.current = 0;
    setActiveSession(null);
    setStatus("idle");
    setCurrentIndex(0);
    setError(null);
    updateMediaSession(null, "none");
  }, [engine, updateMediaSession]);

  // Stop playback when navigating to a different route
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (sessionRef.current) {
        stop();
      }
    }
  }, [pathname, stop]);

  const speakAtIndex = useCallback(
    (idx) => {
      const session = sessionRef.current;
      if (!session || !Array.isArray(session.blocks) || session.blocks.length === 0) {
        stop();
        return;
      }

      const clampedIdx = Math.max(0, Math.min(idx, session.blocks.length - 1));
      const block = session.blocks[clampedIdx];
      if (!block) {
        stop();
        return;
      }

      currentIndexRef.current = clampedIdx;
      statusRef.current = "playing";
      setCurrentIndex(clampedIdx);
      setStatus("playing");
      setError(null);
      wakeLockRef.current?.acquire();
      updateMediaSession(session, "playing");

      const myRun = ++playbackRunRef.current;
      const { rate, voiceId } = prefsRef.current;

      engine.speak(
        block.text,
        { rate, voiceId },
        {
          onEnd: () => {
            if (playbackRunRef.current !== myRun) return;
            const latestSession = sessionRef.current;
            if (!latestSession) return;
            const nextIdx = clampedIdx + 1;
            if (nextIdx < latestSession.blocks.length) {
              speakAtIndex(nextIdx);
            } else {
              // Finished entire essay/section
              engine.stop();
              wakeLockRef.current?.release();
              sessionRef.current = null;
              statusRef.current = "idle";
              currentIndexRef.current = 0;
              setActiveSession(null);
              setStatus("idle");
              setCurrentIndex(0);
              updateMediaSession(null, "none");
            }
          },
          onError: (msg) => {
            if (playbackRunRef.current !== myRun) return;
            setError(msg || "Speech playback failed");
            statusRef.current = "paused";
            setStatus("paused");
            wakeLockRef.current?.release();
            updateMediaSession(sessionRef.current, "paused");
          },
        }
      );
    },
    [engine, stop, updateMediaSession]
  );

  const startSession = useCallback(
    ({ id, title, subtitle = "", blocks = [] }, startIndex = 0) => {
      if (!engine.isSupported()) {
        setIsSupported(false);
        return;
      }
      if (!Array.isArray(blocks) || blocks.length === 0) return;

      const clampedStart = Math.max(0, Math.min(startIndex, blocks.length - 1));
      const nextSession = { id, title, subtitle, blocks };
      sessionRef.current = nextSession;
      setActiveSession(nextSession);
      speakAtIndex(clampedStart);
    },
    [engine, speakAtIndex]
  );

  const updateSessionBlocks = useCallback((sessionId, newBlocks) => {
    const current = sessionRef.current;
    if (!current || current.id !== sessionId) return;
    if (!Array.isArray(newBlocks) || newBlocks.length === 0) return;

    const updated = { ...current, blocks: newBlocks };
    sessionRef.current = updated;
    setActiveSession(updated);

    if (currentIndexRef.current >= newBlocks.length) {
      const clamped = Math.max(0, newBlocks.length - 1);
      currentIndexRef.current = clamped;
      setCurrentIndex(clamped);
    }
  }, []);

  const clearIfActive = useCallback(
    (sessionId) => {
      if (sessionRef.current && sessionRef.current.id === sessionId) {
        stop();
      }
    },
    [stop]
  );

  const togglePlayPause = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;

    if (statusRef.current === "playing") {
      playbackRunRef.current += 1;
      engine.pause();
      wakeLockRef.current?.release();
      statusRef.current = "paused";
      setStatus("paused");
      updateMediaSession(session, "paused");
      return;
    }

    if (statusRef.current === "paused") {
      setError(null);
      statusRef.current = "playing";
      setStatus("playing");
      wakeLockRef.current?.acquire();
      updateMediaSession(session, "playing");

      const resumed = engine.resume({
        rate: prefsRef.current.rate,
        voiceId: prefsRef.current.voiceId,
      });
      if (!resumed) {
        speakAtIndex(currentIndexRef.current);
      }
    }
  }, [engine, speakAtIndex, updateMediaSession]);

  const jumpToBlock = useCallback(
    (index) => {
      const session = sessionRef.current;
      if (!session || session.blocks.length === 0) return;
      const clamped = Math.max(0, Math.min(index, session.blocks.length - 1));
      speakAtIndex(clamped);
    },
    [speakAtIndex]
  );

  const nextParagraph = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const nextIdx = Math.min(currentIndexRef.current + 1, session.blocks.length - 1);
    if (nextIdx !== currentIndexRef.current) {
      speakAtIndex(nextIdx);
    }
  }, [speakAtIndex]);

  const prevParagraph = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const prevIdx = Math.max(0, currentIndexRef.current - 1);
    if (prevIdx !== currentIndexRef.current || statusRef.current === "paused") {
      speakAtIndex(prevIdx);
    }
  }, [speakAtIndex]);

  const nextSection = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const idx = currentIndexRef.current;
    const target = session.blocks.find(
      (b) => b.index > idx && b.kind === "heading"
    );
    if (target) {
      speakAtIndex(target.index);
    }
  }, [speakAtIndex]);

  const prevSection = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const idx = currentIndexRef.current;
    const currentBlock = session.blocks[idx];
    const headingsBefore = session.blocks.filter(
      (b) => b.index < idx && b.kind === "heading"
    );

    if (headingsBefore.length === 0) {
      if (idx > 0) speakAtIndex(0);
      return;
    }

    const lastHeading = headingsBefore[headingsBefore.length - 1];
    if (currentBlock?.kind === "paragraph" && idx > lastHeading.index + 1) {
      speakAtIndex(lastHeading.index);
      return;
    }

    const priorHeading =
      headingsBefore.length >= 2
        ? headingsBefore[headingsBefore.length - 2]
        : null;
    speakAtIndex(priorHeading ? priorHeading.index : 0);
  }, [speakAtIndex]);

  const setRate = useCallback(
    (nextRateRaw) => {
      const rate = Math.min(2.5, Math.max(0.5, Number(nextRateRaw) || 1));
      const next = { ...prefsRef.current, rate };
      prefsRef.current = next;
      setPrefs(next);
      saveStoredPrefs(next);
      if (engine.restartCurrentChunk) {
        engine.restartCurrentChunk({ rate: next.rate, voiceId: next.voiceId });
      }
    },
    [engine]
  );

  const setVoiceId = useCallback(
    (voiceId) => {
      const next = { ...prefsRef.current, voiceId: voiceId || null };
      prefsRef.current = next;
      setPrefs(next);
      saveStoredPrefs(next);
      if (engine.restartCurrentChunk) {
        engine.restartCurrentChunk({ rate: next.rate, voiceId: next.voiceId });
      }
    },
    [engine]
  );

  const setAutoScroll = useCallback((enabled) => {
    const next = { ...prefsRef.current, autoScroll: Boolean(enabled) };
    prefsRef.current = next;
    setPrefs(next);
    saveStoredPrefs(next);
  }, []);

  // Wire hardware/OS media keys if supported
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    if (!activeSession) return;
    const ms = navigator.mediaSession;
    const safeHandle = (action, handler) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        // unsupported action
      }
    };
    safeHandle("play", () => {
      if (statusRef.current === "paused") togglePlayPause();
    });
    safeHandle("pause", () => {
      if (statusRef.current === "playing") togglePlayPause();
    });
    safeHandle("stop", stop);
    safeHandle("previoustrack", prevParagraph);
    safeHandle("nexttrack", nextParagraph);

    return () => {
      safeHandle("play", null);
      safeHandle("pause", null);
      safeHandle("stop", null);
      safeHandle("previoustrack", null);
      safeHandle("nexttrack", null);
    };
  }, [activeSession, nextParagraph, prevParagraph, stop, togglePlayPause]);

  const value = useMemo(
    () => ({
      isSupported,
      voices,
      prefs,
      activeSession,
      status,
      currentIndex,
      wakeLockActive,
      error,
      engineInfo,
      startSession,
      updateSessionBlocks,
      clearIfActive,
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
    }),
    [
      isSupported,
      voices,
      prefs,
      activeSession,
      status,
      currentIndex,
      wakeLockActive,
      error,
      engineInfo,
      startSession,
      updateSessionBlocks,
      clearIfActive,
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
    ]
  );

  return (
    <ReadAloudContext.Provider value={value}>
      {children}
    </ReadAloudContext.Provider>
  );
}

export function useReadAloud() {
  const ctx = useContext(ReadAloudContext);
  if (!ctx) {
    throw new Error("useReadAloud must be used within ReadAloudProvider");
  }
  return ctx;
}
