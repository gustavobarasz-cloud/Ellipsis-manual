"use client";
import { useCallback, useEffect, useState } from "react";

// The Sanctuary Journal lives only on this device, in localStorage.
// It is never written to personalState and never sent to /api/state.
export const SANCTUARY_JOURNAL_KEY = "sanctuary-journal-v1";

function readEntries() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SANCTUARY_JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((e) => e && typeof e === "object") : [];
  } catch {
    return [];
  }
}

function writeEntries(entries) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SANCTUARY_JOURNAL_KEY, JSON.stringify(entries));
  } catch {
    // Storage full or unavailable: keep the in-memory copy for this visit.
  }
}

export function useLocalSanctuaryJournal() {
  const [entries, setEntries] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setEntries(readEntries());
    setReady(true);
    const onStorage = (e) => {
      if (e.key === SANCTUARY_JOURNAL_KEY) setEntries(readEntries());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addEntry = useCallback((fields) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: new Date().toLocaleDateString([], { month: "short", day: "2-digit", year: "numeric" }),
      happened: String(fields.happened || ""),
      stage: String(fields.stage || ""),
      armor: String(fields.armor || ""),
      next: String(fields.next || ""),
    };
    setEntries((prev) => {
      const next = [entry, ...prev];
      writeEntries(next);
      return next;
    });
  }, []);

  const removeEntry = useCallback((id) => {
    setEntries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      writeEntries(next);
      return next;
    });
  }, []);

  return { entries, ready, addEntry, removeEntry };
}

export default useLocalSanctuaryJournal;
