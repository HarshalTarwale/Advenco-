import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const productBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "roller-blinds",
  "roman-blinds",
  "wooden-window-blinds",
  "pleated-blinds",
  "perfect-fit-blinds",
  "vertical-blinds",
  "day-and-night-blinds",
  "aluminium-venetian-blinds"
]);

export type ProductBlindsSlug = keyof typeof productBlindsPages;
