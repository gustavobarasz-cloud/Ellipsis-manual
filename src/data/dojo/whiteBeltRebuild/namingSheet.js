// Cheat sheet for White Belt, Module 1, Part 2 (Naming the Feeling).
// Shown as step 0 of the Word Lab on the practice side. The three beats
// also drive the Unhook step. flag: "heuristic" shows the purple tag.

export const POCKET = [
  ["Question", "What is happening inside me right now?"],
  ["Frame", "“Right now I'm ___.”"],
  ["Beats", "Body fact → push, flee or shrink → closest word."],
  ["Test", "If the word needs someone else to make sense, it is a story."],
  ["Fit", "A small settling, or a breath that comes on its own."],
  ["Stop", "One word, once."],
];

export const BEATS = [
  { n: 1, name: "Body fact", ask: "What is my body doing?", example: "“Jaw tight, face hot.”", note: "A plain physical fact. This is the body step from Part 1." },
  { n: 2, name: "Family", ask: "Do I want to push, flee or shrink?", example: "“Anger family.”", note: "Pick the direction first. The family follows from it." },
  { n: 3, name: "Word", ask: "Which word in that family is closest?", example: "“Right now I'm indignant.”", note: "Closest, not perfect." },
];

// Beat 2. family ids match FAMILIES in wordLab.js.
export const DIRECTIONS = [
  { id: "push", f: "anger", label: "Push toward", family: "Anger", meaning: "A line was crossed.", body: "Heat in the face, set jaw, leaning forward, an urge to answer back." },
  { id: "flee", f: "fear", label: "Flee away", family: "Fear", meaning: "Something might happen.", body: "Cold or dropping stomach, shallow breath, an urge to freeze or leave." },
  { id: "shrink", f: "hurt", label: "Shrink inward", family: "Hurt", meaning: "You lost something.", body: "Heavy chest, tight throat, an urge to go quiet or withdraw." },
];

// Beat 3. The ten core words, each with its closest Spanish pair.
export const TEN = [
  { f: "anger", ask: "How serious, and how old?", words: [
    { w: "irritated", es: "molesto", means: "Small friction that will probably pass." },
    { w: "indignant", es: "indignado", means: "A standard you hold was crossed." },
    { w: "resentful", es: "resentido", means: "Crossed before, and you've been carrying it." },
  ] },
  { f: "fear", ask: "How clear, and how close?", words: [
    { w: "uneasy", es: "inquieto", means: "Vague. Something feels off." },
    { w: "anxious", es: "ansioso", means: "Pointed at something specific coming later." },
    { w: "alarmed", es: "alarmado", means: "Sudden, and happening now." },
  ] },
  { f: "hurt", ask: "What was lost?", words: [
    { w: "stung", es: "dolido", means: "A quick, sharp hit." },
    { w: "disappointed", es: "decepcionado", means: "You lost something you expected." },
    { w: "embarrassed", es: "me da vergüenza", means: "You lost face in front of others." },
    { w: "ashamed", es: "avergonzado de mí", means: "It feels like something is wrong with you as a person." },
  ] },
];

export const POINTS_TO = [
  ["Irritated", "can usually be let go."],
  ["Indignant", "may deserve one clear sentence later."],
  ["Resentful", "points to a pattern to look at afterward."],
  ["“Bad” or “stressed”", "points nowhere."],
];

export const KINDS_OF_WORD = [
  { kind: "Feeling word", gist: "A state inside you. It makes sense alone in a room.", eg: "irritated, uneasy, stung, disappointed" },
  { kind: "Position word", gist: "Where you stand. Fine shorthand, one layer short; check underneath later.", eg: "cornered, rushed, on the spot, small" },
  { kind: "Story word", gist: "Sounds like a feeling but accuses someone.", eg: "disrespected, ignored, undermined, manipulated, blown off" },
];

export const UNHOOKS = [
  ["undermined", "indignant, embarrassed, anxious about how this looks"],
  ["ignored", "stung, lonely, impatient"],
  ["blown off", "disappointed"],
  ["belittled", "stung, embarrassed"],
  ["disrespected", "indignant, stung"],
];

export const WHY = [
  "Under pressure the body sounds the alarm before the mind explains it. Naming the feeling tells the alarm “message received,” and the body settles a little. You don't have to argue with the feeling or reframe the situation.",
  "Skip the name and the mind fills the gap with a story about who did what. The story keeps the alarm ringing.",
  "People expect naming to do nothing. In studies it lowered distress anyway.",
  "A feeling word leaves your options open. A story word has already chosen one.",
];

export const TRAPS = [
  ["The word sneaks back into a story", "Drop to what is left in you."],
  ["Diagnosing them instead", "“They're insecure, classic projection” is a story in clinical language. Ask what you feel."],
  ["Two feelings at once", "Name the first or the strongest, and stop."],
  ["Looping", "One word, once."],
  ["Hollow name", "If nothing settles, the word is probably hollow. Try its neighbor."],
  ["“Bad” instead of “unpleasant”", "Unpleasant describes. Bad adds a verdict."],
];

export const WEEK = [
  "Before you start, predict whether naming will change anything.",
  "Within a minute of small friction, run the three beats once, silently.",
  "Log the moment, your first word, whether it was a feeling, position or story, a better word, intensity before and after (0 to 10), and one body marker.",
  "At the end of the week, count feelings, positions and stories, and note which word came first most often.",
  "Replace stories with words that pass the you test, and split broad words into their family.",
];

export const EXAMPLE = {
  line: "“You're really being overly sensitive about a harmless joke.”",
  runs: [
    { who: "Run A", steps: ["Face hot, jaw tight", "Push: anger", "A standard was crossed"], word: "indignant" },
    { who: "Run B", steps: ["Chest drops", "Shrink: hurt", "Others heard it"], word: "embarrassed" },
  ],
  close: "Neither is wrong. The line offers two stories and no feelings; naming your own feeling refuses both. Guilt lines work the same way: name pulled, guilty or pressed.",
};
