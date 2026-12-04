"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getStageForModule } from "../../lib/shelves";
import { useWorkstation } from "../../context/WorkstationContext";

export default function PitDagClient({ tiers, modules }) {
  const { authenticated, personalState } = useWorkstation();
  const [focusedId, setFocusedId] = useState(null);

  const focusedMod = focusedId ? modules[focusedId] : null;
  const focusedPrereqs = useMemo(
    () => new Set(focusedMod?.pass1?.dependencies?.prerequisites || []),
    [focusedMod]
  );
  const focusedUnlocks = useMemo(
    () => new Set(focusedMod?.pass1?.dependencies?.unlocks || []),
    [focusedMod]
  );

  // Compute coordinates in an architectural 6-tier x 2-module SVG diagram
  const positions = useMemo(() => {
    const map = {};
    tiers.forEach((tier, tIdx) => {
      tier.moduleIds.forEach((mId, mIdx) => {
        map[mId] = {
          x: mIdx === 0 ? 180 : 540,
          y: 55 + tIdx * 105,
        };
      });
    });
    return map;
  }, [tiers]);

  const edges = useMemo(() => {
    const list = [];
    for (const mod of Object.values(modules)) {
      const to = positions[mod.id];
      if (!to) continue;
      for (const pId of mod.pass1?.dependencies?.prerequisites || []) {
        const from = positions[pId];
        if (from) list.push({ fromId: pId, toId: mod.id, from, to });
      }
    }
    return list;
  }, [modules, positions]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <Link
            href="/pit"
            className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-slate-900 mb-2 dark:hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            The Pit Index
          </Link>
          <div className="font-mono text-[11px] uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
            Dependency Architecture
          </div>
          <h1 className="text-2xl font-bold text-slate-950 mt-0.5 dark:text-white">
            12-Module Acyclic Prerequisite Graph (T1 → T6)
          </h1>
          <p className="text-xs text-slate-600 mt-1 dark:text-slate-400">
            Hover or tap any module node to trace its upstream prerequisites (cobalt)
            and downstream unlocks (teal). Click Open Module to study.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-blue-700 dark:text-blue-300">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            Prerequisite
          </span>
          <span className="flex items-center gap-1.5 text-teal-700 dark:text-teal-300">
            <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
            Unlocked Module
          </span>
        </div>
      </div>

      {/* Visual SVG Graph Overlay + Tier Cards */}
      <div className="hidden md:block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm overflow-x-auto dark:border-slate-800 dark:bg-slate-900">
        <svg viewBox="0 0 720 650" className="w-full min-w-[660px] h-auto">
          {/* Tier bands */}
          {tiers.map((tier, idx) => (
            <g key={tier.id}>
              <rect
                x="14"
                y={16 + idx * 105}
                width="692"
                height="86"
                rx="10"
                fill="#F8FAFC"
                stroke="#E2E8F0"
              />
              <text
                x="26"
                y={34 + idx * 105}
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
                fill="#64748B"
              >
                {tier.id} · {tier.title.toUpperCase()}
              </text>
            </g>
          ))}

          {/* Curved edges */}
          {edges.map((e, i) => {
            const isHighlighted =
              focusedId === e.fromId || focusedId === e.toId;
            const isUpstream = focusedId === e.toId;
            const isDownstream = focusedId === e.fromId;
            const stroke = isUpstream
              ? "#2563EB"
              : isDownstream
              ? "#0D9488"
              : "#CBD5E1";
            const midY = (e.from.y + e.to.y) / 2;
            return (
              <path
                key={i}
                d={`M ${e.from.x} ${e.from.y + 22} C ${e.from.x} ${midY}, ${e.to.x} ${midY}, ${e.to.x} ${e.to.y - 22}`}
                fill="none"
                stroke={stroke}
                strokeWidth={isHighlighted ? "2.5" : "1.25"}
                strokeOpacity={focusedId && !isHighlighted ? 0.35 : 0.9}
              />
            );
          })}

          {/* Nodes */}
          {Object.values(modules).map((mod) => {
            const pos = positions[mod.id];
            if (!pos) return null;
            const stage = getStageForModule(mod.id);
            const isFocused = focusedId === mod.id;
            const isPrereq = focusedPrereqs.has(mod.id);
            const isUnlock = focusedUnlocks.has(mod.id);
            const done = authenticated && Boolean(personalState?.completedDrills?.[mod.id]);

            return (
              <g
                key={mod.id}
                onMouseEnter={() => setFocusedId(mod.id)}
                onClick={() => setFocusedId(mod.id)}
                className="cursor-pointer"
              >
                <rect
                  x={pos.x - 135}
                  y={pos.y - 16}
                  width="270"
                  height="52"
                  rx="10"
                  fill={
                    isFocused
                      ? "#EFF6FF"
                      : isPrereq
                      ? "#DBEAFE"
                      : isUnlock
                      ? "#F0FDFA"
                      : "#FFFFFF"
                  }
                  stroke={
                    isFocused
                      ? "#2563EB"
                      : isPrereq
                      ? "#2563EB"
                      : isUnlock
                      ? "#0D9488"
                      : "#CBD5E1"
                  }
                  strokeWidth={isFocused || isPrereq || isUnlock ? "2.2" : "1.5"}
                />
                <text
                  x={pos.x - 122}
                  y={pos.y + 2}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#2563EB"
                >
                  {mod.id} · {stage.beltName} {done ? "✓" : ""}
                </text>
                <text
                  x={pos.x - 122}
                  y={pos.y + 20}
                  fontSize="11.5"
                  fontFamily="sans-serif"
                  fontWeight="600"
                  fill="#0F172A"
                >
                  {mod.title.length > 34 ? mod.title.slice(0, 32) + "…" : mod.title}
                </text>
              </g>
            );
          })}
        </svg>

        {focusedMod && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs dark:border-blue-900 dark:bg-blue-950/40">
            <div>
              <span className="font-mono font-bold text-blue-700 mr-2 dark:text-blue-300">
                {focusedMod.id}
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {focusedMod.title}
              </span>
              <span className="ml-2 text-slate-600 dark:text-slate-400">
                ({focusedMod.canonicalFocus})
              </span>
            </div>
            <Link
              href={`/pit/${focusedMod.id}`}
              className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600"
            >
              Open {focusedMod.id} →
            </Link>
          </div>
        )}
      </div>

      {/* Responsive List Fallback / Detail Cards */}
      <div className="space-y-4">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {tier.id} — {tier.title}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {tier.moduleIds.map((mId) => {
                const mod = modules[mId];
                if (!mod) return null;
                const deps = mod.pass1.dependencies;
                const stage = getStageForModule(mId);
                const done = authenticated && Boolean(personalState?.completedDrills?.[mId]);
                return (
                  <Link
                    key={mId}
                    href={`/pit/${mId}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 hover:border-blue-300 transition space-y-1.5 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-300">
                        {mId}: {mod.title}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500">
                        {done && <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />}
                        {stage.beltName}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      Prereqs:{" "}
                      {deps.prerequisites.length > 0
                        ? deps.prerequisites.join(", ")
                        : "Entry Module"}
                      {" · "}
                      Unlocks:{" "}
                      <span className="text-teal-700 dark:text-teal-300">
                        {deps.unlocks.length > 0 ? deps.unlocks.join(", ") : "Full Pipeline"}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
