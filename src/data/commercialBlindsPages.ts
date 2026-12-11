import { productPages } from "./catalog";

export type CardIcon =
  | "sun"
  | "eye"
  | "leaf"
  | "shield"
  | "wrench"
  | "clock"
  | "users"
  | "book"
  | "sparkles"
  | "layers"
  | "award"
  | "shield-check"
  | "pound";

export interface BenefitCard {
  icon: CardIcon;
  title: string;
  body: string;
}

export interface DifferentiatorCard {
  icon: CardIcon;
  title: string;
  body: string;
}

export interface ExtraSection {
  heading: string;
  /** Optional small sub-heading rendered above `heading`, e.g. a running section label */
  paragraphs: string[];
  image?: string;
  imageAlt?: string;
  /** Optional bullet list rendered after the paragraphs (plain strings or "Label: rest of text") */
  bullets?: string[];
}

export interface CommercialBlindPageContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  badgeLabel: string;
  heroHeadingLines: [string, string]; // second line rendered in italic teal
  /** Full hero intro copy — one or more paragraphs, rendered in order */
  heroBody: string[];
  heroImage: string;
  heroImageAlt: string;
  imageNotice?: string;
  sideImage: string;
  sideImageAlt: string;
  importanceLabel: string;
  importanceHeadingLines: [string, string];
  /** Full "why it matters" intro copy — one or more paragraphs, rendered in order */
  importanceBody: string[];
  benefits: BenefitCard[];
  differentiators: DifferentiatorCard[];
  /** Additional sections from the source page that don't fit the benefit/differentiator grids
   *  (product breakdowns, "how to choose" guidance, case studies, etc.) — rendered in order
   *  between the differentiators grid and the banner image. */
  extraSections?: ExtraSection[];
  bannerImage: string;
  bannerImageAlt: string;
  /** Optional real inline image from the source page, rendered above the closing statement. */
  closingImage?: string;
  closingImageAlt?: string;
  closingHeading: string;
  /** Full closing copy — one or more paragraphs, rendered in order */
  closingBody: string[];
}


export const commercialBlindsPages: Record<string, CommercialBlindPageContent> = productPages([
  "blinds-for-hospitals",
  "blinds-for-commercial-buildings",
  "blinds-for-school",
  "window-blinds-for-hotels",
  "window-blinds-for-colleges"
]);

export type CommercialBlindsSlug = keyof typeof commercialBlindsPages;
