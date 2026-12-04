import React, { Suspense } from "react";
import { loadDefaultCurriculum } from "../../../data/loadCurriculum";
import PitPostMortemClient from "../../../components/pit/PitPostMortemClient";

export default function PitPostMortemsPage() {
  const db = loadDefaultCurriculum();
  const moduleList = Object.values(db.modules).map((m) => ({
    id: m.id,
    title: m.title,
  }));

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Post-Mortems...
        </div>
      }
    >
      <PitPostMortemClient moduleList={moduleList} />
    </Suspense>
  );
}
