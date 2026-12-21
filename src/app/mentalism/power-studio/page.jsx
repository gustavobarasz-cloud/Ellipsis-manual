import React, { Suspense } from "react";
import PowerStudioReaderClient from "../../../components/salon/PowerStudioReaderClient";

export const metadata = {
  title: "Power Studio Curriculum (PD00–PD12) — Behavioral Atlas",
  description:
    "Ground, Witness & Sovereign Form: 13 modules covering the nine archetypal masks and the Ethic of Aliveness.",
};

export default function PowerStudioPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading Power Studio Curriculum...</div>}>
      <PowerStudioReaderClient />
    </Suspense>
  );
}
