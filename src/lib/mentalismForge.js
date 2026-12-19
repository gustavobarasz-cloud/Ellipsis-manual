// Pure math generators, Doomsday solver, Guided Steps, Flash Anzan, 60s Blitzes,
// Rule-of-Five spacing calculator, Major System hints, 24-card Names & Faces deck,
// Personal Palace blueprints, Memory League speed drills, and Boss Gauntlet decks.

export const MATH_FORGE_TIERS = [
  {
    tier: 1,
    title: "Left-to-Right Rewiring",
    subtitle: "2-digit & 3-digit addition / subtraction",
    gateLabel: "≥95% acc · <3.5s avg",
    minAccuracy: 95,
    maxAvgLatencyMs: 3500,
    dualTask: false,
  },
  {
    tier: 2,
    title: "Multiplication & Reference Numbers",
    subtitle: "2×1, 3×1 left-to-right & near-base products",
    gateLabel: "≥90% acc · <5.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 5000,
    dualTask: false,
  },
  {
    tier: 3,
    title: "Squaring, Division & Quick-Checks",
    subtitle: "2-digit squares, 3÷1 division & casting-out-nines",
    gateLabel: "≥90% acc · <7.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 7000,
    dualTask: false,
  },
  {
    tier: 4,
    title: "The Mentalist's Calendar",
    subtitle: "Exact day of the week (1900–2099 Doomsday)",
    gateLabel: "≥90% acc · <6.0s avg",
    minAccuracy: 90,
    maxAvgLatencyMs: 6000,
    dualTask: false,
  },
  {
    tier: 5,
    title: "Dual-Task Split Attention",
    subtitle: "Tier 2–3 math paired with live LAB / Palace cue",
    gateLabel: "≥85% dual acc",
    minAccuracy: 85,
    maxAvgLatencyMs: null,
    dualTask: true,
  },
];

export const SKILL_LABELS = {
  "add-2d": "2-Digit Addition",
  "sub-2d": "2-Digit Subtraction",
  "add-3d": "3-Digit Addition",
  "sub-3d": "3-Digit Subtraction",
  "mul-2x1": "2×1 Multiplication",
  "mul-3x1": "3×1 Multiplication",
  "ref-base": "Reference-Base Products",
  "square-2d": "2-Digit Squaring",
  "div-3x1": "3÷1 Division",
  "cast-9s": "Casting Out Nines",
  "doomsday-1900s": "Doomsday (1900s)",
  "doomsday-2000s": "Doomsday (2000s)",
  "doomsday-leap": "Doomsday (Leap Jan/Feb)",
  "dual-task": "Dual-Task Split Attention",
};

export const DAYS_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const DUAL_TASK_CUES = [
  {
    prompt: "Speaker: \"I just want to stop these recurring outages and follow a clean checklist.\"",
    question: "Dominant Direction + Reason filters?",
    options: [
      "Away From · Procedures",
      "Toward · Options",
      "Away From · Options",
      "Toward · Procedures",
    ],
    answer: "Away From · Procedures",
  },
  {
    prompt: "Speaker: \"Only I can decide whether the numbers hold up across two full quarters.\"",
    question: "Source + Convincer Mode?",
    options: [
      "Internal · Period of Time",
      "External · Automatic",
      "Internal · Number of Examples",
      "External · Consistent",
    ],
    answer: "Internal · Period of Time",
  },
  {
    prompt: "Speaker: \"Walk me through the big picture first — I want three creative angles.\"",
    question: "Scope + Reason filters?",
    options: [
      "General · Options",
      "Specific · Procedures",
      "General · Procedures",
      "Specific · Options",
    ],
    answer: "General · Options",
  },
  {
    prompt: "Palace check (CM01): L1 blank mask · L2 four stone steps · L3 bench perimeter.",
    question: "What does L4 (cracked red lantern) audit?",
    options: [
      "Premature Labeling",
      "Foot Freeze",
      "Othello Error",
      "Choice Blindness",
    ],
    answer: "Premature Labeling",
  },
  {
    prompt: "Palace check (CM03): Sudden smile masks a 1/5-second grimace after naming the vendor.",
    question: "Exact behavioral signal?",
    options: [
      "Squelched Expression",
      "Exogenous Noise",
      "Leg-Cleanser Pacifier",
      "Rainbow Ruse",
    ],
    answer: "Squelched Expression",
  },
  {
    prompt: "Speaker: \"Everyone on the board raves about it, so show me one headline win.\"",
    question: "Source + Scope filters?",
    options: [
      "External · General",
      "Internal · Specific",
      "External · Specific",
      "Internal · General",
    ],
    answer: "External · General",
  },
  {
    prompt: "Palace check (CM06): Primary force missed. You pivot smoothly to a framed envelope.",
    question: "What architecture saved the moment?",
    options: [
      "Multiple-Out Architecture",
      "Thought Virus",
      "Abductive Chunking",
      "Othello Error",
    ],
    answer: "Multiple-Out Architecture",
  },
  {
    prompt: "Speaker: \"I need to see it work three separate times before I sign off.\"",
    question: "Convincer Channel + Mode?",
    options: [
      "See · Number of Examples",
      "Hear · Automatic",
      "Read · Consistent",
      "Do · Period of Time",
    ],
    answer: "See · Number of Examples",
  },
];

export const RULE_OF_FIVE_INTERVALS = [
  { index: 0, label: "Immediate", shortLabel: "Now", offsetMs: 0 },
  { index: 1, label: "24 Hours", shortLabel: "24h", offsetMs: 24 * 60 * 60 * 1000 },
  { index: 2, label: "1 Week", shortLabel: "1w", offsetMs: 7 * 24 * 60 * 60 * 1000 },
  { index: 3, label: "1 Month", shortLabel: "1m", offsetMs: 30 * 24 * 60 * 60 * 1000 },
  { index: 4, label: "3 Months", shortLabel: "3m", offsetMs: 90 * 24 * 60 * 60 * 1000 },
];

export const MAJOR_SYSTEM_MAP = {
  "0": "S / Z",
  "1": "T / D",
  "2": "N",
  "3": "M",
  "4": "R",
  "5": "L",
  "6": "J / SH / CH",
  "7": "K / G",
  "8": "F / V",
  "9": "P / B",
};

export function getMajorHint(twoDigitCode) {
  const code = String(twoDigitCode ?? "").padStart(2, "0").slice(-2);
  const a = MAJOR_SYSTEM_MAP[code[0]] || "?";
  const b = MAJOR_SYSTEM_MAP[code[1]] || "?";
  return `${a} · ${b}`;
}

export const NAMES_FACES_DECK = [
  { id: "nf-01", name: "Clara Mendez", role: "Acoustic Architect", hint: "Silver glasses, crisp collar", color: "#7c3aed", initials: "CM", portraitPath: "/assets/mentalism/portraits/nf-01.jpg" },
  { id: "nf-02", name: "Tariq Haddad", role: "Port Logistics Lead", hint: "Square jaw, brass watch", color: "#0284c7", initials: "TH", portraitPath: "/assets/mentalism/portraits/nf-02.jpg" },
  { id: "nf-03", name: "Nadia Okafor", role: "Neuroscience Fellow", hint: "Warm laugh, curved brow", color: "#0d9488", initials: "NO", portraitPath: "/assets/mentalism/portraits/nf-03.jpg" },
  { id: "nf-04", name: "Martin Novak", role: "Bridge Engineer", hint: "Tall forehead, tilted smile", color: "#d97706", initials: "MN", portraitPath: "/assets/mentalism/portraits/nf-04.jpg" },
  { id: "nf-05", name: "Keiko Sato", role: "Stage Lighting Director", hint: "Sharp bob, poised shoulders", color: "#e11d48", initials: "KS", portraitPath: "/assets/mentalism/portraits/nf-05.jpg" },
  { id: "nf-06", name: "Rafael Costa", role: "Maritime Attorney", hint: "Deep dimple, steady gaze", color: "#4f46e5", initials: "RC", portraitPath: "/assets/mentalism/portraits/nf-06.jpg" },
  { id: "nf-07", name: "Hannah Berg", role: "Systems Botanist", hint: "Round frames, freckled nose", color: "#059669", initials: "HB", portraitPath: "/assets/mentalism/portraits/nf-07.jpg" },
  { id: "nf-08", name: "Dev Patel", role: "Chess Coach", hint: "Neatly trimmed beard, raised chin", color: "#9333ea", initials: "DP", portraitPath: "/assets/mentalism/portraits/nf-08.jpg" },
  { id: "nf-09", name: "Sofia Lind", role: "Glassblower", hint: "High cheekbones, bright scarf", color: "#2563eb", initials: "SL", portraitPath: "/assets/mentalism/portraits/nf-09.jpg" },
  { id: "nf-10", name: "Tomas Vega", role: "Typography Designer", hint: "Wavy hair, narrow tie", color: "#be123c", initials: "TV", portraitPath: "/assets/mentalism/portraits/nf-10.jpg" },
  { id: "nf-11", name: "Amara Diallo", role: "Solar Economist", hint: "Gold hoop earrings, broad grin", color: "#b45309", initials: "AD", portraitPath: "/assets/mentalism/portraits/nf-11.jpg" },
  { id: "nf-12", name: "Jonas Weber", role: "Watchmaker", hint: "Close-set eyes, tweed vest", color: "#475569", initials: "JW", portraitPath: "/assets/mentalism/portraits/nf-12.jpg" },
  { id: "nf-13", name: "Mei-Ling Zhou", role: "Concert Cellist", hint: "Long dark ponytail, calm brow", color: "#6d28d9", initials: "MZ", portraitPath: "/assets/mentalism/portraits/nf-13.jpg" },
  { id: "nf-14", name: "Omar Farooq", role: "Aviation Inspector", hint: "Aviator frames, crisp mustache", color: "#0369a1", initials: "OF", portraitPath: "/assets/mentalism/portraits/nf-14.jpg" },
  { id: "nf-15", name: "Elena Popescu", role: "Archival Restorer", hint: "Copper hairpin, soft smirk", color: "#9f1239", initials: "EP", portraitPath: "/assets/mentalism/portraits/nf-15.jpg" },
  { id: "nf-16", name: "Lucas Meyer", role: "Pastry Chef", hint: "Cleft chin, rolled linen sleeves", color: "#c2410c", initials: "LM", portraitPath: "/assets/mentalism/portraits/nf-16.jpg" },
  { id: "nf-17", name: "Priya Nair", role: "Satellite Physicist", hint: "Thick brows, cobalt blazer", color: "#1d4ed8", initials: "PN", portraitPath: "/assets/mentalism/portraits/nf-17.jpg" },
  { id: "nf-18", name: "Gabriel Ortiz", role: "Stage Magician", hint: "Arching eyebrow, velvet lapel", color: "#581c87", initials: "GO", portraitPath: "/assets/mentalism/portraits/nf-18.jpg" },
  { id: "nf-19", name: "Freya Hansen", role: "Fjord Oceanographer", hint: "Pale eyes, knit turtleneck", color: "#0e7490", initials: "FH", portraitPath: "/assets/mentalism/portraits/nf-19.jpg" },
  { id: "nf-20", name: "Samuel Boateng", role: "Urban Planner", hint: "Close-cropped hair, bow tie", color: "#15803d", initials: "SB", portraitPath: "/assets/mentalism/portraits/nf-20.jpg" },
  { id: "nf-21", name: "Camille Laurent", role: "Perfumer", hint: "Sculpted nose, pearl stud", color: "#a21caf", initials: "CL", portraitPath: "/assets/mentalism/portraits/nf-21.jpg" },
  { id: "nf-22", name: "Kenji Takahashi", role: "Woodblock Printer", hint: "Wire spectacles, indigo apron", color: "#312e81", initials: "KT", portraitPath: "/assets/mentalism/portraits/nf-22.jpg" },
  { id: "nf-23", name: "Leila Mansour", role: "Diplomatic Interpreter", hint: "Dimpled cheek, silk scarf", color: "#0f766e", initials: "LM", portraitPath: "/assets/mentalism/portraits/nf-23.jpg" },
  { id: "nf-24", name: "Arthur Kowalski", role: "Antique Cartographer", hint: "Silver beard, brass monocle", color: "#78350f", initials: "AK", portraitPath: "/assets/mentalism/portraits/nf-24.jpg" },
];

export const PAO_STARTER_PRESETS = {
  "00": { person: "Zero-G Astronaut", action: "floats over", object: "silver orb" },
  "01": { person: "Neil Armstrong", action: "plants", object: "steel flagpole" },
  "02": { person: "Swan Queen", action: "glides past", object: "glass mirror" },
  "07": { person: "James Bond", action: "polishes", object: "brass cufflink" },
  "10": { person: "Lionel Messi", action: "curves", object: "glowing soccer ball" },
  "12": { person: "Clockmaker", action: "winds", object: "pocket watch" },
  "24": { person: "Kobe Bryant", action: "sinks", object: "fadeaway hoop" },
  "42": { person: "Jackie Robinson", action: "slides across", object: "chalk base" },
  "50": { person: "Captain America", action: "blocks with", object: "painted shield" },
  "99": { person: "Wayne Gretzky", action: "flicks", object: "frozen puck" },
};

export const PERSONAL_PALACE_BLUEPRINTS = [
  {
    id: "bp-home",
    name: "Home Apartment (10 Loci)",
    type: "permanent",
    loci: [
      { id: "h-1", label: "Front Doorbell & Mat", angle: "Low", item: "" },
      { id: "h-2", label: "Entryway Coat Hook", angle: "Eye-Level", item: "" },
      { id: "h-3", label: "Key Bowl on Console", angle: "Eye-Level", item: "" },
      { id: "h-4", label: "Hallway Ceiling Light", angle: "High", item: "" },
      { id: "h-5", label: "Living Room Sofa Corner", angle: "Low", item: "" },
      { id: "h-6", label: "Coffee Table Center", angle: "Low", item: "" },
      { id: "h-7", label: "Main Window Sill", angle: "Eye-Level", item: "" },
      { id: "h-8", label: "Kitchen Stove Burners", angle: "Eye-Level", item: "" },
      { id: "h-9", label: "Refrigerator Handle", angle: "Eye-Level", item: "" },
      { id: "h-10", label: "Balcony Railing", angle: "High", item: "" },
    ],
  },
  {
    id: "bp-walk",
    name: "Morning Street Walk (10 Loci)",
    type: "temporary",
    loci: [
      { id: "w-1", label: "Building Awning", angle: "High", item: "" },
      { id: "w-2", label: "Corner Mailbox", angle: "Eye-Level", item: "" },
      { id: "w-3", label: "Bakery Display Window", angle: "Eye-Level", item: "" },
      { id: "w-4", label: "Crosswalk Signal Post", angle: "High", item: "" },
      { id: "w-5", label: "Subway Grate", angle: "Low", item: "" },
      { id: "w-6", label: "Stone Park Bench", angle: "Low", item: "" },
      { id: "w-7", label: "Bronze Fountain Rim", angle: "Eye-Level", item: "" },
      { id: "w-8", label: "Oak Tree Fork", angle: "High", item: "" },
      { id: "w-9", label: "Bookshop Door Handle", angle: "Eye-Level", item: "" },
      { id: "w-10", label: "Espresso Bar Counter", angle: "Eye-Level", item: "" },
    ],
  },
  {
    id: "bp-office",
    name: "Office Floor (10 Loci)",
    type: "temporary",
    loci: [
      { id: "o-1", label: "Elevator Brass Button", angle: "Eye-Level", item: "" },
      { id: "o-2", label: "Reception Desk Edge", angle: "Eye-Level", item: "" },
      { id: "o-3", label: "Glass Lobby Plant", angle: "Low", item: "" },
      { id: "o-4", label: "Conference Whiteboard", angle: "Eye-Level", item: "" },
      { id: "o-5", label: "Overhead Projector Mount", angle: "High", item: "" },
      { id: "o-6", label: "Head of Board Table", angle: "Eye-Level", item: "" },
      { id: "o-7", label: "Coffee Machine Drip Tray", angle: "Low", item: "" },
      { id: "o-8", label: "Hallway Acoustic Panel", angle: "Eye-Level", item: "" },
      { id: "o-9", label: "Phone Booth Glass Door", angle: "Eye-Level", item: "" },
      { id: "o-10", label: "Corner Terrace Window", angle: "High", item: "" },
    ],
  },
];

const VIVID_WORDS = [
  "Anvil", "Compass", "Lantern", "Glacier", "Trombone", "Cactus", "Pendulum", "Volcano",
  "Harpoon", "Chandelier", "Scarab", "Bellows", "Hourglass", "Lighthouse", "Microscope", "Catapult",
  "Sundial", "Ostrich", "Gondola", "Thimble", "Prism", "Accordion", "Telescope", "Anchor",
  "Chameleon", "Metronome", "Tornado", "Pomegranate", "Sphinx", "Guillotine", "Submarine", "Falcon",
  "Porcelain", "Barometer", "Gargoyle", "Hammock", "Sextant", "Labyrinth", "Windmill", "Kaleidoscope",
  "Parachute", "Espresso", "Scorpion", "Balustrade", "Trampoline", "Origami", "Flamingo", "Astrolabe",
  "Violin", "Cauldron", "Geyser", "Tapestry", "Wheelbarrow", "Monocle", "Emerald", "Zeppelin",
  "Bonsai", "Candelabra", "Mantis", "Turnstile", "Boomerang", "Periscope", "Chalice", "Avalanche",
  "Marimba", "Sphygmomanometer", "Compass Rose", "Pelican", "Ironclad", "Quill", "Locket", "Obelisk",
  "Tarantula", "Diving Bell", "Saffron", "Carousel", "Tambourine", "Gladiator", "Harp", "Gyroscope",
];

const CARD_RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const CARD_SUITS = [
  { id: "spades", symbol: "♠", label: "Spades", color: "slate" },
  { id: "hearts", symbol: "♥", label: "Hearts", color: "rose" },
  { id: "diamonds", symbol: "♦", label: "Diamonds", color: "blue" },
  { id: "clubs", symbol: "♣", label: "Clubs", color: "emerald" },
];

function randInt(min, max, rng = Math.random) {
  return min + Math.floor(rng() * (max - min + 1));
}

function shuffleArray(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getCenturyAnchor(year) {
  const century = Math.floor(year / 100);
  return (5 * (century % 4) + 2) % 7;
}

export function getYearDoomsday(year) {
  const yy = year % 100;
  const anchor = getCenturyAnchor(year);
  const dozens = Math.floor(yy / 12);
  const rem = yy % 12;
  const fours = Math.floor(rem / 4);
  return (anchor + dozens + rem + fours) % 7;
}

export function getMonthDoomsdayDay(year, month) {
  const leap = isLeapYear(year);
  const anchors = {
    1: leap ? 4 : 3,
    2: leap ? 29 : 28,
    3: 14,
    4: 4,
    5: 9,
    6: 6,
    7: 11,
    8: 8,
    9: 5,
    10: 10,
    11: 7,
    12: 12,
  };
  return anchors[month];
}

export function computeDayOfWeek(year, month, day) {
  const doomsday = getYearDoomsday(year);
  const refDay = getMonthDoomsdayDay(year, month);
  const diff = day - refDay;
  const dowIdx = ((doomsday + diff) % 7 + 7) % 7;
  return DAYS_OF_WEEK[dowIdx];
}

function digitalRoot(n) {
  const v = Math.abs(Math.trunc(n));
  if (v === 0) return 0;
  return 1 + ((v - 1) % 9);
}

export function generateProblemBySkill(skillTag, rng = Math.random) {
  if (skillTag === "add-2d") {
    const a = randInt(23, 98, rng);
    const b = randInt(14, 89, rng);
    const tens = Math.floor(b / 10) * 10;
    const ones = b % 10;
    const s1 = a + tens;
    return {
      tier: 1,
      skillTag: "add-2d",
      kind: "numeric",
      prompt: `${a} + ${b}`,
      answer: String(a + b),
      steps: [
        { label: `Add tens: ${a} + ${tens}`, answer: String(s1) },
        { label: `Add ones: ${s1} + ${ones}`, answer: String(a + b) },
      ],
      explanation: `Left-to-right: ${a} + ${tens} = ${s1}, then + ${ones} = ${a + b}.`,
    };
  }
  if (skillTag === "sub-2d") {
    const a = randInt(48, 99, rng);
    const b = randInt(13, a - 11, rng);
    const tens = Math.floor(b / 10) * 10;
    const ones = b % 10;
    const s1 = a - tens;
    return {
      tier: 1,
      skillTag: "sub-2d",
      kind: "numeric",
      prompt: `${a} − ${b}`,
      answer: String(a - b),
      steps: [
        { label: `Subtract tens: ${a} − ${tens}`, answer: String(s1) },
        { label: `Subtract ones: ${s1} − ${ones}`, answer: String(a - b) },
      ],
      explanation: `Left-to-right: ${a} − ${tens} = ${s1}, then − ${ones} = ${a - b}.`,
    };
  }
  if (skillTag === "add-3d") {
    const a = randInt(125, 640, rng);
    const b = randInt(118, 355, rng);
    const hundreds = Math.floor(b / 100) * 100;
    const tens = Math.floor((b % 100) / 10) * 10;
    const ones = b % 10;
    const s1 = a + hundreds;
    const s2 = s1 + tens;
    return {
      tier: 1,
      skillTag: "add-3d",
      kind: "numeric",
      prompt: `${a} + ${b}`,
      answer: String(a + b),
      steps: [
        { label: `Add hundreds: ${a} + ${hundreds}`, answer: String(s1) },
        { label: `Add tens: ${s1} + ${tens}`, answer: String(s2) },
        { label: `Add ones: ${s2} + ${ones}`, answer: String(a + b) },
      ],
      explanation: `Left-to-right: ${a} + ${hundreds} = ${s1} → + ${tens} = ${s2} → + ${ones} = ${a + b}.`,
    };
  }
  if (skillTag === "sub-3d") {
    const a = randInt(320, 890, rng);
    const b = randInt(115, a - 105, rng);
    const hundreds = Math.floor(b / 100) * 100;
    const tens = Math.floor((b % 100) / 10) * 10;
    const ones = b % 10;
    const s1 = a - hundreds;
    const s2 = s1 - tens;
    return {
      tier: 1,
      skillTag: "sub-3d",
      kind: "numeric",
      prompt: `${a} − ${b}`,
      answer: String(a - b),
      steps: [
        { label: `Subtract hundreds: ${a} − ${hundreds}`, answer: String(s1) },
        { label: `Subtract tens: ${s1} − ${tens}`, answer: String(s2) },
        { label: `Subtract ones: ${s2} − ${ones}`, answer: String(a - b) },
      ],
      explanation: `Left-to-right: ${a} − ${hundreds} = ${s1} → − ${tens} = ${s2} → − ${ones} = ${a - b}.`,
    };
  }
  if (skillTag === "mul-2x1") {
    const a = randInt(23, 97, rng);
    const b = randInt(3, 9, rng);
    const tens = Math.floor(a / 10) * 10;
    const ones = a % 10;
    return {
      tier: 2,
      skillTag: "mul-2x1",
      kind: "numeric",
      prompt: `${a} × ${b}`,
      answer: String(a * b),
      steps: [
        { label: `Tens chunk: ${tens} × ${b}`, answer: String(tens * b) },
        { label: `Add ones: ${tens * b} + (${ones} × ${b})`, answer: String(a * b) },
      ],
      explanation: `Left-to-right: (${tens}×${b}) + (${ones}×${b}) = ${tens * b} + ${ones * b} = ${a * b}.`,
    };
  }
  if (skillTag === "mul-3x1") {
    const a = randInt(115, 489, rng);
    const b = randInt(3, 8, rng);
    const hundreds = Math.floor(a / 100) * 100;
    const tens = Math.floor((a % 100) / 10) * 10;
    const ones = a % 10;
    const s1 = hundreds * b;
    const s2 = s1 + tens * b;
    return {
      tier: 2,
      skillTag: "mul-3x1",
      kind: "numeric",
      prompt: `${a} × ${b}`,
      answer: String(a * b),
      steps: [
        { label: `Hundreds: ${hundreds} × ${b}`, answer: String(s1) },
        { label: `Add tens: ${s1} + ${tens * b}`, answer: String(s2) },
        { label: `Add ones: ${s2} + ${ones * b}`, answer: String(a * b) },
      ],
      explanation: `Left-to-right: ${hundreds * b} + ${tens * b} + ${ones * b} = ${a * b}.`,
    };
  }
  if (skillTag === "ref-base") {
    const bases = [10, 20, 50, 100];
    const base = bases[randInt(0, bases.length - 1, rng)];
    const spread = base === 10 ? 3 : base === 20 ? 4 : base === 50 ? 6 : 9;
    const da = randInt(-spread, spread, rng) || 2;
    const db = randInt(-spread, spread, rng) || -3;
    const a = base + da;
    const b = base + db;
    const cross = (a + db) * base;
    return {
      tier: 2,
      skillTag: "ref-base",
      kind: "numeric",
      prompt: `${a} × ${b}`,
      answer: String(a * b),
      steps: [
        { label: `Base ${base}: (${a} ${db >= 0 ? "+" : ""}${db}) × ${base}`, answer: String(cross) },
        { label: `Add offset product: ${cross} + (${da}×${db})`, answer: String(a * b) },
      ],
      explanation: `Reference base ${base}: (${a} ${db >= 0 ? "+" : ""}${db})×${base} + (${da}×${db}) = ${cross} + ${da * db} = ${a * b}.`,
    };
  }
  if (skillTag === "square-2d") {
    const a = randInt(14, 96, rng);
    const d = Math.min(a % 10, 10 - (a % 10));
    const down = a - d;
    const up = a + d;
    return {
      tier: 3,
      skillTag: "square-2d",
      kind: "numeric",
      prompt: `${a}²`,
      answer: String(a * a),
      steps: [
        { label: `Round d=${d}: ${down} × ${up}`, answer: String(down * up) },
        { label: `Add d² (${d * d})`, answer: String(a * a) },
      ],
      explanation: `Identity (a−d)(a+d)+d² with d=${d}: ${down}×${up} + ${d * d} = ${down * up} + ${d * d} = ${a * a}.`,
    };
  }
  if (skillTag === "div-3x1") {
    const divisor = randInt(3, 9, rng);
    const q = randInt(24, Math.floor(940 / divisor), rng);
    const dividend = divisor * q;
    const tensPart = Math.floor(q / 10) * 10;
    return {
      tier: 3,
      skillTag: "div-3x1",
      kind: "numeric",
      prompt: `${dividend} ÷ ${divisor}`,
      answer: String(q),
      steps: [
        { label: `Leading tens multiple (${tensPart} × ${divisor})`, answer: String(tensPart * divisor) },
        { label: `Final quotient`, answer: String(q) },
      ],
      explanation: `Check by multiplication: ${q} × ${divisor} = ${dividend}.`,
    };
  }
  if (skillTag === "cast-9s") {
    const a = randInt(14, 89, rng);
    const b = randInt(14, 89, rng);
    const prod = a * b;
    const dr = digitalRoot(prod);
    return {
      tier: 3,
      skillTag: "cast-9s",
      kind: "numeric",
      prompt: `Digital root (casting out 9s) of ${a} × ${b}`,
      answer: String(dr),
      steps: [
        { label: `dr(${a}) × dr(${b})`, answer: String(digitalRoot(a) * digitalRoot(b)) },
        { label: `Reduce to single digit (1–9)`, answer: String(dr) },
      ],
      explanation: `dr(${a})=${digitalRoot(a)}, dr(${b})=${digitalRoot(b)}; ${digitalRoot(a)}×${digitalRoot(b)}=${digitalRoot(a) * digitalRoot(b)} → root ${dr} (exact product ${prod}).`,
    };
  }
  if (
    skillTag === "doomsday-1900s" ||
    skillTag === "doomsday-2000s" ||
    skillTag === "doomsday-leap"
  ) {
    let year;
    let month;
    if (skillTag === "doomsday-leap") {
      const leapYears = [];
      for (let y = 1904; y <= 2096; y += 4) {
        if (isLeapYear(y)) leapYears.push(y);
      }
      year = leapYears[randInt(0, leapYears.length - 1, rng)];
      month = randInt(1, 2, rng);
    } else if (skillTag === "doomsday-1900s") {
      year = randInt(1900, 1999, rng);
      month = randInt(1, 12, rng);
    } else {
      year = randInt(2000, 2099, rng);
      month = randInt(1, 12, rng);
    }
    const maxDay =
      month === 2
        ? isLeapYear(year)
          ? 29
          : 28
        : [4, 6, 9, 11].includes(month)
          ? 30
          : 31;
    const day = randInt(1, maxDay, rng);
    const answer = computeDayOfWeek(year, month, day);
    const yearDoom = DAYS_OF_WEEK[getYearDoomsday(year)];
    const refDay = getMonthDoomsdayDay(year, month);
    return {
      tier: 4,
      skillTag,
      kind: "choice",
      prompt: `${MONTH_NAMES[month - 1]} ${day}, ${year}`,
      options: DAYS_OF_WEEK,
      answer,
      steps: [
        { label: `Year ${year} Doomsday anchor (weekday)`, answer: yearDoom },
        { label: `${MONTH_NAMES[month - 1]} Doomsday date (number)`, answer: String(refDay) },
      ],
      explanation: `${year} Doomsday is ${yearDoom}; ${MONTH_NAMES[month - 1]} anchor is the ${refDay}th; offset = ${day - refDay >= 0 ? "+" : ""}${day - refDay} days → ${answer}.`,
    };
  }

  // Default: Tier 5 dual-task
  const mathPart = generateTierProblem(randInt(2, 3, rng), rng);
  const cleanMath = mathPart.prompt.startsWith("Digital root")
    ? generateTierProblem(2, rng)
    : mathPart;
  const cue = DUAL_TASK_CUES[randInt(0, DUAL_TASK_CUES.length - 1, rng)];
  return {
    tier: 5,
    skillTag: "dual-task",
    kind: "dual",
    prompt: cleanMath.prompt,
    answer: cleanMath.answer,
    cuePrompt: cue.prompt,
    cueQuestion: cue.question,
    cueOptions: cue.options,
    cueAnswer: cue.answer,
    steps: cleanMath.steps,
    explanation: `Math: ${cleanMath.explanation} | Cue: ${cue.answer}.`,
  };
}

export function generateTierProblem(tier, rng = Math.random) {
  if (tier === 1) {
    const tags = ["add-2d", "sub-2d", "add-3d", "sub-3d"];
    return generateProblemBySkill(tags[randInt(0, tags.length - 1, rng)], rng);
  }
  if (tier === 2) {
    const tags = ["mul-2x1", "mul-3x1", "ref-base"];
    return generateProblemBySkill(tags[randInt(0, tags.length - 1, rng)], rng);
  }
  if (tier === 3) {
    const tags = ["square-2d", "div-3x1", "cast-9s"];
    return generateProblemBySkill(tags[randInt(0, tags.length - 1, rng)], rng);
  }
  if (tier === 4) {
    const roll = rng();
    const tag = roll < 0.2 ? "doomsday-leap" : roll < 0.6 ? "doomsday-1900s" : "doomsday-2000s";
    return generateProblemBySkill(tag, rng);
  }
  return generateProblemBySkill("dual-task", rng);
}

export function generateSprintDeck(tier, count = 20, rng = Math.random) {
  const safeTier = Math.max(1, Math.min(5, Number(tier) || 1));
  if (safeTier === 1) {
    return Array.from({ length: count }, (_, idx) => ({
      ...generateTierProblem(1, rng),
      id: `t1-${idx}`,
      sourceTier: 1,
      isReview: false,
    }));
  }

  // Exact 75% current frontier / 25% prior-tier anti-decay mix
  const reviewCount = Math.round(count * 0.25);
  const frontierCount = count - reviewCount;
  const deck = [];

  for (let i = 0; i < frontierCount; i++) {
    const p = generateTierProblem(safeTier, rng);
    deck.push({ ...p, id: `t${safeTier}-f-${i}`, sourceTier: safeTier, isReview: false });
  }
  for (let i = 0; i < reviewCount; i++) {
    const priorTier = randInt(1, safeTier - 1, rng);
    const p = generateTierProblem(priorTier, rng);
    deck.push({ ...p, id: `t${safeTier}-r-${i}`, sourceTier: priorTier, isReview: true });
  }

  return shuffleArray(deck, rng);
}

export function generateTargetedDeck(skillTags = [], count = 10, rng = Math.random) {
  const valid = skillTags.filter((t) => SKILL_LABELS[t]);
  const pool = valid.length > 0 ? valid : ["sub-3d", "mul-2x1", "square-2d"];
  return Array.from({ length: count }, (_, idx) => {
    const tag = pool[idx % pool.length];
    const p = generateProblemBySkill(tag, rng);
    return {
      ...p,
      id: `weak-${idx}-${tag}`,
      sourceTier: p.tier,
      isReview: true,
    };
  });
}

export function generateFlashAnzanStream(
  { digits = 2, count = 6, allowSubtract = false } = {},
  rng = Math.random
) {
  const safeDigits = Math.max(1, Math.min(3, Number(digits) || 2));
  const safeCount = Math.max(3, Math.min(20, Number(count) || 6));
  const minVal = safeDigits === 1 ? 2 : safeDigits === 2 ? 11 : 105;
  const maxVal = safeDigits === 1 ? 9 : safeDigits === 2 ? 98 : 899;

  const numbers = [];
  const steps = [];
  let runningTotal = 0;

  for (let i = 0; i < safeCount; i++) {
    let n = randInt(minVal, maxVal, rng);
    if (allowSubtract && i > 0 && runningTotal > minVal + 20 && rng() < 0.35) {
      const cap = Math.min(maxVal, runningTotal - 1);
      if (cap >= minVal) {
        n = -randInt(minVal, cap, rng);
      }
    }
    runningTotal += n;
    numbers.push(n);
    steps.push({ index: i, value: n, runningTotal });
  }

  return {
    digits: safeDigits,
    count: safeCount,
    numbers,
    steps,
    answer: String(runningTotal),
  };
}

export function generateBlitzProblem(mode = "complements", rng = Math.random) {
  if (mode === "percentages") {
    const pctChoices = [5, 10, 12, 15, 18, 20, 25, 30, 40, 75];
    const pct = pctChoices[randInt(0, pctChoices.length - 1, rng)];
    const base =
      pct === 18 || pct === 12
        ? randInt(2, 9, rng) * 50
        : pct === 15
          ? randInt(2, 12, rng) * 20
          : pct === 25 || pct === 75
            ? randInt(4, 24, rng) * 4
            : randInt(4, 48, rng) * 10;
    const ans = Math.round((base * pct) / 100);
    return {
      mode: "percentages",
      kind: "numeric",
      prompt: `${pct}% of ${base}`,
      answer: String(ans),
      explanation: `10% = ${base / 10}; 1% = ${base / 100} → ${pct}% = ${ans}.`,
    };
  }
  if (mode === "calendar") {
    const p = generateTierProblem(4, rng);
    return { ...p, mode: "calendar" };
  }
  if (mode === "cuberoot") {
    const n = randInt(11, 99, rng);
    const cube = n * n * n;
    return {
      mode: "cuberoot",
      kind: "numeric",
      prompt: `∛${cube.toLocaleString("en-US")}`,
      answer: String(n),
      explanation: `Drop last 3 digits (${Math.floor(cube / 1000)}) → tens digit ${Math.floor(n / 10)}; last digit ${cube % 10} maps to ${n % 10} → ${n}.`,
    };
  }
  // Default: complements to 100 or 1000
  const useThousand = rng() < 0.45;
  const target = useThousand ? 1000 : 100;
  const n = useThousand ? randInt(112, 889, rng) : randInt(13, 89, rng);
  return {
    mode: "complements",
    kind: "numeric",
    prompt: `${target} − ${n}`,
    answer: String(target - n),
    explanation: useThousand
      ? `9s from left, 10 on last digit: ${target} − ${n} = ${target - n}.`
      : `Make 90 with tens, 10 with ones: ${target} − ${n} = ${target - n}.`,
  };
}

export function generateSpeedNumbers(length = 20, rng = Math.random) {
  let digits = "";
  for (let i = 0; i < length; i++) {
    digits += String(randInt(0, 9, rng));
  }
  return digits;
}

export function generateSpeedWords(count = 15, rng = Math.random) {
  return shuffleArray([...new Set(VIVID_WORDS)], rng).slice(0, count);
}

export function generateSpeedCards(count = 15, rng = Math.random) {
  const deck = [];
  for (const suit of CARD_SUITS) {
    for (const rank of CARD_RANKS) {
      deck.push({
        id: `${rank}-${suit.id}`,
        rank,
        suit: suit.id,
        symbol: suit.symbol,
        color: suit.color,
        label: `${rank}${suit.symbol}`,
      });
    }
  }
  return shuffleArray(deck, rng).slice(0, Math.min(52, count));
}

export function generateBossDeck(bossId, rng = Math.random) {
  if (bossId === "clockmaker") {
    return [
      generateProblemBySkill("add-3d", rng),
      generateBlitzProblem("complements", rng),
      generateProblemBySkill("sub-3d", rng),
      generateProblemBySkill("mul-2x1", rng),
      generateBlitzProblem("percentages", rng),
      generateProblemBySkill("ref-base", rng),
      generateProblemBySkill("square-2d", rng),
      generateProblemBySkill("div-3x1", rng),
      generateProblemBySkill("mul-3x1", rng),
    ].map((p, i) => ({ ...p, id: `boss-clk-${i}`, stage: i + 1 }));
  }

  if (bossId === "oracle") {
    return [
      generateProblemBySkill("doomsday-2000s", rng),
      generateBlitzProblem("cuberoot", rng),
      generateProblemBySkill("doomsday-1900s", rng),
      generateProblemBySkill("doomsday-leap", rng),
      generateBlitzProblem("cuberoot", rng),
      generateProblemBySkill("doomsday-1900s", rng),
      generateProblemBySkill("doomsday-2000s", rng),
      generateBlitzProblem("cuberoot", rng),
      generateProblemBySkill("doomsday-leap", rng),
    ].map((p, i) => ({ ...p, id: `boss-orc-${i}`, stage: i + 1 }));
  }

  // Grand Mentalist full-spectrum capstone
  return [
    generateProblemBySkill("sub-3d", rng),
    generateProblemBySkill("ref-base", rng),
    generateBlitzProblem("percentages", rng),
    generateProblemBySkill("square-2d", rng),
    generateProblemBySkill("doomsday-1900s", rng),
    generateBlitzProblem("cuberoot", rng),
    generateProblemBySkill("dual-task", rng),
    generateProblemBySkill("doomsday-leap", rng),
    generateProblemBySkill("dual-task", rng),
  ].map((p, i) => ({ ...p, id: `boss-gm-${i}`, stage: i + 1 }));
}

export function evaluateSprintGate(tier, accuracyPct, avgLatencyMs) {
  const spec = MATH_FORGE_TIERS.find((t) => t.tier === tier) || MATH_FORGE_TIERS[0];
  const accOk = accuracyPct >= spec.minAccuracy;
  const speedOk =
    spec.maxAvgLatencyMs === null ? true : avgLatencyMs < spec.maxAvgLatencyMs;
  return {
    passed: accOk && speedOk,
    accOk,
    speedOk,
    minAccuracy: spec.minAccuracy,
    maxAvgLatencyMs: spec.maxAvgLatencyMs,
  };
}

export function getPalaceReviewStatus(roomState = null, nowMs = Date.now()) {
  const reviews = Array.isArray(roomState?.reviews)
    ? roomState.reviews.slice(0, 5)
    : [false, false, false, false, false];
  while (reviews.length < 5) reviews.push(false);
  const completedCount = reviews.filter(Boolean).length;
  if (completedCount === 5) {
    return {
      completedCount,
      nextIndex: null,
      nextLabel: "Consolidated",
      due: false,
      dueInLabel: "Complete",
    };
  }
  const nextIndex = reviews.findIndex((done) => !done);
  const nextInterval = RULE_OF_FIVE_INTERVALS[nextIndex];
  if (!roomState?.lastReviewedAt || nextIndex === 0) {
    return {
      completedCount,
      nextIndex,
      nextLabel: nextInterval.label,
      due: true,
      dueInLabel: "Due now",
    };
  }
  const lastMs = Date.parse(roomState.lastReviewedAt) || 0;
  const elapsed = Math.max(0, nowMs - lastMs);
  const due = elapsed >= nextInterval.offsetMs;
  if (due) {
    return {
      completedCount,
      nextIndex,
      nextLabel: nextInterval.label,
      due: true,
      dueInLabel: `Due (${nextInterval.shortLabel})`,
    };
  }
  const remainingHours = Math.ceil((nextInterval.offsetMs - elapsed) / (60 * 60 * 1000));
  const dueInLabel =
    remainingHours >= 48
      ? `In ${Math.ceil(remainingHours / 24)}d`
      : `In ${remainingHours}h`;
  return {
    completedCount,
    nextIndex,
    nextLabel: nextInterval.label,
    due: false,
    dueInLabel,
  };
}
