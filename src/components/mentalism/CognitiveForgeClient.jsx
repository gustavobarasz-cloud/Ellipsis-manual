"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Brain, Calculator, Link2, Swords } from "lucide-react";
import MentalismShell from "./MentalismShell";
import MathForgePanel from "./MathForgePanel";
import MemoryForgePanel from "./MemoryForgePanel";
import PaoMathBridgePanel from "./PaoMathBridgePanel";
import BossGauntletPanel from "./BossGauntletPanel";
import { useMentalismState } from "./useMentalismState";

const ENGINE_TABS = [
  {
    id: "math",
    label: "Mental Math",
    description:
      "9-module Mental Math Curriculum (MM00–MM08), Mastery Sprints (T1–T5), 5 Practice Labs, Flash Anzan, and 8 Speed Blitzes.",
    icon: Calculator,
  },
  {
    id: "memory",
    label: "Memory Palace",
    description:
      "52-locus FSRS spaced-retrieval tours, 00–99 PAO + Major System, personal palaces, and Names & Faces.",
    icon: Brain,
  },
  {
    id: "bridge",
    label: "PAO × Math Bridge",
    description:
      "Chain mental arithmetic with live PAO image encoding under working-memory load.",
    icon: Link2,
  },
  {
    id: "boss",
    label: "Boss Gauntlet",
    description:
      "3-shield capstone exams combining speed math, calendar calculation, and palace recall.",
    icon: Swords,
  },
];

const VALID_TABS = ENGINE_TABS.map((t) => t.id);

export default function CognitiveForgeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramTab = searchParams.get("tab");
  const paramSub = searchParams.get("sub");
  const paramLesson = searchParams.get("lesson");

  const { state, updateMentalism, persistenceMode } = useMentalismState();
  const [activeTab, setActiveTab] = useState(
    VALID_TABS.includes(paramTab) ? paramTab : "math"
  );
  const [memorySub, setMemorySub] = useState(paramSub || "queue");
  const [mathSub, setMathSub] = useState(
    ["curriculum", "sprints", "labs", "anzan", "blitz"].includes(paramSub)
      ? paramSub
      : "curriculum"
  );
  const [lessonId, setLessonId] = useState(paramLesson || "MM00");

  useEffect(() => {
    if (VALID_TABS.includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [paramTab]);

  useEffect(() => {
    if (paramSub) {
      setMemorySub(paramSub);
      if (["curriculum", "sprints", "labs", "anzan", "blitz"].includes(paramSub)) {
        setMathSub(paramSub);
      }
    }
  }, [paramSub]);

  useEffect(() => {
    if (paramLesson) setLessonId(paramLesson);
  }, [paramLesson]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    router.replace(`/mentalism/forge?tab=${tabId}`, { scroll: false });
  };

  const jumpToQueue = () => {
    setMemorySub("queue");
    setActiveTab("memory");
    router.replace("/mentalism/forge?tab=memory&sub=queue", { scroll: false });
  };

  const activeMeta = ENGINE_TABS.find((t) => t.id === activeTab) || ENGINE_TABS[0];

  return (
    <MentalismShell
      activeTab="forge"
      state={state}
      updateMentalism={updateMentalism}
      persistenceMode={persistenceMode}
      onOpenQueue={jumpToQueue}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-6 space-y-5 pb-24">
        <header className="space-y-4">
          <div className="space-y-1">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-400">
              Mentalism · Interactive Training
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Mentalist Engine
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {activeMeta.description}
            </p>
          </div>

          {/* Layer 3: Primary Tool Tabs (Underlined) */}
          <nav
            aria-label="Mentalist Engine tools"
            className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800"
          >
            {ENGINE_TABS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 -mb-px px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition ${
                    active
                      ? "border-violet-600 text-violet-700 dark:border-violet-400 dark:text-violet-300"
                      : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </header>

        {activeTab === "math" && (
          <MathForgePanel
            state={state}
            updateMentalism={updateMentalism}
            initialSubMode={mathSub}
            initialLessonId={lessonId}
            onSwitchEngineTab={selectTab}
          />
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
