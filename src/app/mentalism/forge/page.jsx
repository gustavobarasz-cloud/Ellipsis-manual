import React, { Suspense } from "react";
import CognitiveForgeClient from "../../../components/mentalism/CognitiveForgeClient";

export const metadata = {
  title: "Mentalist Engine — Behavioral Atlas",
  description:
    "Interactive Mental Math, Memory Palace (52-Locus FSRS, PAO + Major System, Names & Faces), PAO × Math Bridge, and Boss Gauntlet.",
};

export default function MentalismForgePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Mentalist Engine...
        </div>
      }
    >
      <CognitiveForgeClient />
    </Suspense>
  );
}
