import { WORDS, POSITIONS, STORIES, VERDICTS, DOUBLE, HANDLES } from "../data/dojo/whiteBeltRebuild/wordLab.js";

const DAY = 24 * 60 * 60 * 1000;
const GAPS = [0, 1, 3, 7, 21]; // days, by box

// "ignored or stung" -> ["stung"], keeping only words the lab teaches
const known = (under) => WORDS.map((w) => w.w).filter((w) => new RegExp(`\\b${w}\\b`).test(under));

export function classify(text) {
  const t = String(text || "").trim().toLowerCase().replace(/[’]/g, "'").replace(/[.!?]+$/, "")
    .replace(/^right now,?\s+/, "")
    .replace(/^(i am|i'm|im|i feel|i felt|feeling|feel)\s+(like\s+i'?m\s+|so\s+|really\s+|very\s+|a bit\s+)?/, "");
  if (!t) return null;
  const make = (kind, message, suggest = []) => ({ kind, message, suggest });
  if (WORDS.some((w) => w.w === t)) return make("feeling", `“${t}” is a feeling word. It names your state and accuses no one.`);
  const s = STORIES.find((x) => x.w === t);
  if (s) return make("story", `“${t}” is a story. ${s.by} Strip the other person out. Often underneath: ${s.under}.`, known(s.under));
  const p = POSITIONS.find((x) => x.w === t);
  if (p) return make("position", `“${t}” is a position: where you stand. Go one layer down. Often underneath: ${p.under}.`, known(p.under));
  if (VERDICTS.includes(t)) return make("verdict", `“${t}” is too broad or passes a verdict. Is it pleasant or unpleasant, and then which family?`);
  if (t === "hurt") return make("feeling", "“Hurt” works if it means the ache you notice. If it means “you hurt me”, pick another word.");
  if (HANDLES.includes(t)) return make("handle", `“${t}” is a handle word for a felt sense. It counts.`);
  if (/\b(you|they|he|she|them|me)\b/.test(t)) return make("story", "That sentence needs another person in it. Keep only your own state, in one word.");
  return make("unknown", "I don't have this word. Ask: would it make sense if you were alone in the room? Choose a listed word to continue.");
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildSortDeck() {
  const feelings = shuffle(WORDS).slice(0, 5).map((w) => ({ word: w.w, kind: "feeling", why: `It makes sense with no one else in the room. ${w.means}` }));
  const positions = shuffle(POSITIONS).slice(0, 2).map((p) => ({ word: p.w, kind: "position", why: `It describes where you stand, with no motive. Check what sits under it: ${p.under}.` }));
  const stories = shuffle(STORIES).slice(0, 4).map((s) => ({ word: s.w, kind: "story", why: `${s.by} Underneath is often ${s.under}.` }));
  const double = shuffle(DOUBLE).slice(0, 1);
  return shuffle([...feelings, ...positions, ...stories, ...double]);
}

export function emptyLab() {
  return { sorted: 0, unhooked: 0, compared: 0, cards: {}, log: [] };
}

export function mergeLab(saved) {
  const base = emptyLab();
  return { ...base, ...(saved || {}), cards: { ...(saved?.cards || {}) }, log: Array.isArray(saved?.log) ? saved.log : [] };
}

export function rate(cards, word, got, now = Date.now()) {
  const box = got ? Math.min((cards[word]?.box || 0) + 1, GAPS.length - 1) : 0;
  return { ...cards, [word]: { box, due: now + GAPS[box] * DAY } };
}

// Due reviews first, then unseen words, then the one coming due soonest.
export function nextCard(cards, last, now = Date.now()) {
  const pool = WORDS.map((w) => w.w).filter((w) => w !== last);
  const due = pool.filter((w) => cards[w] && cards[w].due <= now).sort((a, b) => cards[a].due - cards[b].due);
  if (due.length) return due[0];
  const unseen = pool.filter((w) => !cards[w]);
  if (unseen.length) return unseen[0];
  return pool.sort((a, b) => cards[a].due - cards[b].due)[0];
}
