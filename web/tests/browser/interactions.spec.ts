import { test, expect } from "@playwright/test";
test("drawer contains keyboard focus and returns it", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/contact/");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest("dialog")))).toBeTruthy();
  }
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu", exact: true })).toBeFocused();
});
test("there is no theme switch anywhere in the header or the mobile menu", async ({ page }) => {
  // Dark mode was removed on 2026-09-15 15:28 at the owner's request.
  await page.goto("/");
  await expect(page.getByRole("button", { name: /Switch to (dark|light) theme/ })).toHaveCount(0);
  await page.setViewportSize({ width: 375, height: 812 });
  // The homepage header clears the hero until the first scroll (2026-09-16), so bring it in first.
  await page.mouse.wheel(0, 600);
  await expect(page.locator("header")).toHaveAttribute("data-at-top", "false");
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await expect(page.getByRole("dialog").getByRole("button", { name: /theme/ })).toHaveCount(0);
  await page.keyboard.press("Escape");
});
test("filter changes announce results and reset", async ({ page }) => {
  await page.goto("/our-work/");
  const initial = await page.getByRole("status").textContent();
  await page.getByRole("button", { name: "RISE", exact: true }).click();
  await expect(page.getByRole("button", { name: "RISE", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).not.toHaveText(initial!);
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("status")).toHaveText(initial!);
});
test("offer, result and region are carried into the preview form", async ({ page }) => {
  // The form asks /api/health/ whether enquiries can be delivered (Supabase or the webhook). Pin
  // the answer to "no" so this checks the preview state whatever the machine's environment holds.
  await page.route("**/api/health/", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, json: { ...(await response.json()), leadDeliveryConfigured: false } });
  });
  await page.goto("/contact/?offer=pathway&assessment=RISE&interest=SAP");
  await expect(page.locator('select[name="offer"]')).toHaveValue("pathway");
  await expect(page.locator('input[name="assessment"]')).toHaveValue("RISE");
  await expect(page.locator('select[name="interest"]')).toHaveValue("SAP");
  await page.locator('select[name="region"]').selectOption("KE");
  await page.reload();
  await expect(page.locator('select[name="region"]')).toHaveValue("KE");
  await expect(page.getByRole("status")).toContainText("Online enquiries are not enabled");
  await expect(page.getByRole("button", { name: "Send enquiry" })).toBeDisabled();
});
test("wide diagrams scroll sideways at 320px without widening the page", async ({ page }) => {
  // The RISE vs GROW comparison table went with the content restructure (its URL now redirects to
  // /services/erp-transformation/). The advisory diagrams are the wide figures now: on a phone they keep
  // a 760px minimum and scroll inside their own frame rather than shrinking or widening the page.
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/services/advisory/");
  const frame = page.locator("main figure > .overflow-x-auto").first();
  await frame.scrollIntoViewIfNeeded();
  expect(await frame.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await frame.evaluate((el) => el.scrollBy({ left: 200 }));
  await expect.poll(() => frame.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
test("reduced motion never hides the hero and stills the client band", async ({ page }) => {
  // The visible pause controls went on 2026-09-15 pm; `prefers-reduced-motion` is the pause now.
  // Client logos are approved (content/compliance.ts, 12 Nov 2026), so the band is present; under
  // reduced motion its marquee duplicate is not displayed and nothing travels.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: /page animation|client ribbon|client entries/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("opacity", "1");
  await expect(page.getByRole("heading", { level: 2 }).first()).toHaveCSS("opacity", "1");
  await expect(page.locator(".client-ribbon-list")).toHaveCount(1);
  await expect(page.locator(".client-ribbon-copy")).toBeHidden();
  await expect(page.locator(".client-ribbon-track")).toHaveCSS("animation-name", "none");
});
test("unconfirmed direct visits never claim lead delivery", async ({ page }) => {
  await page.goto("/thank-you/");
  await expect(page.locator("main")).toContainText("There is no recent enquiry confirmation");
});
test("heading scale is intact and the client marks carry their names", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // The services directory that used to carry the display-scale h2 went on 2026-09-17, so the
  // homepage's display heading is the hero's own h1.
  expect(
    await page.locator("section[data-brand-hero] h1").evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
  ).toBeGreaterThan(32);
  await expect(page.getByRole("button", { name: /client ribbon|client entries/ })).toHaveCount(0);
  const marks = page.locator(".client-ribbon-list img");
  expect(await marks.count()).toBeGreaterThan(0);
  expect(await marks.evaluateAll((imgs) => imgs.every((img) => Boolean(img.getAttribute("alt"))))).toBe(true);
});
test("the scroll-down button hides while the footer is in view", async ({ page }) => {
  await page.goto("/about/");
  const button = page.getByRole("button", { name: "Scroll down", exact: true });
  await expect(button).toBeVisible();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(button).toBeHidden();
  await page.evaluate(() => scrollTo(0, 0));
  await expect(button).toBeVisible();
});
test("the scroll-down button keeps keyboard focus near the footer", async ({ page }) => {
  await page.goto("/about/");
  const button = page.getByRole("button", { name: "Scroll down", exact: true });
  await button.focus();
  await expect(button).toBeFocused();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(button).toBeVisible();
  await expect(button).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(button).toBeHidden();
});
test("below-the-fold reveals become visible on scroll on an observer-owned page", async ({ page }) => {
  // MotionObserver owns the motion flags on every page and drives the reveals (the hero's pause
  // control, the only other owner, went on 2026-09-15).
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about/");
  await expect(page.locator("html")).toHaveAttribute("data-motion-ready", "true");
  // Pin the first still-hidden reveal by index: a `:not([data-reveal="in"])` locator would
  // re-resolve to a different element the moment this one flips.
  const reveals = page.locator(".reveal");
  const index = await reveals.evaluateAll((els) => els.findIndex((el) => el.dataset.reveal !== "in"));
  expect(index).toBeGreaterThan(-1);
  const pending = reveals.nth(index);
  await expect(pending).toHaveCSS("opacity", "0");
  await pending.scrollIntoViewIfNeeded();
  await expect(pending).toHaveAttribute("data-reveal", "in");
  await expect(pending).toHaveCSS("opacity", "1");
});
// The desktop mega-menu opens on hover (2026-09-11) and the panel hangs from the bottom of the header row,
// 26px below the trigger. A pointer travelling down into the panel crosses that band; the menu must survive it.
for (const label of ["Services", "About"])
  test("hovering " + label + " keeps its menu open while the pointer travels into it", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    // The hover handlers exist only after hydration; a single pointer move before that opens nothing.
    await page.locator("html[data-motion-ready]").waitFor();
    // The homepage header clears the hero until the first scroll (2026-09-16).
    await page.mouse.wheel(0, 600);
    await expect(page.locator("header")).toHaveAttribute("data-at-top", "false");
    // It slides in over 500ms; a boundingBox read now would point at a bar still moving.
    await expect.poll(() => page.locator("header").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    const trigger = page.locator('nav[aria-label="Primary"]').getByRole("link", { name: label, exact: true });
    const box = (await trigger.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const panel = page.locator("#" + (await trigger.getAttribute("aria-controls")));
    await expect(panel).toBeVisible();
    const link = panel.getByRole("link").first();
    const target = (await link.boundingBox())!;
    for (let y = box.y + box.height / 2; y < target.y + target.height / 2; y += 4) {
      await page.mouse.move(box.x + box.width / 2, y);
    }
    await page.mouse.move(target.x + 8, target.y + target.height / 2, { steps: 10 });
    await expect(panel).toBeVisible();
    await expect(link).toBeVisible();
  });
