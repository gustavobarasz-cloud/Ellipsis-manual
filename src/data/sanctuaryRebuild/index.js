// Sanctuary reader stages, keyed by the layer id used in the web address (/sanctuary/L1).
import S1 from "./S1";
import S2 from "./S2";
import S3 from "./S3";
import S4 from "./S4";

export const SANCTUARY_STAGES = [
  { id: "L1", key: "S1", n: 1, data: S1 },
  { id: "L2", key: "S2", n: 2, data: S2 },
  { id: "L3", key: "S3", n: 3, data: S3 },
  { id: "L4", key: "S4", n: 4, data: S4 },
];

export const SANCTUARY_PART_IDS = ["P1", "P2", "P3", "P4"];

export function getSanctuaryStage(layerId) {
  const id = String(layerId || "").toUpperCase();
  return SANCTUARY_STAGES.find((s) => s.id === id) || null;
}
