// Unified Study Plan Key:
// Belts (24) × Sanctuary (16) × Mentalist (13) × Mental Math (9) × Power Studio (13) = 75 Core Lessons
// Zero-overlap, zero-missed-material reading sequence anchored to the 4 Belt stages.

export const TRACK_ORDER = [
  "belts",
  "sanctuary",
  "mentalism",
  "mentalMath",
  "powerStudio",
];

export const TRACK_META = {
  belts: {
    id: "belts",
    label: "Belts",
    shortLabel: "Belt",
    total: 24,
    accent: "teal",
    badgeClass:
      "border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300",
    dotClass: "bg-teal-500",
    barClass: "bg-teal-500 dark:bg-teal-400",
  },
  sanctuary: {
    id: "sanctuary",
    label: "Sanctuary",
    shortLabel: "Sanctuary",
    total: 16,
    accent: "indigo",
    badgeClass:
      "border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300",
    dotClass: "bg-indigo-500",
    barClass: "bg-indigo-500 dark:bg-indigo-400",
  },
  mentalism: {
    id: "mentalism",
    label: "Mentalist",
    shortLabel: "Mentalist",
    total: 13,
    accent: "violet",
    badgeClass:
      "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-800/70 dark:bg-violet-950/60 dark:text-violet-300",
    dotClass: "bg-violet-500",
    barClass: "bg-violet-500 dark:bg-violet-400",
  },
  mentalMath: {
    id: "mentalMath",
    label: "Mental Math",
    shortLabel: "Math",
    total: 9,
    accent: "sky",
    badgeClass:
      "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/70 dark:bg-sky-950/60 dark:text-sky-300",
    dotClass: "bg-sky-500",
    barClass: "bg-sky-500 dark:bg-sky-400",
  },
  powerStudio: {
    id: "powerStudio",
    label: "Power Studio",
    shortLabel: "Power",
    total: 13,
    accent: "amber",
    badgeClass:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300",
    dotClass: "bg-amber-500",
    barClass: "bg-amber-500 dark:bg-amber-400",
  },
};

export const STUDY_PLAN_STAGES = [
  {
    id: "white",
    stageNumber: 1,
    beltLabel: "White Belt",
    theme: "Guard, Regulate & Operating System",
    pocketQuestion:
      "What is really happening here, what is my baseline, and what do I want from it?",
    summary:
      "Build nervous-system composure, boundaries, and self-knowledge in White Belt while pairing Sanctuary Stage 1 (Presence), your Memory Palace & Mental Math foundation (CM00–CM01, MM00–MM01), and the entire Power Studio Operating System (PD00–PD02).",
    beltHref: "/dojo/white",
    accentBorder: "border-slate-300 dark:border-slate-700",
    accentPill:
      "bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
    companionPractice: [
      {
        label: "Mentalist Engine · Memory Palace",
        href: "/mentalism/forge?tab=memory",
        note: "Start building 00–99 PAO alongside CM00",
      },
      {
        label: "Mentalist Engine · Math Sprints",
        href: "/mentalism/forge?tab=math&sub=sprints",
        note: "Practice MM00–MM01 left-to-right fluency",
      },
    ],
    beats: [
      {
        id: "white-1",
        label: "Beat 1",
        anchor: {
          id: "W1",
          track: "belts",
          code: "W1",
          title: "The Body Under Fire",
          href: "/dojo/white?week=W1",
          note: "Somatic zeroing, 3-2-1, and nervous-system reset under pressure.",
        },
        companions: [
          {
            id: "S1.1",
            track: "sanctuary",
            code: "S1.1",
            title: "Yielding, Not Bracing",
            href: "/sanctuary/L1?part=P1",
            why: "Closeness counterpart to W1: staying open and regulated in your body without bracing.",
          },
          {
            id: "CM00",
            track: "mentalism",
            code: "CM00",
            title: "Memory Craft & High-Speed Encoding Primer",
            href: "/mentalism?module=CM00",
            why: "Install the PAO & Memory Palace encoding engine early so every belt codex and archetype sticks.",
          },
          {
            id: "MM00",
            track: "mentalMath",
            code: "MM00",
            title: "Rewiring the Calculating Brain",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM00",
            why: "Defuse math anxiety and install your 5 core primitives alongside W1 somatic regulation.",
          },
          {
            id: "PD00",
            track: "powerStudio",
            code: "PD00",
            title: "Ground, Witness, Form",
            href: "/mentalism/power-studio?module=PD00",
            why: "Directly extends W1's somatic zeroing into the Three-Altitude Stack and the Doffing Protocol.",
          },
        ],
      },
      {
        id: "white-2",
        label: "Beat 2",
        anchor: {
          id: "W2",
          track: "belts",
          code: "W2",
          title: "Home Base & Fallbacks",
          href: "/dojo/white?week=W2",
          note: "Cook-Greuter action-logics, Guard Grid, and noticing your stress fallbacks.",
        },
        companions: [
          {
            id: "S1.2",
            track: "sanctuary",
            code: "S1.2",
            title: "What the Armor Protects",
            href: "/sanctuary/L1?part=P2",
            why: "Explores the relational side of W2's fallbacks — what your protective habits are guarding.",
          },
        ],
      },
      {
        id: "white-3",
        label: "Beat 3",
        anchor: {
          id: "W3",
          track: "belts",
          code: "W3",
          title: "Know Your Own Hooks",
          href: "/dojo/white?week=W3",
          note: "Six human needs, Simon vulnerability profile, and the Immunity Map.",
        },
        companions: [
          {
            id: "PD01",
            track: "powerStudio",
            code: "PD01",
            title: "The Physics of Status & Motive",
            href: "/mentalism/power-studio?module=PD01",
            why: "Pairs with W3's hooks: Playing High/Low, Personalized vs. Socialized power, and dismantling pseudo-innocence.",
          },
        ],
      },
      {
        id: "white-4",
        label: "Beat 4",
        anchor: {
          id: "W4",
          track: "belts",
          code: "W4",
          title: "The Triage: Style, Blind Spot, or Tactic",
          href: "/dojo/white?week=W4",
          note: "Separate genuine personality style and blind spots from covert tactics.",
        },
        companions: [
          {
            id: "CM01",
            track: "mentalism",
            code: "CM01",
            title: "Visual Intelligence & Scene Audit",
            href: "/mentalism?module=CM01",
            why: "Trains raw sensory intake without premature labeling — the exact perceptual muscle W4 triage needs.",
          },
          {
            id: "MM01",
            track: "mentalMath",
            code: "MM01",
            title: "Left-to-Right Addition, Subtraction & Complements",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM01",
            why: "Rewires carries, Give-and-Take subtraction, and Flash Anzan visual focus.",
          },
        ],
      },
      {
        id: "white-5",
        label: "Beat 5",
        anchor: {
          id: "W5",
          track: "belts",
          code: "W5",
          title: "The Clean No & Unexplained Preference",
          href: "/dojo/white?week=W5",
          note: "Vocal authority pillars, boundary grammar, and dropping over-explanation.",
        },
        companions: [
          {
            id: "S1.3",
            track: "sanctuary",
            code: "S1.3",
            title: "Love as a Practice, and Being Seen",
            href: "/sanctuary/L1?part=P3",
            why: "Almaas's Theory of Holes & clean presence — pairs with W5 so boundaries stay warm rather than walled off.",
          },
          {
            id: "PD02",
            track: "powerStudio",
            code: "PD02",
            title: "The Ethic of Aliveness",
            href: "/mentalism/power-studio?module=PD02",
            why: "Installs the 3-Tier Lens (Vitality, Reversibility, Recognition) right as you learn clean boundaries.",
          },
        ],
      },
      {
        id: "white-6",
        label: "Beat 6",
        anchor: {
          id: "W6",
          track: "belts",
          code: "W6",
          title: "Holding the Line",
          href: "/dojo/white?week=W6",
          note: "Inoculation, sparring, and White Belt capstone under real pressure.",
        },
        companions: [
          {
            id: "S1.4",
            track: "sanctuary",
            code: "S1.4",
            title: "The Switch: Coming Home and Putting the Tools Down",
            href: "/sanctuary/L1?part=P4",
            why: "Completes Stage 1: learning to lay down your White Belt guard when you step back into safety.",
          },
        ],
      },
    ],
  },
  {
    id: "blue",
    stageNumber: 2,
    beltLabel: "Blue Belt",
    theme: "Read People, Telemetry & Heat",
    pocketQuestion:
      "What is happening in them — and how do I read pull without projecting?",
    summary:
      "Blue Belt builds clean behavioral reading (baselines, currency, core needs, empathy). Pair it with Sanctuary Stage 2 (Stranger to Friend), Mentalist Track 1 (CM02–CM04: Perceptual Acuity), Mental Math Speed Engines (MM02–MM03), and Power Studio Cluster I (PD03–PD05).",
    beltHref: "/dojo/blue",
    accentBorder: "border-blue-200 dark:border-blue-800/70",
    accentPill:
      "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
    companionPractice: [
      {
        label: "Nine-Room Salon · Cluster I Rooms",
        href: "/mentalism/salon",
        note: "Practice Siren, Rake & Ideal Lover crucibles",
      },
      {
        label: "Mentalist Engine · Flash Anzan & Labs",
        href: "/mentalism/forge?tab=math&sub=labs",
        note: "Build working-memory bandwidth while reading",
      },
    ],
    beats: [
      {
        id: "blue-1",
        label: "Beat 1",
        anchor: {
          id: "B1",
          track: "belts",
          code: "B1",
          title: "The Baseline",
          href: "/dojo/blue?week=B1",
          note: "Read only changes from a person's normal — never their normal as a tell.",
        },
        companions: [
          {
            id: "S2.1",
            track: "sanctuary",
            code: "S2.1",
            title: "Warmth First: Where Friendships Start",
            href: "/sanctuary/L2?part=P1",
            why: "Pairs with B1 so reading baselines never turns clinical — warmth opens the room first.",
          },
          {
            id: "CM02",
            track: "mentalism",
            code: "CM02",
            title: "Lower-Body Telemetry & Baseline Deltas",
            href: "/mentalism?module=CM02",
            why: "Direct companion to B1: feet, torso, orienting shifts, and spotting true baseline deltas.",
          },
          {
            id: "PD03",
            track: "powerStudio",
            code: "PD03",
            title: "The Siren",
            href: "/mentalism/power-studio?module=PD03",
            why: "Embodied stillness and sensory gravity — pairs with CM01/B1 to feel pull without losing your baseline.",
          },
        ],
      },
      {
        id: "blue-2",
        label: "Beat 2",
        anchor: {
          id: "B2",
          track: "belts",
          code: "B2",
          title: "Reading the Currency",
          href: "/dojo/blue?week=B2",
          note: "Spot what they scan for right now, test it so it can fail, and check it back.",
        },
        companions: [
          {
            id: "CM03",
            track: "mentalism",
            code: "CM03",
            title: "Leakage, Squelches & The Othello Error",
            href: "/mentalism?module=CM03",
            why: "Prevents false positives while reading currency — catch micro-squelches without the Othello Error.",
          },
          {
            id: "MM02",
            track: "mentalMath",
            code: "MM02",
            title: "Instant Multipliers & Pattern Shortcuts",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM02",
            why: "Seven high-frequency pattern reflexes that build fast, low-effort recognition speed.",
          },
        ],
      },
      {
        id: "blue-3",
        label: "Beat 3",
        anchor: {
          id: "B3",
          track: "belts",
          code: "B3",
          title: "The Need Beneath the Position",
          href: "/dojo/blue?week=B3",
          note: "Translate demands into core concerns and interests; answer the need first.",
        },
        companions: [
          {
            id: "S2.2",
            track: "sanctuary",
            code: "S2.2",
            title: "Sparks and Threads",
            href: "/sanctuary/L2?part=P2",
            why: "Trains noticing live conversational threads and underlying needs in everyday connection.",
          },
          {
            id: "PD04",
            track: "powerStudio",
            code: "PD04",
            title: "The Rake",
            href: "/mentalism/power-studio?module=PD04",
            why: "Explicitly pairs with CM03: audacity, verbal heat, and reading desire cleanly between equals.",
          },
        ],
      },
      {
        id: "blue-4",
        label: "Beat 4",
        anchor: {
          id: "B4",
          track: "belts",
          code: "B4",
          title: "Which Conversation Is This?",
          href: "/dojo/blue?week=B4",
          note: "Match practical, emotional, or social first — ask calibrated deep questions.",
        },
        companions: [
          {
            id: "S2.3",
            track: "sanctuary",
            code: "S2.3",
            title: "The Three Conversations and Looping for Understanding",
            href: "/sanctuary/L2?part=P3",
            why: "Direct Sanctuary companion to B4: matching practical, emotional, and social tracks with looping.",
          },
          {
            id: "CM04",
            track: "mentalism",
            code: "CM04",
            title: "Abductive Inference & Hypothesis Plurality",
            href: "/mentalism?module=CM04",
            why: "Completes Mentalist Track 1: hold multiple competing hypotheses instead of locking onto the first story.",
          },
          {
            id: "MM03",
            track: "mentalMath",
            code: "MM03",
            title: "The Multiplication Engine: Near-Base & 2×2 Strategy",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM03",
            why: "Expands working-memory capacity by holding reference numbers and 2×2 structures cleanly.",
          },
        ],
      },
      {
        id: "blue-5",
        label: "Beat 5",
        anchor: {
          id: "B5",
          track: "belts",
          code: "B5",
          title: "Bonding, Labels and the Empathy Boundary",
          href: "/dojo/blue?week=B5",
          note: "Name what is under the surface and cross difference without losing yourself.",
        },
        companions: [
          {
            id: "PD05",
            track: "powerStudio",
            code: "PD05",
            title: "The Ideal Lover",
            href: "/mentalism/power-studio?module=PD05",
            why: "Pairs with CM04 & B5: aesthetic elevation and holding someone's aspiration alongside real human mess.",
          },
        ],
      },
      {
        id: "blue-6",
        label: "Beat 6",
        anchor: {
          id: "B6",
          track: "belts",
          code: "B6",
          title: "Going First — Initiation & Early Friendship",
          href: "/dojo/blue?week=B6",
          note: "Lead with warmth, beat the liking gap, and invite depth in consented steps.",
        },
        companions: [
          {
            id: "S2.4",
            track: "sanctuary",
            code: "S2.4",
            title: "Going Deeper: Disclosure, Pace and the Follow-Up",
            href: "/sanctuary/L2?part=P4",
            why: "Direct counterpart to B6: turning early initiation into durable friendship through paced follow-up.",
          },
        ],
      },
    ],
  },
  {
    id: "brown",
    stageNumber: 3,
    beltLabel: "Brown Belt",
    theme: "Influence, Attention & Edge",
    pocketQuestion:
      "How do I shape the frame, steer attention, and move this conversation cleanly?",
    summary:
      "Brown Belt teaches face-work, metamessage, disclosure, steering, and repair. Pair it with Sanctuary Stage 3 (The Stress Test), Mentalist Track 2 (CM05–CM08: Attentional Psychology & Wonder), Mental Math Fluency & Estimation (MM04–MM06), and Power Studio Cluster II (PD06–PD08).",
    beltHref: "/dojo/brown",
    accentBorder: "border-amber-300 dark:border-amber-800/70",
    accentPill:
      "bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    companionPractice: [
      {
        label: "Nine-Room Salon · Cluster II Rooms",
        href: "/mentalism/salon",
        note: "Practice Dandy, Coquette & Star crucibles",
      },
      {
        label: "Mentalist Engine · PAO × Math Bridge",
        href: "/mentalism/forge?tab=bridge",
        note: "Train dual-track attentional control",
      },
    ],
    beats: [
      {
        id: "brown-1",
        label: "Beat 1",
        anchor: {
          id: "Br1",
          track: "belts",
          code: "Br1",
          title: "Face and the Shape of an Ask",
          href: "/dojo/brown?week=Br1",
          note: "Calibrate autonomy face, distance, power, and imposition weight.",
        },
        companions: [
          {
            id: "S3.1",
            track: "sanctuary",
            code: "S3.1",
            title: "The First Rupture, and Repair",
            href: "/sanctuary/L3?part=P1",
            why: "Jessica Benjamin's Doer/Done-To & mutual recognition — keeps influence from collapsing into power struggles.",
          },
          {
            id: "CM05",
            track: "mentalism",
            code: "CM05",
            title: "Neuromagic & The Spotlight of Attention",
            href: "/mentalism?module=CM05",
            why: "Understand how framing directs the attentional spotlight before you deliver an ask.",
          },
          {
            id: "PD06",
            track: "powerStudio",
            code: "PD06",
            title: "The Dandy",
            href: "/mentalism/power-studio?module=PD06",
            why: "Radical nonconformity and fluid ambiguity — holding differentiation without triggering status defensiveness.",
          },
        ],
      },
      {
        id: "brown-2",
        label: "Beat 2",
        anchor: {
          id: "Br2",
          track: "belts",
          code: "Br2",
          title: "Two Tracks — Message, Metamessage & Style",
          href: "/dojo/brown?week=Br2",
          note: "Track both what is said and what the delivery implies about the relationship.",
        },
        companions: [
          {
            id: "MM04",
            track: "mentalMath",
            code: "MM04",
            title: "Squaring, Division & Decimal Fluency",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM04",
            why: "Sharpens multi-step mental fluency — holding two tracks of structure cleanly in mind.",
          },
        ],
      },
      {
        id: "brown-3",
        label: "Beat 3",
        anchor: {
          id: "Br3",
          track: "belts",
          code: "Br3",
          title: "The Bilingual Footing & Weight of the Word",
          href: "/dojo/brown?week=Br3",
          note: "Cross-cultural footing, register switching, and precision word weight.",
        },
        companions: [
          {
            id: "S3.2",
            track: "sanctuary",
            code: "S3.2",
            title: "Protecting Their No, and Naming Friction Early",
            href: "/sanctuary/L3?part=P2",
            why: "Pairs with Br3: calibrating word weight so the other person's 'no' stays safe and friction is named early.",
          },
          {
            id: "CM06",
            track: "mentalism",
            code: "CM06",
            title: "Choice Blindness, Forces & Outs",
            href: "/mentalism?module=CM06",
            why: "Maps how choice architecture and graceful outs work beneath linguistic framing.",
          },
          {
            id: "PD07",
            track: "powerStudio",
            code: "PD07",
            title: "The Coquette",
            href: "/mentalism/power-studio?module=PD07",
            why: "Self-containment, pacing, and reversible pursuit — leaving room instead of over-pushing.",
          },
        ],
      },
      {
        id: "brown-4",
        label: "Beat 4",
        anchor: {
          id: "Br4",
          track: "belts",
          code: "Br4",
          title: "The Reveal — Strategic & True Disclosure",
          href: "/dojo/brown?week=Br4",
          note: "Calibrate what to reveal, when, and how to invite reciprocal depth.",
        },
        companions: [
          {
            id: "CM07",
            track: "mentalism",
            code: "CM07",
            title: "The Architecture of Cold Reading",
            href: "/mentalism?module=CM07",
            why: "High-probability mirrors and calibrated hypotheses pair directly with strategic disclosure.",
          },
          {
            id: "MM05",
            track: "mentalMath",
            code: "MM05",
            title: "Defensive Math & Executive Guesstimation",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM05",
            why: "2-second sanity checks, backwards percentages, and Rule of 72 — high-leverage negotiation armor.",
          },
        ],
      },
      {
        id: "brown-5",
        label: "Beat 5",
        anchor: {
          id: "Br5",
          track: "belts",
          code: "Br5",
          title: "Steering Out Loud",
          href: "/dojo/brown?week=Br5",
          note: "Guide a conversation transparently without manipulation or surrender.",
        },
        companions: [
          {
            id: "S3.3",
            track: "sanctuary",
            code: "S3.3",
            title: "Closeness and Space: Words Under Strain",
            href: "/sanctuary/L3?part=P3",
            why: "Steering transparently when closeness and autonomy are both under strain.",
          },
          {
            id: "CM08",
            track: "mentalism",
            code: "CM08",
            title: "Routining, Timing & The Architecture of Wonder",
            href: "/mentalism?module=CM08",
            why: "Completes Mentalist Track 2: cadence, beats, and timing turn steering into effortless flow.",
          },
          {
            id: "PD08",
            track: "powerStudio",
            code: "PD08",
            title: "The Star",
            href: "/mentalism/power-studio?module=PD08",
            why: "Pairs with CM05 & Br5: economy of gesture, symbolic poise, and stepping cleanly off the pedestal.",
          },
        ],
      },
      {
        id: "brown-6",
        label: "Beat 6",
        anchor: {
          id: "Br6",
          track: "belts",
          code: "Br6",
          title: "Rupture, Repair & Renovation",
          href: "/dojo/brown?week=Br6",
          note: "Dignity repair, pre-suasion closure, and Brown Belt capstone.",
        },
        companions: [
          {
            id: "S3.4",
            track: "sanctuary",
            code: "S3.4",
            title: "Renovation: Deepening an Old Friendship",
            href: "/sanctuary/L3?part=P4",
            why: "Direct Sanctuary counterpart to Br6: renovating long-standing relationships after rupture.",
          },
          {
            id: "MM06",
            track: "mentalMath",
            code: "MM06",
            title: "The Mentalist's Calendar: Doomsday (1900–2099)",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM06",
            why: "Pairs with Mentalist Track 2's wonder architecture — naming any date's weekday in under 6 seconds.",
          },
        ],
      },
    ],
  },
  {
    id: "black",
    stageNumber: 4,
    beltLabel: "Black Belt",
    theme: "Systems, Linguistics & Sovereign Field",
    pocketQuestion:
      "Can I read the whole room, speak across worlds, and run all of it live?",
    summary:
      "Black Belt scales to rooms, subcultures, systemic guarding, and deadlocks. Pair it with Sanctuary Stage 4 (The Confidant), Mentalist Track 3 (CM09–CM12: Conversational Trance & Linguistics), Mental Math Stage & Dual-Task Mastery (MM07–MM08), and Power Studio Cluster III + Integration (PD09–PD12).",
    beltHref: "/dojo/black",
    accentBorder: "border-slate-900 dark:border-slate-400",
    accentPill:
      "bg-slate-900 text-white border-slate-900 dark:bg-slate-100 dark:text-slate-950 dark:border-slate-100",
    companionPractice: [
      {
        label: "Nine-Room Salon · Observatory Gala",
        href: "/mentalism/salon",
        note: "Cross-cluster live switching & Adaptive Returns",
      },
      {
        label: "Mentalist Engine · Boss Gauntlet",
        href: "/mentalism/forge?tab=boss",
        note: "Final synthesis under live time pressure",
      },
    ],
    beats: [
      {
        id: "black-1",
        label: "Beat 1",
        anchor: {
          id: "Bk1",
          track: "belts",
          code: "Bk1",
          title: "Reading the Room's Culture",
          href: "/dojo/black?week=Bk1",
          note: "Map psychological safety, candor, unwritten norms, and the Power Paradox.",
        },
        companions: [
          {
            id: "S4.1",
            track: "sanctuary",
            code: "S4.1",
            title: "Holding a Whole Life",
            href: "/sanctuary/L4?part=P1",
            why: "Pairs with Bk1: seeing whole systems and whole people without reducing them to roles.",
          },
          {
            id: "CM09",
            track: "mentalism",
            code: "CM09",
            title: "Everyday Trance, Operator State & Pace-Lead",
            href: "/mentalism?module=CM09",
            why: "Calibrate your operator state and pace a room's existing field before leading it.",
          },
          {
            id: "PD09",
            track: "powerStudio",
            code: "PD09",
            title: "The Natural",
            href: "/mentalism/power-studio?module=PD09",
            why: "Reclaimed wonder, disarming humor, and the Wise Fool — lowers room tension immediately.",
          },
        ],
      },
      {
        id: "black-2",
        label: "Beat 2",
        anchor: {
          id: "Bk2",
          track: "belts",
          code: "Bk2",
          title: "Cultural Brokerage and the Downshift",
          href: "/dojo/black?week=Bk2",
          note: "Translate cleanly between groups and downshift high-friction rooms.",
        },
        companions: [
          {
            id: "MM07",
            track: "mentalMath",
            code: "MM07",
            title: "Mathemagic & Stage Performance Feats",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM07",
            why: "Trains calm, effortless composure while running live feats in front of a room.",
          },
        ],
      },
      {
        id: "black-3",
        label: "Beat 3",
        anchor: {
          id: "Bk3",
          track: "belts",
          code: "Bk3",
          title: "Constructive Marginality — The Bridge Self",
          href: "/dojo/black?week=Bk3",
          note: "Stand between subcultures without losing center or flattening either side.",
        },
        companions: [
          {
            id: "S4.2",
            track: "sanctuary",
            code: "S4.2",
            title: "Us Versus This Pattern",
            href: "/sanctuary/L4?part=P2",
            why: "Pairs with Bk3–Bk4: standing outside a recurring pattern together instead of fighting inside it.",
          },
          {
            id: "CM10",
            track: "mentalism",
            code: "CM10",
            title: "Isomorphic Metaphor & Artful Vagueness",
            href: "/mentalism?module=CM10",
            why: "Bridge-self language: isomorphic stories and the Quotes Pattern travel safely across divides.",
          },
          {
            id: "PD10",
            track: "powerStudio",
            code: "PD10",
            title: "The Charmer",
            href: "/mentalism/power-studio?module=PD10",
            why: "Deep attunement paired with visible spine and honest dissent — the broker's core stance.",
          },
        ],
      },
      {
        id: "black-4",
        label: "Beat 4",
        anchor: {
          id: "Bk4",
          track: "belts",
          code: "Bk4",
          title: "Systemic Steering — Name the Pattern, Change the Frame",
          href: "/dojo/black?week=Bk4",
          note: "Spot aggressor archetypes, name group patterns, and shift the frame.",
        },
        companions: [
          {
            id: "CM11",
            track: "mentalism",
            code: "CM11",
            title: "The 14 LAB Profile Patterns",
            href: "/mentalism?module=CM11",
            why: "Precision motivational and processing filters let you reframe patterns in each stakeholder's language.",
          },
        ],
      },
      {
        id: "black-5",
        label: "Beat 5",
        anchor: {
          id: "Bk5",
          track: "belts",
          code: "Bk5",
          title: "Systemic Guarding — The Full Codex, and Stepping Outside the Game",
          href: "/dojo/black?week=Bk5",
          note: "Full 29-card codex, inoculation at scale, and exiting rigged games cleanly.",
        },
        companions: [
          {
            id: "S4.3",
            track: "sanctuary",
            code: "S4.3",
            title: "Differentiated in the Family",
            href: "/sanctuary/L4?part=P3",
            why: "Systemic guarding at home: staying differentiated inside family and close-group gravity.",
          },
          {
            id: "PD11",
            track: "powerStudio",
            code: "PD11",
            title: "The Charismatic",
            href: "/mentalism/power-studio?module=PD11",
            why: "Grounded conviction, calm in crisis, and distributed agency without Power Paradox hubris.",
          },
        ],
      },
      {
        id: "black-6",
        label: "Beat 6",
        anchor: {
          id: "Bk6",
          track: "belts",
          code: "Bk6",
          title: "Dissolving Deadlocks, and the Confidant",
          href: "/dojo/black?week=Bk6",
          note: "Multi-party deadlocks, Black Belt gauntlet, and live room stewardship.",
        },
        companions: [
          {
            id: "S4.4",
            track: "sanctuary",
            code: "S4.4",
            title: "Letting Them Be",
            href: "/sanctuary/L4?part=P4",
            why: "Construct-Aware surrender & the confidant — completes The Sanctuary.",
          },
          {
            id: "CM12",
            track: "mentalism",
            code: "CM12",
            title: "14 Sleight of Mouth Reframes & Live Capstone",
            href: "/mentalism?module=CM12",
            why: "Reframe entrenched beliefs to dissolve deadlocks — completes the Mentalist Curriculum.",
          },
          {
            id: "MM08",
            track: "mentalMath",
            code: "MM08",
            title: "Working-Memory Offloading & Dual-Task Mastery",
            href: "/mentalism/forge?tab=math&sub=curriculum&lesson=MM08",
            why: "Park chunks in PAO images under live interference — completes the Mental Math Curriculum.",
          },
          {
            id: "PD12",
            track: "powerStudio",
            code: "PD12",
            title: "The Sovereign Practitioner",
            href: "/mentalism/power-studio?module=PD12",
            why: "Live cross-cluster mask-switching & 24-Strategy Audit — completes the Power Studio.",
          },
        ],
      },
    ],
  },
];

/**
 * Returns every lesson in the recommended interleaved reading order (75 total).
 */
export function getAllStudyPlanLessons() {
  const list = [];
  for (const stage of STUDY_PLAN_STAGES) {
    for (const beat of stage.beats) {
      list.push({
        ...beat.anchor,
        stageId: stage.id,
        stageNumber: stage.stageNumber,
        beltLabel: stage.beltLabel,
        beatId: beat.id,
        beatLabel: beat.label,
        isAnchor: true,
      });
      for (const comp of beat.companions) {
        list.push({
          ...comp,
          stageId: stage.id,
          stageNumber: stage.stageNumber,
          beltLabel: stage.beltLabel,
          beatId: beat.id,
          beatLabel: beat.label,
          pairedWith: beat.anchor.code,
          isAnchor: false,
        });
      }
    }
  }
  return list;
}

export function getStageLessons(stage) {
  const list = [];
  for (const beat of stage.beats) {
    list.push({ ...beat.anchor, beatLabel: beat.label, isAnchor: true });
    for (const comp of beat.companions) {
      list.push({
        ...comp,
        beatLabel: beat.label,
        pairedWith: beat.anchor.code,
        isAnchor: false,
      });
    }
  }
  return list;
}

export function getNextRecommendedLesson(completedMap = {}, trackFilter = "all") {
  const all = getAllStudyPlanLessons();
  return (
    all.find(
      (item) =>
        !completedMap[item.id] &&
        (trackFilter === "all" || item.track === trackFilter)
    ) || null
  );
}

export function getStudyPlanStats(completedMap = {}) {
  const all = getAllStudyPlanLessons();
  const byTrack = Object.fromEntries(
    TRACK_ORDER.map((k) => [k, { done: 0, total: 0 }])
  );
  const byStage = {};
  for (const stage of STUDY_PLAN_STAGES) {
    byStage[stage.id] = { done: 0, total: 0 };
  }

  let totalDone = 0;
  for (const item of all) {
    const isDone = Boolean(completedMap[item.id]);
    byTrack[item.track].total += 1;
    byStage[item.stageId].total += 1;
    if (isDone) {
      totalDone += 1;
      byTrack[item.track].done += 1;
      byStage[item.stageId].done += 1;
    }
  }

  return {
    totalDone,
    totalCount: all.length,
    percent: all.length > 0 ? Math.round((totalDone / all.length) * 100) : 0,
    byTrack,
    byStage,
  };
}
