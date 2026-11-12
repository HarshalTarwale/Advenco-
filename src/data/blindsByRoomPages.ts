import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const blindsByRoomPages: Record<string, CommercialBlindPageContent> = productPages([
  "bathroom-window-blinds",
  "bedroom-window-blinds",
  "kitchen-window-blinds",
  "dining-room-window-blinds",
  "living-room-blinds",
  "office-window-blinds"
]);

export type BlindsByRoomSlug = keyof typeof blindsByRoomPages;
