import { WHITE_REBUILD } from "../data/dojo/whiteBeltRebuild";
import whiteBeltData from "../data/dojo/whiteBelt.json";
import { BLUE_REBUILD } from "../data/dojo/blueBeltRebuild";
import { BROWN_REBUILD } from "../data/dojo/brownBeltRebuild";
import { BLACK_REBUILD } from "../data/dojo/blackBeltRebuild";

export const BELT_LIST = [
  {
    id: "white",
    label: "White",
    theme: "Guard & Regulate",
    weekIds: ["W1", "W2", "W3", "W4", "W5", "W6"],
  },
  {
    id: "blue",
    label: "Blue",
    theme: "Read",
    weekIds: ["B1", "B2", "B3", "B4", "B5", "B6"],
  },
  {
    id: "brown",
    label: "Brown",
    theme: "Influence and Negotiate",
    weekIds: ["Br1", "Br2", "Br3", "Br4", "Br5", "Br6"],
  },
  {
    id: "black",
    label: "Black",
    theme: "Integrate Under Real Stakes",
    weekIds: ["Bk1", "Bk2", "Bk3", "Bk4", "Bk5", "Bk6"],
  },
];

function normalizeBlackRung(raw) {
  if (raw && typeof raw === "object") {
    return { name: raw.name || "Rung", md: raw.md || "" };
  }
  const str = String(raw || "").trim();
  const dotIdx = str.indexOf(". ");
  if (dotIdx !== -1) {
    return {
      name: str.slice(0, dotIdx + 1).trim(),
      md: str.slice(dotIdx + 2).trim(),
    };
  }
  return { name: "Reflection", md: str };
}

export function getBeltMeta(beltId) {
  return BELT_LIST.find((b) => b.id === beltId) || BELT_LIST[0];
}

export function getBeltWeekData(beltId, weekId) {
  const beltMeta = getBeltMeta(beltId);
  const resolvedBelt = beltMeta.id;
  const targetWeek =
    weekId && beltMeta.weekIds.includes(weekId)
      ? weekId
      : beltMeta.weekIds[0];

  if (resolvedBelt === "white") {
    const wkMeta = whiteBeltData.weeks?.[targetWeek];
    const partsRaw = whiteBeltData.orig?.modules?.[targetWeek]?.deepened?.parts || [];
    const rb = WHITE_REBUILD[targetWeek] || {};
    return {
      beltId: "white",
      beltMeta,
      weekId: targetWeek,
      weekTitle: wkMeta?.title || targetWeek,
      parts: partsRaw.map((p, idx) => {
        const steps = (p.prompts || []).find((b) => b.t === "steps");
        const pid = `P${idx + 1}`;
        const rbRungs = rb.rungs?.[pid];
        return {
          title: rb.essays?.[pid]?.title || rb.partLabels?.[pid] || p.title || `Part ${idx + 1}`,
          dayLabel: `Part ${idx + 1}`,
          rungs: (rbRungs || steps?.items || []).map((r) => ({
            name: r.name || "",
            md: r.md || "",
          })),
        };
      }),
    };
  }

  if (resolvedBelt === "blue") {
    const rb = BLUE_REBUILD[targetWeek] || BLUE_REBUILD.B1;
    return {
      beltId: "blue",
      beltMeta,
      weekId: targetWeek,
      weekTitle: rb.module?.title || targetWeek,
      parts: ["P1", "P2", "P3"].map((pid, idx) => ({
        title: rb.essays?.[pid]?.title || rb.partLabels?.[pid] || `Part ${idx + 1}`,
        dayLabel: `Part ${idx + 1}`,
        rungs: (rb.rungs?.[pid] || []).map((r) => ({
          name: r.name || "",
          md: r.md || "",
        })),
      })),
    };
  }

  if (resolvedBelt === "brown") {
    const rb = BROWN_REBUILD[targetWeek] || BROWN_REBUILD.Br1;
    return {
      beltId: "brown",
      beltMeta,
      weekId: BROWN_REBUILD[targetWeek] ? targetWeek : "Br1",
      weekTitle: rb.module?.title || targetWeek,
      parts: ["P1", "P2", "P3"].map((pid, idx) => ({
        title: rb.essays?.[pid]?.title || rb.partLabels?.[pid] || `Part ${idx + 1}`,
        dayLabel: `Part ${idx + 1}`,
        rungs: (rb.rungs?.[pid] || []).map((r) => ({
          name: r.name || "",
          md: r.md || "",
        })),
      })),
    };
  }

  // black
  const rb = BLACK_REBUILD[targetWeek] || BLACK_REBUILD.Bk1;
  return {
    beltId: "black",
    beltMeta,
    weekId: BLACK_REBUILD[targetWeek] ? targetWeek : "Bk1",
    weekTitle: rb.module?.title || targetWeek,
    parts: ["P1", "P2", "P3"].map((pid, idx) => ({
      title: rb.essays?.[pid]?.title || rb.partLabels?.[pid] || `Part ${idx + 1}`,
      dayLabel: `Part ${idx + 1}`,
      rungs: (rb.rungs?.[pid] || []).map((r) => ({
        name: r.name || "",
        md: r.md || "",
      })),
    })),
  };
}

export function getRungEntry(beltId = "white", weekId = "W1", partIndex = 0, rungIndex = 0) {
  const wkData = getBeltWeekData(beltId, weekId);
  const part = wkData.parts?.[partIndex] || wkData.parts?.[0];
  const rung = part?.rungs?.[rungIndex] || part?.rungs?.[0];
  return {
    beltId: wkData.beltId,
    beltLabel: wkData.beltMeta.label,
    weekId: wkData.weekId,
    weekTitle: wkData.weekTitle,
    partIndex: part ? (wkData.parts.indexOf(part)) : 0,
    partTitle: part?.title || "",
    dayLabel: part?.dayLabel || "",
    rungIndex: rung ? (part.rungs.indexOf(rung)) : 0,
    rung: rung || null,
    totalRungsInPart: part?.rungs?.length || 0,
  };
}

export function getTotalRungsCount() {
  let total = 0;
  for (const belt of BELT_LIST) {
    for (const wkId of belt.weekIds) {
      const data = getBeltWeekData(belt.id, wkId);
      for (const p of data.parts) {
        total += p.rungs.length;
      }
    }
  }
  return total;
}
