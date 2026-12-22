"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Anchor,
  Award,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronUp,
  Circle,
  CloudFog,
  Compass,
  Crown,
  Feather,
  Flame,
  Grid3x3,
  Heart,
  Layers,
  Link2,
  Map,
  Music,
  Shield,
  Smile,
  Sparkles,
  Star,
  Users,
  Volume2,
  VolumeX,
  Waves,
  Wind,
  X,
  Zap,
} from "lucide-react";
import mentalismData from "../../data/mentalism.json";
import { getDueLociQueue } from "../../lib/mentalismFSRS";
import {
  ACHIEVEMENT_SEALS,
  evaluateUnlockedSeals,
  getDailyQuestsForDate,
  getRankProgress,
  getTodayDateKey,
} from "../../lib/mentalismGame";
import { AMBIENT_PRESETS, ambientAudio } from "../../lib/forgeAudio";

const SEAL_ICONS = {
  anchor: Anchor,
  award: Award,
  calculator: Calculator,
  zap: Zap,
  calendar: Calendar,
  layers: Layers,
  feather: Feather,
  flame: Flame,
  grid: Grid3x3,
  heart: Heart,
  crown: Crown,
  compass: Compass,
  smile: Smile,
  sparkles: Sparkles,
  star: Star,
  users: Users,
  link: Link2,
  map: Map,
  shield: Shield,
  waves: Waves,
  wind: Wind,
};

function SealMedallion({ seal, unlocked }) {
  const [imgErr, setImgErr] = useState(false);
  const Icon = SEAL_ICONS[seal.iconKey] || Award;

  useEffect(() => {
    setImgErr(false);
  }, [seal.imagePath]);

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border p-3 transition ${
        unlocked
          ? "border-amber-300 bg-amber-50/70 dark:border-amber-600/60 dark:bg-amber-950/30"
          : "border-slate-200 bg-slate-50/60 opacity-60 dark:border-slate-800 dark:bg-slate-900/50"
      }`}
    >
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 ${
          unlocked
            ? "border-amber-400 bg-gradient-to-br from-amber-100 to-violet-100 text-amber-800 shadow-sm dark:from-amber-900/50 dark:to-violet-900/50 dark:text-amber-200"
            : "border-slate-300 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800"
        }`}
      >
        {!imgErr ? (
          <img
            src={seal.imagePath}
            alt={seal.title}
            className={`h-full w-full object-cover ${unlocked ? "" : "grayscale opacity-55"}`}
            onError={() => setImgErr(true)}
          />
        ) : (
          <Icon className="h-5 w-5" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
            {seal.title}
          </span>
          {unlocked && (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
        </div>
        <div className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
          {seal.subtitle}
        </div>
        <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-violet-700 dark:text-violet-400">
          {seal.category}
        </div>
      </div>
    </div>
  );
}

export default function AtelierHudBar({
  state,
  updateMentalism,
  onOpenQueue = null,
  open = true,
  onClose = null,
}) {
  const [questsOpen, setQuestsOpen] = useState(false);
  const [sealsOpen, setSealsOpen] = useState(false);

  const game = state?.game || {};
  const soundEnabled = game.soundEnabled !== false;
  const ambientTrack = game.ambientTrack || "off";

  // Sync ambient audio controller when user changes track
  useEffect(() => {
    ambientAudio.setMode(ambientTrack);
  }, [ambientTrack]);

  // Clean up on unmount so ambient audio stops when leaving Wing 3 Forge
  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const rankInfo = useMemo(() => getRankProgress(game.xp || 0), [game.xp]);

  const allLoci = useMemo(() => {
    const out = [];
    for (const mod of Object.values(mentalismData.modules || {})) {
      for (const spot of mod.hotspots || []) {
        out.push({ ...spot, moduleId: mod.id, roomName: mod.roomName });
      }
    }
    return out;
  }, []);

  const dueSummary = useMemo(
    () => getDueLociQueue(allLoci, state?.fsrsLoci || {}),
    [allLoci, state?.fsrsLoci]
  );

  const todayKey = getTodayDateKey();
  const quests = getDailyQuestsForDate(todayKey);
  const todayProgress = game.dailyQuests?.[todayKey] || {};
  const completedQuests = quests.filter((q) => Boolean(todayProgress[q.id])).length;

  const unlockedSet = useMemo(() => {
    const live = evaluateUnlockedSeals(state);
    return new Set([...(game.unlockedSeals || []), ...live]);
  }, [state, game.unlockedSeals]);

  const toggleSound = () => {
    updateMentalism((prev) => ({
      ...prev,
      game: { ...prev.game, soundEnabled: !(prev.game?.soundEnabled !== false) },
    }));
  };

  const setAmbient = (id) => {
    updateMentalism((prev) => ({
      ...prev,
      game: { ...prev.game, ambientTrack: id },
    }));
  };

  return (
    <>
      {open && (
        <div
          id="atelier-hud-panel"
          className="rounded-2xl border border-violet-200/80 bg-gradient-to-r from-violet-50/70 via-white to-amber-50/40 px-3.5 py-2.5 shadow-sm dark:border-violet-900/60 dark:from-violet-950/35 dark:via-slate-900 dark:to-amber-950/20"
        >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Rank & XP Bar */}
          <div className="flex items-center gap-2.5 min-w-[210px] flex-1">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-300 bg-violet-600 font-mono text-xs font-bold text-white shadow-sm dark:border-violet-500">
              L{rankInfo.rank.level}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {rankInfo.rank.title}
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold tabular-nums text-violet-700 dark:text-violet-300">
                  {rankInfo.currentXp.toLocaleString()} XP
                  {rankInfo.nextRank ? ` · ${rankInfo.xpToNext} to L${rankInfo.nextRank.level}` : " · MAX"}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 via-purple-500 to-amber-500 transition-all duration-500"
                  style={{ width: `${rankInfo.progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Action Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Streak & Shields */}
            <div
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-200"
              title="Daily streak and automatic Streak Shields"
            >
              <Flame className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span className="tabular-nums">{game.dailyStreak || 0}d</span>
              <span className="text-amber-300 dark:text-amber-700">|</span>
              <Shield className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              <span className="tabular-nums">{game.streakShields ?? 1}</span>
            </div>

            {/* Due FSRS Queue Pill */}
            {onOpenQueue ? (
              <button
                type="button"
                onClick={onOpenQueue}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-800 hover:bg-violet-50 transition dark:border-violet-700 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-950/60"
              >
                <CloudFog className="h-3.5 w-3.5" />
                <span className="tabular-nums">
                  {dueSummary.dueTodayCount} Due Loci
                </span>
              </button>
            ) : (
              <Link
                href="/mentalism/forge?tab=memory&sub=queue"
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-800 hover:bg-violet-50 transition dark:border-violet-700 dark:bg-slate-900 dark:text-violet-200"
              >
                <CloudFog className="h-3.5 w-3.5" />
                <span className="tabular-nums">
                  {dueSummary.dueTodayCount} Due Loci
                </span>
              </Link>
            )}

            {/* Daily 3-Quest Ritual */}
            <button
              type="button"
              onClick={() => setQuestsOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                completedQuests === 3
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                  : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="tabular-nums">Quests {completedQuests}/3</span>
            </button>

            {/* Mastery Seals */}
            <button
              type="button"
              onClick={() => setSealsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:border-amber-300 hover:text-amber-800 transition dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              title="Open Mastery Seals gallery"
            >
              <Award className="h-3.5 w-3.5 text-amber-500" />
              <span className="tabular-nums">
                Seals {unlockedSet.size}/{ACHIEVEMENT_SEALS.length}
              </span>
            </button>

            {/* Ambient Soundscape Picker */}
            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-900">
              <Music className="h-3 w-3 text-violet-600 dark:text-violet-400" />
              <select
                aria-label="Ambient soundscape"
                value={ambientTrack}
                onChange={(e) => setAmbient(e.target.value)}
                className="bg-transparent font-mono text-[11px] font-medium text-slate-700 focus:outline-none dark:text-slate-200"
              >
                {AMBIENT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id} className="bg-white dark:bg-slate-900">
                    {p.shortLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* SFX Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              className={`rounded-lg border p-1 transition ${
                soundEnabled
                  ? "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300"
                  : "border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900"
              }`}
              title={soundEnabled ? "Sound effects on" : "Sound effects muted"}
              aria-label="Toggle sound effects"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 bg-white p-1 text-slate-500 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-violet-300 transition"
                title="Hide progress bar"
                aria-label="Hide progress bar"
              >
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Expandable Daily 3-Quest Ritual Strip */}
        {questsOpen && (
          <div className="mt-3.5 grid gap-2.5 border-t border-violet-200/70 pt-3.5 md:grid-cols-3 dark:border-violet-900/60">
            {quests.map((q) => {
              const done = Boolean(todayProgress[q.id]);
              return (
                <div
                  key={q.id}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                    done
                      ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70 dark:bg-emerald-950/35"
                      : "border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/60"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {q.title}{" "}
                      <span className="font-mono text-[10px] font-normal text-violet-700 dark:text-violet-400">
                        +{q.xpReward} XP
                      </span>
                    </div>
                    <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {q.description}
                    </p>
                  </div>
                </div>
              );
            })}
            <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>
                Complete all 3 daily rituals for <strong>+200 Bonus XP</strong> &amp;{" "}
                <strong>+1 Streak Shield</strong>.
              </span>
              {todayProgress.bonusClaimed && (
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  Daily Bonus Claimed!
                </span>
              )}
            </div>
          </div>
        )}
      </div>
      )}

      {/* Mastery Seals Modal */}
      {sealsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
          onClick={() => setSealsOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Atelier Trophy Case
                </div>
                <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                  Mastery Seals ({unlockedSet.size} / {ACHIEVEMENT_SEALS.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSealsOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid flex-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2">
              {ACHIEVEMENT_SEALS.map((seal) => (
                <SealMedallion
                  key={seal.id}
                  seal={seal}
                  unlocked={unlockedSet.has(seal.id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
