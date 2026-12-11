export interface ShuttersTextSection {
  label?: string;
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ShuttersImageSection {
  heading: string;
  body: string;
  image: string;
  imageAlt: string;
  /** true = image on left, false = image on right — matches source page order */
  imageLeft: boolean;
}

export interface ShuttersPageContent {
  badgeLabel: string;
  heroHeading: string;
  heroSubheading: string;
  heroBody: string;
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;
  /** Text-only sections, in source page order: first 3 come before the
   *  image sections, the last 1 ("Full Window Control") comes after. */
  textSections: ShuttersTextSection[];
  /** Alternating image/text sections, in exact source page order. */
  imageSections: ShuttersImageSection[];
  closingHeading: string;
  closingBody: string;
}


export const shuttersContent: ShuttersPageContent = {
  "badgeLabel": "Advenco Blinds & Shutters",
  "heroHeading": "Plantation Shutters",
  "heroSubheading": "for Your Home",
  "heroBody": "Adjustable louvres let you change the light and privacy while giving your windows a classic finish. Ask our team which materials and panel layouts suit your room.",
  "heroImage": "/images/products/perfectfitshutter3.webp",
  "heroImageAlt": "White framed shutters at a kitchen window and glazed doors",
  "metaTitle": "Plantation Shutters | Advenco Blinds & Shutters",
  "metaDescription": "Explore plantation shutters for your home. Discuss materials, panel layouts, light control and fitting with Advenco.",
  "textSections": [
    {
      "heading": "Light, privacy and everyday use",
      "body": "Tilt the louvres to change the angle of daylight or open the panels where the fitting allows. Light can enter around the louvres and panel edges, so some daylight may remain when the shutters are closed."
    },
    {
      "heading": "Choosing a shutter layout",
      "body": "Full-height shutters cover the window; café-style shutters cover the lower section; tier-on-tier designs have separate upper and lower panels. These are different layouts, so ask which are available and suitable for your windows before choosing."
    },
    {
      "heading": "Materials and room suitability",
      "body": "Ask about the material and care instructions for your chosen range. Moisture resistance varies, and the complete shutter system needs checking for bathrooms or areas exposed to splashes."
    }
  ],
  "imageSections": [
    {
      "heading": "Framed shutters for windows and doors",
      "body": "The photographs show individual framed shutters fitted close to the glass. This system needs compatible windows or doors and enough clearance for handles and opening mechanisms.",
      "image": "/images/products/perfectfitshutter1.webp",
      "imageAlt": "White framed shutters fitted to glazed doors",
      "imageLeft": true
    },
    {
      "heading": "Adjustable louvres",
      "body": "Change the louvre angle to balance daylight with screening. Check the view from outside as well as inside, especially when room lights are on.",
      "image": "/images/products/perfectfitshutter5.webp",
      "imageAlt": "White framed shutter slats beside an open glazed door",
      "imageLeft": false
    }
  ],
  "closingHeading": "Planning your shutters",
  "closingBody": "Send photographs and approximate dimensions with your enquiry. Our team can discuss suitable materials, panel layouts and measuring and fitting arrangements."
};
