import React, { Suspense } from "react";
import BrownBeltClient from "../../../components/dojo/BrownBeltClient";

export default function BrownBeltPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Brown Belt...
        </div>
      }
    >
      <BrownBeltClient />
    </Suspense>
  );
}
