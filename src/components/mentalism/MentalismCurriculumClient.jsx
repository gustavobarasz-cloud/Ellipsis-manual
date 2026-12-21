"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import mentalismData from "../../data/mentalism.json";
import { ENTITY_STYLES } from "../../data/entityStyles";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { RichInline } from "../shared/RichMarkdown";
import MentalismShell from "./MentalismShell";
import MindPalaceStage from "./MindPalaceStage";
import CalibrationLabCard from "./CalibrationLabCard";
import MentalismProse from "./MentalismProse";
import { HeuristicBanner, PurpleTagBadge } from "./HeuristicBanner";
import AtelierHudBar from "./AtelierHudBar";
import { awardMentalismProgress, useMentalismState } from "./useMentalismState";
import { playHitChime, playMissThud } from "../../lib/forgeAudio";

const DOJO_LINK_MAP = {
  B1: "/dojo/blue?week=B1",
  B2: "/dojo/blue?week=B2",
  B3: "/dojo/blue?week=B3",
  B4: "/dojo/blue?week=B4",
  W3: "/dojo/white?week=W3",
  W4: "/dojo/white?week=W4",
  W5: "/dojo/white?week=W5",
  W6: "/dojo/white?week=W6",
  Br1: "/dojo/brown?week=Br1",
  Br2: "/dojo/brown?week=Br2",
  Br3: "/dojo/brown?week=Br3",
  Br4: "/dojo/brown?week=Br4",
};

const MODULE_ORDER = [
  "CM00",
  "CM01",
  "CM02",
  "CM03",
  "CM04",
  "CM05",
  "CM06",
  "CM07",
  "CM08",
  "CM09",
  "CM10",
  "CM11",
  "CM12",
];

function countSentences(text) {
  const clean = String(text || "").trim();
  if (!clean) return 0;
  return clean.split(/[.!?]+/).filter((s) => s.trim().length >= 5).length;
}

export default function MentalismCurriculumClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramMod = searchParams.get("module");
  const paramFog = searchParams.get("fog") === "1";

  const { state, updateMentalism, persistenceMode } = useMentalismState();

  const resolvedModId =
    paramMod && mentalismData.modules?.[paramMod] ? paramMod : "CM00";
  const activeMod = mentalismData.modules[resolvedModId];
  const tracks = mentalismData.tiers || [];
  const activeTrack =
    tracks.find((t) => t.id === activeMod.trackId) || tracks[0];

  const [openDrawers, setOpenDrawers] = useState({});
  const [expandedRung, setExpandedRung] = useState(null);

  useEffect(() => {
    setOpenDrawers({});
    setExpandedRung(null);
  }, [resolvedModId]);

  const glossaryTerms = useMemo(
    () => Object.values(mentalismData.masterGlossary || {}),
    []
  );

  const modIndex = MODULE_ORDER.indexOf(resolvedModId);
  const prevId = modIndex > 0 ? MODULE_ORDER[modIndex - 1] : null;
  const nextId =
    modIndex >= 0 && modIndex < MODULE_ORDER.length - 1
      ? MODULE_ORDER[modIndex + 1]
      : null;

  const selectModule = (id) => {
    router.push(`/mentalism?module=${id}`);
  };

  const handleSelectLabOption = (labId, opt) => {
    const soundEnabled = state?.game?.soundEnabled !== false;
    if (soundEnabled) {
      if (opt.isCorrect) playHitChime(4);
      else playMissThud();
    }
    awardMentalismProgress(updateMentalism, {
      xpGain: opt.isCorrect ? 50 : 5,
      questId: opt.isCorrect ? "transfer" : null,
      patchState: (prev) => ({
        ...prev,
        labProgress: {
          ...prev.labProgress,
          [labId]: {
            selectedKey: opt.key,
            isCorrect: Boolean(opt.isCorrect),
            updatedAt: new Date().toISOString(),
          },
        },
      }),
    });
  };

  const handleResetLab = (labId) => {
    updateMentalism((prev) => {
      const next = { ...prev.labProgress };
      delete next[labId];
      return { ...prev, labProgress: next };
    });
  };

  const togglePracticeCheck = (tier) => {
    const key = `${resolvedModId}:${tier}`;
    updateMentalism((prev) => ({
      ...prev,
      practiceChecks: {
        ...prev.practiceChecks,
        [key]: !prev.practiceChecks?.[key],
      },
    }));
  };

  const setRungNote = (rungNum, value) => {
    const key = `${resolvedModId}:${rungNum}`;
    updateMentalism((prev) => ({
      ...prev,
      rungNotes: {
        ...prev.rungNotes,
        [key]: value,
      },
    }));
  };

  const setSynthesisGate = (value) => {
    const prevCount = countSentences(state?.synthesisGates?.[resolvedModId] || "");
    const nextCount = countSentences(value);
    const justCompleted = prevCount < 4 && nextCount >= 4;
    if (justCompleted) {
      awardMentalismProgress(updateMentalism, {
        xpGain: 150,
        questId: "transfer",
        patchState: (prev) => ({
          ...prev,
          synthesisGates: { ...prev.synthesisGates, [resolvedModId]: value },
        }),
      });
      return;
    }
    updateMentalism((prev) => ({
      ...prev,
      synthesisGates: {
        ...prev.synthesisGates,
        [resolvedModId]: value,
      },
    }));
  };

  const dojoHref = activeMod.dojoCrossLink
    ? DOJO_LINK_MAP[activeMod.dojoCrossLink] || "/dojo"
    : null;

  const gateValue = state?.synthesisGates?.[resolvedModId] || "";
  const gateSentences = countSentences(gateValue);

  return (
    <MentalismShell
      activeTab="curriculum"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-6 space-y-5 pb-24">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1 max-w-3xl">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-400">
                Mentalism · 13 Modules (CM00–CM12)
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Mentalist Curriculum
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Memory Craft primer, three perceptual &amp; linguistic tracks, interactive 2.5D Mind Palace rooms, and calibration labs.
              </p>
            </div>
            <Link
              href="/mentalism/forge"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-violet-300 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-100 transition dark:border-violet-700 dark:bg-violet-950/50 dark:text-violet-200"
            >
              Open Mentalist Engine
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <AtelierHudBar state={state} updateMentalism={updateMentalism} />
        </header>

        {/* Track Selector */}
        <section className="space-y-3">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((tr) => {
              const isActive = tr.id === activeTrack.id;
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => selectModule(tr.moduleIds[0])}
                  className={`rounded-2xl border p-3.5 text-left transition ${
                    isActive
                      ? "border-violet-400 bg-violet-50/80 shadow-sm dark:border-violet-500/70 dark:bg-violet-950/40"
                      : "border-slate-200 bg-white hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isActive
                          ? "text-violet-700 dark:text-violet-300"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {tr.code}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {tr.moduleIds[0]}
                      {tr.moduleIds.length > 1
                        ? `–${tr.moduleIds[tr.moduleIds.length - 1]}`
                        : ""}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {tr.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Module Pills within Active Track */}
          <div className="flex flex-wrap items-center gap-2">
            {activeTrack.moduleIds.map((mId) => {
              const mod = mentalismData.modules[mId];
              const isCurrent = mId === resolvedModId;
              const labKey = Object.keys(mod.pass2?.calibrationLabs || {})[0];
              const labDone = Boolean(state?.labProgress?.[labKey]?.isCorrect);
              const lociDone = (mod.hotspots || []).filter(
                (h) => state?.recalledLoci?.[h.id]
              ).length;
              return (
                <button
                  key={mId}
                  type="button"
                  onClick={() => selectModule(mId)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    isCurrent
                      ? "border-violet-600 bg-violet-600 text-white shadow-sm dark:border-violet-500 dark:bg-violet-600"
                      : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  <span className="font-mono text-[11px]">{mId}</span>
                  <span className="hidden sm:inline max-w-[180px] truncate font-medium">
                    {mod.title}
                  </span>
                  {labDone && lociDone === 4 && (
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        isCurrent ? "text-emerald-200" : "text-emerald-500"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Module Header */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 font-bold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                  {activeMod.id} · {activeTrack.code}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 dark:text-slate-400">
                  {activeMod.roomName}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                {activeMod.title}
              </h1>
              <p className="text-sm sm:text-base italic text-slate-600 dark:text-slate-300">
                “{activeMod.pocketQuestion}”
              </p>
            </div>

            {dojoHref && (
              <Link
                href={dojoHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 font-mono text-xs font-semibold text-teal-800 hover:bg-teal-100 transition dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
              >
                <Compass className="h-3.5 w-3.5" />
                Belts Cross-Link: {activeMod.dojoCrossLink} →
              </Link>
            )}
          </div>

          {activeMod.heuristicBanner && <HeuristicBanner />}

          {/* Canonical Term Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Canonical Terms:
            </span>
            {(activeMod.pass1?.canonicalTermIds || []).map((slug) => {
              const term = mentalismData.masterGlossary?.[slug];
              const st = term ? ENTITY_STYLES[term.entityType] || {} : {};
              return (
                <Link
                  key={slug}
                  href={`/glossary?q=${encodeURIComponent(term?.canonicalTerm || slug)}`}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[10px] font-semibold transition hover:opacity-80 ${
                    st.badge ||
                    "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <span>{term?.canonicalTerm || slug}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2.5D Mind Palace Stage */}
        <MindPalaceStage
          module={activeMod}
          state={state}
          updateMentalism={updateMentalism}
          initialFogMode={paramFog}
        />

        {/* Module Essay Body with Read Aloud + Inline Calibration Lab */}
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <ReadAloudSection
            id={`mentalism-${activeMod.id}`}
            title={`${activeMod.id}: ${activeMod.title}`}
            subtitle={activeMod.roomName}
            contentKey={activeMod.id}
          >
            <MentalismProse
              markdown={activeMod.pass1?.mentalModel?.proseMarkdown}
              glossaryTerms={glossaryTerms}
              renderHook={(hookKey) => {
                const lab = activeMod.pass2?.calibrationLabs?.[hookKey];
                if (!lab) return null;
                return (
                  <CalibrationLabCard
                    lab={lab}
                    savedProgress={state?.labProgress?.[hookKey] || null}
                    onSelectOption={handleSelectLabOption}
                    onReset={() => handleResetLab(hookKey)}
                  />
                );
              }}
            />
          </ReadAloudSection>
        </article>

        {/* Epistemic Audit & L3 Drawers */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Epistemic Audit &amp; Evidence Drawers
            </h2>
          </div>

          <div className="space-y-3">
            {(activeMod.pass1?.epistemicAudit?.gradedClaims || []).map((claim) => {
              const drawer = claim.linkedL3HookId
                ? activeMod.pass2?.epistemicDrawers?.[claim.linkedL3HookId]
                : null;
              const isOpen = Boolean(openDrawers[claim.id]);
              return (
                <div
                  key={claim.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    claim.purpleTagged
                      ? "border-purple-200 bg-purple-50/50 dark:border-purple-500/35 dark:bg-purple-950/25"
                      : "border-teal-200 bg-teal-50/40 dark:border-teal-800/50 dark:bg-teal-950/20"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          claim.tier === "T1"
                            ? "border-teal-300 bg-teal-100 text-teal-900 dark:border-teal-700 dark:bg-teal-900/60 dark:text-teal-200"
                            : "border-purple-300 bg-purple-100 text-purple-900 dark:border-purple-500/50 dark:bg-purple-900/60 dark:text-purple-200"
                        }`}
                      >
                        {claim.tierLabel || claim.tier}
                      </span>
                      {claim.purpleTagged && <PurpleTagBadge />}
                    </div>

                    {drawer && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDrawers((prev) => ({
                            ...prev,
                            [claim.id]: !prev[claim.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-purple-800 hover:underline dark:text-purple-300"
                      >
                        {isOpen ? "Hide Audit Note" : "Open L3 Drawer"}
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <RichInline text={claim.claim} glossaryTerms={glossaryTerms} />
                  </p>

                  {drawer && isOpen && (
                    <div className="mt-2 rounded-lg border border-purple-200/80 bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-purple-500/30 dark:bg-slate-950/70 dark:text-slate-300">
                      <span className="mr-1.5 font-mono text-[10px] font-bold uppercase text-purple-700 dark:text-purple-300">
                        {drawer.id}:
                      </span>
                      {drawer.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {(activeMod.pass2?.layer1Audit?.causalGapPatches || []).length > 0 && (
            <div className="border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {activeMod.pass2.layer1Audit.causalGapPatches.map((p) => (
                <div key={p.id} className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                    {p.status}
                  </span>
                  <span>{p.id}:</span>
                  <span className="font-sans text-xs">{p.note}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3-Tier Practice Transfer */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-violet-700 dark:text-violet-400">
              Deliberate Transfer
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              3-Tier Practice Transfer
            </h2>
          </div>
          <div className="space-y-2.5">
            {(activeMod.practiceTransfer || []).map((pt) => {
              const checked = Boolean(
                state?.practiceChecks?.[`${resolvedModId}:${pt.tier}`]
              );
              return (
                <button
                  key={pt.tier}
                  type="button"
                  onClick={() => togglePracticeCheck(pt.tier)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                    checked
                      ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70 dark:bg-emerald-950/30"
                      : "border-slate-200 bg-slate-50/60 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-950/50"
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase text-violet-700 dark:text-violet-400">
                        Tier {pt.tier}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {pt.label}
                      </span>
                      {pt.purpleTagged && <PurpleTagBadge text="Heuristic Rehearsal" />}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <RichInline text={pt.text} glossaryTerms={glossaryTerms} />
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 9-Rung Contemplation Prompts */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Deep Reflection
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                9-Rung Contemplation Prompts ({activeMod.id})
              </h2>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {
                (activeMod.rungs || []).filter(
                  (r) =>
                    (state?.rungNotes?.[`${resolvedModId}:${r.rung}`] || "").trim()
                      .length > 0
                ).length
              }{" "}
              / 9 Written
            </span>
          </div>

          <div className="grid gap-2.5 md:grid-cols-3">
            {(activeMod.rungs || []).map((r) => {
              const noteKey = `${resolvedModId}:${r.rung}`;
              const noteVal = state?.rungNotes?.[noteKey] || "";
              const isExpanded = expandedRung === r.rung;
              return (
                <div
                  key={r.rung}
                  className={`rounded-xl border p-3.5 transition ${
                    isExpanded
                      ? "md:col-span-3 border-indigo-400 bg-indigo-50/40 dark:border-indigo-600 dark:bg-indigo-950/25"
                      : noteVal.trim()
                        ? "border-teal-200 bg-teal-50/30 dark:border-teal-800/60 dark:bg-teal-950/20"
                        : "border-slate-200 bg-slate-50/50 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedRung(isExpanded ? null : r.rung)}
                    className="w-full text-left space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-400">
                        {r.name}
                      </span>
                      {noteVal.trim() && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <RichInline text={r.md} glossaryTerms={glossaryTerms} />
                    </p>
                  </button>
                  {isExpanded && (
                    <div className="mt-3 pt-2.5 border-t border-indigo-200/70 dark:border-indigo-800/60">
                      <textarea
                        rows={3}
                        value={noteVal}
                        onChange={(e) => setRungNote(r.rung, e.target.value)}
                        placeholder="Write your reflection for this rung..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Track-End 60-Second Synthesis Gate (CM04, CM08, CM12) */}
        {activeMod.synthesisGate && (
          <section className="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-5 sm:p-6 shadow-sm space-y-3 dark:border-amber-600/60 dark:bg-amber-950/25">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {activeMod.synthesisGate.title}
                </h2>
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                  gateSentences >= 4
                    ? "border-emerald-300 bg-emerald-100 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200"
                    : "border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-900/60 dark:text-amber-200"
                }`}
              >
                {gateSentences} / 4 sentences
              </span>
            </div>
            <p className="text-sm italic leading-relaxed text-slate-700 dark:text-slate-300">
              “{activeMod.synthesisGate.prompt}”
            </p>
            <textarea
              rows={4}
              value={gateValue}
              onChange={(e) => setSynthesisGate(e.target.value)}
              placeholder="Write four plain-language sentences without jargon..."
              className="w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none dark:border-amber-800/70 dark:bg-slate-950 dark:text-slate-100"
            />
          </section>
        )}

        {/* Module Navigation Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {prevId ? (
            <Link
              href={`/mentalism?module=${prevId}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {prevId}: {mentalismData.modules[prevId].title}
            </Link>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/mentalism/forge"
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Open Cognitive Forge
            </Link>
            {nextId && (
              <Link
                href={`/mentalism?module=${nextId}`}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition shadow-sm"
              >
                {nextId}: {mentalismData.modules[nextId].title}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </footer>
      </div>
    </MentalismShell>
  );
}
