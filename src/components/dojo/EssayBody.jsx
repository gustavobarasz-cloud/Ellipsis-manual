"use client";
import React from "react";
import { RichInline } from "../shared/RichMarkdown";
import { PartDiagram } from "./PartDiagram";
import { EvidenceFlag } from "./EvidenceFlag";

// Renders a reader essay: sections with an optional heading and paragraphs
// (inline **bold** and *italic* supported). A section may carry
// flag: "unverified" | "heuristic", shown as a purple tag on its heading.
export function EssayBody({ sections = [], glossaryTerms, diagram = null }) {
  const at = diagram ? Math.min(Math.max(0, diagram.after ?? 0), Math.max(0, sections.length - 1)) : -1;
  return (
    <div className="space-y-7">
      {sections.map((sec, si) => (
        <section key={si} className="space-y-4">
          {sec.heading ? (
            <h3
              data-speak-block="heading"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              {sec.heading}
              {sec.flag && <EvidenceFlag flag={sec.flag} className="ml-2 -translate-y-px" />}
            </h3>
          ) : (
            sec.flag && (
              <div>
                <EvidenceFlag flag={sec.flag} />
              </div>
            )
          )}
          {(sec.paragraphs || []).map((para, pi) => (
            <p
              key={pi}
              data-speak-block="paragraph"
              className="text-[15px] sm:text-base leading-7 sm:leading-8 text-slate-700 dark:text-slate-300"
            >
              <RichInline text={para} glossaryTerms={glossaryTerms} />
            </p>
          ))}
          {si === at && (
            <div className="pt-3" data-read-aloud-ignore="true">
              <PartDiagram spec={diagram} />
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
