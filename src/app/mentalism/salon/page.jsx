import React, { Suspense } from "react";
import SalonShell from "../../../components/salon/SalonShell";

export const metadata = {
  title: "The Nine-Room Salon — Behavioral Atlas",
  description:
    "Phase 1 Unified Nine-Room Salon: diegetic live transfer unifying the Four Belts, Wing 3 Mentalism, and Power Studio.",
};

export default function SalonPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Entering the Central Atrium...</div>}>
      <SalonShell />
    </Suspense>
  );
}
