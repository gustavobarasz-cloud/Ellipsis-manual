import { loadDefaultCurriculum } from "../data/loadCurriculum";
import whiteBeltData from "../data/dojo/whiteBelt.json";
import { WHITE_PART_ESSAYS } from "../data/dojo/whiteBeltEssays";
import { WHITE_REBUILD } from "../data/dojo/whiteBeltRebuild";
import { BLUE_REBUILD } from "../data/dojo/blueBeltRebuild";
import { BROWN_REBUILD } from "../data/dojo/brownBeltRebuild";
import blackBeltData from "../data/dojo/blackBelt.json";
import { BLACK_REBUILD } from "../data/dojo/blackBeltRebuild";
import { SANCTUARY_STAGES, SANCTUARY_PART_IDS } from "../data/sanctuaryRebuild";
import mentalismData from "../data/mentalism.json";
import powerStudioData from "../data/power-studio.json";
import { MATH_CURRICULUM_MODULES } from "../data/mathCurriculum";
import {
  BELT_STAGE_FOR_BLACK_CODEX_ID,
  BLACK_BELT_EXTREME_EPISTEMIC_REFERENCE,
  BLUE_BELT_INTEGRATION_PANEL,
  DOJO_EXTENDED_PARTS,
  NEW_GLOSSARY_TERMS,
  UNIFIED_CODEX_ADDITIONS,
} from "../data/dojo/chaseHughesIntegration";

let cachedIndex = null;

function getBeltForWeekId(wkId) {
  if (wkId.startsWith("Br")) return { route: "brown", label: "Brown Belt" };
  if (wkId.startsWith("Bk")) return { route: "black", label: "Black Belt" };
  if (wkId.startsWith("W")) return { route: "white", label: "White Belt" };
  if (wkId.startsWith("B")) return { route: "blue", label: "Blue Belt" };
  return { route: "white", label: "White Belt" };
}

export function getSearchIndex() {
  if (cachedIndex) return cachedIndex;

  const items = [
    {
      id: "study-plan-key",
      wing: "Atlas · Master Key",
      code: "KEY",
      title: "Unified Study Plan (All 5 Tracks · 75 Lessons)",
      subtitle:
        "75-lesson checklist pairing Belts, Sanctuary (S1.1–S4.4), Mentalist (CM00–CM12), Mental Math (MM00–MM08), and Power Studio (PD00–PD12).",
      href: "/study-plan",
      keywords:
        "study plan key checklist roadmap reading order belts sanctuary mentalist mental math power studio progress done",
    },
  ];
  const db = loadDefaultCurriculum();

  // 1. White Belt Modules & Parts (W1-W6 + 18 Parts)
  const dayToPart = { Mon: "P1", Tue: "P2", Wed: "P3" };
  for (const [wkId, wk] of Object.entries(whiteBeltData.weeks || {})) {
    items.push({
      id: `dojo-wb-${wkId}`,
      wing: "Belts · White Belt",
      code: wkId,
      title: WHITE_REBUILD[wkId]?.module?.title || wk.title,
      subtitle: WHITE_REBUILD[wkId]?.module?.question || wk.question,
      href: `/dojo/white?week=${wkId}`,
      keywords: `${wkId} white belt ${WHITE_REBUILD[wkId]?.module?.title || wk.title} ${WHITE_REBUILD[wkId]?.module?.question || wk.question} ${WHITE_REBUILD[wkId]?.module?.deliverable || wk.deliverable}`.toLowerCase(),
    });
    for (const [dayKey, part] of Object.entries(wk.parts || {})) {
      const pCode = dayToPart[dayKey] || "P1";
      items.push({
        id: `dojo-wb-${wkId}-${pCode}`,
        wing: "Belts · White Belt",
        code: `${wkId} · ${pCode}`,
        title: WHITE_PART_ESSAYS[wkId]?.[pCode]?.title || wk.title,
        subtitle: WHITE_REBUILD[wkId]?.module?.title || wk.title,
        href: `/dojo/white?week=${wkId}&day=${pCode}`,
        keywords: `${wkId} ${pCode} ${dayKey} white belt ${WHITE_PART_ESSAYS[wkId]?.[pCode]?.title || ""}`.toLowerCase(),
      });
    }
  }

  // 2. Blue Belt Modules & Parts (B1-B6, four parts each)
  for (const [wkId, rb] of Object.entries(BLUE_REBUILD)) {
    const modTitle = rb.module?.title || wkId;
    items.push({
      id: `dojo-bb-${wkId}`,
      wing: "Belts · Blue Belt",
      code: `Module ${wkId.slice(1)}`,
      title: modTitle,
      subtitle: rb.module?.question || "",
      href: `/dojo/blue?week=${wkId}`,
      keywords: `${wkId} blue belt read ${modTitle} ${rb.module?.question || ""}`.toLowerCase(),
    });
    ["P1", "P2", "P3", "P4"].forEach((pCode) => {
      const essayTitle = rb.essays?.[pCode]?.title;
      if (!essayTitle) return;
      items.push({
        id: `dojo-bb-${wkId}-${pCode}`,
        wing: "Belts · Blue Belt",
        code: `Module ${wkId.slice(1)} · Part ${pCode.slice(1)}`,
        title: essayTitle,
        subtitle: modTitle,
        href: `/dojo/blue?week=${wkId}&day=${pCode}`,
        keywords: `${wkId} ${pCode} blue belt ${essayTitle} ${rb.partLabels?.[pCode] || ""}`.toLowerCase(),
      });
    });
  }

  // 3. Brown Belt Modules & Parts (Br1-Br6, four parts each)
  for (const [wkId, rb] of Object.entries(BROWN_REBUILD)) {
    const modTitle = rb.module?.title || wkId;
    items.push({
      id: `dojo-brb-${wkId}`,
      wing: "Belts · Brown Belt",
      code: `Module ${wkId.slice(2)}`,
      title: modTitle,
      subtitle: rb.module?.question || "",
      href: `/dojo/brown?week=${wkId}`,
      keywords: `${wkId} brown belt influence negotiate ${modTitle} ${rb.module?.question || ""}`.toLowerCase(),
    });
    ["P1", "P2", "P3", "P4"].forEach((pCode) => {
      const essayTitle = rb.essays?.[pCode]?.title;
      if (!essayTitle) return;
      items.push({
        id: `dojo-brb-${wkId}-${pCode}`,
        wing: "Belts · Brown Belt",
        code: `Module ${wkId.slice(2)} · Part ${pCode.slice(1)}`,
        title: essayTitle,
        subtitle: modTitle,
        href: `/dojo/brown?week=${wkId}&day=${pCode}`,
        keywords: `${wkId} ${pCode} brown belt ${essayTitle} ${rb.partLabels?.[pCode] || ""}`.toLowerCase(),
      });
    });
  }

  // 4. Black Belt Modules & Parts (Bk1-Bk6, four parts each)
  for (const [wkId, rb] of Object.entries(BLACK_REBUILD)) {
    const modTitle = rb.module?.title || wkId;
    items.push({
      id: `dojo-bkb-${wkId}`,
      wing: "Belts · Black Belt",
      code: `Module ${wkId.slice(2)}`,
      title: modTitle,
      subtitle: rb.module?.question || "",
      href: `/dojo/black?week=${wkId}`,
      keywords: `${wkId} black belt integrate room ${modTitle} ${rb.module?.question || ""}`.toLowerCase(),
    });
    ["P1", "P2", "P3", "P4"].forEach((pCode) => {
      const essayTitle = rb.essays?.[pCode]?.title;
      if (!essayTitle) return;
      items.push({
        id: `dojo-bkb-${wkId}-${pCode}`,
        wing: "Belts · Black Belt",
        code: `Module ${wkId.slice(2)} · Part ${pCode.slice(1)}`,
        title: essayTitle,
        subtitle: modTitle,
        href: `/dojo/black?week=${wkId}&day=${pCode}`,
        keywords: `${wkId} ${pCode} black belt ${essayTitle} ${rb.partLabels?.[pCode] || ""}`.toLowerCase(),
      });
    });
  }

  // 5. Integrated 6MX / Ellipsis / Training Planner Extended Weekly Parts
  for (const [wkId, parts] of Object.entries(DOJO_EXTENDED_PARTS || {})) {
    if (/^(Br|Bk)/.test(wkId)) continue; // Brown and Black were rebuilt; their old extended parts are not shown
    const beltInfo = getBeltForWeekId(wkId);
    for (const part of parts || []) {
      items.push({
        id: `dojo-ext-${wkId}-${part.id}`,
        wing: `Belts · ${beltInfo.label} (6MX/EM)`,
        code: `${wkId} · ${part.tabLabel || part.id}`,
        title: part.title,
        subtitle: `${part.source} — ${part.assemblySummary || part.operationalRule || ""}`,
        href: `/dojo/${beltInfo.route}?week=${wkId}&day=${part.id}`,
        keywords: `${wkId} ${part.id} ${beltInfo.label} ${part.title} ${part.source} ${part.assemblySummary || ""} ${part.operationalRule || ""} ${part.lead || ""}`.toLowerCase(),
      });
    }
  }

  // 6. Blue Belt 6MX Quadrant, Behavior Compass & 4-Phase Panel
  if (BLUE_BELT_INTEGRATION_PANEL) {
    items.push({
      id: "dojo-blue-quadrant-compass",
      wing: "Belts · Blue Belt",
      code: "B6 · GRID",
      title: BLUE_BELT_INTEGRATION_PANEL.title,
      subtitle: BLUE_BELT_INTEGRATION_PANEL.subtitle,
      href: "/dojo/blue?week=GRID",
      keywords: `blue belt grid quadrant df nds dec lp behavior compass 6mx 4-phase training plan ${BLUE_BELT_INTEGRATION_PANEL.title} ${BLUE_BELT_INTEGRATION_PANEL.overview}`.toLowerCase(),
    });
  }

  // 8. Unified Master Codex (29 Entries)
  const mergedCodex = [
    ...(blackBeltData.initialCodex || []).map((c) => ({
      ...c,
      beltStage: (c.tradition || "").split(" ")[0] || c.beltStage || BELT_STAGE_FOR_BLACK_CODEX_ID[c.id] || "Black",
    })),
  ];
  for (const entry of mergedCodex) {
    items.push({
      id: `master-codex-${entry.id}`,
      wing: "The Codex",
      code: `CODEX-${entry.id}`,
      title: entry.name,
      subtitle: `${entry.tradition} · ${entry.remedy}`,
      href: `/dojo/black?week=CODEX&q=${encodeURIComponent(entry.name)}`,
      keywords: `codex ${entry.beltStage} ${entry.name} ${entry.tradition} ${entry.context} ${entry.harm} ${entry.remedy} ${entry.ethical}`.toLowerCase(),
    });
  }

  // 10. Field Post-Mortems Tool
  items.push({
    id: "dojo-post-mortems",
    wing: "Belts · Field Log",
    code: "DEBRIEF",
    title: "Field Post-Mortems (W1–Bk6)",
    subtitle: "Private debrief journal linked to every belt module & legacy telemetry entry",
    href: "/dojo/post-mortems",
    keywords: "field post-mortems debrief log encounter shadow counter-move signal".toLowerCase(),
  });

  // 11. Sanctuary stages and parts (L1-L4, P1-P4)
  for (const st of SANCTUARY_STAGES) {
    const d = st.data || {};
    items.push({
      id: `sanc-stage-${st.id}`,
      wing: "Sanctuary",
      code: `Stage ${st.n}`,
      title: `Stage ${st.n} · ${d.stage?.title || ""}`,
      subtitle: d.stage?.question || "",
      href: `/sanctuary/${st.id}`,
      keywords: `sanctuary stage ${st.n} ${d.stage?.title || ""} ${d.stage?.question || ""}`.toLowerCase(),
    });
    for (const p of SANCTUARY_PART_IDS) {
      const essay = d.essays?.[p] || {};
      const label = d.partLabels?.[p] || "";
      const headings = (essay.sections || []).map((sec) => sec.heading || "").join(" ");
      items.push({
        id: `sanc-part-${st.id}-${p}`,
        wing: "Sanctuary",
        code: `S${st.n}.${p.slice(1)}`,
        title: label || essay.title || p,
        subtitle: `Stage ${st.n} · ${d.stage?.title || ""}`,
        href: `/sanctuary/${st.id}?part=${p}`,
        keywords: `sanctuary stage ${st.n} ${d.stage?.title || ""} ${d.stage?.question || ""} ${label} ${essay.title || ""} ${headings}`.toLowerCase(),
      });
    }
  }

  // 12. Mentalism: Mentalist Curriculum (CM00–CM12) + Mentalist Engine
  const trackLabelById = Object.fromEntries(
    (mentalismData.tiers || []).map((t) => [t.id, `${t.code}: ${t.title}`])
  );
  for (const mod of Object.values(mentalismData.modules || {})) {
    const trackLabel = trackLabelById[mod.trackId] || "Mentalism";
    items.push({
      id: `mentalism-${mod.id}`,
      wing: "Mentalism · Curriculum",
      code: mod.id,
      title: mod.title,
      subtitle: `${mod.roomName} — ${mod.pocketQuestion}`,
      href: `/mentalism?module=${mod.id}`,
      keywords: `mentalism mentalist curriculum cognitive linguistics ${mod.id} ${mod.title} ${mod.roomName} ${trackLabel} ${mod.pocketQuestion} ${(mod.pass1?.canonicalTermIds || []).join(" ")}`.toLowerCase(),
    });
  }
  items.push(
    {
      id: "mentalism-forge",
      wing: "Mentalism · Engine",
      code: "ENGINE",
      title: "Mentalist Engine",
      subtitle: "Interactive training: Mental Math, Memory Palace, PAO × Math Bridge, and Boss Gauntlet",
      href: "/mentalism/forge",
      keywords: "mentalist engine cognitive forge mental math memory palace pao bridge boss gauntlet".toLowerCase(),
    },
    {
      id: "mentalism-engine-math",
      wing: "Mentalism · Engine",
      code: "MATH",
      title: "Mental Math",
      subtitle: "9-module curriculum (MM00–MM08), Mastery Sprints (T1–T5), 5 Practice Labs, Flash Anzan, and 8 Speed Blitzes",
      href: "/mentalism/forge?tab=math",
      keywords: "mental math curriculum mm00 mm08 sprints labs flash anzan blitz shortcuts complements percentages divdec estimation calendar doomsday squareroot cube roots magic square pao".toLowerCase(),
    },
    ...MATH_CURRICULUM_MODULES.map((mod) => ({
      id: `mentalism-math-${mod.id}`,
      wing: "Mentalism · Math Curriculum",
      code: mod.id,
      title: mod.title,
      subtitle: `${mod.pillar} — ${mod.subtitle}`,
      href: `/mentalism/forge?tab=math&sub=curriculum&lesson=${mod.id}`,
      keywords: `mental math curriculum ${mod.id} ${mod.pillar} ${mod.title} ${mod.subtitle} ${mod.mveRule} ${(mod.sources || []).join(" ")}`.toLowerCase(),
    })),
    {
      id: "mentalism-engine-memory",
      wing: "Mentalism · Engine",
      code: "MEMORY",
      title: "Memory Palace",
      subtitle: "52-Locus FSRS Tour, 00–99 PAO + Major System, Personal Palaces, Names & Faces, and Rule-of-Five Matrix",
      href: "/mentalism/forge?tab=memory",
      keywords: "memory palace method of loci fsrs 52 locus pao major system personal palaces names faces rule of five".toLowerCase(),
    },
    {
      id: "mentalism-engine-bridge",
      wing: "Mentalism · Engine",
      code: "BRIDGE",
      title: "PAO × Math Bridge",
      subtitle: "Chain mental arithmetic with live PAO image encoding under working-memory load",
      href: "/mentalism/forge?tab=bridge",
      keywords: "pao math bridge mentalism working memory encoding".toLowerCase(),
    },
    {
      id: "mentalism-engine-boss",
      wing: "Mentalism · Engine",
      code: "BOSS",
      title: "Boss Gauntlet",
      subtitle: "3-shield capstone exams: Clockmaker's Trial, Calendar Oracle, and Grand Mentalist's Exam",
      href: "/mentalism/forge?tab=boss",
      keywords: "boss gauntlet clockmaker calendar oracle grand mentalist exam shields".toLowerCase(),
    }
  );

  // 13. Power Studio: Curriculum (PD00–PD12) + Nine-Room Salon (14 Rooms)
  const clusterLabelById = Object.fromEntries(
    (powerStudioData.clusters || []).map((c) => [c.id, `${c.code}: ${c.title}`])
  );
  for (const mod of Object.values(powerStudioData.modules || {})) {
    const clusterLabel = clusterLabelById[mod.clusterId] || "Power Studio";
    items.push({
      id: `power-studio-${mod.id}`,
      wing: "Power Studio · Curriculum",
      code: mod.id,
      title: mod.title,
      subtitle: `${clusterLabel}${mod.maskId ? ` · Mask ${mod.maskId}` : ""}`,
      href: `/mentalism/power-studio?module=${mod.id}`,
      keywords: `power studio curriculum archetype ${mod.id} ${mod.title} ${clusterLabel} ${mod.maskId || ""} ${mod.salonRoomId || ""}`.toLowerCase(),
    });
  }
  items.push({
    id: "power-studio-salon",
    wing: "Power Studio · Nine-Room Salon",
    code: "SALON",
    title: "The Nine-Room Salon (Live Simulation)",
    subtitle: "Complete 14-Room Salon (36 FSRS loci), 3 Wing Mixers, Observatory Gala (PD12), Adaptive Returns & S1.4 Oak Door",
    href: "/mentalism/salon",
    keywords: "nine room salon atrium pd03 pd12 observatory gala adaptive returns witness mirror circuit breaker m00 somatic stance power compass".toLowerCase(),
  });

  // 14. Merged Canonical Glossary
  const mergedGlossary = {
    ...(db.masterGlossary || {}),
    ...(NEW_GLOSSARY_TERMS || {}),
  };
  for (const term of Object.values(mergedGlossary)) {
    const codeLabel = term.dojoRoute?.label || term.introducedInModule || term.entityType;
    items.push({
      id: `glossary-${term.id}`,
      wing: "Glossary",
      code: codeLabel,
      title: term.canonicalTerm,
      subtitle: `${term.entityType} · ${term.definition}`,
      href: `/glossary?q=${encodeURIComponent(term.canonicalTerm)}`,
      keywords: `${term.canonicalTerm} ${term.entityType} ${term.introducedInModule || ""} ${codeLabel} ${term.definition} ${(term.absorbedSynonyms || []).map((s) => s.term).join(" ")}`.toLowerCase(),
    });
  }

  cachedIndex = items;
  return items;
}
