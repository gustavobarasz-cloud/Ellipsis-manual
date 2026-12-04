import React, { Suspense } from "react";
import BlueBeltClient from "../../../components/dojo/BlueBeltClient";

export default function BlueBeltPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Blue Belt...
        </div>
      }
    >
      <BlueBeltClient />
    </Suspense>
  );
}
