import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { getSanctuaryStage } from "../../../data/sanctuaryRebuild";
import SanctuaryLayerClient from "../../../components/sanctuary/SanctuaryLayerClient";

export default function SanctuaryLayerPage({ params }) {
  const stage = getSanctuaryStage(params?.layerId);
  if (!stage) {
    notFound();
  }
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl p-8 font-mono text-xs text-slate-400">
          Loading Sanctuary...
        </div>
      }
    >
      <SanctuaryLayerClient stage={stage} />
    </Suspense>
  );
}
