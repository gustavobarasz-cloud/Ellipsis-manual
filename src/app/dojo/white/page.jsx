import React, { Suspense } from "react";
import WhiteBeltClient from "../../../components/dojo/WhiteBeltClient";

export default function WhiteBeltPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading White Belt...
        </div>
      }
    >
      <WhiteBeltClient />
    </Suspense>
  );
}
