"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";
import { RichInline } from "../shared/RichMarkdown";
import { ReadAloudSection } from "../shared/ReadAloudSection";
import { EssayBody } from "../dojo/EssayBody";
import { EditorialCallout } from "../dojo/DojoWeekControls";
import { SANCTUARY_PART_TOOLS } from "../../data/sanctuaryRebuild/tools";
import { SANCTUARY_PART_DIAGRAMS } from "../../data/sanctuaryRebuild/diagrams";
import { SANCTUARY_PART_LABS } from "./SanctuaryLabs";
import { SanctuaryFieldPractices, SanctuaryLines, SanctuaryReflect } from "./SanctuaryTools";

const PART_IDS = ["P1", "P2", "P3", "P4"];

const normalizePart = (p) => {
  const v = String(p || "").toUpperCase();
  if (PART_IDS.includes(v)) return v;
  if (v === "CLOSE") return "CLOSE";
  return null;
};

function PartTabs({ tabs, active, onSelect }) {
  return (
    <div className="no-print flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelect(t.id)}
            className={`shrink-0 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
              on
                ? "border-indigo-600 bg-indigo-600 font-semibold text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function PartPager({ tabs, active, onSelect }) {
  const idx = tabs.findIndex((t) => t.id === active);
  if (idx === -1) return null;
  const prev = idx > 0 ? tabs[idx - 1] : null;
  const next = idx < tabs.length - 1 ? tabs[idx + 1] : null;
  return (
    <div className="no-print flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
      {prev ? (
        <button
          type="button"
          onClick={() => onSelect(prev.id)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-400" />
          <span className="truncate max-w-[140px] sm:max-w-none">{prev.label}</span>
        </button>
      ) : (
        <span />
      )}
      {next ? (
        <button
          type="button"
          onClick={() => onSelect(next.id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 font-mono text-xs font-semibold text-white hover:bg-indigo-500"
        >
          <span className="truncate max-w-[140px] sm:max-w-none">{next.label}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      ) : (
        <span />
      )}
    </div>
  );
}

function JournalLine({ text }) {
  if (!text) return null;
  return (
    <p className="border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
      <Link
        href="/sanctuary#journal"
        className="text-indigo-700 underline-offset-2 hover:underline dark:text-indigo-300"
      >
        <span className="font-semibold">For your journal:</span> {text}
      </Link>
    </p>
  );
}

export default function SanctuaryLayerClient({ stage }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const partTopRef = useRef(null);
  const { authenticated, personalState, updatePersonalState, setPasscodeModalOpen } = useWorkstation();

  const { id: layerId, key, n, data } = stage;
  const paramPart = normalizePart(searchParams.get("part"));
  const [activePart, setActivePart] = useState(paramPart || "P1");

  useEffect(() => {
    setActivePart(paramPart || "P1");
  }, [paramPart]);

  const tabs = [
    ...PART_IDS.map((p) => ({ id: p, label: data.partLabels?.[p] || `Part ${p.slice(1)}` })),
    { id: "CLOSE", label: "Close" },
  ];

  const selectPart = (partId, scroll = false) => {
    setActivePart(partId);
    router.replace(`/sanctuary/${layerId}?part=${partId}`, { scroll: false });
    if (scroll) {
      setTimeout(() => {
        partTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 20);
    }
  };

  const isPart = PART_IDS.includes(activePart);
  const essay = isPart ? data.essays?.[activePart] : null;
  const practice = isPart ? data.practice?.[activePart] : null;
  const tools = isPart ? SANCTUARY_PART_TOOLS?.[key]?.[activePart] || {} : {};
  const Lab = isPart ? SANCTUARY_PART_LABS?.[key]?.[activePart] : null;
  const diagram = isPart ? SANCTUARY_PART_DIAGRAMS?.[key]?.[activePart] || null : null;

  const markerKey = `${key}.${activePart}`;
  const noticed = authenticated && Boolean(personalState?.sanctuary?.markers?.[markerKey]);

  const toggleMarker = () => {
    if (!authenticated) {
      setPasscodeModalOpen(true);
      return;
    }
    updatePersonalState((prev) => ({
      ...prev,
      sanctuary: {
        ...prev.sanctuary,
        markers: {
          ...(prev.sanctuary?.markers || {}),
          [markerKey]: !prev.sanctuary?.markers?.[markerKey],
        },
      },
    }));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-16">
      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
        <Link
          href="/sanctuary"
          className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All of Sanctuary
        </Link>
        <div className="font-mono text-[11px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          Stage {n}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          {data.stage?.title}
        </h1>
        {data.stage?.question && (
          <p className="text-base italic leading-relaxed text-indigo-800 dark:text-indigo-200">
            {data.stage.question}
          </p>
        )}
        {data.stage?.lead && (
          <p className="text-[15px] leading-7 text-slate-600 dark:text-slate-300">
            <RichInline text={data.stage.lead} />
          </p>
        )}
      </div>

      <div ref={partTopRef} className="scroll-mt-16">
        <PartTabs tabs={tabs} active={activePart} onSelect={(id) => selectPart(id)} />
      </div>

      {isPart && essay && (
        <div className="space-y-6">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
                Stage {n} · {data.stage?.title}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{essay.title}</h2>
            </div>

            <ReadAloudSection
              id={`sanctuary:${layerId}:${activePart}`}
              contentKey={`sanctuary:${layerId}:${activePart}:essay`}
              title={essay.title}
              subtitle={`Sanctuary · Stage ${n} · ${data.stage?.title}`}
              quiet
              className="space-y-6"
            >
              <EssayBody sections={essay.sections || []} diagram={diagram} />
            </ReadAloudSection>
          </article>

          {practice && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
                Practice
              </div>

              {practice.stanceRule && (
                <EditorialCallout tone="indigo" label="Stance rule">
                  <RichInline text={practice.stanceRule} />
                </EditorialCallout>
              )}

              {(practice.worked || practice.nonEx) && (
                <div className="grid gap-5 border-y border-slate-200 py-4 md:grid-cols-2 md:divide-x md:divide-slate-200 dark:border-slate-800 dark:md:divide-slate-800">
                  {practice.worked && (
                    <div className="space-y-1">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        Worked example
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        <RichInline text={practice.worked} />
                      </p>
                    </div>
                  )}
                  {practice.nonEx && (
                    <div className="space-y-1 md:pl-5">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Non-example
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        <RichInline text={practice.nonEx} />
                      </p>
                    </div>
                  )}
                </div>
              )}

              {practice.marker && (
                <div className="space-y-3">
                  <EditorialCallout tone="slate" label="A quiet marker to notice afterward">
                    <RichInline text={practice.marker} />
                  </EditorialCallout>
                  <button
                    type="button"
                    onClick={toggleMarker}
                    aria-pressed={noticed}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                      noticed
                        ? "border-indigo-300 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-200"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {authenticated ? <Check className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                    {noticed ? "Noticed" : "I noticed this"}
                  </button>
                </div>
              )}
            </section>
          )}

          {Lab && <Lab />}
          <SanctuaryReflect reflect={tools.reflect} />
          <SanctuaryLines lines={tools.lines} />
          <SanctuaryFieldPractices practices={tools.fieldPractices} />

          <JournalLine text={data.stage?.journal} />
        </div>
      )}

      {activePart === "CLOSE" && data.close && (
        <div className="space-y-6">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-700 dark:text-slate-300">
                Stage {n} · {data.stage?.title}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {data.close.title}
              </h2>
            </div>
            <ReadAloudSection
              id={`sanctuary:${layerId}:CLOSE`}
              contentKey={`sanctuary:${layerId}:CLOSE`}
              title={data.close.title}
              subtitle={`Sanctuary · Stage ${n} · ${data.stage?.title}`}
              quiet
            >
              <EssayBody sections={[{ paragraphs: data.close.paragraphs || [] }]} />
            </ReadAloudSection>
          </article>
          <JournalLine text={data.stage?.journal} />
        </div>
      )}

      <PartPager tabs={tabs} active={activePart} onSelect={(id) => selectPart(id, true)} />
    </div>
  );
}
