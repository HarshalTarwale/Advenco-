export interface LegalSection {
  heading?: string;
  paragraphs: string[];
}

export interface LegalPageContent {
  badgeLabel: string;
  heading: string;
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: LegalSection[];
}


export const privacyPolicy: LegalPageContent = {
  "badgeLabel": "Legal",
  "heading": "Privacy Policy",
  "heroImage": "/images/products/perfectfitshutter3.webp",
  "heroImageAlt": "White framed shutters at a kitchen window and glazed doors",
  "metaTitle": "Privacy Policy | Advenco Blinds and Shutters",
  "metaDescription": "Advenco Blinds and Shutters privacy policy — how we collect, use, and protect your personally identifiable information.",
  "intro": "This page explains how information submitted through the Advenco website is used to respond to enquiries. You can contact us at info@advencoblindsandshutters.co.uk with questions about your information.",
  "sections": [
    {
      "heading": "Information you provide",
      "paragraphs": [
        "The quote form asks for your name, email address, postcode and message. A phone number is optional. We also receive the information you choose to include when contacting us by phone or email. Please include only the details needed for your enquiry."
      ]
    },
    {
      "heading": "How enquiry details are used",
      "paragraphs": [
        "We use your details to respond to questions, check service availability and discuss a quote or appointment. Submitting an enquiry does not sign you up to a marketing mailing list."
      ]
    },
    {
      "heading": "Website and email services",
      "paragraphs": [
        "Service providers help host this website and deliver enquiry emails. They process the details needed to provide those services. If you choose the email option, your own email app opens and you review and send the message yourself."
      ]
    },
    {
      "heading": "Your browser and external links",
      "paragraphs": [
        "The enquiry form does not save your entered details to browser storage. Links to social networks, maps or WhatsApp take you to services with their own privacy information."
      ]
    },
    {
      "heading": "Questions about your information",
      "paragraphs": [
        "Contact info@advencoblindsandshutters.co.uk to ask about information held in connection with your enquiry, request a correction, or discuss deletion and retention. We may need to check your identity to handle a request.",
        "Advenco Blinds and Shutters, 57 Queen Street, Morley, Leeds LS27 8EB. Telephone: 0800 054 1880."
      ]
    }
  ]
};

export const termsAndConditions: LegalPageContent = {
  "badgeLabel": "Legal",
  "heading": "Terms and Conditions",
  "heroImage": "/images/stock/photo-1728532966669-cde5cd5886a6.jpg",
  "heroImageAlt": "Warm wooden shutter slats beside a green plant",
  "metaTitle": "Terms & Conditions | Advenco Blinds and Shutters",
  "metaDescription": "Advenco Blinds and Shutters terms and conditions — website usage, disclaimer, applicable law, copyright, and linking policy.",
  "intro": "Please read this information when using the Advenco website. For a purchase, ask for the specific written quotation and terms that apply to your order.",
  "sections": [
    {
      "heading": "Product information",
      "paragraphs": [
        "Website descriptions explain the general types of blinds and shutters. Materials, colours, controls and fitting systems vary by range. Confirm the specification for your particular windows before ordering. Photographs are examples unless stated otherwise."
      ]
    },
    {
      "heading": "Quotes, measuring and fitting",
      "paragraphs": [
        "An enquiry does not place an order or confirm an appointment. The quoted products, price, fitting arrangements, expected timescale and any applicable guarantee should be confirmed with our team before you proceed."
      ]
    },
    {
      "heading": "Photographs and website content",
      "paragraphs": [
        "Website text, photographs and logos may be owned by Advenco or their respective rights holders. Contact us before reproducing content or using the Advenco logo."
      ]
    },
    {
      "heading": "External services",
      "paragraphs": [
        "Links to other websites and services are provided for convenience. Their content, availability and terms are controlled by their operators."
      ]
    },
    {
      "heading": "Contact Advenco",
      "paragraphs": [
        "For questions about products, quotes or these website terms, email info@advencoblindsandshutters.co.uk or call 0800 054 1880."
      ]
    }
  ]
};
