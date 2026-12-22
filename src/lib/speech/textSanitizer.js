/**
 * Text sanitization, sentence chunking, DOM speakable-block collection,
 * and listening-time estimation for Read Aloud.
 */

const IGNORE_SELECTOR =
  '[data-read-aloud-ignore="true"], [aria-hidden="true"], svg, script, style, .no-print';

const SKIP_CONTAINER_TAGS = new Set([
  "TABLE",
  "SVG",
  "NAV",
  "SCRIPT",
  "STYLE",
  "INPUT",
  "TEXTAREA",
  "SELECT",
  "AUDIO",
  "VIDEO",
  "IFRAME",
  "SUMMARY",
]);

const NESTED_BLOCK_SELECTOR =
  "h2, h3, h4, p, li, blockquote, [data-speak-block], [data-speak-leaf]";

/**
 * Normalizes prose strings for natural text-to-speech pronunciation.
 * @param {string} raw
 * @returns {string}
 */
export function cleanTextForSpeech(raw) {
  if (!raw) return "";
  return String(raw)
    .replace(/\u00a0/g, " ")
    .replace(/⌊([^⌋]+)⌋/g, " floor of $1 ")
    .replace(/∛/g, " cube root of ")
    .replace(/√/g, " square root of ")
    .replace(/×/g, " times ")
    .replace(/÷/g, " divided by ")
    .replace(/−/g, " minus ")
    .replace(/±/g, " plus or minus ")
    .replace(/²/g, " squared")
    .replace(/³/g, " cubed")
    .replace(/≈/g, " approximately ")
    .replace(/≤/g, " less than or equal to ")
    .replace(/≥/g, " greater than or equal to ")
    .replace(/≠/g, " not equal to ")
    .replace(/≡/g, " equivalent to ")
    .replace(/°C/g, " degrees Celsius")
    .replace(/°F/g, " degrees Fahrenheit")
    .replace(/\s*·\s*/g, ", ")
    .replace(/\s*\|\s*/g, ", ")
    .replace(/\s*↔\s*/g, " and ")
    .replace(/\s*→\s*/g, ", ")
    .replace(/[↗←•▾▸]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/,\s*,+/g, ",")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

function shouldSkipElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (typeof el.matches === "function" && el.matches(IGNORE_SELECTOR)) {
    return true;
  }
  if (el.getAttribute && el.getAttribute("data-read-aloud-ignore") === "true") {
    return true;
  }
  if (el.getAttribute && el.getAttribute("aria-hidden") === "true") {
    return true;
  }
  const tag = (el.tagName || "").toUpperCase();
  if (tag === "SVG" || tag === "SCRIPT" || tag === "STYLE") {
    return true;
  }
  if (el.classList && el.classList.contains("no-print")) {
    return true;
  }
  return false;
}

function collectTextNodes(node, parts) {
  if (!node) return;
  if (node.nodeType === 3) {
    if (node.nodeValue) parts.push(node.nodeValue);
    return;
  }
  if (node.nodeType !== 1) return;
  if (shouldSkipElement(node)) return;

  const children = node.childNodes || [];
  for (let i = 0; i < children.length; i += 1) {
    collectTextNodes(children[i], parts);
  }
}

/**
 * Extracts clean speakable text from an element while skipping ignored
 * subtrees such as open glossary popups, SVGs, or decorative badges.
 * @param {HTMLElement | null} el
 * @returns {string}
 */
export function extractCleanText(el) {
  if (!el) return "";
  const parts = [];
  collectTextNodes(el, parts);
  return cleanTextForSpeech(parts.join(""));
}

function splitLongSentence(sentence, maxChars) {
  const results = [];
  let remaining = sentence.trim();

  while (remaining.length > maxChars) {
    const slice = remaining.slice(0, maxChars + 1);
    let breakAt = -1;

    // Prefer clause delimiters (; : , —) near the upper half of the window
    const minPreferred = Math.floor(maxChars * 0.4);
    for (const sep of ["; ", ": ", " — ", ", "]) {
      const idx = slice.lastIndexOf(sep);
      if (idx >= minPreferred) {
        breakAt = idx + sep.length;
        break;
      }
    }

    // Fall back to last word boundary
    if (breakAt <= 0) {
      const spaceIdx = slice.lastIndexOf(" ");
      if (spaceIdx > 0) {
        breakAt = spaceIdx + 1;
      } else {
        // Single unspaced token longer than maxChars
        breakAt = maxChars;
      }
    }

    const head = remaining.slice(0, breakAt).trim();
    if (head) results.push(head);
    remaining = remaining.slice(breakAt).trim();
  }

  if (remaining) results.push(remaining);
  return results;
}

/**
 * Splits a paragraph into sentence-aligned chunks <= maxChars.
 * Prevents Chrome/Safari long-utterance timeout/freeze bugs and ensures
 * pause/resume and speed changes occur cleanly at sentence boundaries.
 * @param {string} text
 * @param {number} [maxChars=220]
 * @returns {string[]}
 */
export function splitIntoChunks(text, maxChars = 220) {
  const clean = cleanTextForSpeech(text);
  if (!clean) return [];
  if (clean.length <= maxChars) return [clean];

  // Lookbehind-free sentence splitting for maximum browser compatibility (incl. older Safari)
  const rawSentences = clean
    .replace(/([.!?]["”’)]?)\s+/g, "$1\n")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks = [];
  let current = "";

  for (const sentence of rawSentences) {
    if (sentence.length > maxChars) {
      if (current) {
        chunks.push(current);
        current = "";
      }
      const subParts = splitLongSentence(sentence, maxChars);
      for (const sub of subParts) {
        chunks.push(sub);
      }
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = sentence;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

function isSkippableWalkNode(el) {
  if (!el || el.nodeType !== 1) return true;
  if (shouldSkipElement(el)) return true;
  const tag = (el.tagName || "").toUpperCase();
  if (SKIP_CONTAINER_TAGS.has(tag)) return true;
  if (tag === "DETAILS" && !el.open) return true;
  return false;
}

function walkSpeakableElements(rootEl) {
  const candidates = [];

  function visit(el) {
    if (isSkippableWalkNode(el)) return;

    const speakBlock = el.dataset?.speakBlock;
    if (speakBlock === "heading" || speakBlock === "paragraph") {
      candidates.push({ kind: speakBlock, el });
      return;
    }

    if (el.dataset?.speakLeaf === "paragraph") {
      const hasNestedBlock =
        typeof el.querySelector === "function" &&
        Boolean(el.querySelector(NESTED_BLOCK_SELECTOR));
      if (!hasNestedBlock) {
        candidates.push({ kind: "paragraph", el });
        return;
      }
    }

    const tag = (el.tagName || "").toUpperCase();
    if (tag === "H2" || tag === "H3" || tag === "H4") {
      candidates.push({ kind: "heading", el });
      return;
    }
    if (tag === "P" || tag === "LI" || tag === "BLOCKQUOTE") {
      candidates.push({ kind: "paragraph", el });
      return;
    }

    const children = el.children || [];
    for (let i = 0; i < children.length; i += 1) {
      visit(children[i]);
    }
  }

  const topChildren = rootEl.children || [];
  for (let i = 0; i < topChildren.length; i += 1) {
    visit(topChildren[i]);
  }

  return candidates;
}

/**
 * Walks rootEl in DOM order, extracts speakable heading and paragraph blocks,
 * stamps `data-speak-index` / `data-speak-kind`, and returns structured blocks.
 * @param {HTMLElement | null} rootEl
 * @returns {import("./types").SpeechBlock[]}
 */
export function collectSpeakableBlocks(rootEl) {
  if (!rootEl) return [];

  if (typeof rootEl.querySelectorAll === "function") {
    const stale = rootEl.querySelectorAll("[data-speak-index], [data-speak-kind]");
    for (let i = 0; i < stale.length; i += 1) {
      stale[i].removeAttribute("data-speak-index");
      stale[i].removeAttribute("data-speak-kind");
    }
  }

  const rawCandidates = walkSpeakableElements(rootEl);
  const blocks = [];
  let sectionIndex = -1;
  let sectionTitle = "";

  for (let i = 0; i < rawCandidates.length; i += 1) {
    const { kind, el } = rawCandidates[i];
    const text = extractCleanText(el);
    if (!text) continue;

    const index = blocks.length;
    if (kind === "heading") {
      sectionIndex = index;
      sectionTitle = text;
    }

    if (el.dataset) {
      el.dataset.speakIndex = String(index);
      el.dataset.speakKind = kind;
    }

    blocks.push({
      index,
      kind,
      text,
      el,
      sectionIndex,
      sectionTitle,
    });
  }

  return blocks;
}

/**
 * Estimates listening duration in minutes at ~165 wpm * rate.
 * @param {Array<{ text?: string } | string>} blocks
 * @param {number} [rate=1]
 * @returns {number}
 */
export function estimateListeningMinutes(blocks = [], rate = 1) {
  if (!Array.isArray(blocks) || blocks.length === 0) return 0;
  let words = 0;
  for (let i = 0; i < blocks.length; i += 1) {
    const item = blocks[i];
    const txt = typeof item === "string" ? item : item?.text || "";
    const trimmed = txt.trim();
    if (!trimmed) continue;
    words += trimmed.split(/\s+/).length;
  }
  if (words === 0) return 0;
  const wpm = 165 * Math.max(0.5, Number(rate) || 1);
  return words / wpm;
}

/**
 * Formats listening duration estimate ("< 1 min" or "~N min").
 * @param {Array<{ text?: string } | string>} blocks
 * @param {number} [rate=1]
 * @returns {string}
 */
export function formatListenEstimate(blocks = [], rate = 1) {
  const mins = estimateListeningMinutes(blocks, rate);
  if (mins <= 0) return "";
  if (mins < 1) return "< 1 min";
  return `~${Math.round(mins)} min`;
}
