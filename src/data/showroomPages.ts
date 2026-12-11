export interface ShowroomSubsection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ShowroomPageContent {
  badgeLabel: string;
  heroHeading: string;
  heroSubheading: string;
  heroBody: string;
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;

  intro: string;

  whyChooseHeading: string;
  whyChooseIntro?: string;
  whyChoosePoints: { title: string; body: string }[];

  /** e.g. "What to Expect in Our Showroom" / product-range subsections */
  collectionHeading: string;
  collectionIntro?: string;
  collectionSections: ShowroomSubsection[];

  /** e.g. "Why Visit Our Showroom" / closing subsections */
  visitHeading: string;
  visitIntro?: string;
  visitSections: ShowroomSubsection[];

  /** Optional free-standing closing paragraphs (Maidenhead has these; Morley doesn't) */
  closingParagraphs?: string[];

  /** Mid-page showcase image, placed after the "Why Choose" section — matches
   *  the real image position on the source WordPress page. */
  midImage: string;
  midImageAlt: string;

  /** Second showcase image, placed before the closing/"Why Visit" section —
   *  matches the real image position on the source WordPress page. */
  secondImage: string;
  secondImageAlt: string;

  /** "How to Find Us" address block */
  findUsHeading: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
}


export const morleyShowroom: ShowroomPageContent = {
  "badgeLabel": "Morley Showroom",
  "heroHeading": "Visit Advenco",
  "heroSubheading": "in Morley, Leeds",
  "heroBody": "Compare blinds and shutters, look at materials and talk through the options for your windows. Contact us before travelling to confirm opening hours and the displays available.",
  "heroImage": "/images/products/perfectfitshutter3.webp",
  "heroImageAlt": "White framed shutters at a kitchen window and glazed doors",
  "metaTitle": "Morley, Leeds Showroom | Advenco Blinds & Shutters",
  "metaDescription": "Contact the Advenco showroom in Morley, Leeds for blinds and shutters advice, product samples and appointment availability.",
  "intro": "Bring photographs of your windows and approximate measurements if you have them. These help us discuss possible styles; final measurements still need checking before an order.",
  "whyChooseHeading": "Make the most of your visit",
  "whyChooseIntro": "A few details about your room will help us give useful advice.",
  "whyChoosePoints": [
    {
      "title": "Compare materials",
      "body": "Look at fabric textures, slat finishes and colours alongside your own room samples."
    },
    {
      "title": "Discuss the fitting",
      "body": "Ask about window handles, recess space and the compatibility of any in-frame system."
    },
    {
      "title": "Understand your quote",
      "body": "Confirm the products, controls, fitting arrangements and any applicable guarantee before ordering."
    }
  ],
  "collectionHeading": "Explore the range",
  "collectionSections": [
    {
      "heading": "Fabric blinds",
      "body": "Compare roller, Roman and pleated styles and discuss light-filtering or blackout options."
    },
    {
      "heading": "Slatted blinds and shutters",
      "body": "Compare adjustable slats and shutter louvres, including the finishes suitable for your room."
    }
  ],
  "visitHeading": "Plan your visit",
  "visitSections": [
    {
      "heading": "What to bring",
      "body": "Photographs, approximate measurements, your postcode and any roof-window model codes will help us understand the project."
    }
  ],
  "midImage": "/images/products/woodvenetianblinds4.webp",
  "midImageAlt": "White Venetian blinds with dark decorative tapes at a kitchen window",
  "secondImage": "/images/products/dayandnight3.webp",
  "secondImageAlt": "Day and night blind with alternating fabric bands at a dining-room window",
  "findUsHeading": "How to Find Us",
  "address": "57 Queen Street, Morley, Leeds, England, LS27 8EB",
  "hours": "Please contact us to confirm opening hours before visiting.",
  "phone": "0113 873 0738",
  "email": "info@advencoblindsandshutters.co.uk",
  "collectionIntro": "Ask which samples and displays are currently available.",
  "visitIntro": "Contact our team to arrange a visit and confirm the opening hours.",
  "closingParagraphs": []
};

export const maidenheadShowroom: ShowroomPageContent = {
  "badgeLabel": "Maidenhead Showroom",
  "heroHeading": "Visit Advenco",
  "heroSubheading": "in Maidenhead",
  "heroBody": "Compare blinds and shutters, look at materials and talk through the options for your windows. Contact us before travelling to confirm opening hours and the displays available.",
  "heroImage": "/images/products/perfectfitshutter3.webp",
  "heroImageAlt": "White framed shutters at a kitchen window and glazed doors",
  "metaTitle": "Maidenhead Showroom | Advenco Blinds & Shutters",
  "metaDescription": "Contact the Advenco showroom in Maidenhead for blinds and shutters advice, product samples and appointment availability.",
  "intro": "Bring photographs of your windows and approximate measurements if you have them. These help us discuss possible styles; final measurements still need checking before an order.",
  "whyChooseHeading": "Make the most of your visit",
  "whyChooseIntro": "A few details about your room will help us give useful advice.",
  "whyChoosePoints": [
    {
      "title": "Compare materials",
      "body": "Look at fabric textures, slat finishes and colours alongside your own room samples."
    },
    {
      "title": "Discuss the fitting",
      "body": "Ask about window handles, recess space and the compatibility of any in-frame system."
    },
    {
      "title": "Understand your quote",
      "body": "Confirm the products, controls, fitting arrangements and any applicable guarantee before ordering."
    }
  ],
  "collectionHeading": "Explore the range",
  "collectionIntro": "Ask which samples and displays are currently available.",
  "collectionSections": [
    {
      "heading": "Fabric blinds",
      "body": "Compare roller, Roman and pleated styles and discuss light-filtering or blackout options."
    },
    {
      "heading": "Slatted blinds and shutters",
      "body": "Compare adjustable slats and shutter louvres, including the finishes suitable for your room."
    }
  ],
  "visitHeading": "Plan your visit",
  "visitSections": [
    {
      "heading": "What to bring",
      "body": "Photographs, approximate measurements, your postcode and any roof-window model codes will help us understand the project."
    }
  ],
  "closingParagraphs": [],
  "midImage": "/images/products/woodvenetianblinds4.webp",
  "midImageAlt": "White Venetian blinds with dark decorative tapes at a kitchen window",
  "secondImage": "/images/products/dayandnight3.webp",
  "secondImageAlt": "Day and night blind with alternating fabric bands at a dining-room window",
  "findUsHeading": "Visit Our Maidenhead Showroom",
  "address": "28 Kings Street, Maidenhead SL6 1EF",
  "hours": "Please contact us to confirm opening hours before visiting.",
  "phone": "0800 054 1880",
  "email": "info@advencoblindsandshutters.co.uk",
  "visitIntro": "Contact our team to arrange a visit and confirm the opening hours."
};
