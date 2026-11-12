import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const verticalBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "waterproof-vertical-blinds",
  "dimout-vertical-blinds",
  "bifold-door-vertical-blinds",
  "blackout-vertical-blinds",
  "conservatory-vertical-blinds"
]);

export type VerticalBlindsSlug = keyof typeof verticalBlindsPages;
