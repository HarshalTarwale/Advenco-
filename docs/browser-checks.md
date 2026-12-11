# Browser checks

## Run

Install project dependencies and the WebKit test browser, with Google Chrome available on the machine:

```sh
npm install
npx playwright install webkit
npm run build
npm run test:browser
```

The default test configuration starts the production build on port 3211 and stops it afterwards. Tests cover desktop Chrome and Playwright WebKit with the iPhone 13 viewport/touch settings. Reports are written to the ignored `playwright-report/` and `test-results/` directories.

For an already-running server, set `PLAYWRIGHT_BASE_URL` to its origin. The runner will use that server without starting or stopping it. This is useful in environments that manage child-process lifetimes externally. For example, in PowerShell:

```powershell
# Run the production server in another terminal:
npm run start -- --port 3211

$env:PLAYWRIGHT_BASE_URL = 'http://127.0.0.1:3211'
npm run test:browser
```

The page audit derives routes from the local production manifest, so build first. A deployed server should use the same build and route set before running these checks against it.

## Covered

- Every generated public route: HTTP response, a single main heading, loaded images and alternative-text attributes, internal page destinations, fragment targets, stale campaign phrases and horizontal overflow.
- Desktop disclosure menus, Escape, focus restoration, mobile drawer positioning, closed-drawer focus exclusion, focus trapping and product navigation.
- Phone/email link clicks and WhatsApp's prepared destination. External actions are intercepted: tests do not dial, open a real email client, send a WhatsApp message or submit a quote.
- Product gallery, direct customer-review link, fitted roof-blind example, image credit and the separate pleated fitting illustration.
- Full-page screenshots of the homepage and Perfect Fit page in both browser configurations.

The crawl allows background prefetch requests to finish before replacing a whole document, preventing navigation cancellation from being mistaken for an application error in WebKit.

## Limits

Playwright WebKit on Windows is an engine and device-emulation check; it is not Apple Safari running on a physical iPhone. An actual phone is still needed to verify device-specific behaviour and configured dialler/email applications. Likewise, local checks do not publish or verify an undeployed change on the live domain.

Public social pages and review sites can impose login, consent or automated-access restrictions. Verify their business identity and canonical destination; do not classify an authentication response as proof that a link is dead or copy gated customer content into the website.

Resend delivery is outside this browser suite. Quote requests are blocked before transmission.
