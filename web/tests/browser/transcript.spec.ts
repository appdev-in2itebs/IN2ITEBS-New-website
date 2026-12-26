import { test, expect } from "@playwright/test";
import { newAxeViolations } from "./a11y";
test("homepage implements the transcript visibly", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Change with confidence\.\s*Run without compromise\./,
  );
  // The homepage header clears the hero until the first scroll (2026-09-16), and the address moved
  // out of it — the mobile drawer still carries info@in2itebs.com.
  await expect(page.locator("header")).toHaveAttribute("data-at-top", "true");
  await page.mouse.wheel(0, 500);
  await expect(page.locator("header")).toHaveAttribute("data-at-top", "false");
  await expect(page.locator("header").getByRole("link", { name: "Talk to us" })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "info@in2itebs.com" })).toHaveCount(0);
  // The service slides live inside the hero carousel (2026-09-15 15:28). Under reduced motion it
  // holds the brand slide, so the service copy is in the document but hidden, with no controls.
  const hero = page.locator("section[data-brand-hero]");
  await expect(hero.locator('[data-hero-slide="1"] h2')).toHaveText("Transform your enterprise with SAP.");
  await expect(hero.locator('[data-hero-slide="2"] h2')).toHaveText("Applications built around your business.");
  await expect(hero.locator('[data-hero-slide="2"] a[href="/services/application-engineering/"]')).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Next service|Previous service/ })).toHaveCount(0);
  // The platform-practice nav went off the homepage with the services directory (2026-09-17). The
  // practices are reached from the Services mega-menu now, which the mega-menu tests below cover.
  await expect(page.getByRole("navigation", { name: "Platform practices" })).toHaveCount(0);
  for (const name of [
    "SAP",
    "Microsoft",
    "Oracle",
    "Salesforce",
    "Workday",
    "IBM",
    "HP",
    "OpenText",
    "Newgen",
    "SAP Concur",
    "Qualtrics",
  ])
    await expect(page.locator("#partners").getByText(name, { exact: true })).toBeVisible();
  // The quick-contact button was replaced by the floating scroll-down cue (2026-09-21): a press
  // carries the page to the next block and parks it right under the header.
  await page.evaluate(() => scrollTo(0, 0));
  const before = await page.evaluate(() => window.scrollY);
  await page.getByRole("button", { name: "Scroll down", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 200);
});
for (const route of ["/what-we-do/", "/contact/"])
  test(`transcript mega-menu ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    await page.locator("header").getByRole("link", { name: "Services", exact: true }).hover();
    const box = await page.locator("#desktop-nav-0").boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(1280);
    // The menu is grouped by the three practices (content/nav.ts, servicesMenuPractices).
    for (const name of ["Advisory", "SAP", "Salesforce"])
      await expect(page.locator("#desktop-nav-0").getByRole("link", { name, exact: true })).toBeVisible();
    expect(await newAxeViolations(page)).toEqual([]);
  });
for (const width of [320, 375, 1440])
  test(`transcript homepage at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.mouse.wheel(0, 500);
    await expect(page.locator("header")).toHaveAttribute("data-at-top", "false");
    await expect(page.locator("header").getByRole("link", { name: "Talk to us" })).toBeVisible();
    await page.screenshot({ path: `test-results/transcript-home-${width}.png` });
  });
test("the hero carousel mounts only the clip on screen and prefetches the next", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  // Five slides, each with a Firefly motion clip (components/sections/hero-videos.tsx). Only the
  // clip on screen is in the page, so five videos are never decoding at once; the next slide's
  // clip is fetched ahead as a prefetch hint rather than mounted.
  const hero = page.locator("section[data-brand-hero]");
  await expect(hero.locator("img[srcset]")).toHaveCount(0);
  await expect(hero.locator("video")).toHaveCount(1);
  await expect(page.locator('link[rel="prefetch"][href="/video/hero/sap-1920.webm"]')).toHaveCount(1);
  await expect(hero.locator('[data-hero-slide][data-active="true"]')).toHaveAttribute("data-hero-slide", "1", {
    timeout: 7000,
  });
  // During the cross-fade the leaving clip may still be mounted, but never more than the two.
  expect(await hero.locator("video").count()).toBeLessThanOrEqual(2);
  await expect(page.locator('link[rel="prefetch"][href="/video/hero/applications-1920.webm"]')).toHaveCount(1);
  await expect(page.locator('link[rel="prefetch"][href="/video/hero/sap-1920.webm"]')).toHaveCount(0);
});

test("desktop navigation uses unified hover and focus disclosures", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  // The homepage header clears the hero until the first scroll (2026-09-16), so bring it in first.
  await page.mouse.wheel(0, 600);
  await expect(page.locator("header")).toHaveAttribute("data-at-top", "false");
  const header = page.locator("header");
  // Services is the mega-menu's own hub page — the existing site's Services menu laid out as a
  // page. /what-we-do/ is the separate three-engagement-tiers page and is not what this trigger
  // points at.
  const services = header.getByRole("link", { name: "Services", exact: true });
  await expect(services).toHaveAttribute("href", "/services/");
  await expect(header.getByRole("button", { name: /Services navigation/ })).toHaveCount(0);
  await services.hover();
  await expect(page.locator("#desktop-nav-0")).toBeVisible();

  // Services 0, Industries 1, Our work 2, Insights 3, About 4, Careers 5, then the "Plan your next change" button.
  // Services 0, Industries 1, Client work 2, Insights 3, About 4, Careers 5, Contact 6.
  const about = header.getByRole("link", { name: "About", exact: true });
  await expect(about).toHaveAttribute("aria-controls", "desktop-nav-4");
  await about.hover();
  const aboutMenu = page.locator("#desktop-nav-4");
  await expect(aboutMenu).toBeVisible();
  for (const name of ["Who we are", "Leadership", "Credentials", "Partnerships", "Where we operate"])
    await expect(aboutMenu.getByRole("link", { name, exact: true })).toBeVisible();
  // Insights and Careers are their own triggers, never repeated inside About.
  await expect(aboutMenu.getByRole("link", { name: "Insights" })).toHaveCount(0);
  await expect(aboutMenu.getByRole("link", { name: "Careers" })).toHaveCount(0);
  await expect(header.getByRole("button", { name: /About navigation/ })).toHaveCount(0);
});
