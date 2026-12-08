"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Lock, Trash2 } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { LEGACY_MODULE_TO_DOJO_ROUTE } from "../../data/dojo/chaseHughesIntegration";

const LEGACY_MODULE_DEFAULT_WEEK = {
  M01: "W4",
  M02: "W5",
  M03: "B1",
  M04: "B1",
  M05: "B3",
  M06: "B2",
  M07: "B6",
  M08: "Br4",
  M09: "Br2",
  M10: "Br5",
  M11: "Bk5",
  M12: "Bk6",
};

const BELT_GROUPS = [
  { beltId: "white", beltLabel: "White Belt · Guard & Regulate" },
  { beltId: "blue", beltLabel: "Blue Belt · Read & Bond" },
  { beltId: "brown", beltLabel: "Brown Belt · Word, Reveal & Steer" },
  { beltId: "black", beltLabel: "Black Belt · Systems & Bridges" },
];

export default function DojoPostMortemClient({ weekList = [] }) {
  const searchParams = useSearchParams();
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const weekMap = useMemo(() => {
    const map = {};
    for (const w of weekList) {
      map[w.id] = w;
    }
    return map;
  }, [weekList]);

  const resolveInitialWeek = (paramWeek, paramMod) => {
    if (paramWeek && weekMap[paramWeek]) return paramWeek;
    if (paramMod) {
      const upper = paramMod.toUpperCase();
      if (weekMap[upper]) return upper;
      if (LEGACY_MODULE_DEFAULT_WEEK[upper]) return LEGACY_MODULE_DEFAULT_WEEK[upper];
    }
    return weekList[0]?.id || "W1";
  };

  const paramWeek = searchParams.get("week");
  const paramMod = searchParams.get("module");
  const [filterKey, setFilterKey] = useState("ALL");
  const [form, setForm] = useState({
    moduleId: resolveInitialWeek(paramWeek, paramMod),
    room: "",
    signal: "",
    counterMove: "",
    temptation: "",
  });

  useEffect(() => {
    if (paramWeek || paramMod) {
      const nextId = resolveInitialWeek(paramWeek, paramMod);
      setForm((f) => ({ ...f, moduleId: nextId }));
    }
  }, [paramWeek, paramMod, weekMap]);

  const logs = authenticated ? personalState?.postMortems || [] : [];
  const hasLegacyLogs = logs.some((l) => /^M\d+/i.test(l.moduleId || ""));

  const filteredLogs = logs.filter((l) => {
    if (filterKey === "ALL") return true;
    if (filterKey === "LEGACY") return /^M\d+/i.test(l.moduleId || "");
    if (filterKey.startsWith("BELT:")) {
      const targetBelt = filterKey.replace("BELT:", "");
      const wk = weekMap[l.moduleId];
      return wk?.beltId === targetBelt;
    }
    return l.moduleId === filterKey;
  });

  const handleSave = (e) => {
    e.preventDefault();
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    if (!form.room.trim() && !form.signal.trim()) return;
    const entry = {
      id: `PM-${Date.now().toString().slice(-4)}`,
      moduleId: form.moduleId,
      timestamp: new Date().toLocaleString([], {
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      room: form.room.trim() || "Live encounter",
      signal: form.signal.trim() || "(No signal logged)",
      counterMove: form.counterMove.trim() || "(No counter-move logged)",
      temptation: form.temptation.trim() || "(None logged)",
    };
    updatePersonalState((prev) => ({
      ...prev,
      postMortems: [entry, ...(prev.postMortems || [])],
    }));
    setForm((f) => ({ ...f, room: "", signal: "", counterMove: "", temptation: "" }));
  };

  const resolveEntryRoute = (idVal) => {
    if (weekMap[idVal]) {
      const w = weekMap[idVal];
      return {
        href: `/dojo/${w.beltId}?week=${w.id}`,
        badge: `${w.id} · ${w.beltLabel}`,
      };
    }
    const legacy = LEGACY_MODULE_TO_DOJO_ROUTE[idVal];
    if (legacy) {
      return {
        href: legacy.href,
        badge: `${idVal} → ${legacy.label}`,
      };
    }
    return { href: "/dojo", badge: idVal };
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6 pb-16">
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <Link
          href="/dojo"
          className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 mb-2 dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Dojo Belts
        </Link>
        <div className="font-mono text-[11px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Dojo Debrief Log · Private Reflection (W1–Bk6)
        </div>
        <h1 className="text-2xl font-bold text-slate-950 mt-0.5 dark:text-white">
          Field Post-Mortems
        </h1>
        <p className="text-xs text-slate-600 mt-1 dark:text-slate-400">
          Post-encounter reflection log linked directly to all 24 Dojo modules (W1–Bk6) and legacy telemetry entries. Stored strictly behind your personal passcode.
        </p>
      </div>

      {!authenticated ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3 dark:border-slate-700 dark:bg-slate-900">
          <Lock className="mx-auto h-6 w-6 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Personal Debrief Logs Are Locked
          </h2>
          <p className="max-w-md mx-auto text-xs text-slate-600 dark:text-slate-400">
            In Read-Only mode, your private post-mortems are hidden. Unlock with your personal
            passcode to view, record, and sync work debriefs.
          </p>
          <button
            type="button"
            onClick={() => setPasscodeModalOpen(true)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            Unlock Personal Workspace
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2 items-start">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-teal-600 bg-white p-5 space-y-3 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
                Live Fieldwork Debrief
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5 dark:text-slate-100">
                Log Field Post-Mortem
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block font-mono text-[10px] text-slate-500 mb-1">
                  LINKED DOJO MODULE
                </label>
                <select
                  value={form.moduleId}
                  onChange={(e) => setForm({ ...form, moduleId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-slate-900 font-mono dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                >
                  {BELT_GROUPS.map((grp) => (
                    <optgroup key={grp.beltId} label={grp.beltLabel}>
                      {weekList
                        .filter((w) => w.beltId === grp.beltId)
                        .map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.id} · {w.title}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] text-slate-500 mb-1">
                  ROOM / CONTEXT
                </label>
                <input
                  value={form.room}
                  onChange={(e) => setForm({ ...form, room: e.target.value })}
                  placeholder="Budget review, audit meeting..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] text-slate-500 mb-1">
                SIGNAL / CLUSTER / SYNTAX TRAP OBSERVED
              </label>
              <input
                value={form.signal}
                onChange={(e) => setForm({ ...form, signal: e.target.value })}
                placeholder="What cue, bait, or compliance step fired?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-slate-500 mb-1">
                COUNTER-MOVE / BREAK-LINE EXECUTED
              </label>
              <input
                value={form.counterMove}
                onChange={(e) => setForm({ ...form, counterMove: e.target.value })}
                placeholder="What exact move or silence hold did you run?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-rose-700 mb-1 dark:text-rose-300">
                OPERATOR&apos;S SHADOW / SELF-TEMPTATION
              </label>
              <textarea
                value={form.temptation}
                onChange={(e) => setForm({ ...form, temptation: e.target.value })}
                rows={3}
                placeholder="What temptation came up in you (over-explaining, correcting, brittle stillness)?"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-teal-600 py-2.5 font-mono font-bold text-white hover:bg-teal-500"
            >
              Save Post-Mortem Entry
            </button>
          </form>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Logged Encounters ({filteredLogs.length})
              </h3>
              <select
                value={filterKey}
                onChange={(e) => setFilterKey(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <option value="ALL">All Modules</option>
                <option value="BELT:white">All White Belt (W1–W6)</option>
                <option value="BELT:blue">All Blue Belt (B1–B6)</option>
                <option value="BELT:brown">All Brown Belt (Br1–Br6)</option>
                <option value="BELT:black">All Black Belt (Bk1–Bk6)</option>
                {hasLegacyLogs && <option value="LEGACY">Legacy Module Logs (M01–M12)</option>}
                {BELT_GROUPS.map((grp) => (
                  <optgroup key={grp.beltId} label={grp.beltLabel}>
                    {weekList
                      .filter((w) => w.beltId === grp.beltId)
                      .map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.id}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
            {filteredLogs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                No post-mortem entries logged for this filter yet.
              </div>
            ) : (
              filteredLogs.map((item) => {
                const target = resolveEntryRoute(item.moduleId);
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 border-l-4 border-l-teal-600 bg-white p-4 space-y-1.5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                      <Link
                        href={target.href}
                        className="text-teal-700 font-bold hover:underline dark:text-teal-300"
                      >
                        {item.id} · {target.badge}
                      </Link>
                      <div className="flex items-center gap-2">
                        <span>{item.timestamp}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updatePersonalState((prev) => ({
                              ...prev,
                              postMortems: prev.postMortems.filter(
                                (x) => x.id !== item.id
                              ),
                            }))
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.room}
                    </div>
                    <div>
                      <b className="font-mono text-[10px] text-amber-700">SIGNAL: </b>
                      <span className="text-slate-700 dark:text-slate-300">
                        {item.signal}
                      </span>
                    </div>
                    <div>
                      <b className="font-mono text-[10px] text-blue-700">COUNTER: </b>
                      <span className="text-slate-800 dark:text-slate-200">
                        {item.counterMove}
                      </span>
                    </div>
                    <div>
                      <b className="font-mono text-[10px] text-rose-700">SHADOW: </b>
                      <span className="text-slate-700 dark:text-slate-300">
                        {item.temptation}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
