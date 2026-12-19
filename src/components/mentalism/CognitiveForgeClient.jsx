"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Brain, Calculator, Link2, Swords } from "lucide-react";
import MentalismShell from "./MentalismShell";
import AtelierHudBar from "./AtelierHudBar";
import MathForgePanel from "./MathForgePanel";
import MemoryForgePanel from "./MemoryForgePanel";
import PaoMathBridgePanel from "./PaoMathBridgePanel";
import BossGauntletPanel from "./BossGauntletPanel";
import { useMentalismState } from "./useMentalismState";

const VALID_TABS = ["math", "memory", "bridge", "boss"];

export default function CognitiveForgeClient() {
  const searchParams = useSearchParams();
  const paramTab = searchParams.get("tab");
  const paramSub = searchParams.get("sub");

  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const [activeTab, setActiveTab] = useState(
    VALID_TABS.includes(paramTab) ? paramTab : "math"
  );
  const [memorySub, setMemorySub] = useState(paramSub || "queue");

  useEffect(() => {
    if (VALID_TABS.includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [paramTab]);

  useEffect(() => {
    if (paramSub) setMemorySub(paramSub);
  }, [paramSub]);

  const jumpToQueue = () => {
    setActiveTab("memory");
    setMemorySub("queue");
  };

  return (
    <MentalismShell
      activeTab="forge"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-widest text-violet-700 dark:text-violet-400">
                Wing 3 · Game-Engine Cognitive Mastery Edition
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                The Cognitive Forge
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Left-to-right mental calculation, Flash Anzan, FSRS 52-locus tours, Real-World Palaces, PAO × Math Bridge, and 3-Shield Boss Gauntlets.
              </p>
            </div>
          </div>

          <AtelierHudBar
            state={state}
            updateMentalism={updateMentalism}
            onOpenQueue={jumpToQueue}
          />

          <div className="flex flex-wrap gap-2">
            {[
              { id: "math", label: "Math Forge", icon: Calculator },
              { id: "memory", label: "Memory Palace & Forge", icon: Brain },
              { id: "bridge", label: "PAO × Math Bridge", icon: Link2 },
              { id: "boss", label: "Boss Gauntlet", icon: Swords },
            ].map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    active
                      ? "border-violet-600 bg-violet-600 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {activeTab === "math" && (
          <MathForgePanel state={state} updateMentalism={updateMentalism} />
        )}
        {activeTab === "memory" && (
          <MemoryForgePanel
            state={state}
            updateMentalism={updateMentalism}
            initialSubTool={memorySub}
          />
        )}
        {activeTab === "bridge" && (
          <PaoMathBridgePanel state={state} updateMentalism={updateMentalism} />
        )}
        {activeTab === "boss" && (
          <BossGauntletPanel state={state} updateMentalism={updateMentalism} />
        )}
      </div>
    </MentalismShell>
  );
}
