import { loadDefaultCurriculum } from "../data/loadCurriculum";
import { INITIAL_PIT_CODEX } from "../data/pitAddendum";
import whiteBeltData from "../data/dojo/whiteBelt.json";
import blueBeltData from "../data/dojo/blueBelt.json";
import brownBeltData from "../data/dojo/brownBelt.json";
import blackBeltData from "../data/dojo/blackBelt.json";
import sanctuaryData from "../data/sanctuary.json";

let cachedIndex = null;

export function getSearchIndex() {
  if (cachedIndex) return cachedIndex;

  const items = [];
  const db = loadDefaultCurriculum();

  // 1. Pit Modules (M01-M12)
  for (const mod of Object.values(db.modules || {})) {
    items.push({
      id: `pit-mod-${mod.id}`,
      wing: "The Pit",
      code: mod.id,
      title: mod.title,
      subtitle: `${mod.tierId} · ${mod.canonicalFocus}`,
      href: `/pit/${mod.id}`,
      keywords: `${mod.id} ${mod.tierId} ${mod.title} ${mod.canonicalFocus} ${mod.buildStage} ${(mod.pass1?.canonicalTermIds || []).join(" ")}`.toLowerCase(),
    });
  }

  // 2. White Belt Weeks & Parts (W1-W6 + 18 Parts)
  for (const [wkId, wk] of Object.entries(whiteBeltData.weeks || {})) {
    items.push({
      id: `dojo-wb-${wkId}`,
      wing: "Dojo · White Belt",
      code: wkId,
      title: wk.title,
      subtitle: wk.question,
      href: `/dojo/white?week=${wkId}`,
      keywords: `${wkId} white belt ${wk.title} ${wk.question} ${wk.deliverable}`.toLowerCase(),
    });
    for (const [dayKey, part] of Object.entries(wk.parts || {})) {
      items.push({
        id: `dojo-wb-${wkId}-${dayKey}`,
        wing: "Dojo · White Belt",
        code: `${wkId} · ${dayKey}`,
        title: part.author || wk.title,
        subtitle: part.rule || wk.question,
        href: `/dojo/white?week=${wkId}&day=${dayKey}`,
        keywords: `${wkId} ${dayKey} white belt ${part.author || ""} ${part.rule || ""}`.toLowerCase(),
      });
    }
  }

  // 3. Blue Belt Weeks & Parts (B1-B6 + 18 Parts)
  const dayKeys = ["Mon", "Tue", "Wed"];
  for (const wk of blueBeltData.weeks || []) {
    items.push({
      id: `dojo-bb-${wk.id}`,
      wing: "Dojo · Blue Belt",
      code: wk.id,
      title: wk.title,
      subtitle: wk.subtitle,
      href: `/dojo/blue?week=${wk.id}`,
      keywords: `${wk.id} blue belt read bond ${wk.title} ${wk.subtitle} ${wk.guardrail || ""}`.toLowerCase(),
    });
    (wk.parts || []).forEach((part, idx) => {
      const dayKey = dayKeys[idx] || "Mon";
      items.push({
        id: `dojo-bb-${wk.id}-${dayKey}`,
        wing: "Dojo · Blue Belt",
        code: `${wk.id} · ${dayKey}`,
        title: part.title || part.author,
        subtitle: `${part.author} — ${part.decisionRule || wk.subtitle}`,
        href: `/dojo/blue?week=${wk.id}&day=${dayKey}`,
        keywords: `${wk.id} ${dayKey} blue belt ${part.title || ""} ${part.author || ""} ${part.lens || ""} ${part.decisionRule || ""}`.toLowerCase(),
      });
    });
  }

  // 4. Brown Belt Weeks & Parts (Br1-Br6 + 18 Parts)
  for (const wk of brownBeltData.weeks || []) {
    items.push({
      id: `dojo-brb-${wk.id}`,
      wing: "Dojo · Brown Belt",
      code: wk.id,
      title: wk.title,
      subtitle: wk.q || wk.lead,
      href: `/dojo/brown?week=${wk.id}`,
      keywords: `${wk.id} brown belt word reveal steer bilingual ${wk.title} ${wk.q || ""} ${wk.deliv || ""}`.toLowerCase(),
    });
    (wk.parts || []).forEach((part, idx) => {
      const dayKey = part.shortDay || dayKeys[idx] || "Mon";
      items.push({
        id: `dojo-brb-${wk.id}-${dayKey}`,
        wing: "Dojo · Brown Belt",
        code: `${wk.id} · ${dayKey}`,
        title: part.title || part.deep?.author,
        subtitle: `${part.deep?.author || ""} — ${part.deep?.decisionRule || wk.q}`,
        href: `/dojo/brown?week=${wk.id}&day=${dayKey}`,
        keywords: `${wk.id} ${dayKey} brown belt ${part.title || ""} ${part.deep?.author || ""} ${part.deep?.decisionRule || ""}`.toLowerCase(),
      });
    });
  }

  // 5. Black Belt Weeks, Parts, 20-Entry Codex & 7 Seams (Bk1-Bk6 + 18 Parts)
  for (const wk of blackBeltData.weeks || []) {
    items.push({
      id: `dojo-bkb-${wk.id}`,
      wing: "Dojo · Black Belt",
      code: wk.id,
      title: wk.title,
      subtitle: wk.lead,
      href: `/dojo/black?week=${wk.id}`,
      keywords: `${wk.id} black belt systems bridges ${wk.title} ${wk.lead} ${wk.deliverableName || ""}`.toLowerCase(),
    });
    (wk.parts || []).forEach((part, idx) => {
      const pCode = `P${part.n || idx + 1}`;
      items.push({
        id: `dojo-bkb-${wk.id}-${pCode}`,
        wing: "Dojo · Black Belt",
        code: `${wk.id} · ${pCode}`,
        title: part.title,
        subtitle: part.layer2?.rule || wk.lead,
        href: `/dojo/black?week=${wk.id}&day=${pCode}`,
        keywords: `${wk.id} ${pCode} black belt ${part.title || ""} ${part.layer1 || ""} ${part.layer2?.rule || ""}`.toLowerCase(),
      });
    });
  }

  for (const entry of blackBeltData.initialCodex || []) {
    items.push({
      id: `bb-codex-${entry.id}`,
      wing: "Black Belt Codex",
      code: `BB-${entry.id}`,
      title: entry.name,
      subtitle: `${entry.tradition} · ${entry.remedy}`,
      href: "/dojo/black?week=CODEX",
      keywords: `black belt codex ${entry.name} ${entry.tradition} ${entry.context} ${entry.harm} ${entry.remedy} ${entry.ethical}`.toLowerCase(),
    });
  }

  (blackBeltData.seams || []).forEach((seam, idx) => {
    items.push({
      id: `bb-seam-${idx}`,
      wing: "Black Belt Seams",
      code: `SEAM ${idx + 1}`,
      title: seam.title,
      subtitle: seam.resolution,
      href: "/dojo/black?week=SEAMS",
      keywords: `black belt seam ${seam.title} ${seam.tension} ${seam.resolution}`.toLowerCase(),
    });
  });

  // 6. Sanctuary Layers & Modules (L1-L4, S1.1-S4.3)
  for (const layer of sanctuaryData.layers || []) {
    items.push({
      id: `sanc-layer-${layer.id}`,
      wing: "Sanctuary",
      code: layer.id,
      title: layer.name,
      subtitle: layer.shift,
      href: `/sanctuary/${layer.id}`,
      keywords: `${layer.id} sanctuary ${layer.name} ${layer.shift} ${layer.intro}`.toLowerCase(),
    });
    for (const mod of layer.modules || []) {
      items.push({
        id: `sanc-mod-${mod.id}`,
        wing: "Sanctuary",
        code: mod.id,
        title: mod.title,
        subtitle: mod.authors,
        href: `/sanctuary/${layer.id}#${mod.id}`,
        keywords: `${mod.id} ${layer.id} sanctuary ${mod.title} ${mod.authors} ${mod.stanceRule || ""}`.toLowerCase(),
      });
    }
  }

  // 7. Pit Codex Cards (PIT-01..PIT-13)
  for (const card of INITIAL_PIT_CODEX) {
    items.push({
      id: `codex-${card.id}`,
      wing: "Pit Codex",
      code: card.id,
      title: card.name,
      subtitle: card.sixFields?.context || "",
      href: `/pit/codex?q=${encodeURIComponent(card.id)}`,
      keywords: `${card.id} ${card.name} ${card.stage} ${card.range} ${card.sixFields?.context || ""} ${card.sixFields?.remedy || ""}`.toLowerCase(),
    });
  }

  // 8. Glossary Terms (81 terms)
  for (const term of Object.values(db.masterGlossary || {})) {
    items.push({
      id: `glossary-${term.id}`,
      wing: "Glossary",
      code: term.introducedInModule || term.entityType,
      title: term.canonicalTerm,
      subtitle: `${term.entityType} · ${term.definition}`,
      href: `/glossary?q=${encodeURIComponent(term.canonicalTerm)}`,
      keywords: `${term.canonicalTerm} ${term.entityType} ${term.introducedInModule} ${term.definition} ${(term.absorbedSynonyms || []).map((s) => s.term).join(" ")}`.toLowerCase(),
    });
  }

  cachedIndex = items;
  return items;
}
