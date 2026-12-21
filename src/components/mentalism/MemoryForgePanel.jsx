"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CloudFog,
  Compass,
  MapPin,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import mentalismData from "../../data/mentalism.json";
import {
  NAMES_FACES_DECK,
  PAO_STARTER_PRESETS,
  RULE_OF_FIVE_INTERVALS,
  getMajorHint,
  getPalaceReviewStatus,
} from "../../lib/mentalismForge";
import { getRoomRetrievabilitySummary } from "../../lib/mentalismFSRS";
import { playHitChime, playMissThud } from "../../lib/forgeAudio";
import GrandPalaceTourPanel from "./GrandPalaceTourPanel";
import PersonalPalacePanel from "./PersonalPalacePanel";
import { awardMentalismProgress } from "./useMentalismState";

const MODULE_IDS = [
  "CM00", "CM01", "CM02", "CM03", "CM04", "CM05",
  "CM06", "CM07", "CM08", "CM09", "CM10", "CM11", "CM12",
];

function PersonaAvatar({ card, hiddenName = false, size = "lg" }) {
  const [imgErr, setImgErr] = useState(false);
  const dim = size === "lg" ? "h-24 w-24 rounded-3xl text-2xl" : "h-12 w-12 rounded-xl text-sm";

  useEffect(() => {
    setImgErr(false);
  }, [card?.portraitPath]);

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden font-bold text-white shadow-md ${dim}`}
      style={{ backgroundColor: card.color }}
    >
      {!imgErr ? (
        <img
          src={card.portraitPath}
          alt={hiddenName ? "Mystery portrait" : card.name}
          className="h-full w-full object-cover object-top"
          onError={() => setImgErr(true)}
        />
      ) : (
        <span>{hiddenName ? "?" : card.initials}</span>
      )}
    </div>
  );
}

export default function MemoryForgePanel({
  state,
  updateMentalism,
  initialSubTool = "queue",
}) {
  const [subTool, setSubTool] = useState(initialSubTool); // queue | pao | palaces | names | decay

  useEffect(() => {
    if (["queue", "pao", "palaces", "names", "decay"].includes(initialSubTool)) {
      setSubTool(initialSubTool);
    }
  }, [initialSubTool]);

  const soundEnabled = state?.game?.soundEnabled !== false;

  // --- PAO Builder & 6-Digit Flash ---
  const [paoQuery, setPaoQuery] = useState("");
  const [flashDigits, setFlashDigits] = useState("");
  const [flashHidden, setFlashHidden] = useState(false);
  const [flashRecall, setFlashRecall] = useState({ p: "", a: "", o: "" });
  const [flashChecked, setFlashChecked] = useState(false);

  const paoTable = state?.paoTable || {};
  const filledPaoCount = Object.values(paoTable).filter(
    (e) => e?.person?.trim() || e?.action?.trim() || e?.object?.trim()
  ).length;

  const paoRows = useMemo(() => {
    const q = paoQuery.trim().toLowerCase();
    return Array.from({ length: 100 }, (_, i) => {
      const code = String(i).padStart(2, "0");
      const entry = paoTable[code] || { person: "", action: "", object: "" };
      return { code, major: getMajorHint(code), ...entry };
    }).filter((r) => {
      if (!q) return true;
      return (
        r.code.includes(q) ||
        r.major.toLowerCase().includes(q) ||
        (r.person || "").toLowerCase().includes(q) ||
        (r.action || "").toLowerCase().includes(q) ||
        (r.object || "").toLowerCase().includes(q)
      );
    });
  }, [paoTable, paoQuery]);

  const setPaoCell = (code, field, val) => {
    awardMentalismProgress(updateMentalism, {
      xpGain: 0,
      patchState: (prev) => ({
        ...prev,
        paoTable: {
          ...prev.paoTable,
          [code]: {
            ...(prev.paoTable?.[code] || { person: "", action: "", object: "" }),
            [field]: val,
          },
        },
      }),
    });
  };

  const loadStarterPresets = () => {
    awardMentalismProgress(updateMentalism, {
      xpGain: 30,
      patchState: (prev) => {
        const next = { ...prev.paoTable };
        for (const [code, preset] of Object.entries(PAO_STARTER_PRESETS)) {
          const cur = next[code];
          if (!cur || (!cur.person && !cur.action && !cur.object)) {
            next[code] = { ...preset };
          }
        }
        return { ...prev, paoTable: next };
      },
    });
  };

  const triggerSixDigitFlash = () => {
    const populatedCodes = Object.keys(paoTable).filter(
      (k) => paoTable[k]?.person || paoTable[k]?.action || paoTable[k]?.object
    );
    const pick = () =>
      populatedCodes.length >= 3
        ? populatedCodes[Math.floor(Math.random() * populatedCodes.length)]
        : String(Math.floor(Math.random() * 100)).padStart(2, "0");
    setFlashDigits(`${pick()}${pick()}${pick()}`);
    setFlashHidden(false);
    setFlashChecked(false);
    setFlashRecall({ p: "", a: "", o: "" });
    setTimeout(() => setFlashHidden(true), 2500);
  };

  // --- Names & Faces 24-Card Pool Sprint ---
  const [nfSize, setNfSize] = useState(10);
  const [nfDeck, setNfDeck] = useState(() => NAMES_FACES_DECK.slice(0, 10));
  const [nfPhase, setNfPhase] = useState("encode"); // encode | recall | score
  const [nfIdx, setNfIdx] = useState(0);
  const [nfPuns, setNfPuns] = useState({});
  const [nfGuesses, setNfGuesses] = useState({});
  const [nfTimerActive, setNfTimerActive] = useState(false);
  const [nfShuffled, setNfShuffled] = useState([]);

  const drawNamesDeck = (count = nfSize) => {
    const picked = [...NAMES_FACES_DECK].sort(() => Math.random() - 0.5).slice(0, count);
    setNfSize(count);
    setNfDeck(picked);
    setNfIdx(0);
    setNfPuns({});
    setNfGuesses({});
    setNfTimerActive(false);
    setNfPhase("encode");
  };

  const startNamesRecall = () => {
    setNfShuffled([...nfDeck].sort(() => Math.random() - 0.5));
    setNfGuesses({});
    setNfTimerActive(false);
    setNfPhase("recall");
  };

  useEffect(() => {
    if (nfPhase !== "encode" || !nfTimerActive) return undefined;
    const t = setTimeout(() => {
      if (nfIdx + 1 < nfDeck.length) setNfIdx((i) => i + 1);
      else startNamesRecall();
    }, 3000);
    return () => clearTimeout(t);
  }, [nfPhase, nfTimerActive, nfIdx, nfDeck.length]);

  const finishNamesScore = () => {
    const hits = nfShuffled.filter(
      (c) => (nfGuesses[c.id] || "").trim().toLowerCase() === c.name.toLowerCase()
    ).length;
    if (soundEnabled) {
      if (hits >= nfShuffled.length - 1) playHitChime(6);
      else playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: hits * 12 + (hits === nfShuffled.length ? 60 : 0),
      questId: "palace",
      patchState: (prev) => ({
        ...prev,
        speedDrills: {
          ...prev.speedDrills,
          names: {
            bestScore: Math.max(prev.speedDrills?.names?.bestScore || 0, hits),
          },
        },
      }),
    });
    setNfPhase("score");
  };

  const nfScore = nfShuffled.filter(
    (card) => (nfGuesses[card.id] || "").trim().toLowerCase() === card.name.toLowerCase()
  ).length;

  // --- Rule-of-Five + FSRS Matrix ---
  const palaceDecay = state?.palaceDecay || {};
  const fsrsLoci = state?.fsrsLoci || {};
  const togglePalaceReview = (modId, intervalIdx) => {
    awardMentalismProgress(updateMentalism, {
      xpGain: 15,
      questId: "palace",
      patchState: (prev) => {
        const existing = prev.palaceDecay?.[modId] || {
          reviews: [false, false, false, false, false],
          lastReviewedAt: null,
        };
        const reviews = [...(existing.reviews || [false, false, false, false, false])];
        reviews[intervalIdx] = !reviews[intervalIdx];
        return {
          ...prev,
          palaceDecay: {
            ...prev.palaceDecay,
            [modId]: { reviews, lastReviewedAt: new Date().toISOString() },
          },
        };
      },
    });
  };

  const activeNfCard = nfDeck[nfIdx];

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Memory Palace modes"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900/80"
      >
        {[
          { id: "queue", label: "52-Locus FSRS Tour", icon: Compass },
          { id: "pao", label: "00–99 PAO + Major", icon: Sparkles },
          { id: "palaces", label: "Personal Palaces", icon: MapPin },
          { id: "names", label: "Names & Faces (24)", icon: Users },
          { id: "decay", label: "Rule-of-Five Matrix", icon: CloudFog },
        ].map((item) => {
          const Icon = item.icon;
          const active = subTool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTool(item.id)}
              className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              {item.label}
            </button>
          );
        })}
      </div>

      {subTool === "queue" && (
        <GrandPalaceTourPanel state={state} updateMentalism={updateMentalism} />
      )}

      {subTool === "palaces" && (
        <PersonalPalacePanel state={state} updateMentalism={updateMentalism} />
      )}

      {subTool === "pao" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5 space-y-3 dark:border-violet-900/60 dark:bg-violet-950/25">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  6-Digit PAO Flash Drill
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Flashes three 2-digit pairs for 2.5s — combine Person, Action, and Object into one kinetic scene.
                </p>
              </div>
              <button
                type="button"
                onClick={triggerSixDigitFlash}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <Play className="h-3.5 w-3.5" />
                Flash 6 Digits
              </button>
            </div>
            {flashDigits && (
              <div className="space-y-3 pt-2">
                <div className="rounded-xl border border-violet-200 bg-white py-4 text-center font-mono text-3xl font-bold tracking-[0.25em] tabular-nums dark:border-violet-800 dark:bg-slate-950">
                  {flashHidden && !flashChecked
                    ? "•• •• ••"
                    : `${flashDigits.slice(0, 2)} ${flashDigits.slice(2, 4)} ${flashDigits.slice(4, 6)}`}
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {["p", "a", "o"].map((k, idx) => (
                    <input
                      key={k}
                      type="text"
                      placeholder={`${idx === 0 ? "Person" : idx === 1 ? "Action" : "Object"} (${flashHidden ? "??" : flashDigits.slice(idx * 2, idx * 2 + 2)})`}
                      value={flashRecall[k]}
                      onChange={(e) => setFlashRecall((r) => ({ ...r, [k]: e.target.value }))}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFlashChecked(true)}
                    className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-violet-600"
                  >
                    Reveal &amp; Compare
                  </button>
                  {flashChecked && (
                    <span className="text-xs text-slate-700 dark:text-slate-300">
                      <strong>{paoTable[flashDigits.slice(0, 2)]?.person || getMajorHint(flashDigits.slice(0, 2))}</strong>{" "}
                      → <strong>{paoTable[flashDigits.slice(2, 4)]?.action || getMajorHint(flashDigits.slice(2, 4))}</strong>{" "}
                      → <strong>{paoTable[flashDigits.slice(4, 6)]?.object || getMajorHint(flashDigits.slice(4, 6))}</strong>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  00–99 PAO Compression Table ({filledPaoCount} / 100 Filled)
                </h3>
                <p className="text-xs text-slate-500">
                  Major System consonant hints are shown beside every number to speed up creation.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" />
                  <input
                    type="text"
                    value={paoQuery}
                    onChange={(e) => setPaoQuery(e.target.value)}
                    placeholder="Filter 00–99 or sound..."
                    className="w-44 rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <button
                  type="button"
                  onClick={loadStarterPresets}
                  className="rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                >
                  Load 10 Starter Hooks
                </button>
              </div>
            </div>

            <div className="max-h-[420px] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-slate-50 dark:bg-slate-950">
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="w-12 px-3 py-2 font-mono text-[10px] uppercase text-slate-500">##</th>
                    <th className="w-28 px-2 py-2 font-mono text-[10px] uppercase text-slate-500">Major</th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">Person</th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">Action</th>
                    <th className="px-3 py-2 font-mono text-[10px] uppercase text-slate-500">Object</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paoRows.map((row) => (
                    <tr key={row.code}>
                      <td className="px-3 py-1.5 font-mono font-bold tabular-nums text-violet-700 dark:text-violet-400">
                        {row.code}
                      </td>
                      <td className="px-2 py-1 font-mono text-[10px] text-slate-400">
                        {row.major}
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.person || ""}
                          onChange={(e) => setPaoCell(row.code, "person", e.target.value)}
                          placeholder="Person..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.action || ""}
                          onChange={(e) => setPaoCell(row.code, "action", e.target.value)}
                          placeholder="Action..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                      <td className="px-2 py-1">
                        <input
                          type="text"
                          value={row.object || ""}
                          onChange={(e) => setPaoCell(row.code, "object", e.target.value)}
                          placeholder="Object..."
                          className="w-full rounded border border-transparent bg-transparent px-2 py-1 text-xs hover:border-slate-200 focus:border-violet-400 focus:bg-white focus:outline-none dark:hover:border-slate-700 dark:focus:bg-slate-950"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {subTool === "names" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              Draw from 24-Person Studio Pool
            </span>
            <div className="flex items-center gap-1.5">
              {[10, 15, 20].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => drawNamesDeck(n)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                    nfSize === n
                      ? "border-violet-600 bg-violet-600 text-white"
                      : "border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {nfPhase === "encode" && activeNfCard && (
            <div className="mx-auto max-w-lg space-y-4">
              <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                <span>Card {nfIdx + 1} / {nfDeck.length}</span>
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={nfTimerActive}
                    onChange={(e) => setNfTimerActive(e.target.checked)}
                    className="rounded text-violet-600"
                  />
                  Auto 3s Advance
                </label>
              </div>
              <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center space-y-3 dark:border-slate-800 dark:bg-slate-950">
                <PersonaAvatar card={activeNfCard} />
                <div>
                  <div className="text-xl font-bold text-slate-950 dark:text-white">
                    {activeNfCard.name}
                  </div>
                  <div className="text-xs font-medium text-violet-700 dark:text-violet-400">
                    {activeNfCard.role}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Landmark: {activeNfCard.hint}
                  </div>
                </div>
              </div>
              <input
                type="text"
                value={nfPuns[activeNfCard.id] || ""}
                onChange={(e) => setNfPuns((prev) => ({ ...prev, [activeNfCard.id]: e.target.value }))}
                placeholder="1-line kinetic facial pun..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={nfIdx === 0}
                  onClick={() => setNfIdx((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  ← Prev
                </button>
                {nfIdx + 1 < nfDeck.length ? (
                  <button
                    type="button"
                    onClick={() => setNfIdx((i) => i + 1)}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Next Card →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startNamesRecall}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Start Shuffled Recall →
                  </button>
                )}
              </div>
            </div>
          )}

          {nfPhase === "recall" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">Recall All {nfShuffled.length} Names</h3>
                <button
                  type="button"
                  onClick={finishNamesScore}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Score Recall
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {nfShuffled.map((card) => (
                  <div
                    key={card.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <PersonaAvatar card={card} hiddenName size="sm" />
                    <div className="flex-1 space-y-1">
                      <div className="text-[11px] text-slate-500">{card.role} · {card.hint}</div>
                      <input
                        type="text"
                        value={nfGuesses[card.id] || ""}
                        onChange={(e) => setNfGuesses((prev) => ({ ...prev, [card.id]: e.target.value }))}
                        placeholder="Full name..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {nfPhase === "score" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">Recall Score: {nfScore} / {nfShuffled.length}</h3>
                <button
                  type="button"
                  onClick={() => drawNamesDeck(nfSize)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  New Draw
                </button>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {nfShuffled.map((card) => {
                  const ok = (nfGuesses[card.id] || "").trim().toLowerCase() === card.name.toLowerCase();
                  return (
                    <div
                      key={card.id}
                      className={`rounded-xl border p-3 text-xs ${
                        ok
                          ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/35"
                          : "border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/35"
                      }`}
                    >
                      <div className="font-bold">
                        {card.name}{" "}
                        <span className="font-normal text-slate-500">
                          ({ok ? "matched" : `you: "${nfGuesses[card.id] || "—"}"`})
                        </span>
                      </div>
                      {nfPuns[card.id] && <div className="mt-0.5 text-slate-600 dark:text-slate-300">Pun: {nfPuns[card.id]}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {subTool === "decay" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-mono text-[10px] uppercase text-slate-500">Palace Room</th>
                <th className="px-3 py-3 text-center font-mono text-[10px] uppercase text-slate-500">FSRS R%</th>
                {RULE_OF_FIVE_INTERVALS.map((iv) => (
                  <th key={iv.index} className="px-3 py-3 text-center font-mono text-[10px] uppercase text-slate-500">
                    {iv.shortLabel}
                  </th>
                ))}
                <th className="px-4 py-3 font-mono text-[10px] uppercase text-slate-500">Status</th>
                <th className="px-4 py-3 text-right font-mono text-[10px] uppercase text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MODULE_IDS.map((modId) => {
                const mod = mentalismData.modules[modId];
                const roomState = palaceDecay[modId] || { reviews: [false, false, false, false, false] };
                const status = getPalaceReviewStatus(roomState);
                const fsrsSum = getRoomRetrievabilitySummary(mod.hotspots || [], fsrsLoci);
                return (
                  <tr key={modId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-3">
                      <span className="mr-2 font-mono font-bold text-violet-700 dark:text-violet-400">{modId}</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{mod.roomName}</span>
                    </td>
                    <td className="px-3 py-3 text-center font-mono font-bold tabular-nums">
                      {fsrsSum.reviewedCount > 0 ? `${fsrsSum.avgRetrievabilityPct}%` : "—"}
                    </td>
                    {RULE_OF_FIVE_INTERVALS.map((iv) => {
                      const done = Boolean(roomState.reviews?.[iv.index]);
                      return (
                        <td key={iv.index} className="px-3 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => togglePalaceReview(modId, iv.index)}
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-lg border transition ${
                              done
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : "border-slate-300 bg-white hover:border-violet-400 dark:border-slate-700 dark:bg-slate-950"
                            }`}
                          >
                            {done && <CheckCircle2 className="h-3.5 w-3.5" />}
                          </button>
                        </td>
                      );
                    })}
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          status.completedCount === 5
                            ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : status.due
                              ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                              : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {status.dueInLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/mentalism?module=${modId}&fog=1`}
                        className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
                      >
                        <CloudFog className="h-3 w-3" />
                        Fog Pass
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
