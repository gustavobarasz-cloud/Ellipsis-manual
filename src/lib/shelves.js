// Canonical Wing Registry & 4-Stage Mastery Cross-Mapping

export const ENCYCLOPEDIA_WINGS = [
  {
    id: "dojo",
    name: "Communication Mastery",
    subtitle: "Embodied Craft + Six-Minute X-Ray & Ellipsis Manual",
    description:
      "Four progressive belts (White to Black) uniting somatic poise, boundary grammar, linguistic framing, systems navigation, and the full 6MX / Ellipsis Manual / Training Planner 1 curriculum.",
    href: "/dojo",
    status: "active",
    accent: "teal",
    badge: "4 Belts · 24 Modules · 12 Simulators · 29 Codex · 648 Rungs",
  },
  {
    id: "sanctuary",
    name: "The Sanctuary",
    subtitle: "The closeness track",
    description:
      "Four stages of a friendship as it grows: presence, from stranger to friend, the stress test, and the confidant. Listening, warmth, repair and holding a whole life, for friends, family and partners.",
    href: "/sanctuary",
    status: "active",
    accent: "indigo",
    badge: "4 Stages · 16 Parts",
  },
  {
    id: "mentalism",
    name: "Cognitive Mentalism & Linguistics",
    subtitle: "Perceptual Acuity, Attentional Psychology, Conversational Trance & Cognitive Forge",
    description:
      "Onboarding Memory Craft primer plus 3 psychological tracks (CM00–CM12) paired with a 13-Room 2.5D Mind Palace and a dual Math + Memory Cognitive Forge.",
    href: "/mentalism",
    status: "active",
    accent: "violet",
    badge: "Primer + 3 Tracks · 13 Rooms · Cognitive Forge",
  },
  {
    id: "power-dynamics",
    name: "Power Studio & Nine-Room Salon",
    subtitle: "Ground, Witness, Sovereign Form & Live Transfer Simulation",
    description:
      "13 modules (PD00–PD12) covering contextual status physics, the Ethic of Aliveness, and the nine archetypal masks—paired with the Three-Wing Unified Nine-Room Salon (13 live rooms, 33 FSRS loci).",
    href: "/mentalism/salon",
    status: "active",
    accent: "amber",
    badge: "13 Modules (PD00–12) · Complete 14-Room Salon (36 Loci)",
  },
];

export const MASTERY_STAGES = [
  {
    id: "white",
    stageNumber: 1,
    beltName: "White Belt",
    theme: "Guard & Regulate",
    pocketQuestion: "What is really happening here, and what do I want from it?",
    dojoHref: "/dojo/white",
    dojoStatus: "Modules 1 to 6",
    integratedSummary:
      "Composure under pressure, your own fallbacks and hooks, the fifteen covert tactics, the clean no, and holding the line.",
    integratedTags: ["Body Under Fire", "Fallback Map", "Tactic Codex", "Clean No"],
    sanctuaryLayerId: "L1",
    sanctuaryTitle: "Stage 1 · Presence (four parts)",
  },
  {
    id: "blue",
    stageNumber: 2,
    beltName: "Blue Belt",
    theme: "Read",
    pocketQuestion: "What is happening in them?",
    dojoHref: "/dojo/blue",
    dojoStatus: "Modules 1 to 6",
    integratedSummary:
      "Baselines and clusters, the body channel by channel, voice and words, needs and decision style, positions and interests, and a six-minute profile you check before you trust.",
    integratedTags: ["Baseline & Cluster", "Body & Voice", "Needs & Decision Map", "Quadrant & Compass"],
    sanctuaryLayerId: "L2",
    sanctuaryTitle: "Stage 2 · From stranger to friend (four parts)",
  },
  {
    id: "brown",
    stageNumber: 3,
    beltName: "Brown Belt",
    theme: "Influence and Negotiate",
    pocketQuestion: "How do I move this conversation?",
    dojoHref: "/dojo/brown",
    dojoStatus: "Modules 1 to 6",
    integratedSummary:
      "The ask and its weight, frames and the hidden track, labels and mirrors, drawing out and elicitation, calibrated questions, anchors and the walk-away, the levers of persuasion, and a Script-Book in three registers.",
    integratedTags: ["The Ask & Frames", "Labels & Mirrors", "Elicitation", "Anchors & Levers"],
    sanctuaryLayerId: "L3",
    sanctuaryTitle: "Stage 3 · The stress test (four parts)",
  },
  {
    id: "black",
    stageNumber: 4,
    beltName: "Black Belt",
    theme: "Integrate Under Real Stakes",
    pocketQuestion: "Can I run all of it in a live room?",
    dojoHref: "/dojo/black",
    dojoStatus: "Modules 1 to 6",
    integratedSummary:
      "Reading the room and its floor, brokering between groups, naming the pattern, the full codex with inoculation and the eight-step sequence, deadlock with several parties, and running a live room.",
    integratedTags: ["Room & Broker", "Name the Pattern", "The Full Codex", "Deadlock & Live"],
    sanctuaryLayerId: "L4",
    sanctuaryTitle: "Stage 4 · The confidant (four parts)",
  },
];

export function getStageForBelt(beltId) {
  return MASTERY_STAGES.find((s) => s.id === beltId) || MASTERY_STAGES[0];
}

export function getStageForSanctuaryLayer(layerId) {
  return (
    MASTERY_STAGES.find((s) => s.sanctuaryLayerId === layerId) ||
    MASTERY_STAGES[0]
  );
}

// Week -> Sanctuary Counterpart Pairing
export const WHITE_WEEK_PAIRINGS = {
  W1: { sanctuaryId: "L1", sanctuaryModule: "S1.1" },
  W2: { sanctuaryId: "L1", sanctuaryModule: "S1.2" },
  W3: { sanctuaryId: "L1", sanctuaryModule: "S1.3" },
  W4: { sanctuaryId: "L1", sanctuaryModule: "S1.2" },
  W5: { sanctuaryId: "L1", sanctuaryModule: "S1.3" },
  W6: { sanctuaryId: "L1", sanctuaryModule: "S1.1" },
};

export const BLUE_WEEK_PAIRINGS = {
  B1: { sanctuaryId: "L2", sanctuaryModule: "S2.1" },
  B2: { sanctuaryId: "L2", sanctuaryModule: "S2.1" },
  B3: { sanctuaryId: "L2", sanctuaryModule: "S2.2" },
  B4: { sanctuaryId: "L2", sanctuaryModule: "S2.2" },
  B5: { sanctuaryId: "L2", sanctuaryModule: "S2.3" },
  B6: { sanctuaryId: "L2", sanctuaryModule: "S2.3" },
};

export const BROWN_WEEK_PAIRINGS = {
  Br1: { sanctuaryId: "L3", sanctuaryModule: "S3.1" },
  Br2: { sanctuaryId: "L3", sanctuaryModule: "S3.1" },
  Br3: { sanctuaryId: "L3", sanctuaryModule: "S3.2" },
  Br4: { sanctuaryId: "L3", sanctuaryModule: "S3.3" },
  Br5: { sanctuaryId: "L3", sanctuaryModule: "S3.3" },
  Br6: { sanctuaryId: "L3", sanctuaryModule: "S3.4" },
};

export const BLACK_WEEK_PAIRINGS = {
  Bk1: { sanctuaryId: "L4", sanctuaryModule: "S4.1" },
  Bk2: { sanctuaryId: "L4", sanctuaryModule: "S4.1" },
  Bk3: { sanctuaryId: "L4", sanctuaryModule: "S4.2" },
  Bk4: { sanctuaryId: "L4", sanctuaryModule: "S4.2" },
  Bk5: { sanctuaryId: "L4", sanctuaryModule: "S4.3" },
  Bk6: { sanctuaryId: "L4", sanctuaryModule: "S4.3" },
};
