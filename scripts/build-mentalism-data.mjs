#!/usr/bin/env node
// Compiles Wing 3 (CM00–CM12 + 42-term glossary + Manifest patches + Synthesis Gates)
// from .drive-research-inbox/ into src/data/mentalism.json.
// Strictly strips all beneath-the-mask sprite filenames and paths.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const INBOX_DIR = path.join(REPO_ROOT, ".drive-research-inbox");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/data/mentalism.json");

const PRIMITIVE_TO_ENTITY_TYPE = {
  Sensor: "Signal/Indicator",
  Interpreter: "Internal State/Driver",
  Bridge: "Cognitive Mechanism",
  Actuator: "Tactical Lever",
  Audit: "Failure Mode",
};

const TRACKS = [
  {
    id: "track-0-cognitive-forge",
    order: 100,
    code: "Primer",
    title: "Memory Craft & Encoding Primer",
    summary:
      "Build the 00–99 PAO encoding engine, 3-second names & faces loop, Rapscallion anchors, and Rule-of-Five spacing.",
    moduleIds: ["CM00"],
  },
  {
    id: "track-1-perceptive-eye",
    order: 101,
    code: "Track 1",
    title: "Perceptual Acuity",
    summary:
      "Separate raw sensory intake from premature labeling, read lower-body baseline deltas, catch squelches without the Othello Error, and hold competing hypotheses.",
    moduleIds: ["CM01", "CM02", "CM03", "CM04"],
  },
  {
    id: "track-2-attentional-psychology",
    order: 102,
    code: "Track 2",
    title: "Attentional Psychology & Wonder",
    summary:
      "Map covert misdirection, change blindness, choice blindness, multiple-out architecture, cold-reading mirrors, timing, and ideomotor telemetry.",
    moduleIds: ["CM05", "CM06", "CM07", "CM08"],
  },
  {
    id: "track-3-conversational-trance",
    order: 103,
    code: "Track 3",
    title: "Conversational Trance & Linguistics",
    summary:
      "Calibrate operator state, pace-and-lead bridges, sensory overlapping, isomorphic metaphor, the Quotes Pattern, 14 LAB Profile filters, and Sleight of Mouth.",
    moduleIds: ["CM09", "CM10", "CM11", "CM12"],
  },
];

const ACTOR_LABELS = {
  CM00: { actorLabel: "Grand Atelier Host", archetype: "stage" },
  CM01: { actorLabel: "Courtyard Visitor Briefing", archetype: "observation" },
  CM02: { actorLabel: "Sub-Basement Intake Subject", archetype: "observation" },
  CM03: { actorLabel: "Instinct Hall Interviewee", archetype: "dialogue" },
  CM04: { actorLabel: "Archive Case Witness", archetype: "briefing" },
  CM05: { actorLabel: "Stage Illusionist — Attentional Autopsy", archetype: "stage" },
  CM06: { actorLabel: "Choice Architect — Framing Drill", archetype: "stage" },
  CM07: { actorLabel: "Gilded Ballroom Guest", archetype: "dialogue" },
  CM08: { actorLabel: "Glass Summit Performer", archetype: "stage" },
  CM09: { actorLabel: "Hearth Atrium Conversation Partner", archetype: "dialogue" },
  CM10: { actorLabel: "Parable Cloister Storyteller", archetype: "dialogue" },
  CM11: { actorLabel: "Executive Committee Briefing", archetype: "briefing" },
  CM12: { actorLabel: "Obsidian Boardroom Counterpart", archetype: "negotiation" },
};

const SYNTHESIS_GATES = {
  CM04: {
    trackCode: "Track 1",
    title: "60-Second Synthesis Gate — Track 1 (Perceptual Acuity)",
    prompt:
      "Explain in four plain sentences—with zero jargon—how raw observation, lower-body deltas, facial leakage, and competing hypotheses prevent you from misreading a room.",
  },
  CM08: {
    trackCode: "Track 2",
    title: "60-Second Synthesis Gate — Track 2 (Attentional Psychology & Wonder)",
    prompt:
      "Explain in four plain sentences how covert misdirection, multiple-out framing, cold-reading mirrors, and temporal pauses turn ordinary perception into wonder.",
  },
  CM12: {
    trackCode: "Track 3",
    title: "60-Second Synthesis Gate — Track 3 (Conversational Trance & Linguistics)",
    prompt:
      "Explain in four plain sentences how operator state, pacing, isomorphic metaphor, LAB filters, and Sleight of Mouth reframes shift a rigid belief without arguing.",
  },
};

function sanitizeVisualAnchor(raw) {
  let s = String(raw || "").trim();
  // Remove backticked sprite image filenames (e.g., `M00_unmasked.png` (Entry Pedestal))
  s = s.replace(/`[^`]+\.(?:png|jpg|jpeg|webp)`/gi, "").trim();
  s = s.replace(/^\/\s*/, "").replace(/\s*\/\s*$/, "").trim();
  // Unwrap single outer parentheses left behind after removing filename
  const parenMatch = s.match(/^\(([^()]+)\)$/);
  if (parenMatch) {
    s = parenMatch[1].trim();
  }
  s = s.replace(/\s*\(\s*\)\s*/g, " ").replace(/\s{2,}/g, " ").trim();
  if (!s) return "Architectural Landmark";
  return s;
}

function parsePercent(val) {
  const m = String(val || "").match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : 50;
}

function extractPatchBlock(manifestText, patchLabel) {
  const rx = new RegExp(`### ${patchLabel}[\\s\\S]*?(?=\\n### |\\n---)`, "i");
  const m = manifestText.match(rx);
  if (!m) throw new Error(`Missing manifest patch section: ${patchLabel}`);
  const lines = m[0]
    .split(/\r?\n/)
    .filter((l) => l.trim().startsWith(">"))
    .map((l) => l.replace(/^>\s?/, ""));
  if (lines.length === 0) {
    throw new Error(`No blockquote lines found in manifest patch: ${patchLabel}`);
  }
  // Convert leading bold heading line to proper markdown ## heading
  const headingRaw = lines[0].trim();
  const headingClean = headingRaw
    .replace(/^\*\*(.+?)\*\*/, "$1")
    .replace(/`(\[PURPLE:[^\]]+\])`/g, "$1")
    .trim();
  const body = lines.slice(1).join("\n").trim();
  return `\n\n---\n\n## ${headingClean}\n\n${body}\n`;
}

function cleanProseBody(rawBeforeMeta) {
  const lines = rawBeforeMeta.split(/\r?\n/);
  // Find the first real section heading (## Opening Scene or first ## )
  const startIdx = lines.findIndex((l) => /^##\s+/.test(l.trim()));
  const bodyLines = startIdx >= 0 ? lines.slice(startIdx) : lines;
  return bodyLines.join("\n").replace(/\n---\s*$/, "").trim();
}

function parseModule(fileName, rawMd, patches, order) {
  const metaMarker = "## Orchestrator Metadata";
  const splitIdx = rawMd.indexOf(metaMarker);
  if (splitIdx === -1) {
    throw new Error(`${fileName}: missing "${metaMarker}" section`);
  }

  const beforeMeta = rawMd.slice(0, splitIdx);
  const metaTail = rawMd.slice(splitIdx);

  // 1. Metadata JSON
  const jsonMatch = metaTail.match(/```json\s*([\s\S]*?)```/);
  if (!jsonMatch) throw new Error(`${fileName}: missing Module Metadata JSON`);
  const meta = JSON.parse(jsonMatch[1]);
  const modId = meta.id;

  // Prose body + surgical patches from manifest
  let proseMarkdown = cleanProseBody(beforeMeta);
  const canonicalTermIds = [...(meta.canonicalTermIds || [])];

  if (modId === "CM08") {
    proseMarkdown += patches.CM08;
    if (!canonicalTermIds.includes("ideomotor-telemetry")) {
      canonicalTermIds.push("ideomotor-telemetry");
    }
  } else if (modId === "CM09") {
    proseMarkdown += patches.CM09;
    if (!canonicalTermIds.includes("sensory-system-overlapping")) {
      canonicalTermIds.push("sensory-system-overlapping");
    }
  } else if (modId === "CM10") {
    proseMarkdown += patches.CM10;
    if (!canonicalTermIds.includes("quotes-pattern")) {
      canonicalTermIds.push("quotes-pattern");
    }
  }

  // 2. Hotspots & Room Name
  const s2Match = metaTail.match(/### 2\.[^\n`]*`([^`]+)`[^\n]*([\s\S]*?)### 3\./);
  if (!s2Match) throw new Error(`${fileName}: missing Section 2 hotspots`);
  const roomName = s2Match[1].trim();
  const hotspotTable = s2Match[2];
  const hotspots = [];
  for (const rawLine of hotspotTable.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line.startsWith("| `CM")) continue;
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length < 5) continue;
    const locusId = cells[0].replace(/`/g, "").trim();
    const coords = cells[1].replace(/`/g, "").split(",");
    const xPct = parsePercent(coords[0]);
    const yPct = parsePercent(coords[1]);
    const visualAnchor = sanitizeVisualAnchor(cells[2]);
    const conceptRaw = cells[3];
    const slugMatch = conceptRaw.match(/`([a-z0-9-]+)`/);
    const conceptLabel = conceptRaw
      .replace(/`/g, "")
      .replace(/\*/g, "")
      .trim();
    const isAudit = /\(Audit\)/i.test(conceptRaw);
    const mnemonicCue = cells[4].trim();
    hotspots.push({
      id: locusId,
      xPct,
      yPct,
      visualAnchor,
      conceptTermId: slugMatch ? slugMatch[1] : null,
      conceptLabel,
      isAudit,
      mnemonicCue,
    });
  }

  // 3. Pass 2 Calibration Lab
  const s3Match = metaTail.match(/### 3\.[^\n]*`L2-HOOK:([^`]+)`[^\n]*([\s\S]*?)### 4\./);
  if (!s3Match) throw new Error(`${fileName}: missing Section 3 calibration lab`);
  const hookKey = s3Match[1].trim();
  const s3Body = s3Match[2];
  const scenarioMatch = s3Body.match(/\* \*\*Scenario:\*\*\s*([\s\S]*?)(?=\n\* \*\*Prompt:)/);
  const promptMatch = s3Body.match(/\* \*\*Prompt:\*\*\s*([^\n]+)/);
  const scenario = scenarioMatch ? scenarioMatch[1].trim() : "";
  const prompt = promptMatch
    ? promptMatch[1].trim().replace(/^\*/, "").replace(/\*$/, "").trim()
    : "";

  const options = [];
  const optRegex = /^\s*\* \*\*Option ([A-Z])\s*\(([^)]+)\):\*\*\s*([\s\S]*?)(?=\n\s*\* \*\*Option |\s*$)/gm;
  let om;
  while ((om = optRegex.exec(s3Body)) !== null) {
    const key = om[1];
    const tag = om[2].trim();
    const isCorrect = /^correct\b/i.test(tag);
    const fullText = om[3].trim();
    const parts = fullText.split(/\s*→\s*\*Feedback:\s*/i);
    const text = parts[0].trim().replace(/^["']|["']$/g, "");
    const feedback = parts[1] ? parts[1].trim().replace(/\*$/, "").trim() : "";
    options.push({ key, tag, isCorrect, text, feedback });
  }
  if (options.length < 2) {
    throw new Error(`${fileName}: expected >=2 calibration lab options, got ${options.length}`);
  }

  const actorMeta = ACTOR_LABELS[modId] || { actorLabel: roomName, archetype: "observation" };
  const calibrationLabs = {
    [hookKey]: {
      id: hookKey,
      actorLabel: actorMeta.actorLabel,
      archetype: actorMeta.archetype,
      scenario,
      prompt,
      options,
    },
  };

  // 4. Epistemic Audit & Drawers
  const s4Match = metaTail.match(/### 4\.[^\n]*([\s\S]*?)### 5\./);
  if (!s4Match) throw new Error(`${fileName}: missing Section 4 epistemic audit`);
  const s4Body = s4Match[1];
  const gradedClaims = [];
  const epistemicDrawers = {};

  const claimBlocks = s4Body
    .split(/\n(?=\* \*\*`T[123]`)/)
    .map((b) => b.trim())
    .filter((b) => b.startsWith("* **`T"));

  claimBlocks.forEach((blk, idx) => {
    const tierMatch = blk.match(/`(T[123])`/g) || [];
    const primaryTier = tierMatch[0] ? tierMatch[0].replace(/`/g, "") : "T1";
    const tierLabel = tierMatch
      .map((t) => t.replace(/`/g, ""))
      .join(" / ");
    const purpleTagged = /\[PURPLE:/i.test(blk);
    const headLine = blk.split(/\r?\n/)[0];
    const claimText = headLine
      .replace(/^\* \*\*.*?\*\*\s*/, "")
      .trim();
    const drawerMatch = blk.match(/\*\*Drawer Key:\*\*\s*`([^`]+)`\s*[—–-]\s*([\s\S]+)$/);
    let linkedL3HookId = null;
    if (drawerMatch) {
      linkedL3HookId = drawerMatch[1].trim();
      epistemicDrawers[linkedL3HookId] = {
        id: linkedL3HookId,
        title: `${modId} · ${tierLabel} Epistemic Context`,
        tier: primaryTier,
        tierLabel,
        purpleTagged,
        body: drawerMatch[2].trim(),
      };
    }
    gradedClaims.push({
      id: `${modId.toLowerCase()}-claim-${idx + 1}`,
      tier: primaryTier,
      tierLabel,
      claim: claimText,
      purpleTagged,
      ...(linkedL3HookId ? { linkedL3HookId } : {}),
    });
  });

  // 5. 3-Tier Practice Transfer
  const s5Match = metaTail.match(/### 5\.[^\n]*([\s\S]*?)### 6\./);
  if (!s5Match) throw new Error(`${fileName}: missing Section 5 practice transfer`);
  const practiceTransfer = [];
  for (const rawLine of s5Match[1].split(/\r?\n/)) {
    const m = rawLine.trim().match(/^(\d+)\.\s+\*\*([^*]+):\*\*\s*(.+)$/);
    if (!m) continue;
    const rawLabel = m[2].trim();
    const purpleTagged = /purple tag/i.test(rawLabel);
    const label = rawLabel.replace(/\s*·\s*Purple Tag/i, "").trim();
    practiceTransfer.push({
      tier: Number(m[1]),
      label,
      purpleTagged,
      text: m[3].trim(),
    });
  }

  // 6. 9-Rung Contemplation Prompts
  const s6Match = metaTail.match(/### 6\.[^\n]*([\s\S]*?)### 7\./);
  if (!s6Match) throw new Error(`${fileName}: missing Section 6 9-rung prompts`);
  const rungs = [];
  for (const rawLine of s6Match[1].split(/\r?\n/)) {
    const m = rawLine.trim().match(/^(\d+)\.\s+\*\*Rung\s+(\d+)\s*\(([^)]+)\):\*\*\s*(.+)$/);
    if (!m) continue;
    rungs.push({
      rung: Number(m[2]),
      name: `Rung ${m[2]} (${m[3].trim()})`,
      md: m[4].trim(),
    });
  }

  // 7. Layer 1 Audit Patch
  const s7Match = metaTail.match(/### 7\.[^\n]*([\s\S]*)$/);
  if (!s7Match) throw new Error(`${fileName}: missing Section 7 layer 1 audit`);
  const patchArrayMatch = s7Match[1].match(/`(\[\{[\s\S]*?\}\])`/);
  const causalGapPatches = patchArrayMatch ? JSON.parse(patchArrayMatch[1]) : [];

  return {
    id: modId,
    order,
    trackId: meta.trackId,
    title: meta.title,
    pocketQuestion: meta.pocketQuestion,
    heuristicBanner: Boolean(meta.heuristicBanner),
    dojoCrossLink: meta.dojoCrossLink || null,
    roomName,
    stageBg: `/assets/mentalism-stages/${modId}_bg.jpg`,
    stageAssets: {
      bg: `/assets/mentalism-stages/${modId}_bg.jpg`,
    },
    hotspots,
    practiceTransfer,
    rungs,
    synthesisGate: SYNTHESIS_GATES[modId] || null,
    pass1: {
      canonicalTermIds,
      mentalModel: { proseMarkdown },
      granularMechanics: { causalChainsMarkdown: "" },
      epistemicAudit: { gradedClaims },
      dependencies: { forwardLinks: [] },
      appSeed: { fieldCalibrationDrill: { targetSkillTermIds: [] } },
      crossTextReconciliation: { synonymResolutions: [] },
    },
    pass2: {
      calibrationLabs,
      epistemicDrawers,
      layer1Audit: { causalGapPatches },
    },
  };
}

const SUPERSCRIPTS = {
  0: "⁰",
  1: "¹",
  2: "²",
  3: "³",
  4: "⁴",
  5: "⁵",
  6: "⁶",
  7: "⁷",
  8: "⁸",
  9: "⁹",
};

function formatLatexCore(expr) {
  return String(expr || "")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\\times/g, "×")
    .replace(/\\approx/g, "≈")
    .replace(/\\rightarrow/g, "→")
    .replace(/\\quad/g, " ")
    .replace(/\\%/g, "%")
    .replace(/\^([0-9])/g, (_, d) => SUPERSCRIPTS[d] || `^${d}`)
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeLatex(str) {
  if (typeof str !== "string" || !str.includes("$")) return str;

  // 1. Display math blocks $$...$$
  let out = str.replace(/\$\$([\s\S]*?)\$\$/g, (_, rawInner) => {
    const inner = rawInner.trim();
    if (inner.includes("\\quad") && inner.includes("=")) {
      const items = inner
        .split(/\\quad/)
        .map((part) => formatLatexCore(part).replace(/,\s*$/, "").trim())
        .filter(Boolean);
      if (items.length >= 2) {
        return items.map((it) => `\`${it}\``).join(" · ");
      }
    }
    return `**${formatLatexCore(inner)}**`;
  });

  // 2. Inline math $...$ (strictly skipping currency like $400,000 or $40–$50)
  out = out.replace(/(?<!\$)\$(?!\$)([^$\n]+?)(?<!\$)\$(?!\$)/g, (full, inner) => {
    const trimmed = inner.trim();
    // Single uppercase/lowercase math variable (e.g. $X$)
    if (/^[A-Za-z]$/.test(trimmed)) {
      return `*${trimmed}*`;
    }
    // Plain number with no currency tail inside $...$ (e.g. $40$)
    if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
      return trimmed;
    }
    // Unambiguous LaTeX math commands inside $...$
    if (/\\(?:text|quad|times|rightarrow|approx|%)|\^[0-9]/.test(trimmed)) {
      return formatLatexCore(trimmed);
    }
    // Simple symbolic equations (e.g. $X = Y$)
    if (/^[A-Za-z]\s*=\s*[A-Za-z0-9]+$/.test(trimmed)) {
      return trimmed;
    }
    return full;
  });

  return out;
}

function sanitizeLatexInTree(value) {
  if (typeof value === "string") return normalizeLatex(value);
  if (Array.isArray(value)) return value.map(sanitizeLatexInTree);
  if (value && typeof value === "object") {
    const next = {};
    for (const [k, v] of Object.entries(value)) {
      next[k] = sanitizeLatexInTree(v);
    }
    return next;
  }
  return value;
}

function validateFourInvariants(bundle, extraExistingGlossaryIds = new Set()) {
  const errors = [];
  const glossaryIds = new Set([
    ...extraExistingGlossaryIds,
    ...Object.keys(bundle.masterGlossary || {}),
  ]);

  for (const [modId, mod] of Object.entries(bundle.modules || {})) {
    const p1 = mod.pass1;
    const p2 = mod.pass2;
    if (!p1 || !p2) {
      errors.push(`${modId}: Missing pass1 or pass2 payload.`);
      continue;
    }

    // 1. L2 Hook Resolution
    const combinedMd = `${p1.mentalModel?.proseMarkdown || ""}\n${p1.granularMechanics?.causalChainsMarkdown || ""}`;
    const l2Inline = new Set([...combinedMd.matchAll(/\[L2-HOOK:([^\]]+)\]/g)].map((m) => m[1]));
    const l2Keys = new Set(Object.keys(p2.calibrationLabs || {}));
    for (const h of l2Inline) {
      if (!l2Keys.has(h)) errors.push(`${modId}: Unresolved inline L2 hook ${h}`);
    }

    // 2. L3 Epistemic Guardrail
    const l3Keys = new Set(Object.keys(p2.epistemicDrawers || {}));
    for (const claim of p1.epistemicAudit?.gradedClaims || []) {
      if ((claim.tier === "T2" || claim.tier === "T3") && !claim.linkedL3HookId) {
        errors.push(`${modId}: ${claim.tier} claim ${claim.id} missing linkedL3HookId`);
      }
      if (claim.linkedL3HookId && !l3Keys.has(claim.linkedL3HookId)) {
        errors.push(`${modId}: Missing L3 drawer ${claim.linkedL3HookId}`);
      }
    }

    // 3. Glossary Integrity
    const refs = new Set([
      ...(p1.canonicalTermIds || []),
      ...(p1.dependencies?.forwardLinks || []).map((f) => f.termId),
      ...(p1.appSeed?.fieldCalibrationDrill?.targetSkillTermIds || []),
      ...(p1.crossTextReconciliation?.synonymResolutions || []).map((s) => s.canonicalTermId),
    ]);
    for (const r of refs) {
      if (!glossaryIds.has(r)) errors.push(`${modId}: Missing glossary slug '${r}'`);
    }

    // 4. Layer 1 Patch Merge Verification
    for (const patch of p2.layer1Audit?.causalGapPatches || []) {
      if (patch.status !== "merged") {
        errors.push(`${modId}: Unmerged Layer 1 patch ${patch.id}`);
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

function main() {
  if (!fs.existsSync(INBOX_DIR)) {
    throw new Error(`Missing ${INBOX_DIR}. Run "npm run drive:pull-research" first.`);
  }

  const manifestPath = path.join(INBOX_DIR, "MENTALISM_MASTER_MANIFEST.md");
  const manifestText = fs.readFileSync(manifestPath, "utf8");

  // 1. Parse 42-term masterGlossary
  const glossMatch = manifestText.match(/## 1\. Complete 42-Term[\s\S]*?```json\s*([\s\S]*?)```/);
  if (!glossMatch) throw new Error("Could not locate 42-term masterGlossary JSON in manifest.");
  const rawGlossary = JSON.parse(glossMatch[1]);
  if (rawGlossary.length !== 42) {
    throw new Error(`Expected 42 glossary terms in manifest, got ${rawGlossary.length}`);
  }

  const masterGlossary = {};
  for (const item of rawGlossary) {
    const entityType = PRIMITIVE_TO_ENTITY_TYPE[item.primitive];
    if (!entityType) {
      throw new Error(`Unknown primitive "${item.primitive}" on glossary term "${item.id}"`);
    }
    const isForge = String(item.homeModule || "").startsWith("FORGE");
    masterGlossary[item.id] = {
      id: item.id,
      canonicalTerm: item.term,
      entityType,
      subType: item.entityType,
      primitive: item.primitive,
      epistemicTiers: [item.tier],
      introducedInModule: item.homeModule,
      source: "Wing 3",
      definition: item.definition,
      dojoRoute: {
        href: isForge ? "/mentalism/forge" : `/mentalism?module=${item.homeModule}`,
        label: item.homeModule,
      },
    };
  }

  // 2. Extract surgical patches A, B, C
  const patches = {
    CM08: extractPatchBlock(manifestText, "Patch A"),
    CM09: extractPatchBlock(manifestText, "Patch B"),
    CM10: extractPatchBlock(manifestText, "Patch C"),
  };

  // 3. Parse CM00–CM12
  const mdFiles = fs
    .readdirSync(INBOX_DIR)
    .filter((f) => /^CM\d\d_.*\.md$/.test(f))
    .sort();
  if (mdFiles.length !== 13) {
    throw new Error(`Expected 13 CM00–CM12 markdown files, got ${mdFiles.length}`);
  }

  const modules = {};
  mdFiles.forEach((fileName, idx) => {
    const rawMd = fs.readFileSync(path.join(INBOX_DIR, fileName), "utf8");
    const mod = parseModule(fileName, rawMd, patches, 100 + idx);
    modules[mod.id] = mod;
  });

  const bundle = sanitizeLatexInTree({
    schemaVersion: "1.0.0",
    wingId: "mentalism",
    title: "Wing 3: Cognitive Mentalism & Linguistics",
    tiers: TRACKS,
    masterGlossary,
    modules,
  });

  // 4. Validate all 4 invariants
  const validation = validateFourInvariants(bundle);
  if (!validation.valid) {
    throw new Error(`Mentalism validation failed:\n- ${validation.errors.join("\n- ")}`);
  }

  // 5. Hard guard: zero beneath-the-mask or PNG sprite references
  const serialized = JSON.stringify(bundle, null, 2);
  const forbidden = /beneath-the-mask|\bMaren_|\bV\d\d_|\bM0\d_|\bSanctuary_bg|\bW0\d_bg|\bW10_bg|\.png/i;
  const hit = serialized.match(forbidden);
  if (hit) {
    const idx = hit.index || 0;
    throw new Error(
      `Forbidden beneath-the-mask/PNG reference found in output: "${hit[0]}" near: ${serialized.slice(
        Math.max(0, idx - 60),
        idx + 60
      )}`
    );
  }

  fs.writeFileSync(OUTPUT_PATH, `${serialized}\n`, "utf8");
  console.log(
    `Compiled ${Object.keys(modules).length} modules and ${Object.keys(masterGlossary).length} glossary terms -> ${path.relative(REPO_ROOT, OUTPUT_PATH)} (${(Buffer.byteLength(serialized) / 1024).toFixed(1)} KB)`
  );
  console.log("All 4 curriculum invariants PASSED. Zero beneath-the-mask/PNG references.");
}

main();
