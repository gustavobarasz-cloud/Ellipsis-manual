"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Columns3,
  Eye,
  EyeOff,
  ListChecks,
  Lock,
  RotateCcw,
  Sparkles,
  Unlock,
} from "lucide-react";
import {
  STUDY_PLAN_STAGES,
  TRACK_META,
  TRACK_ORDER,
  getNextRecommendedLesson,
  getStageLessons,
  getStudyPlanStats,
} from "../../data/studyPlan";
import { useWorkstation } from "../../context/WorkstationContext";

const GUEST_STORAGE_KEY = "bi_study_plan_guest_v1";

function useStudyPlanCompletion() {
  const { authenticated, personalState, updatePersonalState } = useWorkstation();
  const [guestCompleted, setGuestCompleted] = useState({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(GUEST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setGuestCompleted(parsed);
        }
      }
    } catch {}
  }, []);

  const completed = useMemo(() => {
    if (authenticated) {
      return {
        ...guestCompleted,
        ...(personalState?.studyPlan?.completed || {}),
      };
    }
    return guestCompleted;
  }, [authenticated, personalState, guestCompleted]);

  const toggleLesson = useCallback(
    (lessonId) => {
      const nextValue = !completed[lessonId];
      if (authenticated) {
        updatePersonalState((prev) => {
          const prevMap = {
            ...guestCompleted,
            ...(prev.studyPlan?.completed || {}),
          };
          if (nextValue) {
            prevMap[lessonId] = true;
          } else {
            delete prevMap[lessonId];
          }
          return {
            ...prev,
            studyPlan: {
              ...(prev.studyPlan || {}),
              completed: prevMap,
            },
          };
        });
      }
      setGuestCompleted((prev) => {
        const next = { ...prev };
        if (nextValue) {
          next[lessonId] = true;
        } else {
          delete next[lessonId];
        }
        try {
          localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [authenticated, completed, guestCompleted, updatePersonalState]
  );

  const resetAll = useCallback(() => {
    if (authenticated) {
      updatePersonalState((prev) => ({
        ...prev,
        studyPlan: {
          ...(prev.studyPlan || {}),
          completed: {},
        },
      }));
    }
    setGuestCompleted({});
    try {
      localStorage.removeItem(GUEST_STORAGE_KEY);
    } catch {}
  }, [authenticated, updatePersonalState]);

  return { completed, toggleLesson, resetAll };
}

function TrackBadge({ track }) {
  const meta = TRACK_META[track] || TRACK_META.belts;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.shortLabel}
    </span>
  );
}

function LessonRow({ item, isDone, onToggle, compact = false, isCompanion = false }) {
  return (
    <div
      className={`group flex items-start gap-3 rounded-xl border p-3 transition ${
        isDone
          ? "border-slate-200/80 bg-slate-50/80 dark:border-slate-800/70 dark:bg-slate-900/40"
          : isCompanion
          ? "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700"
          : "border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-label={isDone ? `Mark ${item.code} incomplete` : `Mark ${item.code} done`}
        aria-pressed={isDone}
        className="mt-0.5 shrink-0 rounded-full text-slate-400 hover:text-teal-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 dark:text-slate-500 dark:hover:text-teal-400"
      >
        {isDone ? (
          <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
        ) : (
          <Circle className="h-5 w-5" />
        )}
      </button>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <TrackBadge track={item.track} />
          <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
            {item.code}
          </span>
          <Link
            href={item.href}
            className={`text-sm font-semibold transition hover:text-blue-600 dark:hover:text-blue-400 ${
              isDone
                ? "line-through text-slate-500 dark:text-slate-400"
                : "text-slate-900 dark:text-slate-100"
            }`}
          >
            {item.title}
          </Link>
        </div>

        {!compact && (item.why || item.note) && (
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {item.why ? (
              <>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Why pair here:{" "}
                </span>
                {item.why}
              </>
            ) : (
              item.note
            )}
          </p>
        )}
      </div>

      <Link
        href={item.href}
        className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 hover:border-blue-300 hover:text-blue-700 transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
      >
        Open
        <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}

export default function StudyPlanClient() {
  const { authenticated, setPasscodeModalOpen } = useWorkstation();
  const { completed, toggleLesson, resetAll } = useStudyPlanCompletion();

  const [viewMode, setViewMode] = useState("interleaved"); // "interleaved" | "matrix"
  const [stageFilter, setStageFilter] = useState("all"); // "all" | "white" | "blue" | "brown" | "black"
  const [trackFilter, setTrackFilter] = useState("all"); // "all" | trackId
  const [hideCompleted, setHideCompleted] = useState(false);
  const [collapsedStages, setCollapsedStages] = useState({});
  const [confirmReset, setConfirmReset] = useState(false);

  const stats = useMemo(() => getStudyPlanStats(completed), [completed]);
  const nextUp = useMemo(
    () => getNextRecommendedLesson(completed, trackFilter),
    [completed, trackFilter]
  );

  const visibleStages = useMemo(() => {
    if (stageFilter === "all") return STUDY_PLAN_STAGES;
    return STUDY_PLAN_STAGES.filter((s) => s.id === stageFilter);
  }, [stageFilter]);

  const visibleTracks = useMemo(() => {
    if (trackFilter === "all") return TRACK_ORDER;
    return [trackFilter];
  }, [trackFilter]);

  const toggleStageCollapse = (stageId) => {
    setCollapsedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* HEADER */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <span>Master Curriculum Key</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-blue-600 dark:text-blue-400 tabular-nums">
                24 Belts · 16 Sanctuary · 13 Mentalist · 9 Math · 13 Power · 75 Total
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
              Unified Study Plan
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed dark:text-slate-300">
              Follow the <strong>Belts</strong> as your spine. At each belt stage, this key pairs
              the exact <strong>Sanctuary</strong> (<code>S1.1–S4.4</code>),{" "}
              <strong>Mentalist</strong> (<code>CM00–CM12</code>),{" "}
              <strong>Mental Math</strong> (<code>MM00–MM08</code>), and{" "}
              <strong>Power Studio</strong> (<code>PD00–PD12</code>) lessons that reinforce what
              you are practicing — covering all <strong>75 lessons</strong> with zero missed
              material. Check off lessons right here as you go.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPasscodeModalOpen(true)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              authenticated
                ? "border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {authenticated ? (
              <>
                <Unlock className="h-3.5 w-3.5" />
                <span>Synced to Personal Notes</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-slate-400" />
                <span>Saved in Browser · Unlock to Cloud Sync</span>
              </>
            )}
          </button>
        </div>

        {/* OVERALL PROGRESS BAR + CLICKABLE PER-TRACK TELEMETRY */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-bold tabular-nums text-slate-950 dark:text-white">
                {stats.totalDone} / {stats.totalCount}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                lessons completed ({stats.percent}%)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {trackFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => setTrackFilter("all")}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                >
                  Showing {TRACK_META[trackFilter]?.label} · Show All 5
                </button>
              )}

              {stats.totalDone > 0 && (
                <>
                  {confirmReset ? (
                    <>
                      <span className="text-xs text-slate-500">Reset all checkmarks?</span>
                      <button
                        type="button"
                        onClick={() => {
                          resetAll();
                          setConfirmReset(false);
                        }}
                        className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-500"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Progress
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 via-indigo-500 via-violet-500 via-sky-500 to-amber-500 transition-all duration-300"
              style={{ width: `${stats.percent}%` }}
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {TRACK_ORDER.map((trackKey) => {
              const meta = TRACK_META[trackKey];
              const t = stats.byTrack[trackKey];
              const pct = t.total > 0 ? Math.round((t.done / t.total) * 100) : 0;
              const isSelected = trackFilter === trackKey;
              return (
                <button
                  key={trackKey}
                  type="button"
                  onClick={() =>
                    setTrackFilter((prev) => (prev === trackKey ? "all" : trackKey))
                  }
                  title={`Click to filter by ${meta.label}`}
                  className={`text-left rounded-xl border p-3 space-y-2 transition ${
                    isSelected
                      ? "border-slate-900 bg-white ring-1 ring-slate-900/10 dark:border-slate-200 dark:bg-slate-950"
                      : "border-slate-100 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <TrackBadge track={trackKey} />
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                      {t.done} / {t.total}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEXT UP RECOMMENDED LESSON */}
      {nextUp ? (
        <section className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/70 via-white to-teal-50/40 p-5 shadow-sm dark:border-indigo-900/60 dark:from-indigo-950/30 dark:via-slate-900 dark:to-teal-950/20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  Next Up · {nextUp.beltLabel} · {nextUp.beatLabel}
                  {nextUp.pairedWith ? ` (Pairs with ${nextUp.pairedWith})` : ""}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <TrackBadge track={nextUp.track} />
                <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                  {nextUp.code} — {nextUp.title}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {nextUp.why || nextUp.note}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={nextUp.href}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 transition shadow-sm"
              >
                Open Lesson
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => toggleLesson(nextUp.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:border-teal-300 hover:text-teal-700 transition dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-700 dark:hover:text-teal-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Done
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 text-center space-y-1 dark:border-teal-800 dark:bg-teal-950/40">
          <div className="font-mono text-xs uppercase tracking-widest text-teal-700 dark:text-teal-300">
            {trackFilter === "all"
              ? `${stats.totalCount} / ${stats.totalCount} Complete`
              : `${TRACK_META[trackFilter]?.label} Complete`}
          </div>
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            {trackFilter === "all"
              ? "Full Unified Curriculum Completed"
              : `All ${TRACK_META[trackFilter]?.label} Lessons Completed`}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {trackFilter === "all"
              ? "You have completed every module across Belts, Sanctuary, Mentalist, Mental Math, and Power Studio."
              : "Click 'Show All 5' above to continue across the other tracks."}
          </p>
        </section>
      )}

      {/* CONTROLS BAR */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        {/* Stage filter pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "All 4 Belts" },
            ...STUDY_PLAN_STAGES.map((s) => ({
              id: s.id,
              label: `${s.beltLabel} (${stats.byStage[s.id].done}/${stats.byStage[s.id].total})`,
            })),
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setStageFilter(opt.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition tabular-nums ${
                stageFilter === opt.id
                  ? "border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* View mode + hide completed */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHideCompleted((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              hideCompleted
                ? "border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            {hideCompleted ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {hideCompleted ? "Hiding Done" : "Hide Done"}
          </button>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setViewMode("interleaved")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                viewMode === "interleaved"
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Reading Order
            </button>
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                viewMode === "matrix"
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              <Columns3 className="h-3.5 w-3.5" />
              5-Track Key
            </button>
          </div>
        </div>
      </section>

      {/* STAGE SECTIONS */}
      <div className="space-y-6">
        {visibleStages.map((stage) => {
          const st = stats.byStage[stage.id];
          const stagePct = st.total > 0 ? Math.round((st.done / st.total) * 100) : 0;
          const isCollapsed = Boolean(collapsedStages[stage.id]);
          const stageLessons = getStageLessons(stage);

          return (
            <section
              key={stage.id}
              className={`rounded-2xl border bg-white shadow-sm overflow-hidden dark:bg-slate-900 ${stage.accentBorder}`}
            >
              {/* Stage Header */}
              <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${stage.accentPill}`}
                      >
                        Stage {stage.stageNumber} · {stage.beltLabel}
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                        {st.done} / {st.total} done ({stagePct}%)
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                      {stage.theme}
                    </h2>
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">
                      “{stage.pocketQuestion}”
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed dark:text-slate-300">
                      {stage.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleStageCollapse(stage.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  >
                    {isCollapsed ? (
                      <>
                        <ChevronRight className="h-3.5 w-3.5" />
                        Expand
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-3.5 w-3.5" />
                        Collapse
                      </>
                    )}
                  </button>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-teal-500 transition-all duration-300 dark:bg-teal-400"
                    style={{ width: `${stagePct}%` }}
                  />
                </div>
              </div>

              {/* Stage Body */}
              {!isCollapsed && (
                <div className="p-5 sm:p-6 space-y-5">
                  {viewMode === "interleaved" ? (
                    <div className="space-y-4">
                      {stage.beats.map((beat) => {
                        const anchorDone = Boolean(completed[beat.anchor.id]);
                        const anchorMatchesTrack =
                          trackFilter === "all" || beat.anchor.track === trackFilter;
                        const visibleCompanions = beat.companions.filter(
                          (c) =>
                            (trackFilter === "all" || c.track === trackFilter) &&
                            (!hideCompleted || !completed[c.id])
                        );
                        const showAnchor =
                          anchorMatchesTrack && (!hideCompleted || !anchorDone);

                        if (!showAnchor && visibleCompanions.length === 0) {
                          return null;
                        }

                        return (
                          <div key={beat.id} className="space-y-2">
                            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                              <span>
                                {beat.label}
                                {trackFilter !== "all" && trackFilter !== "belts"
                                  ? ` · Paired with ${beat.anchor.code}`
                                  : ""}
                              </span>
                              <span className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                            </div>

                            {showAnchor && (
                              <LessonRow
                                item={beat.anchor}
                                isDone={anchorDone}
                                onToggle={toggleLesson}
                              />
                            )}

                            {visibleCompanions.length > 0 && (
                              <div
                                className={
                                  showAnchor
                                    ? "ml-4 sm:ml-7 border-l-2 border-slate-200 pl-3 sm:pl-4 space-y-2 dark:border-slate-800"
                                    : "space-y-2"
                                }
                              >
                                {visibleCompanions.map((comp) => (
                                  <LessonRow
                                    key={comp.id}
                                    item={comp}
                                    isDone={Boolean(completed[comp.id])}
                                    onToggle={toggleLesson}
                                    isCompanion={showAnchor}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* 5-Track Key Matrix */
                    <div
                      className={`grid gap-4 ${
                        visibleTracks.length === 1
                          ? "grid-cols-1"
                          : "md:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {visibleTracks.map((trackKey) => {
                        const meta = TRACK_META[trackKey];
                        const items = stageLessons.filter(
                          (l) =>
                            l.track === trackKey && (!hideCompleted || !completed[l.id])
                        );
                        const trackTotal = stageLessons.filter(
                          (l) => l.track === trackKey
                        ).length;
                        const trackDone = stageLessons.filter(
                          (l) => l.track === trackKey && completed[l.id]
                        ).length;

                        return (
                          <div
                            key={trackKey}
                            className="rounded-xl border border-slate-200/80 bg-slate-50/40 p-3.5 space-y-2.5 dark:border-slate-800 dark:bg-slate-950/40"
                          >
                            <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-200/70 dark:border-slate-800">
                              <TrackBadge track={trackKey} />
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                                {trackDone} / {trackTotal}
                              </span>
                            </div>
                            {items.length === 0 ? (
                              <p className="py-3 text-center text-xs text-slate-400">
                                All {meta.label} lessons in {stage.beltLabel} completed.
                              </p>
                            ) : (
                              <div className="space-y-2">
                                {items.map((item) => (
                                  <LessonRow
                                    key={item.id}
                                    item={item}
                                    isDone={Boolean(completed[item.id])}
                                    onToggle={toggleLesson}
                                    compact
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Companion Practice Labs Strip */}
                  {stage.companionPractice?.length > 0 && (
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mr-1">
                        Interactive Practice Labs:
                      </span>
                      {stage.companionPractice.map((cp) => (
                        <Link
                          key={cp.href + cp.label}
                          href={cp.href}
                          title={cp.note}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-700 transition dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-300"
                        >
                          <span>{cp.label}</span>
                          <ArrowRight className="h-3 w-3 text-slate-400" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
