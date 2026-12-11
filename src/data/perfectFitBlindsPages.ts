import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const perfectFitBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "perfect-fit-honeycomb",
  "perfect-fit-day-and-night-blinds",
  "perfect-fit-venetian-blinds",
  "pleated-perfect-fit-blinds",
  "perfect-fit-roller-blinds",
  "wooden-venetian-perfect-fit-blinds"
]);

export type PerfectFitBlindsSlug = keyof typeof perfectFitBlindsPages;
