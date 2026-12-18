import React, { Suspense } from "react";
import whiteBeltData from "../../../data/dojo/whiteBelt.json";
import { BLUE_REBUILD } from "../../../data/dojo/blueBeltRebuild";
import { BROWN_REBUILD } from "../../../data/dojo/brownBeltRebuild";
import blackBeltData from "../../../data/dojo/blackBelt.json";
import DojoPostMortemClient from "../../../components/dojo/DojoPostMortemClient";

export default function DojoPostMortemsPage() {
  const weekList = [
    ...Object.entries(whiteBeltData.weeks || {}).map(([id, w]) => ({
      id,
      title: w.title,
      beltId: "white",
      beltLabel: "White Belt",
    })),
    ...Object.entries(BLUE_REBUILD).map(([id, rb]) => ({
      id,
      title: rb.module?.title || id,
      beltId: "blue",
      beltLabel: "Blue Belt",
    })),
    ...Object.entries(BROWN_REBUILD).map(([id, rb]) => ({
      id,
      title: rb.module?.title || id,
      beltId: "brown",
      beltLabel: "Brown Belt",
    })),
    ...(blackBeltData.weeks || []).map((w) => ({
      id: w.id,
      title: w.title.replace(/^Bk\d+\s*·\s*/, ""),
      beltId: "black",
      beltLabel: "Black Belt",
    })),
  ];

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Field Post-Mortems...
        </div>
      }
    >
      <DojoPostMortemClient weekList={weekList} />
    </Suspense>
  );
}
