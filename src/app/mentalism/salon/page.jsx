import React, { Suspense } from "react";
import SalonShell from "../../../components/salon/SalonShell";

export const metadata = {
  title: "The Nine-Room Salon — Behavioral Atlas",
  description:
    "Complete 14-Room Salon (36 FSRS loci, 3 Wing Mixers, Observatory Gala PD12, Adaptive Returns) unifying the Four Belts, Mentalism, and Power Studio.",
};

export default function SalonPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Entering the Central Atrium...</div>}>
      <SalonShell />
    </Suspense>
  );
}
