"use client";
import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Eraser,
  Hash,
  MapPin,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Type,
} from "lucide-react";
import {
  PERSONAL_PALACE_BLUEPRINTS,
  generateSpeedCards,
  generateSpeedNumbers,
  generateSpeedWords,
} from "../../lib/mentalismForge";
import { playHitChime, playMissThud } from "../../lib/forgeAudio";
import { awardMentalismProgress } from "./useMentalismState";

const SUIT_TONE = {
  slate: "text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600",
  rose: "text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-700",
  blue: "text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-700",
  emerald: "text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700",
};

function RealWorldBuilder({ state, updateMentalism }) {
  const palaces = state?.personalPalaces || [];
  const [selectedId, setSelectedId] = useState(palaces[0]?.id || null);
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState("temporary");
  const [newLocusLabel, setNewLocusLabel] = useState("");
  const [newLocusAngle, setNewLocusAngle] = useState("Eye-Level");

  const activePalace = palaces.find((p) => p.id === selectedId) || palaces[0] || null;

  const recommendedTemp = useMemo(() => {
    const temps = palaces.filter((p) => p.type === "temporary");
    if (temps.length === 0) return null;
    return [...temps].sort(
      (a, b) => (Date.parse(a.lastUsedAt || 0) || 0) - (Date.parse(b.lastUsedAt || 0) || 0)
    )[0];
  }, [palaces]);

  const cloneBlueprint = (bp) => {
    const id = `palace-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const next = {
      id,
      name: bp.name,
      type: bp.type,
      lastUsedAt: null,
      loci: bp.loci.map((l, idx) => ({ ...l, id: `${id}-l${idx}`, item: "" })),
    };
    awardMentalismProgress(updateMentalism, {
      xpGain: 40,
      patchState: (prev) => ({
        ...prev,
        personalPalaces: [...(prev.personalPalaces || []), next],
      }),
    });
    setSelectedId(id);
  };

  const createCustomPalace = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = `palace-${Date.now()}`;
    const next = {
      id,
      name: newName.trim(),
      type: newType,
      lastUsedAt: null,
      loci: [],
    };
    updateMentalism((prev) => ({
      ...prev,
      personalPalaces: [...(prev.personalPalaces || []), next],
    }));
    setSelectedId(id);
    setNewName("");
  };

  const addLocus = (e) => {
    e.preventDefault();
    if (!activePalace || !newLocusLabel.trim()) return;
    const locus = {
      id: `${activePalace.id}-l-${Date.now()}`,
      label: newLocusLabel.trim(),
      angle: newLocusAngle,
      item: "",
    };
    awardMentalismProgress(updateMentalism, {
      xpGain: 10,
      patchState: (prev) => ({
        ...prev,
        personalPalaces: (prev.personalPalaces || []).map((p) =>
          p.id === activePalace.id ? { ...p, loci: [...p.loci, locus] } : p
        ),
      }),
    });
    setNewLocusLabel("");
  };

  const updateLocusItem = (locusId, val) => {
    if (!activePalace) return;
    updateMentalism((prev) => ({
      ...prev,
      personalPalaces: (prev.personalPalaces || []).map((p) =>
        p.id === activePalace.id
          ? {
              ...p,
              lastUsedAt: new Date().toISOString(),
              loci: p.loci.map((l) => (l.id === locusId ? { ...l, item: val } : l)),
            }
          : p
      ),
    }));
  };

  const sweepPalace = (palaceId) => {
    updateMentalism((prev) => ({
      ...prev,
      personalPalaces: (prev.personalPalaces || []).map((p) =>
        p.id === palaceId
          ? { ...p, loci: p.loci.map((l) => ({ ...l, item: "" })) }
          : p
      ),
    }));
  };

  const deletePalace = (palaceId) => {
    updateMentalism((prev) => ({
      ...prev,
      personalPalaces: (prev.personalPalaces || []).filter((p) => p.id !== palaceId),
    }));
    if (selectedId === palaceId) setSelectedId(null);
  };

  return (
    <div className="space-y-4">
      {/* Blueprint Starters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] font-bold uppercase text-slate-500">
          1-Click Starters:
        </span>
        {PERSONAL_PALACE_BLUEPRINTS.map((bp) => (
          <button
            key={bp.id}
            type="button"
            onClick={() => cloneBlueprint(bp)}
            className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
          >
            <Plus className="h-3 w-3" />
            {bp.name}
          </button>
        ))}
      </div>

      {recommendedTemp && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2 text-xs text-teal-900 dark:border-teal-800 dark:bg-teal-950/35 dark:text-teal-200">
          <strong>Anti-Ghosting Rotation:</strong> Least-recently-used temporary palace is{" "}
          <strong>{recommendedTemp.name}</strong>.
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Palace List */}
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <form onSubmit={createCustomPalace} className="space-y-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New real-world palace name..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <div className="flex gap-2">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="temporary">Temporary (Reusable)</option>
                <option value="permanent">Permanent (Long-Term)</option>
              </select>
              <button
                type="submit"
                className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white"
              >
                Create
              </button>
            </div>
          </form>

          <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            {palaces.length === 0 ? (
              <p className="text-xs text-slate-400">
                No personal palaces yet. Click a starter above or build your own home route!
              </p>
            ) : (
              palaces.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition ${
                    activePalace?.id === p.id
                      ? "border-violet-500 bg-violet-50 dark:border-violet-500 dark:bg-violet-950/40"
                      : "border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-bold text-slate-900 dark:text-white">
                      {p.name}
                    </div>
                    <div className="font-mono text-[10px] uppercase text-slate-500">
                      {p.type} · {p.loci.length} loci
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Active Palace Editor */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          {!activePalace ? (
            <div className="py-10 text-center text-xs text-slate-400">
              Select or create a palace to add loci and park items.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {activePalace.name}
                  </h3>
                  <div className="font-mono text-[10px] uppercase text-violet-700 dark:text-violet-400">
                    {activePalace.type} Palace · {activePalace.loci.length} Loci
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => sweepPalace(activePalace.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    Sweep Items
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePalace(activePalace.id)}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:text-rose-600 dark:border-slate-700"
                    aria-label="Delete palace"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
                {activePalace.loci.map((l, idx) => (
                  <div
                    key={l.id}
                    className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950"
                  >
                    <span className="font-mono text-[10px] font-bold text-violet-700 dark:text-violet-400">
                      #{idx + 1}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white min-w-[140px]">
                      {l.label}
                    </span>
                    <span className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[9px] uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {l.angle}
                    </span>
                    <input
                      type="text"
                      value={l.item || ""}
                      onChange={(e) => updateLocusItem(l.id, e.target.value)}
                      placeholder="Parked image / item..."
                      className="flex-1 min-w-[150px] rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                ))}
              </div>

              <form onSubmit={addLocus} className="flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <input
                  type="text"
                  value={newLocusLabel}
                  onChange={(e) => setNewLocusLabel(e.target.value)}
                  placeholder="Add locus (e.g., Bookshelf Brass Lamp)..."
                  className="flex-1 min-w-[180px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                <select
                  value={newLocusAngle}
                  onChange={(e) => setNewLocusAngle(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="Low">Low</option>
                  <option value="Eye-Level">Eye-Level</option>
                  <option value="High">High</option>
                </select>
                <button
                  type="submit"
                  className="rounded-lg bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Add Locus
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SpeedArena({ state, updateMentalism }) {
  const soundEnabled = state?.game?.soundEnabled !== false;
  const [drill, setDrill] = useState("numbers"); // numbers | words | cards
  const [size, setSize] = useState(20);
  const [phase, setPhase] = useState("setup"); // setup | memorize | recall | score

  const [digits, setDigits] = useState("");
  const [digitGuess, setDigitGuess] = useState("");
  const [words, setWords] = useState([]);
  const [wordGuesses, setWordGuesses] = useState([]);
  const [cards, setCards] = useState([]);
  const [cardIdx, setCardIdx] = useState(0);

  const startDrill = (nextDrill = drill) => {
    setDrill(nextDrill);
    if (nextDrill === "numbers") {
      setDigits(generateSpeedNumbers(size));
      setDigitGuess("");
    } else if (nextDrill === "words") {
      const w = generateSpeedWords(Math.min(30, size));
      setWords(w);
      setWordGuesses(Array(w.length).fill(""));
    } else {
      setCards(generateSpeedCards(Math.min(52, size)));
      setCardIdx(0);
    }
    setPhase("memorize");
  };

  const scoreNumbers = () => {
    const clean = digitGuess.replace(/\D/g, "");
    let hits = 0;
    for (let i = 0; i < digits.length; i++) {
      if (clean[i] === digits[i]) hits += 1;
    }
    if (soundEnabled) {
      if (hits === digits.length) playHitChime(6);
      else playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: hits * 4 + (hits === digits.length ? 40 : 0),
      questId: "palace",
      patchState: (prev) => ({
        ...prev,
        speedDrills: {
          ...prev.speedDrills,
          numbers: {
            bestScore: Math.max(prev.speedDrills?.numbers?.bestScore || 0, hits),
            bestLen: Math.max(prev.speedDrills?.numbers?.bestLen || 0, digits.length),
          },
        },
      }),
    });
    setPhase("score");
  };

  const scoreWords = () => {
    let hits = 0;
    words.forEach((w, i) => {
      if ((wordGuesses[i] || "").trim().toLowerCase() === w.toLowerCase()) hits += 1;
    });
    if (soundEnabled) {
      if (hits >= words.length - 1) playHitChime(5);
      else playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: hits * 6,
      questId: "palace",
      patchState: (prev) => ({
        ...prev,
        speedDrills: {
          ...prev.speedDrills,
          words: {
            bestScore: Math.max(prev.speedDrills?.words?.bestScore || 0, hits),
          },
        },
      }),
    });
    setPhase("score");
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "numbers", label: "Speed Numbers", icon: Hash },
            { id: "words", label: "Speed Words", icon: Type },
            { id: "cards", label: "Speed Cards (4-Color)", icon: CreditCard },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDrill(item.id);
                  setPhase("setup");
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  drill === item.id
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <select
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        >
          <option value={12}>12 items</option>
          <option value={20}>20 items</option>
          <option value={30}>30 items</option>
          <option value={40}>40 digits</option>
        </select>
      </div>

      {phase === "setup" && (
        <div className="py-8 text-center space-y-3">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Memory League-style timed sprint. Park each pair, word, or card directly onto one of your Personal Palace loci.
          </p>
          <button
            type="button"
            onClick={() => startDrill(drill)}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <Play className="h-3.5 w-3.5" />
            Begin {drill} Drill
          </button>
        </div>
      )}

      {phase === "memorize" && drill === "numbers" && (
        <div className="space-y-4 text-center">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 font-mono text-2xl font-bold tracking-[0.2em] tabular-nums text-slate-950 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
            {digits.match(/.{1,6}/g)?.map((chunk, i) => (
              <span key={i} className="mr-4 inline-block">
                {chunk.match(/.{1,2}/g)?.join("·")}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPhase("recall")}
            className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white"
          >
            I Have Them — Start Recall
          </button>
        </div>
      )}

      {phase === "recall" && drill === "numbers" && (
        <div className="space-y-3 text-center">
          <input
            autoFocus
            type="text"
            value={digitGuess}
            onChange={(e) => setDigitGuess(e.target.value)}
            placeholder="Type all digits in exact order..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-lg tracking-widest dark:border-slate-700 dark:bg-slate-950"
          />
          <button
            type="button"
            onClick={scoreNumbers}
            className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
          >
            Score Recall
          </button>
        </div>
      )}

      {phase === "score" && drill === "numbers" && (
        <div className="space-y-4 text-center">
          <div className="flex flex-wrap justify-center gap-1 font-mono text-base font-bold">
            {digits.split("").map((d, i) => {
              const g = digitGuess.replace(/\D/g, "")[i];
              const ok = g === d;
              return (
                <span
                  key={i}
                  className={`rounded px-1.5 py-0.5 ${
                    ok
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                  }`}
                  title={ok ? "Matched" : `Typed ${g || "—"}`}
                >
                  {d}
                </span>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => startDrill("numbers")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New String
          </button>
        </div>
      )}

      {phase === "memorize" && drill === "words" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {words.map((w, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="mr-1.5 font-mono text-[10px] text-violet-600">{i + 1}.</span>
                {w}
              </div>
            ))}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setPhase("recall")}
              className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white"
            >
              Recall Words in Order
            </button>
          </div>
        </div>
      )}

      {phase === "recall" && drill === "words" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {words.map((_, i) => (
              <input
                key={i}
                type="text"
                placeholder={`#${i + 1}`}
                value={wordGuesses[i] || ""}
                onChange={(e) => {
                  const next = [...wordGuesses];
                  next[i] = e.target.value;
                  setWordGuesses(next);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            ))}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={scoreWords}
              className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white"
            >
              Score Words
            </button>
          </div>
        </div>
      )}

      {phase === "score" && drill === "words" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
            {words.map((w, i) => {
              const ok = (wordGuesses[i] || "").trim().toLowerCase() === w.toLowerCase();
              return (
                <div
                  key={i}
                  className={`rounded-xl border px-3 py-2 ${
                    ok
                      ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/35"
                      : "border-rose-300 bg-rose-50 dark:border-rose-700 dark:bg-rose-950/35"
                  }`}
                >
                  <div className="font-bold">{i + 1}. {w}</div>
                  {!ok && <div className="text-[10px] text-slate-500">You: {wordGuesses[i] || "—"}</div>}
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => startDrill("words")}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Run Again
            </button>
          </div>
        </div>
      )}

      {phase === "memorize" && drill === "cards" && cards[cardIdx] && (
        <div className="space-y-4 text-center">
          <div className="font-mono text-xs text-slate-400">
            Card {cardIdx + 1} / {cards.length}
          </div>
          <div
            className={`mx-auto flex h-40 w-28 flex-col items-center justify-center rounded-2xl border-2 bg-white shadow-md dark:bg-slate-950 ${SUIT_TONE[cards[cardIdx].color]}`}
          >
            <span className="font-mono text-4xl font-bold">{cards[cardIdx].rank}</span>
            <span className="text-4xl">{cards[cardIdx].symbol}</span>
          </div>
          <div className="flex justify-center gap-2">
            <button
              type="button"
              disabled={cardIdx === 0}
              onClick={() => setCardIdx((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
            >
              ← Prev
            </button>
            {cardIdx + 1 < cards.length ? (
              <button
                type="button"
                onClick={() => setCardIdx((i) => i + 1)}
                className="rounded-lg bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white"
              >
                Next Card →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPhase("score")}
                className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white"
              >
                Reveal Full Sequence
              </button>
            )}
          </div>
        </div>
      )}

      {phase === "score" && drill === "cards" && (
        <div className="space-y-4 text-center">
          <div className="flex flex-wrap justify-center gap-2">
            {cards.map((c, i) => (
              <span
                key={c.id}
                className={`rounded-lg border bg-white px-2.5 py-1 font-mono text-xs font-bold dark:bg-slate-950 ${SUIT_TONE[c.color]}`}
              >
                {i + 1}. {c.label}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => startDrill("cards")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            New Shuffled Run
          </button>
        </div>
      )}
    </div>
  );
}

export default function PersonalPalacePanel({ state, updateMentalism }) {
  const [tab, setTab] = useState("builder"); // builder | speed
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("builder")}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
            tab === "builder"
              ? "border-violet-600 bg-violet-600 text-white"
              : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          My Real-World Palaces
        </button>
        <button
          type="button"
          onClick={() => setTab("speed")}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
            tab === "speed"
              ? "border-violet-600 bg-violet-600 text-white"
              : "border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          }`}
        >
          <Play className="h-3.5 w-3.5" />
          Memory League Speed Arena
        </button>
      </div>

      {tab === "builder" ? (
        <RealWorldBuilder state={state} updateMentalism={updateMentalism} />
      ) : (
        <SpeedArena state={state} updateMentalism={updateMentalism} />
      )}
    </div>
  );
}
