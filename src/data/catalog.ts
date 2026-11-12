import { definitions } from "./catalogDefinitions";
import { imagery } from "./imagery";
import type { CommercialBlindPageContent } from "./commercialBlindsPages";

interface ProductDefinition {
  name: string;
  intro: string;
  detail: string;
  image: string;
  side: string;
  cards: string[][];
  sections: string[][];
}

function imageFor(key: string) {
  const image = imagery[key as keyof typeof imagery];
  if (!image) throw new Error(`Missing catalogue image: ${key}`);
  return image;
}

export function productPage(slug: string): CommercialBlindPageContent {
  const definition: ProductDefinition | undefined = (definitions as Record<string, ProductDefinition>)[slug];
  if (!definition) throw new Error(`Missing product content: ${slug}`);
  const hero = imageFor(definition.image);
  const side = imageFor(definition.side);
  const isRoof = definition.image === "roof";
  const isCommercial = definition.image === "office";
  return {
    slug,
    metaTitle: `${definition.name} | Advenco Blinds & Shutters`,
    metaDescription: definition.intro,
    badgeLabel: "Advenco Blinds & Shutters",
    heroHeadingLines: [definition.name, ""],
    heroBody: [definition.intro],
    heroImage: hero.src,
    heroImageAlt: hero.alt,
    imageNotice: isRoof ? "Roof-window blind example. The compatible product and fitting system depend on your window manufacturer and model." : isCommercial ? "Venetian blinds in a workspace. We can discuss the materials and controls suitable for your project." : undefined,
    sideImage: side.src,
    sideImageAlt: side.alt,
    importanceLabel: "Choosing your blinds",
    importanceHeadingLines: ["What to consider", ""],
    importanceBody: [definition.detail],
    benefits: definition.cards.map(([title, body]) => ({ icon: "layers", title, body })),
    differentiators: [],
    extraSections: definition.sections.map(([heading, body, imageKey]) => ({
      heading, paragraphs: [body],
      ...(imageKey && imageFor(imageKey).src !== hero.src && imageFor(imageKey).src !== side.src ? { image: imageFor(imageKey).src, imageAlt: imageFor(imageKey).alt } : {}),
    })),
    bannerImage: hero.src,
    bannerImageAlt: hero.alt,
    closingHeading: "Talk to our team",
    closingBody: [],
  };
}

export function productPages(slugs: string[]): Record<string, CommercialBlindPageContent> {
  return Object.fromEntries(slugs.map(slug => [slug, productPage(slug)]));
}
