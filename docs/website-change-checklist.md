# PDF implementation checklist

Reviewed against `Advenco_Website_Changes_Natural_Version.pdf`, excluding further Resend implementation as requested.

| PDF section | Local implementation |
| --- | --- |
| 1. Homepage wording | Natural UK English, clear product names, the requested company heading and phone wording; keyword repetition and cheap/sales-heavy phrasing removed. |
| 2. Expired offers | Seasonal campaign components removed. No unverified free-fitting, price-match or other offer claims replace them. |
| 3. Product names/descriptions | Separate descriptions for the advertised blind types and rooms; clear light/privacy, material and frame-compatibility guidance. Dedicated Day and Night and Aluminium Venetian pages support the product list. |
| 4. Individual pages | Simplified headings; unsupported counts/origins/guarantees removed; vertical controls explained; shutter styles distinguished; bathroom suitability qualified; office copy focused on workspaces; roof-window model checks explained; Perfect Fit styles separated. |
| 5. Images | Fitted roof-blind and workspace examples replace unshaded/empty settings. Incorrect pleated imagery replaced with labelled fitting illustrations. Existing product photos appear in a homepage gallery. Cropping preserves proportions, descriptions match visible subjects, and new licensed media has source credits. |
| 6. Repetition | One homepage company-choice section and one process; clearer product cards and contact section. Customer feedback links to the identified Google business profile instead of fabricated testimonials. |
| 7. Suggested homepage | The requested introduction theme and View Our Blinds / Request a Quote actions are implemented. |
| 8. Pre-launch checks | Build, type checking, lint and automated page/interaction checks are provided. The public route audit runs in desktop Chrome and iPhone-sized WebKit; loaded images, internal links, anchors, contact destinations and horizontal overflow are checked. |

## Material and verification boundaries

- The user confirmed no additional approved photo/review/catalogue links were available. The implementation uses existing supplied photographs, a licensed representative roof-blind photograph, clearly marked fitting illustrations and a direct review link. It does not invent customer quotations, claim an example as a named Advenco job or assert customer-photo permission.
- Conflicting public descriptions of blind screens were narrowed to the visible woven light-filtering product; insect protection, guaranteed privacy and energy savings are not advertised without supporting specifications. Current stock, exact supplier systems and business offers require business evidence before being added.
- This is a local implementation. Publication and a final check of that deployed build require deployment access. WebKit emulation does not replace physical-iPhone/Safari checks or verification of a device's configured telephone/email applications.
- Resend code, environment configuration and credentials were left unchanged during this pass. The browser suite prevents quote transmission and intercepts contact actions.

See [the implementation review](website-content-review.md), [image sources](image-sources.md) and [browser checks](browser-checks.md) for evidence and repeatable validation.
