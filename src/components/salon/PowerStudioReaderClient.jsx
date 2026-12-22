"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  DoorOpen,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import powerStudioData from "../../data/power-studio.json";
import { MASK_IMAGE_MAP, SALON_ROOMS } from "../../lib/salonData";
import MentalismShell from "../mentalism/MentalismShell";
import AtelierHudBar from "../mentalism/AtelierHudBar";
import MentalismProse from "../mentalism/MentalismProse";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { useMentalismState } from "../mentalism/useMentalismState";

const CLUSTER_ORDER = powerStudioData.clusters || [];
const ALL_MODULE_IDS = CLUSTER_ORDER.flatMap((c) => c.moduleIds);

export default function PowerStudioReaderClient() {
  const searchParams = useSearchParams();
  const paramModule = searchParams.get("module");

  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const [activeId, setActiveId] = useState(
    paramModule && powerStudioData.modules[paramModule] ? paramModule : "PD00"
  );
  const [boundariesOpen, setBoundariesOpen] = useState(false);
  const [maskErr, setMaskErr] = useState(false);

  useEffect(() => {
    if (paramModule && powerStudioData.modules[paramModule]) {
      setActiveId(paramModule);
    }
  }, [paramModule]);

  const activeModule = powerStudioData.modules[activeId] || powerStudioData.modules.PD00;
  const activeCluster = useMemo(
    () =>
      CLUSTER_ORDER.find((c) => c.id === activeModule.clusterId) || CLUSTER_ORDER[0],
    [activeModule.clusterId]
  );

  useEffect(() => {
    setMaskErr(false);
  }, [activeModule.maskId]);

  const maskImg = activeModule.maskId ? MASK_IMAGE_MAP[activeModule.maskId] : null;
  const liveRoom = SALON_ROOMS[activeModule.salonRoomId] || null;
  const isLiveRoom = Boolean(liveRoom);
  const salonHref = isLiveRoom
    ? `/mentalism/salon?room=${activeModule.salonRoomId}`
    : "/mentalism/salon";

  const idx = ALL_MODULE_IDS.indexOf(activeModule.id);
  const prevId = idx > 0 ? ALL_MODULE_IDS[idx - 1] : null;
  const nextId = idx >= 0 && idx < ALL_MODULE_IDS.length - 1 ? ALL_MODULE_IDS[idx + 1] : null;

  return (
    <MentalismShell
      activeTab="power-studio"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="space-y-1 max-w-3xl">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Power Studio · Curriculum (PD00–PD12)
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                Power Studio Curriculum
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Ground, Witness &amp; Sovereign Form — 3 foundation modules, 9 archetypal masks, and Sovereign Practitioner integration.
              </p>
            </div>
            <Link
              href={salonHref}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-500 transition"
            >
              <DoorOpen className="h-4 w-4" />
              {isLiveRoom ? `Enter ${liveRoom.title}` : "Enter Nine-Room Salon"}
            </Link>
          </div>

          <AtelierHudBar state={state} updateMentalism={updateMentalism} />
        </header>

        {/* Cluster & Module Selector */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex flex-wrap gap-2">
            {CLUSTER_ORDER.map((cluster) => {
              const active = cluster.id === activeCluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setActiveId(cluster.moduleIds[0])}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500/80 dark:bg-amber-950/50 dark:text-amber-200"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-amber-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase mr-1.5 opacity-75">
                    {cluster.code}
                  </span>
                  {cluster.title}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
            {activeCluster.moduleIds.map((mId) => {
              const mod = powerStudioData.modules[mId];
              const active = mId === activeModule.id;
              return (
                <button
                  key={mId}
                  type="button"
                  onClick={() => setActiveId(mId)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-slate-900 bg-slate-900 text-white dark:border-amber-400 dark:bg-amber-500 dark:text-slate-950"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{mId}</span>
                  <span>{mod?.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Module Reader Card */}
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-amber-50/80 via-white to-violet-50/60 p-6 dark:border-slate-800 dark:from-amber-950/25 dark:via-slate-900 dark:to-violet-950/20">
            <div className="flex items-center gap-4">
              {maskImg && !maskErr ? (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-300 bg-slate-950 shadow-md dark:border-amber-600/70">
                  <img
                    src={maskImg}
                    alt={`${activeModule.maskId} mask emblem`}
                    className="h-full w-full object-cover"
                    onError={() => setMaskErr(true)}
                  />
                </div>
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
                  <Compass className="h-7 w-7" />
                </div>
              )}

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  <span>{activeModule.id}</span>
                  <span>·</span>
                  <span>{activeCluster.code}: {activeCluster.title}</span>
                  {activeModule.maskId && (
                    <>
                      <span>·</span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">
                        Mask {activeModule.maskId}
                      </span>
                    </>
                  )}
                  {activeModule.pairCm && (
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300">
                      Pairs w/ {activeModule.pairCm}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {activeModule.title}
                </h2>
              </div>
            </div>

            <Link
              href={salonHref}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-50 transition dark:border-amber-700 dark:bg-slate-950 dark:text-amber-200 dark:hover:bg-amber-950/40"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {isLiveRoom ? "Play Room Live" : "Open Salon Hub"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <ReadAloudSection
              id={`power-studio-${activeModule.id}`}
              title={`${activeModule.id}: ${activeModule.title}`}
              subtitle={`${activeCluster.code}: ${activeCluster.title}`}
              contentKey={activeModule.id}
            >
              <div className="space-y-8">
                {activeModule.introMarkdown && (
                  <div className="prose-container max-w-none">
                    <MentalismProse markdown={activeModule.introMarkdown} />
                  </div>
                )}

                <div className="space-y-6">
                  {activeModule.sections.map((sec) => (
                    <section
                      key={sec.id}
                      id={sec.id}
                      className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${
                        sec.isPractice
                          ? "border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20"
                          : "border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          data-speak-block="heading"
                          className="text-lg font-bold text-slate-950 dark:text-white"
                        >
                          {sec.heading}
                        </h3>
                        {sec.isPractice && (
                          <span
                            data-read-aloud-ignore="true"
                            className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-900 dark:border-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200"
                          >
                            <ShieldCheck className="h-3 w-3" />
                            Practice
                          </span>
                        )}
                      </div>
                      <MentalismProse markdown={sec.markdown} />
                    </section>
                  ))}
                </div>
              </div>
            </ReadAloudSection>

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {prevId ? (
                <button
                  type="button"
                  onClick={() => setActiveId(prevId)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:text-slate-200"
                >
                  ← {prevId}: {powerStudioData.modules[prevId].title}
                </button>
              ) : (
                <span />
              )}
              {nextId && (
                <button
                  type="button"
                  onClick={() => setActiveId(nextId)}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-600 transition dark:bg-amber-600 dark:hover:bg-amber-500"
                >
                  {nextId}: {powerStudioData.modules[nextId].title} →
                </button>
              )}
            </div>
          </div>
        </article>

        {/* Collapsible Single-Owner Cross-Track Boundaries (Source Provenance Registry never shown) */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setBoundariesOpen((v) => !v)}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  Single-Owner Cross-Track Boundaries
                </div>
                <div className="text-[11px] text-slate-500">
                  How Power Studio (PD00–PD12) connects to White–Black Belts, Sanctuary &amp; Wing 3 with zero overlap
                </div>
              </div>
            </div>
            {boundariesOpen ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {boundariesOpen && (
            <div className="border-t border-slate-200 p-5 overflow-x-auto dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                    <th className="py-2 pr-4">Domain</th>
                    <th className="py-2 pr-4">Owned By</th>
                    <th className="py-2">PD Boundary Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {(powerStudioData.singleOwnerBoundaries || []).map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                        {row.domain}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-[11px] text-violet-700 dark:text-violet-400 whitespace-nowrap">
                        {row.ownedBy}
                      </td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-300">
                        {row.rule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </MentalismShell>
  );
}
