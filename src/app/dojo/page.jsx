import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, FileText, Grid, Shield, Sparkles } from "lucide-react";
import { MASTERY_STAGES } from "../../lib/shelves";

export default function DojoIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="space-y-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-teal-700 dark:text-teal-400">
          <Compass className="h-3.5 w-3.5" />
          The Communication Dojo · Craft, 6MX &amp; Ellipsis Integrated
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
          Four Progressive Mastery Belts
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 leading-relaxed dark:text-slate-300">
          Built for deliberate skill acquisition across corporate rooms (Office Dojo) and
          personal life (Personal Dojo). Every belt integrates 24 modules, 648 Socratic 9-Rung
          contemplation prompts, and 24 playable pictorial models with Chase Hughes&apos;s{" "}
          <em>Six-Minute X-Ray</em>, <em>The Ellipsis Manual</em>, and <em>Training Planner 1</em>{" "}
          (integrated 6MX/Ellipsis parts, 12 interactive simulators, 52-week drills, 29-card Master Codex,
          and Black Belt Epistemic Audits).
        </p>

        {/* Quick Action Bar */}
        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
          <Link
            href="/dojo/black?week=CODEX"
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
          >
            <Shield className="h-3.5 w-3.5" />
            Master Codex (29) ↗
          </Link>
          <Link
            href="/dojo/post-mortems"
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
          >
            <FileText className="h-3.5 w-3.5" />
            Field Post-Mortems ↗
          </Link>
          <Link
            href="/dojo/blue?week=GRID"
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-semibold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
          >
            <Grid className="h-3.5 w-3.5" />
            6MX Quadrant &amp; Compass ↗
          </Link>
          <Link
            href="/dojo/black?week=EPISTEMIC"
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 font-semibold text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Epistemic Audits ↗
          </Link>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {MASTERY_STAGES.map((stage) => (
          <div
            key={stage.id}
            className="rounded-2xl border border-teal-200 bg-white p-6 flex flex-col justify-between gap-5 shadow-sm transition hover:border-teal-300 dark:border-teal-900/60 dark:bg-slate-900"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Stage {stage.stageNumber}
                </span>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                  {stage.dojoStatus}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {stage.beltName}: {stage.theme}
                </h2>
                <p className="mt-1 text-sm italic text-slate-600 dark:text-slate-300">
                  “{stage.pocketQuestion}”
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-teal-800 dark:text-teal-300">
                <span className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50/80 px-2 py-0.5 dark:border-teal-800 dark:bg-teal-950/40">
                  <CheckCircle2 className="h-3 w-3" /> 6 Pictorial Models
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50/80 px-2 py-0.5 dark:border-teal-800 dark:bg-teal-950/40">
                  162 9-Rung Prompts
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50/80 px-2 py-0.5 dark:border-teal-800 dark:bg-teal-950/40">
                  Interactive Labs &amp; Simulators
                </span>
              </div>

              {stage.integratedSummary && (
                <p className="text-xs text-slate-600 leading-relaxed dark:text-slate-400">
                  {stage.integratedSummary}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-[11px]">
                {(stage.integratedTags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                  >
                    {tag}
                  </span>
                ))}
                <Link
                  href={`/sanctuary/${stage.sanctuaryLayerId}`}
                  className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  Sanctuary {stage.sanctuaryLayerId} ↗
                </Link>
              </div>
            </div>

            <Link
              href={stage.dojoHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500"
            >
              Open {stage.beltName}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
