import React, { Suspense } from "react";
import MentalismCurriculumClient from "../../components/mentalism/MentalismCurriculumClient";

export const metadata = {
  title: "Mentalist Curriculum — Behavioral Atlas",
  description:
    "13-module Mentalist Curriculum (CM00–CM12) with 2.5D Mind Palace rooms, perceptual acuity, linguistics, and calibration labs.",
};

export default function MentalismPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Mentalist Curriculum...
        </div>
      }
    >
      <MentalismCurriculumClient />
    </Suspense>
  );
}
