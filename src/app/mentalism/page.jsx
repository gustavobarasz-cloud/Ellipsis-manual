import React, { Suspense } from "react";
import MentalismCurriculumClient from "../../components/mentalism/MentalismCurriculumClient";

export default function MentalismPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Cognitive Mentalism &amp; Linguistics...
        </div>
      }
    >
      <MentalismCurriculumClient />
    </Suspense>
  );
}
