import React, { Suspense } from "react";
import CognitiveForgeClient from "../../../components/mentalism/CognitiveForgeClient";

export default function MentalismForgePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading The Cognitive Forge...
        </div>
      }
    >
      <CognitiveForgeClient />
    </Suspense>
  );
}
