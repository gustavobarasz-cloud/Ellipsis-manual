"use client";
import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  Cloud,
  Download,
  FileText,
  HardDrive,
  Lock,
  Unlock,
  Upload,
  X,
} from "lucide-react";
import { useWorkstation } from "../../context/WorkstationContext";

export default function PasscodeModal() {
  const {
    passcodeModalOpen,
    setPasscodeModalOpen,
    authStatus,
    authenticated,
    syncStatus,
    syncSource,
    personalState,
    unlock,
    lock,
    exportBackupJson,
    exportNotesMarkdown,
    importBackupJson,
  } = useWorkstation();

  const [passcodeInput, setPasscodeInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [restoreMsg, setRestoreMsg] = useState("");
  const fileRef = useRef(null);

  if (!passcodeModalOpen) return null;

  const handleUnlock = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    const res = await unlock(passcodeInput);
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || "Invalid passcode.");
      return;
    }
    setPasscodeInput("");
  };

  const handleRestoreFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await importBackupJson(file);
    setRestoreMsg(res.ok ? "Backup restored and queued for sync." : res.error);
    e.target.value = "";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-4"
      onClick={() => setPasscodeModalOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                authenticated
                  ? "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                  : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {authenticated ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            </span>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {authenticated ? "Personal Notes Unlocked" : "Unlock Personal Notes"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {authenticated
                  ? "Private reflections, drills, and journals are active."
                  : "The encyclopedia is openly readable. Enter your passcode to edit & sync personal notes."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPasscodeModalOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!authenticated ? (
          <form onSubmit={handleUnlock} className="space-y-4">
            {!authStatus.passcodeConfigured && !authStatus.devFallback && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200">
                <strong>Environment setup required:</strong> Set{" "}
                <code className="font-mono">WORKSTATION_PASSCODE</code> in Vercel
                Project Settings → Environment Variables to enable personal unlock.
              </div>
            )}
            {authStatus.devFallback && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-800 dark:border-blue-800/60 dark:bg-blue-950/50 dark:text-blue-200">
                <strong>Local dev mode:</strong> <code className="font-mono">WORKSTATION_PASSCODE</code>{" "}
                is unset, so dev passcode <code className="font-mono font-bold">local</code> is active.
              </div>
            )}

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                Personal Passcode
              </label>
              <input
                type="password"
                autoFocus
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            {errorMsg && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !passcodeInput}
              className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {submitting ? "Verifying..." : "Unlock Personal Workspace"}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            {/* Sync Diagnostics */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                  {syncSource === "vercel-blob" ? (
                    <Cloud className="h-3.5 w-3.5 text-teal-600" />
                  ) : (
                    <HardDrive className="h-3.5 w-3.5 text-blue-600" />
                  )}
                  {syncSource === "vercel-blob"
                    ? "Vercel Private Blob Connected"
                    : "Browser Local Cache (Connect Blob for cross-device sync)"}
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-teal-700 dark:text-teal-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {syncStatus}
                </span>
              </div>
              {personalState?.updatedAt && (
                <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                  Last update: {new Date(personalState.updatedAt).toLocaleString()}
                </div>
              )}
            </div>

            {/* Backup & Export */}
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Backup &amp; Portability
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={exportBackupJson}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={exportNotesMarkdown}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Export Notes .md
                </button>
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
              >
                <Upload className="h-3.5 w-3.5" />
                Restore Personal Backup (.json)
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                onChange={handleRestoreFile}
                className="hidden"
              />
              {restoreMsg && (
                <div className="text-xs text-teal-700 dark:text-teal-300">{restoreMsg}</div>
              )}
            </div>

            <button
              type="button"
              onClick={async () => {
                await lock();
                setPasscodeModalOpen(false);
              }}
              className="w-full rounded-xl border border-rose-200 bg-rose-50 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
            >
              Lock Personal Session (Return to Read-Only)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
