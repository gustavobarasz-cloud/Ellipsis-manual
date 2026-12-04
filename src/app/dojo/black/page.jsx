import React, { Suspense } from "react";
import BlackBeltClient from "../../../components/dojo/BlackBeltClient";

export default function BlackBeltPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-8 font-mono text-xs text-slate-400">
          Loading Black Belt...
        </div>
      }
    >
      <BlackBeltClient />
    </Suspense>
  );
}
