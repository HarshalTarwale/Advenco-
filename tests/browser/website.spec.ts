import { test, expect, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
const routes: string[] = Object.keys(manifest.routes).filter(route => !route.startsWith("/_"));

async function loadImagesForScreenshot(page: Page) {
  await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach(image => { image.loading = "eager"; });
    await Promise.all(images.map(image => image.decode()));
  });
}

test.beforeEach(async ({ page }) => {
  // This review excludes email delivery. Never send an enquiry from browser checks.
  await page.route("**/api/quote", route => route.abort());
});

test("every page renders with correct links, loaded images and no horizontal overflow", async ({ page }, testInfo) => {
  const problems: string[] = [];
  const exceptions: string[] = [];
  page.on("pageerror", error => exceptions.push(error.message));
  let linkCount = 0;
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    if (response?.status() !== 200) { problems.push(`${route}: HTTP ${response?.status()}`); continue; }
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    const audit = await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach(image => { image.loading = "eager"; });
      await Promise.all(images.map(image => image.decode().catch(() => undefined)));
      const brokenImages = images.filter(image => !image.complete || image.naturalWidth === 0).map(image => image.currentSrc || image.src);
      const missingAlt = images.filter(image => !image.hasAttribute("alt")).map(image => image.src);
      const links = [...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map(a => a.getAttribute("href")!).filter(href => href && href !== "#");
      const internal = links.filter(href => new URL(href, location.href).origin === location.origin);
      const missingAnchors = internal.filter(href => {
        const url = new URL(href, location.href);
        return url.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "") && url.hash && !document.getElementById(decodeURIComponent(url.hash.slice(1)));
      });
      const invalidProtocols = links.filter(href => href.startsWith("tel:") && !/^tel:\+?[0-9]{10,15}$/.test(href) || href.startsWith("mailto:") && !/^mailto:[^\s@]+@[^\s@]+\.[^\s@?]+(?:\?.*)?$/.test(href));
      return { width: innerWidth, scroll: document.documentElement.scrollWidth, internal, missingAnchors, invalidProtocols, brokenImages, missingAlt, text: document.body.innerText };
    });
    if (audit.scroll > audit.width + 1) problems.push(`${route}: horizontal overflow ${audit.scroll}/${audit.width}`);
    for (const [name, values] of Object.entries({ missingAnchors: audit.missingAnchors, invalidProtocols: audit.invalidProtocols, brokenImages: audit.brokenImages, missingAlt: audit.missingAlt })) {
      if (values.length) problems.push(`${route}: ${name}: ${values.join(", ")}`);
    }
    if (/Halloween|Black Friday|Cheap and beautiful|Call Us Free|100% accurate fit|dwindling tree/i.test(audit.text)) problems.push(`${route}: stale wording`);
    for (const href of audit.internal) {
      const pathname = new URL(href, "http://127.0.0.1:3211" + route).pathname.replace(/\/$/, "") || "/";
      if (!routes.includes(pathname)) problems.push(`${route}: missing destination ${href}`);
    }
    linkCount += audit.internal.length;
    // Let Next's background prefetches finish before replacing the entire document.
    // Rapid full-document replacements otherwise cancel in-flight fetches in WebKit.
    await page.waitForLoadState("networkidle");
    if ((routes.indexOf(route) + 1) % 30 === 0) console.log(`${testInfo.project.name}: checked ${routes.indexOf(route) + 1}/${routes.length} pages`);
  }
  await testInfo.attach("page-audit", { body: JSON.stringify({ engine: testInfo.project.name, pages: routes.length, internalLinks: linkCount, problems, exceptions }, null, 2), contentType: "application/json" });
  expect(problems).toEqual([]);
  expect(exceptions).toEqual([]);
});

test("navigation works with a keyboard or touch, including Escape and focus restoration", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    const toggle = page.getByRole("button", { name: "Open menu", exact: true });
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeHidden();
    await toggle.click();
    const menu = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(menu).toBeVisible();
    const position = await page.evaluate(() => ({ menu: document.getElementById("mobile-menu")!.getBoundingClientRect().top, nav: document.querySelector('nav[aria-label="Main navigation"]')!.getBoundingClientRect().bottom }));
    expect(Math.abs(position.menu - position.nav)).toBeLessThanOrEqual(1);
    await expect(menu.getByRole("link", { name: "HOME", exact: true })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(menu.getByRole("link", { name: "Request a Quote", exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "HOME", exact: true })).toBeFocused();
    await menu.getByRole("button", { name: "Blinds", exact: true }).click();
    await menu.getByRole("button", { name: "Products", exact: true }).click();
    await menu.getByRole("link", { name: "Day and Night Blinds", exact: true }).click();
    await expect(page).toHaveURL(/\/day-and-night-blinds\/?$/);
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeHidden();
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu", exact: true })).toBeFocused();
    await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeHidden();
    expect(await page.evaluate(() => document.body.classList.contains("overflow-hidden"))).toBe(false);
  } else {
    const trigger = page.getByRole("button", { name: "Blinds", exact: true });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
  }
});

test("contact links and WhatsApp prepare the correct destinations without making contact", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    document.addEventListener("click", event => {
      const target = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (target && /^(tel:|mailto:)/.test(target.href)) {
        event.preventDefault();
        document.body.dataset.contactDestination = target.getAttribute("href")!;
      }
    }, true);
  });
  await page.locator('a[href="tel:08000541880"]').first().click();
  await expect(page.locator("body")).toHaveAttribute("data-contact-destination", "tel:08000541880");
  await page.locator('a[href="mailto:info@advencoblindsandshutters.co.uk"]').first().click();
  await expect(page.locator("body")).toHaveAttribute("data-contact-destination", "mailto:info@advencoblindsandshutters.co.uk");
  await page.getByRole("button", { name: "Chat with us on WhatsApp" }).click();
  await page.getByRole("textbox", { name: "Your WhatsApp message" }).fill("A quote for two windows, please.");
  await page.evaluate(() => { window.open = (url?: string | URL) => { document.body.dataset.whatsappDestination = String(url); return null; }; });
  await page.locator('form').filter({ has: page.getByRole("textbox", { name: "Your WhatsApp message" }) }).locator('button[type="submit"]').click();
  const destination = await page.locator("body").getAttribute("data-whatsapp-destination");
  expect(destination).toBe("https://wa.me/447478664889?text=A%20quote%20for%20two%20windows%2C%20please.");
});

test("gallery, review link and fitted roof-window example are present", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "See the styles in a room" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Read reviews on Google" })).toHaveAttribute("href", "https://www.google.com/maps?cid=11981934749858153923");
  await loadImagesForScreenshot(page);
  await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true });
  await page.goto("/roofline-window-blinds");
  await expect(page.locator('img[alt*="fitted blind"]')).toHaveAttribute("src", /roof-window-blind-example/);
  await expect(page.getByRole("link", { name: "CC BY 2.0", exact: true })).toBeVisible();
  await page.goto("/perfect-fit-blinds");
  await expect(page.getByRole("heading", { name: "Perfect Fit pleated blinds", exact: true })).toBeVisible();
  await expect(page.locator('img[src*="in-frame-pleated.svg"]')).toBeVisible();
  await loadImagesForScreenshot(page);
  await page.screenshot({ path: testInfo.outputPath("perfect-fit.png"), fullPage: true });
});
