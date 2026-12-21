// Next.js data loader & asset registry for the Phase 1 Unified Nine-Room Salon.
import worldBible from "../data/salon/world-bible.json";
import atriumRoom from "../data/salon/rooms/atrium.json";
import pd03SirenRoom from "../data/salon/rooms/pd03-siren.json";
import { extractSalonLoci, validateSalonBundle } from "./salonEngine";

export const SALON_WORLD_BIBLE = worldBible;

export const SALON_ROOMS = {
  atrium: atriumRoom,
  "pd03-siren": pd03SirenRoom,
};

export const SALON_ROOM_LIST = [atriumRoom, pd03SirenRoom];

export const SALON_LOCI = extractSalonLoci(SALON_ROOM_LIST);

export const SALON_BUNDLE_VALIDATION = validateSalonBundle(
  SALON_WORLD_BIBLE,
  SALON_ROOM_LIST
);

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
  plate: "/assets/salon/masks/mask_shatter_plate.png",
  shards: "/assets/salon/masks/shattered_mask_shards.png",
};

export function getSalonRoom(roomId) {
  return SALON_ROOMS[roomId] || atriumRoom;
}

export function getSalonGuest(guestId) {
  return (
    (SALON_WORLD_BIBLE.guests || []).find((g) => g.guestId === guestId) || null
  );
}
