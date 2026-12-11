import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const motorizedBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "day-and-night-motorised-blinds",
  "roman-motorised-blinds",
  "roller-motorised-blinds"
]);

export type MotorizedBlindsSlug = keyof typeof motorizedBlindsPages;
