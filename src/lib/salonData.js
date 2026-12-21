// Next.js data loader & asset registry for the Complete 14-Room Unified Salon (Phase 3).
import worldBible from "../data/salon/world-bible.json";
import adaptiveReturns from "../data/salon/adaptive-returns.json";
import atriumRoom from "../data/salon/rooms/atrium.json";
import pd03SirenRoom from "../data/salon/rooms/pd03-siren.json";
import pd04RakeRoom from "../data/salon/rooms/pd04-rake.json";
import pd05IdealLoverRoom from "../data/salon/rooms/pd05-ideal-lover.json";
import wing1HearthMixer from "../data/salon/rooms/wing1-hearth-mixer.json";
import pd06DandyRoom from "../data/salon/rooms/pd06-dandy.json";
import pd07CoquetteRoom from "../data/salon/rooms/pd07-coquette.json";
import pd08StarRoom from "../data/salon/rooms/pd08-star.json";
import wing2GalleryMixer from "../data/salon/rooms/wing2-gallery-mixer.json";
import pd09NaturalRoom from "../data/salon/rooms/pd09-natural.json";
import pd10CharmerRoom from "../data/salon/rooms/pd10-charmer.json";
import pd11CharismaticRoom from "../data/salon/rooms/pd11-charismatic.json";
import wing3CourtyardMixer from "../data/salon/rooms/wing3-courtyard-mixer.json";
import pd12GalaRoom from "../data/salon/rooms/pd12-gala.json";
import { extractSalonLoci } from "./salonEngine";

export const SALON_WORLD_BIBLE = worldBible;
export const SALON_ADAPTIVE_RETURNS = adaptiveReturns;

export const SALON_ROOMS = {
  atrium: atriumRoom,
  "pd03-siren": pd03SirenRoom,
  "pd04-rake": pd04RakeRoom,
  "pd05-ideal-lover": pd05IdealLoverRoom,
  "wing1-hearth-mixer": wing1HearthMixer,
  "pd06-dandy": pd06DandyRoom,
  "pd07-coquette": pd07CoquetteRoom,
  "pd08-star": pd08StarRoom,
  "wing2-gallery-mixer": wing2GalleryMixer,
  "pd09-natural": pd09NaturalRoom,
  "pd10-charmer": pd10CharmerRoom,
  "pd11-charismatic": pd11CharismaticRoom,
  "wing3-courtyard-mixer": wing3CourtyardMixer,
  "pd12-gala": pd12GalaRoom,
};

export const SALON_ROOM_LIST = [
  atriumRoom,
  pd03SirenRoom,
  pd04RakeRoom,
  pd05IdealLoverRoom,
  wing1HearthMixer,
  pd06DandyRoom,
  pd07CoquetteRoom,
  pd08StarRoom,
  wing2GalleryMixer,
  pd09NaturalRoom,
  pd10CharmerRoom,
  pd11CharismaticRoom,
  wing3CourtyardMixer,
  pd12GalaRoom,
];

export const SALON_WINGS = (worldBible?.salonArchitecture?.wings || []).map((w) => {
  const mixerId =
    w.wingId === "hearth"
      ? "wing1-hearth-mixer"
      : w.wingId === "gallery"
        ? "wing2-gallery-mixer"
        : "wing3-courtyard-mixer";
  return {
    ...w,
    mixerId,
    roomObjects: w.rooms.map((rid) => SALON_ROOMS[rid]).filter(Boolean),
    mixerObject: SALON_ROOMS[mixerId] || null,
  };
});

export const SALON_LOCI = extractSalonLoci(SALON_ROOM_LIST);

export function getRoomLoci(roomId) {
  return SALON_LOCI.filter((l) => l.roomId === roomId);
}

export function getAdaptiveReturnForLocus(locusId, ecdWeakGates = {}) {
  const visits = adaptiveReturns?.visits || [];
  if (!visits.length) return null;

  if (typeof locusId === "string" && locusId.length > 0) {
    const direct = visits.find(
      (v) =>
        (v.locusPrefix && locusId.startsWith(v.locusPrefix)) ||
        (v.secondaryLocusPrefix && locusId.startsWith(v.secondaryLocusPrefix))
    );
    if (direct) return direct;
  }

  // Fallback: match the highest-count weak gate in ecdWeakGates
  const entries = Object.entries(ecdWeakGates || {}).sort(
    (a, b) => (Number(b[1]) || 0) - (Number(a[1]) || 0)
  );
  for (const [gateKey, count] of entries) {
    if ((Number(count) || 0) <= 0) continue;
    const match = visits.find((v) => v.weakGateBias === gateKey);
    if (match) return match;
  }

  return visits[0];
}

export const MASK_IMAGE_MAP = {
  M00: "/assets/salon/masks/M00_unmasked.webp",
  M01: "/assets/salon/masks/M01_siren.webp",
  M02: "/assets/salon/masks/M02_rake.webp",
  M03: "/assets/salon/masks/M03_ideal_lover.webp",
  M04: "/assets/salon/masks/M04_dandy.webp",
  M05: "/assets/salon/masks/M05_natural.webp",
  M06: "/assets/salon/masks/M06_coquette.webp",
  M07: "/assets/salon/masks/M07_charmer.webp",
  M08: "/assets/salon/masks/M08_charismatic.webp",
  M09: "/assets/salon/masks/M09_star.webp",
};

export const MASK_SHATTER_ASSETS = {
  plate: "/assets/salon/fx/mask_shatter_plate.png",
  shards: "/assets/salon/fx/shattered_mask_shards.png",
};

export function getSalonRoom(roomId) {
  return SALON_ROOMS[roomId] || atriumRoom;
}

export function getSalonGuest(guestId) {
  return (
    (SALON_WORLD_BIBLE.guests || []).find((g) => g.guestId === guestId) || null
  );
}
