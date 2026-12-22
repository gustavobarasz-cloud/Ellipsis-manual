"use client";
import React, { useEffect, useState } from "react";
import { CheckCircle2, FlaskConical, ListChecks, Zap } from "lucide-react";
import kihonWhiteM1 from "../../data/kihon/kihon-white-m1.json";
import KihonDrillRunner from "../kihon/KihonDrillRunner";
import { useMentalismState } from "../mentalism/useMentalismState";

export function getW1KihonPartPack(partId) {
  const fullId = String(partId || "").startsWith("W1-")
    ? String(partId)
    : `W1-${partId}`;
  return (kihonWhiteM1?.parts || []).find((p) => p.partId === fullId) || null;
}

export default function W1PracticeSwitcher({
  partId,
  workshopContent = null,
  workshopLabel = "Workshop / Lab",
  stepsContent = null,
  stepsLabel = "9-Rung Steps",
}) {
  const { state } = useMentalismState();
  const partPack = getW1KihonPartPack(partId);
  const [tab, setTab] = useState("drill");

  useEffect(() => {
    setTab("drill");
  }, [partId]);

  if (!partPack) {
    return (
      <div className="space-y-6">
        {workshopContent}
        {stepsContent}
      </div>
    );
  }

  const mastered = Boolean(state?.kihonMastery?.[partPack.partId]?.mastered);

  const tabs = [
    {
      id: "drill",
      label: "Game Drill (Kihon)",
      icon: Zap,
      badge: mastered ? "Mastered" : "90s",
    },
    ...(workshopContent
      ? [
          {
            id: "workshop",
            label: workshopLabel,
            icon: FlaskConical,
            badge: null,
          },
        ]
      : []),
    ...(stepsContent
      ? [
          {
            id: "steps",
            label: stepsLabel,
            icon: ListChecks,
            badge: null,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-4">
      {/* Recessed Layer-4 practice switcher */}
      <div
        role="tablist"
        aria-label={`Practice tools for ${partPack.partId}`}
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1.5 dark:border-slate-800 dark:bg-slate-950/60"
      >
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                active
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-white dark:ring-slate-700"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 ${
                  active && t.id === "drill"
                    ? "text-teal-600 dark:text-teal-400"
                    : ""
                }`}
              />
              <span>{t.label}</span>
              {t.badge && (
                <span
                  className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                    t.badge === "Mastered"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                      : "bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                  }`}
                >
                  {t.badge === "Mastered" && (
                    <CheckCircle2 className="h-2.5 w-2.5" />
                  )}
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {tab === "drill" && <KihonDrillRunner partPack={partPack} />}
      {tab === "workshop" && <div className="space-y-6">{workshopContent}</div>}
      {tab === "steps" && <div className="space-y-6">{stepsContent}</div>}
    </div>
  );
}
