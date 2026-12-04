import React, { Suspense } from "react";
import { loadDefaultCurriculum } from "../../data/loadCurriculum";
import GlossaryExplorerClient from "../../components/glossary/GlossaryExplorerClient";

export default function GlossaryPage() {
  const db = loadDefaultCurriculum();
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Glossary...
        </div>
      }
    >
      <GlossaryExplorerClient masterGlossary={db.masterGlossary} />
    </Suspense>
  );
}
