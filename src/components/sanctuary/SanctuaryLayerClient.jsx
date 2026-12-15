"use client";
import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock } from "lucide-react";
import { getStageForSanctuaryLayer } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";
import { SanctuaryModel } from "../pictorial/SanctuaryModels";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import {
  EditorialAccordion,
  EditorialCallout,
  EditorialTransfers,
} from "../dojo/DojoWeekControls";

export default function SanctuaryLayerClient({ layer }) {
  const {
    authenticated,
    personalState,
    updatePersonalState,
    setPasscodeModalOpen,
  } = useWorkstation();

  const stage = getStageForSanctuaryLayer(layer.id);
  const markers = personalState?.sanctuary?.markers || {};

  const toggleMarker = (modId) => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      sanctuary: {
        ...prev.sanctuary,
        markers: {
          ...prev.sanctuary.markers,
          [modId]: !prev.sanctuary.markers?.[modId],
        },
      },
    }));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 space-y-7 pb-16">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
        <Link
          href="/sanctuary"
          className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Sanctuary Layers
        </Link>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            {layer.id} · {layer.belt}
          </span>
          <Link
            href={stage.dojoHref}
            className="rounded border border-teal-200 bg-teal-50 px-2 py-0.5 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
          >
            Belt counterpart: {stage.beltName} ↗
          </Link>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          {layer.name}
        </h1>
        <p className="text-sm text-indigo-700 font-medium dark:text-indigo-300">
          {layer.shift}
        </p>
        <p className="text-[15px] text-slate-600 leading-7 dark:text-slate-300">
          {layer.intro}
        </p>
      </div>

      {/* Layer Pictorial Model */}
      <SanctuaryModel layerId={layer.id} />

      {/* Modules */}
      <div className="space-y-6">
        {layer.modules.map((mod) => {
          const noticed = authenticated && Boolean(markers[mod.id]);
          const paras = String(mod.mechanism || "").split(/\n\n+/);

          return (
            <article
              key={mod.id}
              id={mod.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <div className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    {mod.id}
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mt-0.5 dark:text-slate-100">
                    {mod.title}
                  </h2>
                  <div className="text-xs text-slate-500 mt-1">{mod.authors}</div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMarker(mod.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                    noticed
                      ? "border-teal-300 bg-teal-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  {authenticated ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Lock className="h-3.5 w-3.5" />
                  )}
                  {noticed ? "Marker Noticed" : "Notice Marker"}
                </button>
              </div>

              <ReadAloudSection
                id={`sanctuary:${layer.id}:${mod.id}`}
                contentKey={`sanctuary:${layer.id}:${mod.id}`}
                title={mod.title}
                subtitle={`Sanctuary ${layer.id} · ${mod.id}`}
                compact
                className="space-y-5"
              >
                <div className="space-y-3.5 text-[15px] text-slate-700 leading-7 dark:text-slate-300">
                  {paras.map((p, pi) => (
                    <p key={pi}>
                      <RichInline text={p} />
                    </p>
                  ))}
                </div>

                {Array.isArray(mod.tableHead) && Array.isArray(mod.tableRows) && (
                  <div className="space-y-2">
                    {mod.tableTitle && (
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {mod.tableTitle}
                      </div>
                    )}
                    <div className="overflow-x-auto border-y border-slate-200 dark:border-slate-800">
                      <table className="w-full border-collapse text-left text-[13px]">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60">
                            {mod.tableHead.map((h, hi) => (
                              <th
                                key={hi}
                                className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {mod.tableRows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`px-3 py-2.5 align-top leading-relaxed ${
                                    ci === 0
                                      ? "font-semibold text-slate-900 dark:text-slate-100"
                                      : "text-slate-600 dark:text-slate-300"
                                  }`}
                                >
                                  <RichInline text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {mod.stanceRule && (
                  <EditorialCallout tone="indigo" label="Stance Rule">
                    <RichInline text={mod.stanceRule} />
                  </EditorialCallout>
                )}

                {(mod.worked || mod.nonEx) && (
                  <div className="border-y border-slate-200 py-4 grid gap-5 md:grid-cols-2 md:divide-x md:divide-slate-200 dark:border-slate-800 dark:md:divide-slate-800">
                    {mod.worked && (
                      <div className="space-y-1">
                        <div
                          data-speak-block="heading"
                          className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300"
                        >
                          I–Thou Presence (Worked)
                        </div>
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          <RichInline text={mod.worked} />
                        </p>
                      </div>
                    )}
                    {mod.nonEx && (
                      <div className="space-y-1 md:pl-5">
                        <div
                          data-speak-block="heading"
                          className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300"
                        >
                          Tool-Brain Slip (Non-Example)
                        </div>
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          <RichInline text={mod.nonEx} />
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {mod.marker && (
                  <EditorialCallout tone="slate" label="Quiet Marker to Notice Afterward">
                    {mod.marker}
                  </EditorialCallout>
                )}

                {mod.deepTitle && (
                  <EditorialAccordion title={mod.deepTitle} badge="Layer 3">
                    <RichInline text={mod.deepBody} />
                  </EditorialAccordion>
                )}
              </ReadAloudSection>
            </article>
          );
        })}
      </div>
    </div>
  );
}
