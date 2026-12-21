#!/usr/bin/env node
// Compiles Power & Archetype Studio (PD00–PD12 + public coverage map fields)
// from content/power-studio/ into src/data/power-studio.json.
// Explicitly strips the internal Source Provenance Registry section.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(REPO_ROOT, "content/power-studio");
const OUTPUT_PATH = path.join(REPO_ROOT, "src/data/power-studio.json");

const CLUSTERS = [
  {
    id: "foundation",
    order: 1,
    code: "Foundation",
    title: "Operating System",
    summary:
      "The three-altitude stack (Ground, Witness, Form), contextual status physics, and the Ethic of Aliveness.",
    moduleIds: ["PD00", "PD01", "PD02"],
  },
  {
    id: "cluster-1",
    order: 2,
    code: "Cluster I",
    title: "Masks of Heat & Pull",
    summary:
      "Eros, appetite, and elevation — Siren stillness, Rake momentum, and Ideal Lover mirroring.",
    moduleIds: ["PD03", "PD04", "PD05"],
  },
  {
    id: "cluster-2",
    order: 3,
    code: "Cluster II",
    title: "Masks of Edge & Space",
    summary:
      "Differentiation, pacing, and symbol — Dandy ambiguity, Coquette elasticity, and Star economy.",
    moduleIds: ["PD06", "PD07", "PD08"],
  },
  {
    id: "cluster-3",
    order: 4,
    code: "Cluster III",
    title: "Masks of Field & Resonance",
    summary:
      "Disarming, attunement, and mobilizing — Natural play, Charmer listening, and Charismatic gravity.",
    moduleIds: ["PD09", "PD10", "PD11"],
  },
  {
    id: "integration",
    order: 5,
    code: "Integration",
    title: "The Sovereign Practitioner",
    summary:
      "Cross-cluster mask switching, the 24-Strategy Audit, and returning to unmarked humanity.",
    moduleIds: ["PD12"],
  },
];

const MODULE_META = {
  PD00: { clusterId: "foundation", maskId: "M00", salonRoomId: "atrium", pairCm: "CM00" },
  PD01: { clusterId: "foundation", maskId: null, salonRoomId: "atrium", pairCm: null },
  PD02: { clusterId: "foundation", maskId: null, salonRoomId: "atrium", pairCm: null },
  PD03: { clusterId: "cluster-1", maskId: "M01", salonRoomId: "pd03-siren", pairCm: "CM01" },
  PD04: { clusterId: "cluster-1", maskId: "M02", salonRoomId: "pd04-rake", pairCm: "CM03" },
  PD05: { clusterId: "cluster-1", maskId: "M03", salonRoomId: "pd05-ideal-lover", pairCm: "CM04" },
  PD06: { clusterId: "cluster-2", maskId: "M04", salonRoomId: "pd06-dandy", pairCm: "CM01" },
  PD07: { clusterId: "cluster-2", maskId: "M06", salonRoomId: "pd07-coquette", pairCm: "CM02" },
  PD08: { clusterId: "cluster-2", maskId: "M09", salonRoomId: "pd08-star", pairCm: "CM05" },
  PD09: { clusterId: "cluster-3", maskId: "M05", salonRoomId: "pd09-natural", pairCm: "CM03" },
  PD10: { clusterId: "cluster-3", maskId: "M07", salonRoomId: "pd10-charmer", pairCm: "CM02" },
  PD11: { clusterId: "cluster-3", maskId: "M08", salonRoomId: "pd11-charismatic", pairCm: "CM05" },
  PD12: { clusterId: "integration", maskId: null, salonRoomId: "pd12-gala", pairCm: "CM00–CM05" },
};

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseCoverageMap(rawMd) {
  const trackIdentity = [];
  const singleOwnerBoundaries = [];

  // Strip Source Provenance Registry completely before parsing anything else
  const sanitized = rawMd.replace(
    /##\s+Source Provenance Registry[\s\S]*?(?=\n##\s+|$)/i,
    ""
  );

  const idMatch = sanitized.match(/##\s+Track Identity\s*\n([\s\S]*?)(?=\n##\s+|$)/i);
  if (idMatch) {
    for (const line of idMatch[1].split(/\r?\n/)) {
      const m = line.trim().match(/^\*\s+\*\*([^*]+):\*\*\s*(.+)$/);
      if (m) {
        trackIdentity.push({ label: m[1].trim(), text: m[2].trim() });
      }
    }
  }

  const boundMatch = sanitized.match(
    /##\s+Single-Owner Boundaries[^\n]*\n([\s\S]*?)(?=\n##\s+|$)/i
  );
  if (boundMatch) {
    for (const line of boundMatch[1].split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) continue;
      if (/^\|\s*:?---/.test(trimmed)) continue;
      const cols = trimmed
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      if (cols.length >= 3 && cols[0].toLowerCase() !== "domain") {
        singleOwnerBoundaries.push({
          domain: cols[0],
          ownedBy: cols[1],
          rule: cols[2],
        });
      }
    }
  }

  return { trackIdentity, singleOwnerBoundaries };
}

function parseModuleMarkdown(fileName, rawMd, order) {
  const idMatch = fileName.match(/^(PD\d\d)_/);
  if (!idMatch) throw new Error(`Unexpected curriculum filename: ${fileName}`);
  const id = idMatch[1];
  const meta = MODULE_META[id];
  if (!meta) throw new Error(`Missing MODULE_META entry for ${id}`);

  const lines = rawMd.split(/\r?\n/);
  let title = id;
  let bodyStart = 0;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;
    const h1 = trimmed.match(/^#\s+(?:PD\d\d\s*[·\-:]\s*)?(.+)$/i);
    if (h1) {
      title = h1[1].trim();
      bodyStart = i + 1;
    }
    break;
  }

  const bodyLines = lines.slice(bodyStart);
  const introLines = [];
  const sections = [];
  let current = null;

  for (const line of bodyLines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (current) {
        current.markdown = current.lines.join("\n").replace(/^\s*---\s*$/gm, "").trim();
        delete current.lines;
        sections.push(current);
      }
      const rawHeading = h2[1].trim();
      const isPractice = /`\[practice\]`|\[practice\]/i.test(rawHeading);
      const heading = rawHeading
        .replace(/`\[practice\]`|\[practice\]/gi, "")
        .replace(/\s{2,}/g, " ")
        .trim();
      current = {
        id: `${id}-${slugify(heading)}`,
        heading,
        isPractice,
        lines: [],
      };
      continue;
    }
    if (current) {
      current.lines.push(line);
    } else {
      introLines.push(line);
    }
  }

  if (current) {
    current.markdown = current.lines.join("\n").replace(/^\s*---\s*$/gm, "").trim();
    delete current.lines;
    sections.push(current);
  }

  const introMarkdown = introLines
    .join("\n")
    .replace(/\n\s*---\s*\n*$/g, "")
    .replace(/^\s*---\s*$/gm, "")
    .trim();

  const fullMarkdown = bodyLines.join("\n").trim();

  return {
    id,
    order,
    clusterId: meta.clusterId,
    title,
    maskId: meta.maskId,
    salonRoomId: meta.salonRoomId,
    pairCm: meta.pairCm,
    introMarkdown,
    sections,
    fullMarkdown,
  };
}

function main() {
  const coveragePath = path.join(SRC_DIR, "POWER_STUDIO_COVERAGE_MAP.md");
  const coverageRaw = fs.readFileSync(coveragePath, "utf8");
  const coverage = parseCoverageMap(coverageRaw);

  const mdFiles = fs
    .readdirSync(SRC_DIR)
    .filter((f) => /^PD\d\d_.*\.md$/.test(f))
    .sort();

  if (mdFiles.length !== 13) {
    throw new Error(`Expected 13 PD00–PD12 markdown files, got ${mdFiles.length}`);
  }

  const modules = {};
  mdFiles.forEach((fileName, idx) => {
    const rawMd = fs.readFileSync(path.join(SRC_DIR, fileName), "utf8");
    const mod = parseModuleMarkdown(fileName, rawMd, idx);
    modules[mod.id] = mod;
  });

  const bundle = {
    schemaVersion: "1.0.0",
    pillarId: "power-studio",
    title: "Power & Archetype Studio",
    clusters: CLUSTERS,
    trackIdentity: coverage.trackIdentity,
    singleOwnerBoundaries: coverage.singleOwnerBoundaries,
    modules,
  };

  const serialized = JSON.stringify(bundle, null, 2);

  // Guard: never leak internal Source Provenance Registry to reader JSON
  if (/Source Provenance Registry/i.test(serialized)) {
    throw new Error("Internal Source Provenance Registry leaked into power-studio.json");
  }

  fs.writeFileSync(OUTPUT_PATH, `${serialized}\n`, "utf8");
  console.log(
    `Compiled ${Object.keys(modules).length} modules across ${CLUSTERS.length} clusters -> ${path.relative(REPO_ROOT, OUTPUT_PATH)} (${(Buffer.byteLength(serialized) / 1024).toFixed(1)} KB)`
  );
  console.log(
    `Parsed ${coverage.trackIdentity.length} trackIdentity items and ${coverage.singleOwnerBoundaries.length} singleOwnerBoundaries rows (Source Provenance Registry stripped).`
  );
}

main();
