import { productPages } from "./catalog";

import type { CommercialBlindPageContent } from "./commercialBlindsPages";

export const veluxBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "roto-window-blinds",
  "skylight-window-blinds",
  "fakro-window-blinds",
  "dakstra-window-blinds",
  "roofline-window-blinds",
  "velux-blinds"
]);

export type VeluxBlindsSlug = keyof typeof veluxBlindsPages;
