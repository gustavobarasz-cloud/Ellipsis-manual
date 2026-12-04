import React, { Suspense } from "react";
import PitCodexClient from "../../../components/pit/PitCodexClient";

export default function PitCodexPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading 6-Field Codex...
        </div>
      }
    >
      <PitCodexClient />
    </Suspense>
  );
}
