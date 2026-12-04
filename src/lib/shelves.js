// Canonical Wing Registry & 4-Stage Mastery Cross-Mapping

export const ENCYCLOPEDIA_WINGS = [
  {
    id: "dojo",
    name: "The Dojo",
    subtitle: "Embodied Communication Mastery",
    description:
      "Four progressive belts (White to Black) training somatic poise, boundary grammar, linguistic framing, and systems navigation across Office and Personal dojos.",
    href: "/dojo",
    status: "active",
    accent: "teal",
    badge: "4 Belts · 24 Weeks · 648 Rungs · Native v2",
  },
  {
    id: "pit",
    name: "The Pit",
    subtitle: "Ellipsis Manual + 6MX Tactical Literacy",
    description:
      "12-module behavioral intelligence architecture: camera-grade telemetry, authority poise, FATE/6MX profiling, covert syntax defense, and asymmetric counter-play.",
    href: "/pit",
    status: "active",
    accent: "cobalt",
    badge: "12 Modules · 12 Simulators · 13 Codex",
  },
  {
    id: "sanctuary",
    name: "The Sanctuary",
    subtitle: "Parallel I–Thou Relational Track",
    description:
      "4 layers (13 modules) devoted to un-armoring, deep listening, and wholehearted presence with friends and family so corporate tactics never bleed home.",
    href: "/sanctuary",
    status: "active",
    accent: "indigo",
    badge: "4 Layers · 13 Modules · Native v2",
  },
  {
    id: "power-dynamics",
    name: "Power Dynamics",
    subtitle: "Institutional Leverage & Coalition Architecture",
    description:
      "Extensible Wing 4 shelf reserved for structural power, executive coalitions, and boardroom governance case studies—ready to plug into the atlas.",
    href: null,
    status: "planned",
    accent: "amber",
    badge: "Extensible Shelf · Ready for Expansion",
  },
];

export const MASTERY_STAGES = [
  {
    id: "white",
    stageNumber: 1,
    beltName: "White Belt",
    theme: "Guard & Regulate",
    pocketQuestion: "Would I accept their no?",
    dojoHref: "/dojo/white",
    dojoStatus: "Native v2 (W1–W6)",
    pitStageLabel: "Telemetry & Authority",
    pitModuleIds: ["M01", "M02", "M03", "M04"],
    sanctuaryLayerId: "L1",
    sanctuaryTitle: "The Inner Sanctuary (S1.1–S1.3)",
  },
  {
    id: "blue",
    stageNumber: 2,
    beltName: "Blue Belt",
    theme: "Read & Bond",
    pocketQuestion: "Which conversation are they in?",
    dojoHref: "/dojo/blue",
    dojoStatus: "Native v2 (B1–B6)",
    pitStageLabel: "Profiling & Elicitation",
    pitModuleIds: ["M05", "M06", "M07", "M08"],
    sanctuaryLayerId: "L2",
    sanctuaryTitle: "The I–Thou Encounter (S2.1–S2.3)",
  },
  {
    id: "brown",
    stageNumber: 3,
    beltName: "Brown Belt",
    theme: "Word, Reveal & Steer",
    pocketQuestion: "Frame before you ask · Steer out loud",
    dojoHref: "/dojo/brown",
    dojoStatus: "Native v2 (Br1–Br6)",
    pitStageLabel: "Covert Syntax",
    pitModuleIds: ["M09", "M10"],
    sanctuaryLayerId: "L3",
    sanctuaryTitle: "Poetics of Connection (S3.1–S3.4)",
  },
  {
    id: "black",
    stageNumber: 4,
    beltName: "Black Belt",
    theme: "Systems & Bridges",
    pocketQuestion: "Am I a bridge here, or a code-switcher?",
    dojoHref: "/dojo/black",
    dojoStatus: "Native v2 (Bk1–Bk6)",
    pitStageLabel: "Compliance Chains & Space",
    pitModuleIds: ["M11", "M12"],
    sanctuaryLayerId: "L4",
    sanctuaryTitle: "The Relational Ecosystem (S4.1–S4.3)",
  },
];

export function getStageForModule(moduleId) {
  return (
    MASTERY_STAGES.find((s) => s.pitModuleIds.includes(moduleId)) ||
    MASTERY_STAGES[0]
  );
}

export function getStageForBelt(beltId) {
  return MASTERY_STAGES.find((s) => s.id === beltId) || MASTERY_STAGES[0];
}

export function getStageForSanctuaryLayer(layerId) {
  return (
    MASTERY_STAGES.find((s) => s.sanctuaryLayerId === layerId) ||
    MASTERY_STAGES[0]
  );
}

// Week -> Paired Pit Modules & Sanctuary Module
export const WHITE_WEEK_PAIRINGS = {
  W1: { pitIds: ["M01", "M03"], sanctuaryId: "L1", sanctuaryModule: "S1.1" },
  W2: { pitIds: ["M02", "M04"], sanctuaryId: "L1", sanctuaryModule: "S1.2" },
  W3: { pitIds: ["M05", "M06"], sanctuaryId: "L1", sanctuaryModule: "S1.3" },
  W4: { pitIds: ["M01", "M08"], sanctuaryId: "L1", sanctuaryModule: "S1.2" },
  W5: { pitIds: ["M02", "M10"], sanctuaryId: "L1", sanctuaryModule: "S1.3" },
  W6: { pitIds: ["M02", "M12"], sanctuaryId: "L1", sanctuaryModule: "S1.1" },
};

export const BLUE_WEEK_PAIRINGS = {
  B1: { pitIds: ["M01", "M07"], sanctuaryId: "L2", sanctuaryModule: "S2.1" },
  B2: { pitIds: ["M05", "M06"], sanctuaryId: "L2", sanctuaryModule: "S2.1" },
  B3: { pitIds: ["M06", "M08"], sanctuaryId: "L2", sanctuaryModule: "S2.2" },
  B4: { pitIds: ["M07", "M08"], sanctuaryId: "L2", sanctuaryModule: "S2.2" },
  B5: { pitIds: ["M05", "M07"], sanctuaryId: "L2", sanctuaryModule: "S2.3" },
  B6: { pitIds: ["M04", "M08"], sanctuaryId: "L2", sanctuaryModule: "S2.3" },
};

export const BROWN_WEEK_PAIRINGS = {
  Br1: { pitIds: ["M09", "M10"], sanctuaryId: "L3", sanctuaryModule: "S3.1" },
  Br2: { pitIds: ["M09", "M10"], sanctuaryId: "L3", sanctuaryModule: "S3.1" },
  Br3: { pitIds: ["M07", "M09"], sanctuaryId: "L3", sanctuaryModule: "S3.2" },
  Br4: { pitIds: ["M08", "M10"], sanctuaryId: "L3", sanctuaryModule: "S3.3" },
  Br5: { pitIds: ["M09", "M11"], sanctuaryId: "L3", sanctuaryModule: "S3.3" },
  Br6: { pitIds: ["M04", "M10"], sanctuaryId: "L3", sanctuaryModule: "S3.4" },
};

export const BLACK_WEEK_PAIRINGS = {
  Bk1: { pitIds: ["M11", "M12"], sanctuaryId: "L4", sanctuaryModule: "S4.1" },
  Bk2: { pitIds: ["M07", "M11"], sanctuaryId: "L4", sanctuaryModule: "S4.1" },
  Bk3: { pitIds: ["M05", "M12"], sanctuaryId: "L4", sanctuaryModule: "S4.2" },
  Bk4: { pitIds: ["M10", "M11"], sanctuaryId: "L4", sanctuaryModule: "S4.2" },
  Bk5: { pitIds: ["M11", "M12"], sanctuaryId: "L4", sanctuaryModule: "S4.3" },
  Bk6: { pitIds: ["M11", "M12"], sanctuaryId: "L4", sanctuaryModule: "S4.3" },
};
