import { test, expect, type Page } from "@playwright/test";

// The homepage hero is a five-slide, auto-rotating carousel of copy on navy (`theme-on-brand`),
// advancing every 4.5 s with no controls of any kind. Behind the copy sits one Firefly motion clip
// per slide (components/sections/hero-videos.tsx, 27 Nov 2026): a muted, looping <video> (the
// 1920 px VP9 WebM on a desktop, the 1080 px one on a phone) over the slide's still frame. Under
// reduced motion or data saver only the still is shown and no clip is ever fetched. Only the clip
// on screen (and, for the one-second cross-fade, the one leaving) is in the page. The hero leaves
// room beneath it for the client logo band, so hero plus band fill the first screen.
const brandHero = "section[data-brand-hero]";
const activeSlide = `${brandHero} [data-hero-slide][data-active="true"]`;
const heroVideo = `${brandHero} video.hero-motion-layer`;
const heroStill = `${brandHero} img.hero-motion-layer`;

/** Keyboard focus inside the hero holds the rotation, which pins the brand slide for slow runs. */
async function holdOnBrandSlide(page: Page) {
  await page.locator(`${brandHero} [data-hero-slide="0"]`).getByRole("link").first().focus();
}

test("desktop: the hero is a five-slide carousel on a motion clip with no controls", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await holdOnBrandSlide(page);
  const hero = page.locator(brandHero);
  await expect(hero).toHaveAttribute("aria-roledescription", "carousel");
  await expect(hero).toHaveClass(/theme-on-brand/);
  await expect(page.locator(`${brandHero} [data-hero-slide]`)).toHaveCount(5);
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "0");
  await expect(page.locator(`${activeSlide} h1`)).toContainText("Change with confidence.");
  // One clip for the slide on screen: the wide WebM in desktop Chrome, over the slide's still.
  await expect(page.locator(heroVideo)).toHaveCount(1);
  await expect(page.locator(heroVideo)).toHaveAttribute("src", "/video/hero/brand-1920.webm");
  await expect(page.locator(heroVideo)).toHaveAttribute("poster", "/video/hero/brand.jpg");
  expect(await page.locator(heroVideo).evaluate((v: HTMLVideoElement) => v.muted && v.loop)).toBe(true);
  // The whole background layer is decoration, hidden from assistive technology.
  await expect(page.locator(heroVideo).locator("xpath=..")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(`${brandHero} .hero-ambient`)).toHaveCount(1);
  // The copy is centred over the footage, and nothing in the carousel is a control.
  const heroBox = (await hero.boundingBox())!;
  const headline = (await page.locator(`${activeSlide} h1`).boundingBox())!;
  const headlineCentre = headline.x + headline.width / 2;
  expect(Math.abs(headlineCentre - (heroBox.x + heroBox.width / 2))).toBeLessThan(40);
  expect(headline.y).toBeGreaterThan(heroBox.y + heroBox.height * 0.15);
  expect(headline.y + headline.height).toBeLessThan(heroBox.y + heroBox.height * 0.85);
  // The hero's only button is the hamburger that opens the site menu; it is not a carousel control.
  await expect(page.locator(`${brandHero} button:not([aria-label="Open site menu"])`)).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /page animation|service carousel|Next service|Previous service/ }),
  ).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Scroll to featured services" })).toHaveCount(0);
  // The former service carousel stays gone. The page's one other carousel is the news card deck.
  await expect(page.locator("#featured-services")).toHaveCount(0);
  const carousels = page.locator('[aria-roledescription="carousel"]');
  await expect(carousels).toHaveCount(2);
  await expect(carousels.first()).toHaveAttribute("data-brand-hero");
  await expect(carousels.nth(1)).toHaveAttribute("data-news-track");
});

test("the hero advances on its own every 4.5 seconds and keeps the h1 in the document", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "0");
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "1", { timeout: 7000 });
  await expect(page.locator(`${activeSlide} h2`)).toContainText("Transform your enterprise with SAP.");
  // The arriving slide brings its own clip, and it is the visible layer.
  const arriving = page.locator(`${heroVideo}[src="/video/hero/sap-1920.webm"]`);
  await expect(arriving).toHaveCount(1);
  await expect.poll(() => arriving.evaluate((v) => getComputedStyle(v).opacity)).toBe("1");
  // Slide 1's h1 stays in the document, hidden.
  await expect(page.locator(`${brandHero} h1`)).toHaveCount(1);
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "2", { timeout: 7000 });
});

// Suspected site bug (hero-videos.tsx): the effect that schedules `setLeaving(null)` re-runs when
// `current` changes and its cleanup clears that timer, so the leaving clip is never unmounted and
// two videos keep decoding until the next slide change.
test.fixme("the leaving clip is released once the one-second cross-fade ends", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "1", { timeout: 7000 });
  await expect(page.locator(heroVideo)).toHaveCount(1, { timeout: 3000 });
});

test("phones get the narrow clip, and no scroll cue sits over the hero", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await holdOnBrandSlide(page);
  await expect(page.locator(heroVideo)).toHaveAttribute("src", "/video/hero/brand-1080.webm");
  await expect(page.locator('a[aria-label="Scroll to featured services"]')).toHaveCount(0);
  // The floating scroll-down button is a desktop affordance only (hidden below lg).
  await expect(page.getByRole("button", { name: "Scroll down", exact: true })).toBeHidden();
});

test("reduced motion holds the first slide on its still frame", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(heroStill)).toHaveAttribute("src", "/video/hero/brand.jpg");
  await expect(page.locator(`${brandHero} video`)).toHaveCount(0);
  // No rotation under reduced motion: still the brand slide after a full interval and a half.
  await page.waitForTimeout(7000);
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "0");
});

// Suspected site bug (hero-videos.tsx): `mode` starts as "video", so the server-rendered markup
// carries an autoplaying <video preload="auto"> and the first client commit adds a prefetch for the
// next clip before the reduced-motion check switches to the still. Reduced-motion visitors download
// two clips (brand-1920.webm and sap-1920.webm) that are never shown.
test.fixme("reduced motion never fetches a hero clip", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(1500);
  const clips = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .map((e) => e.name)
      .filter((name) => /\/video\/hero\/.*\.(webm|mp4|webp)$/.test(name)),
  );
  expect(clips).toEqual([]);
});

test("the motion-paused flag holds the slide, and clearing it resumes the rotation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  // There is no visible pause control; MotionObserver sets the flag for reduced motion and hidden
  // tabs, and the rotation must keep honouring it. MotionObserver writes the flag itself once it
  // has hydrated, so wait for that before overriding it, or the override is simply overwritten.
  await page.locator("html[data-motion-ready]").waitFor({ state: "attached" });
  await page.evaluate(() => (document.documentElement.dataset.motionPaused = "true"));
  await page.waitForTimeout(6000);
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "0");
  await page.evaluate(() => (document.documentElement.dataset.motionPaused = "false"));
  await expect(page.locator(activeSlide)).toHaveAttribute("data-hero-slide", "1", { timeout: 7000 });
});

test("the brand hero and the client band beneath it fill the first screen", async ({ page }) => {
  // Full motion on purpose: under reduced motion the logo ribbon lays every client out as a static
  // grid, which makes the band many rows tall by design.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.screenshot({ path: "test-results/home-brand-hero.png" });
  const heroBox = (await page.locator(brandHero).boundingBox())!;
  const band = (await page.locator(`${brandHero} + section[aria-label="Selected clients"]`).boundingBox())!;
  // The hero is the viewport less the band's reserved height, and the band sits fully on screen.
  expect(heroBox.height).toBeGreaterThanOrEqual(900 - 150);
  expect(heroBox.height + band.height).toBeGreaterThanOrEqual(900 - 4);
  expect(band.y + band.height).toBeLessThanOrEqual(900 + 4);
});

test("inner-page heroes retain the full-screen rhythm", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about/");
  const box = await page.locator("main > section").first().boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(900);
});

test("the brand slide converges on the centre from four directions", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  // Watch every frame from before the entrance starts — it is held back until the loading splash
  // begins to clear, so sampling from load catches the whole travel. Extremes are collected rather
  // than a single early reading, which would be a race against the first stagger step.
  const track = await page.evaluate(async () => {
    const slide = document.querySelector('[data-hero-slide="0"]')!;
    const targets = {
      label: slide.querySelector("p")!,
      line1: slide.querySelector("h1 span:nth-child(1)")!,
      line2: slide.querySelector("h1 span:nth-child(2)")!,
      // The slide's two links, primary then secondary. Their destinations are CMS-editable, so
      // they are picked by order rather than by href.
      cta: slide.querySelectorAll("a")[0],
      alt: slide.querySelectorAll("a")[1],
    };
    const seen: Record<string, { minX: number; maxX: number; minY: number; maxY: number; x: number; y: number }> = {};
    const started = performance.now();
    await new Promise<void>((done) => {
      const sample = () => {
        for (const [name, el] of Object.entries(targets)) {
          const r = el.getBoundingClientRect();
          const at = seen[name];
          seen[name] = at
            ? {
                minX: Math.min(at.minX, r.x),
                maxX: Math.max(at.maxX, r.x),
                minY: Math.min(at.minY, r.y),
                maxY: Math.max(at.maxY, r.y),
                x: r.x,
                y: r.y,
              }
            : { minX: r.x, maxX: r.x, minY: r.y, maxY: r.y, x: r.x, y: r.y };
        }
        if (performance.now() - started > 3200) done();
        else requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    return seen;
  });

  // Above the resting place: the label and the opening line drop in.
  expect(track.label.minY, "the label should start above where it lands").toBeLessThan(track.label.y - 8);
  expect(track.line1.minY, "the first line should start above where it lands").toBeLessThan(track.line1.y - 8);
  // Left of it: the second line slides across.
  expect(track.line2.minX, "the second line should come in from the left").toBeLessThan(track.line2.x - 8);
  // And the two calls to action close in on the centre from either side.
  expect(track.cta.minX, "the primary call to action should come from the left").toBeLessThan(track.cta.x - 8);
  expect(track.alt.maxX, "the secondary call to action should come from the right").toBeGreaterThan(track.alt.x + 8);

  // Nothing drifts sideways that should not, and the sideways travel is clipped by the section
  // rather than widening the document.
  expect(Math.abs(track.line1.maxX - track.line1.minX)).toBeLessThan(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(
    true,
  );
});
