export interface ImageCredit {
  author: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
}

export const imageCredits: Record<string, ImageCredit> = {
  "/images/products/roof-window-blind-example.jpg": {
    author: "Robert Brook",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Velux.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  "/images/stock/photo-1609423433459-a65b330ef5da.jpg": {
    author: "Mike Cox",
    sourceUrl: "https://unsplash.com/photos/JXZ3bA_qLM4",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
};
