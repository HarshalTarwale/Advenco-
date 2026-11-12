# Website content review

Implemented from the five-page Advenco website changes brief. Existing routes remain intact; dedicated Day and Night and Aluminium Venetian pages now support the clearer product list.

## Content and images

- Replaced homepage repetition with a product range, one reason-to-choose section, one process and a contact form.
- Rewrote all 40 catalogue pages, Shutters, About, Contact, both showrooms, 107 area pages and 17 articles in UK English.
- Removed seasonal campaign components, fabricated testimonials, unsupported catalogue counts, and unverified offers/manufacturing guarantees.
- Visually reviewed 140 non-campaign image assets in contact sheets. Central image mappings and descriptions live in `src/data/imagery.ts`. Existing product photographs are preferred to unrelated stock images.
- Roof-window pages now use a licensed photograph of a fitted blind, with visible source and licence credits. Office and commercial pages show Venetian blinds beside a workspace desk. These are representative examples and are not labelled as Advenco installations. See [image sources](image-sources.md).
- In-frame pleated, honeycomb, roller and day-and-night styles now have separate, clearly labelled fitting illustrations. These replace a misidentified Venetian-slat photo and prevent one Venetian photo from representing every in-frame style. Illustrations explain frame position and handle clearance without claiming supplier-specific dimensions or brackets.
- The homepage includes a gallery using existing product photographs and a direct link to the identified Advenco Leeds Google profile for genuine customer feedback. No review text, reviewer name, star rating or changing review count is invented or copied.
- Screen-blind copy describes the visible light-filtering fabric rather than promising an integrated insect-screen system. Confirm the actual supplied screen product with the business.
- Existing photographs are not labelled as customer installations or testimonials. Confirm usage rights before adding new customer photos or identifying existing photos as Advenco work.
- Unknown offers, lead times, fabric counts, origins, certifications and warranties are omitted. Add them only after the business supplies the applicable product information.
- Area-directory entries without a dedicated town page lead to Contact; Morley and Maidenhead lead to their showroom pages. Incorrect links to unrelated towns are removed.

## Enquiry delivery

The old simulated submission was replaced with `/api/quote`. It validates and bounds submitted fields, rejects cross-origin submissions, uses a honeypot and a per-instance email rate limit, and sends plain-text email through the [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email). A stable idempotency key avoids duplicate sends when an unchanged enquiry is retried.

Set the server-only `RESEND_API_KEY` in `.env.local` or the deployment environment. `QUOTE_FROM_EMAIL` and `QUOTE_TO_EMAIL` are optional overrides: the defaults send from `Advenco Website <website@advencoblindsandshutters.co.uk>` to the existing Advenco business inbox. Verify the sending domain in Resend first. See [Resend setup](resend-setup.md). No account is created and no credentials are included in source.

Without credentials, the API returns an error rather than pretending to send. The form retains entered details and offers a prefilled email link. The visitor must review and send that email from their own email app. Provider acceptance is the only path to the website success message; inbox delivery still needs a real deployment check.

Before launch, configure the service, check sender verification, send an authorised test enquiry, verify receipt and reply routing, and confirm the business destination. Apply hosting-level abuse protection when deploying across multiple server instances. The in-memory limit is not distributed storage.

## Outstanding factual inputs

No additional approved customer photographs, review exports or supplier catalogue were supplied when requested. Existing supplied images, licensed examples and labelled illustrations cover the available visual material. They do not establish that Advenco completed a particular installation or that customer photo permissions have been obtained.

The public Advenco pages support the advertised blind/shutter categories, but the screen-blind page and blog describe different systems. The revised copy describes the visible woven light-filtering fabric and makes no insect-screen or energy-saving promise. Product-specific manufacturing origins, fabric counts, waterproof ratings, guarantees and smart-system compatibility remain omitted without supplier evidence. The business can add confirmed details later.

Existing showroom addresses and phone numbers are retained; the inconsistent Morley email was corrected to the site-wide address. Visitors are asked to confirm opening hours before travelling rather than relying on an unverified timetable.

The privacy wording describes the implemented enquiry flow. The business should confirm its actual retention and service-provider arrangements before publication; this change does not certify legal compliance.

## Browser and link verification

The repeatable Playwright suite covers all generated public routes in desktop Chrome and an iPhone-sized WebKit browser, plus keyboard/touch navigation, image loading, internal destinations, fragment targets, horizontal overflow, contact-link click destinations, the gallery and image credits. It blocks quote submissions and captures WhatsApp destinations without contacting anyone. See [browser checks](browser-checks.md) for commands and the distinction between emulation and physical-device testing.

Mobile navigation now positions below the actual header, makes the closed drawer inert, supports Escape, traps keyboard focus while open and returns focus when closed. Mobile form and WhatsApp input text use a 16px size to avoid focus zoom on iPhones. Inaccurate menu-widget roles were replaced with native navigation/disclosure semantics.

Public Facebook and Instagram URLs resolve to Advenco profiles; the Google Maps profile, Wikimedia source and Creative Commons licence links returned HTTP 200 during the check. Unsplash's website was accessible through web search but returned HTTP 401 to the automated HTTP client; its canonical source/licence links are retained rather than treating that access restriction as a broken image.

Physical iPhone/Safari, operating-system dialler/email-app handoffs, and checks of a deployed version require the actual device/application and deployment. The local browser checks validate click destinations without starting calls, sending messages or claiming those external actions occurred. No live deployment was performed. Resend implementation and credentials were left unchanged in this completion pass.
