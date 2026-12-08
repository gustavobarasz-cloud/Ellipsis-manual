"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Plus, RefreshCw, Search, Shield, Trash2 } from "lucide-react";
import blackBeltData from "../../data/dojo/blackBelt.json";
import {
  BELT_STAGE_FOR_BLACK_CODEX_ID,
  UNIFIED_CODEX_ADDITIONS,
} from "../../data/dojo/chaseHughesIntegration";
import { useWorkstation } from "../../context/WorkstationContext";
import { OrigBlockRenderer, RichInline } from "../shared/RichMarkdown";
import { SafetyCandorRadarWidget } from "./PartPracticeWidgets";

function SaveLockBanner({ onUnlock }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      <span>
        Read-Only Preview: Interactive labs &amp; codex filters are open; unlock with your
        passcode to save personal entries or checklist progress.
      </span>
      <button
        type="button"
        onClick={onUnlock}
        className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
      >
        <Lock className="h-3 w-3" />
        Unlock to Save
      </button>
    </div>
  );
}

export function BlackDialectSwitcher() {
  const dialects = blackBeltData.dialectsV4 || {};
  const keys = Object.keys(dialects);
  const [selected, setSelected] = useState(keys[0] || "us_office");
  const d = dialects[selected] || dialects[keys[0]];
  if (!d) return null;

  const labelMap = {
    us_office: "Office US",
    us_personal: "Personal US",
    rio: "Rioplatense",
    spain: "España",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Four-Dialect Systemic Brokerage Desk (v4.3 Merged)
          </div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {labelMap[selected] || selected}
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                selected === k
                  ? "border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {labelMap[k] || k}
            </button>
          ))}
        </div>
      </div>

      {d.note && (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          {d.note}
        </p>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
        {[
          ["Downshift Move", d.downshift],
          ["Systemic Reframe", d.reframe],
          ["Game / No-Sell Exit", d.exitGame],
          ["Confidant Mirror", d.confidant],
        ].map(
          ([lbl, val]) =>
            val && (
              <div
                key={lbl}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300 mb-1">
                  {lbl}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {val}
                </p>
              </div>
            )
        )}
      </div>
    </div>
  );
}

export function SteeringSimulatorWidget() {
  const scenarios = blackBeltData.steeringScenarios || [];
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const cur = scenarios[idx];
  if (!cur) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Interactive Simulator · De-Triangling &amp; Frame Shifting
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {cur.title}
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          Scenario {idx + 1} / {scenarios.length}
        </span>
      </div>

      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-slate-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-slate-100">
        {cur.prompt}
      </div>

      <div className="space-y-2">
        {(cur.options || []).map((opt, oi) => (
          <button
            key={oi}
            type="button"
            onClick={() => setPicked(opt)}
            className={`block w-full rounded-xl border p-3.5 text-left text-xs transition ${
              picked === opt
                ? opt.good
                  ? "border-teal-400 bg-teal-50/80 dark:border-teal-700 dark:bg-teal-950/50"
                  : "border-rose-400 bg-rose-50/80 dark:border-rose-700 dark:bg-rose-950/50"
                : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-950"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {picked && (
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            picked.good
              ? "border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200"
              : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
          }`}
        >
          <strong>{picked.good ? "✓ Clean Systemic Move:" : "✗ Systemic Trap:"}</strong>{" "}
          {picked.feedback}
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setIdx((i) => (i + 1) % Math.max(1, scenarios.length));
          setPicked(null);
        }}
        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Next Scenario
      </button>
    </div>
  );
}

export function DropRopeTrainerWidget() {
  const cards = blackBeltData.dropRope || [];
  const [revealed, setRevealed] = useState({});

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-rose-700 dark:text-rose-400">
          Drop-the-Rope Counter-Pressure Deck (v4.3 Merged)
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          5 Clean Exits Under Manipulative Leverage
        </h3>
      </div>

      <div className="space-y-3">
        {cards.map((c) => {
          const isOpen = Boolean(revealed[c.id]);
          return (
            <div
              key={c.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5 text-xs dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono font-bold text-rose-700 dark:text-rose-300">
                  #{c.id} · {c.tactic}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                  }
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {isOpen ? "Hide Clean Exit" : "Reveal Clean Exit"}
                </button>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 italic">
                {c.prompt}
              </p>
              {isOpen && (
                <div className="rounded-lg border border-teal-200 bg-teal-50/80 p-3 text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-200">
                  <strong className="font-mono text-[10px] uppercase block mb-0.5 text-teal-700 dark:text-teal-400">
                    Non-Defensive Exit Line
                  </strong>
                  {c.exit}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function getBlackPracticeSummary(weekId, partId) {
  const map = {
    Bk1: {
      P1: "9 Rungs · Field Notes",
      P2: "9 Rungs · Field Notes",
      P3: "Edmondson Safety vs. Candor Radar · 9 Rungs",
    },
    Bk2: {
      P1: "9 Rungs · Field Notes",
      P2: "Four-Dialect Brokerage Desk · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
    Bk3: {
      P1: "9 Rungs · Field Notes",
      P2: "9 Rungs · Field Notes",
      P3: "Four-Dialect Brokerage Desk · 9 Rungs",
    },
    Bk4: {
      P1: "De-Triangling & Frame Shifting Simulator · 9 Rungs",
      P2: "9 Rungs · Field Notes",
      P3: "9 Rungs · Field Notes",
    },
    Bk5: {
      P1: "9 Rungs · Field Notes",
      P2: "Drop-the-Rope Counter-Pressure Deck · 9 Rungs",
      P3: "Master Codex (29) Link · 9 Rungs",
    },
    Bk6: {
      P1: "9 Rungs · Field Notes",
      P2: "Steering Simulator · Drop-the-Rope Deck · 9 Rungs",
      P3: "9 Rungs · Field Notes",
    },
  };
  return map[weekId]?.[partId] || "9-Rung Contemplation · Field Notes";
}

export function BlackBeltPartPractice({ weekId, partId, onOpenCodex }) {
  if (weekId === "Bk1" && partId === "P3") {
    return <SafetyCandorRadarWidget />;
  }
  if (weekId === "Bk2" && partId === "P2") {
    return <BlackDialectSwitcher />;
  }
  if (weekId === "Bk3" && partId === "P3") {
    return <BlackDialectSwitcher />;
  }
  if (weekId === "Bk4" && partId === "P1") {
    return <SteeringSimulatorWidget />;
  }
  if (weekId === "Bk5") {
    if (partId === "P2") return <DropRopeTrainerWidget />;
    if (partId === "P3" && onOpenCodex) {
      return (
        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs dark:border-blue-900 dark:bg-blue-950/30">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">
              Master 6-Field Systemic Codex (29 Entries)
            </div>
            <div className="text-slate-700 dark:text-slate-300 mt-0.5">
              Compare classic recognition types, Hughes covert plays, asymmetric remedies,
              and operator shadows across all four belts.
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCodex}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            Open Master Codex (29) <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      );
    }
  }
  if (weekId === "Bk6" && partId === "P2") {
    return (
      <div className="space-y-5">
        <SteeringSimulatorWidget />
        <DropRopeTrainerWidget />
      </div>
    );
  }
  return null;
}

export function BlackBeltWeekLab({ weekData }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const noteKey = `black:${weekData.id}:lab`;
  const noteVal = personalState?.partNotes?.[noteKey] || "";

  return (
    <div className="space-y-6">
      {/* Source Drills */}
      {weekData.sourceDrills && (
        <div className="grid gap-3 md:grid-cols-3 text-xs">
          {weekData.sourceDrills.daily && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="font-mono text-[10px] font-bold uppercase text-slate-500 mb-1">
                Daily Practice Drill
              </div>
              <RichInline text={weekData.sourceDrills.daily} />
            </div>
          )}
          {weekData.sourceDrills.office && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900 dark:bg-blue-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-blue-700 mb-1 dark:text-blue-300">
                Office Dojo Fieldwork
              </div>
              <RichInline text={weekData.sourceDrills.office} />
            </div>
          )}
          {weekData.sourceDrills.personal && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 dark:border-indigo-900 dark:bg-indigo-950/30">
              <div className="font-mono text-[10px] font-bold uppercase text-indigo-700 mb-1 dark:text-indigo-300">
                Personal Dojo Fieldwork
              </div>
              <RichInline text={weekData.sourceDrills.personal} />
            </div>
          )}
        </div>
      )}

      {/* Teaching Blocks */}
      {Array.isArray(weekData.teachingBlocks) && weekData.teachingBlocks.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
            Canonical Source Concepts &amp; Tables
          </div>
          <OrigBlockRenderer blocks={weekData.teachingBlocks} />
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
          {weekData.id} Module Deliverable Draft: {weekData.deliverableName}
        </div>
        {weekData.deliverableHint && (
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {weekData.deliverableHint}
          </p>
        )}
        {!authenticated ? (
          <SaveLockBanner onUnlock={() => setPasscodeModalOpen(true)} />
        ) : (
          <textarea
            rows={4}
            value={noteVal}
            onChange={(e) =>
              updatePersonalState((prev) => ({
                ...prev,
                partNotes: { ...prev.partNotes, [noteKey]: e.target.value },
              }))
            }
            placeholder={`Log your ${weekData.id} room map, bridge proposal, or toolkit draft...`}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
          />
        )}
      </div>
    </div>
  );
}

const BELT_STAGES = ["ALL", "White", "Blue", "Brown", "Black"];

const capitalizeStage = (s) => {
  if (!s) return "White";
  const lower = String(s).trim().toLowerCase();
  if (lower.includes("white")) return "White";
  if (lower.includes("blue")) return "Blue";
  if (lower.includes("brown")) return "Brown";
  if (lower.includes("black")) return "Black";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
};

export function BlackBeltCodexExplorer() {
  const searchParams = useSearchParams();
  const paramQ = searchParams.get("q");

  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const [query, setQuery] = useState(paramQ || "");
  const [tradition, setTradition] = useState("ALL");
  const [beltStage, setBeltStage] = useState("ALL");
  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState({
    name: "",
    tradition: "Corporate",
    beltStage: "Black",
    context: "",
    range: "",
    harm: "",
    remedy: "",
    ethical: "",
    temptation: "",
  });

  useEffect(() => {
    if (paramQ !== null) setQuery(paramQ);
  }, [paramQ]);

  const seedCodex = useMemo(() => {
    const base = (blackBeltData.initialCodex || []).map((c) => ({
      ...c,
      beltStage: c.beltStage || BELT_STAGE_FOR_BLACK_CODEX_ID[c.id] || "Black",
    }));
    return [...base, ...UNIFIED_CODEX_ADDITIONS];
  }, []);

  const customCodex = useMemo(() => {
    if (!authenticated) return [];
    const blackCustom = personalState?.blackBelt?.customCodex || [];
    const legacyPit = (personalState?.pitCustomCodex || []).map((c) => ({
      id: c.id,
      name: c.name,
      tradition: capitalizeStage(c.stage) || "Field",
      beltStage: capitalizeStage(c.stage) || "White",
      context: c.sixFields?.context || "",
      range: c.range || c.sixFields?.range || "",
      harm: c.sixFields?.harm || "",
      remedy: c.sixFields?.remedy || "",
      ethical: c.sixFields?.ethicalUse || "",
      temptation: c.sixFields?.shadow || c.sixFields?.temptation || "",
      isCustom: true,
      isLegacyPit: true,
    }));
    return [...blackCustom, ...legacyPit];
  }, [authenticated, personalState]);

  const allEntries = useMemo(() => [...customCodex, ...seedCodex], [customCodex, seedCodex]);
  const traditions = useMemo(
    () => ["ALL", ...new Set(allEntries.map((c) => c.tradition).filter(Boolean))],
    [allEntries]
  );

  const filtered = allEntries.filter((c) => {
    const stageVal = c.beltStage || "Black";
    if (beltStage !== "ALL" && stageVal !== beltStage) return false;
    if (tradition !== "ALL" && c.tradition !== tradition) return false;
    if (!query.trim()) return true;
    const hay = `${c.id || ""} ${c.name} ${c.tradition} ${stageVal} ${c.context} ${c.range} ${c.harm} ${c.remedy} ${c.ethical} ${c.temptation}`.toLowerCase();
    return hay.includes(query.toLowerCase());
  });

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue-600">
              Master 6-Field Systemic Codex ({filtered.length} / {allEntries.length})
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Covert Plays, Asymmetric Remedies &amp; Operator Shadows
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!authenticated) {
                setPasscodeModalOpen(true);
                return;
              }
              setFormOpen((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
          >
            <Plus className="h-3.5 w-3.5" />
            {authenticated ? "Add Custom Codex Card" : "Unlock to Add Card"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 mr-1">
            Belt Stage:
          </span>
          {BELT_STAGES.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setBeltStage(st)}
              className={`rounded-lg border px-2.5 py-1 transition ${
                beltStage === st
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              }`}
            >
              {st === "ALL" ? "All Belts" : `${st} Belt`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tactics, remedies, belt stages, ethical counterparts..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {traditions.map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setTradition(tr)}
                className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                  tradition === tr
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                }`}
              >
                {tr}
              </button>
            ))}
          </div>
        </div>

        {formOpen && authenticated && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2.5 text-xs dark:border-blue-900 dark:bg-blue-950/30">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Pattern / Tactic Name"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={draft.tradition}
                  onChange={(e) => setDraft({ ...draft, tradition: e.target.value })}
                  placeholder="Tradition (e.g., Hughes, Corporate)"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
                />
                <select
                  value={draft.beltStage}
                  onChange={(e) => setDraft({ ...draft, beltStage: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono dark:border-slate-800 dark:bg-slate-900"
                >
                  <option value="White">White Belt</option>
                  <option value="Blue">Blue Belt</option>
                  <option value="Brown">Brown Belt</option>
                  <option value="Black">Black Belt</option>
                </select>
              </div>
              <input
                value={draft.context}
                onChange={(e) => setDraft({ ...draft, context: e.target.value })}
                placeholder="1. Context (when it appears)"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <input
                value={draft.range}
                onChange={(e) => setDraft({ ...draft, range: e.target.value })}
                placeholder="2. Intensity Range"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <input
                value={draft.harm}
                onChange={(e) => setDraft({ ...draft, harm: e.target.value })}
                placeholder="3. Mechanism / Harm"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <input
                value={draft.remedy}
                onChange={(e) => setDraft({ ...draft, remedy: e.target.value })}
                placeholder="4. Clean Remedy / Exit"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <input
                value={draft.ethical}
                onChange={(e) => setDraft({ ...draft, ethical: e.target.value })}
                placeholder="5. Ethical Counterpart"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
              <input
                value={draft.temptation}
                onChange={(e) => setDraft({ ...draft, temptation: e.target.value })}
                placeholder="6. Personal Temptation to Watch"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (!draft.name.trim()) return;
                updatePersonalState((prev) => ({
                  ...prev,
                  blackBelt: {
                    ...prev.blackBelt,
                    customCodex: [
                      { ...draft, id: `custom-${Date.now()}`, isCustom: true },
                      ...(prev.blackBelt?.customCodex || []),
                    ],
                  },
                }));
                setDraft({
                  name: "",
                  tradition: "Corporate",
                  beltStage: "Black",
                  context: "",
                  range: "",
                  harm: "",
                  remedy: "",
                  ethical: "",
                  temptation: "",
                });
                setFormOpen(false);
              }}
              className="rounded-lg bg-blue-600 px-3.5 py-1.5 font-semibold text-white hover:bg-blue-500"
            >
              Save Codex Entry
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">
                    <Shield className="h-3 w-3" />
                    {c.tradition}
                  </span>
                  {c.beltStage && (
                    <span className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                      {c.beltStage} Belt
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {c.name}
                </h3>
              </div>
              {c.isCustom && authenticated && (
                <button
                  type="button"
                  onClick={() =>
                    updatePersonalState((prev) =>
                      c.isLegacyPit
                        ? {
                            ...prev,
                            pitCustomCodex: (prev.pitCustomCodex || []).filter(
                              (x) => x.id !== c.id
                            ),
                          }
                        : {
                            ...prev,
                            blackBelt: {
                              ...prev.blackBelt,
                              customCodex: (prev.blackBelt?.customCodex || []).filter(
                                (x) => x.id !== c.id
                              ),
                            },
                          }
                    )
                  }
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="space-y-1.5 text-slate-700 dark:text-slate-300 leading-relaxed">
              <div><b>1. Context:</b> {c.context}</div>
              <div><b>2. Range:</b> {c.range}</div>
              <div className="text-rose-800 dark:text-rose-300"><b>3. Harm:</b> {c.harm}</div>
              <div className="text-teal-800 dark:text-teal-300"><b>4. Clean Remedy:</b> {c.remedy}</div>
              <div><b>5. Ethical Counterpart:</b> {c.ethical}</div>
              <div className="text-amber-800 dark:text-amber-300"><b>6. Operator Shadow:</b> {c.temptation}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
