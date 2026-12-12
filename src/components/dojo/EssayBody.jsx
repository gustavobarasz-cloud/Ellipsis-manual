"use client";
import React from "react";
import { RichInline } from "../shared/RichMarkdown";

// Renders a reader essay: sections with an optional heading and paragraphs
// (inline **bold** and *italic* supported).
export function EssayBody({ sections = [], glossaryTerms }) {
  return (
    <div className="space-y-7">
      {sections.map((sec, si) => (
        <section key={si} className="space-y-4">
          {sec.heading && (
            <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {sec.heading}
            </h3>
          )}
          {(sec.paragraphs || []).map((para, pi) => (
            <p
              key={pi}
              className="text-[15px] sm:text-base leading-7 sm:leading-8 text-slate-700 dark:text-slate-300"
            >
              <RichInline text={para} glossaryTerms={glossaryTerms} />
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
