import { test, expect } from "@playwright/test";
import { clients } from "../../content/clients";
import { clientIdentityApproved, clientTestimonialsApproved } from "../../content/compliance";
import { existsSync } from "node:fs";
import path from "node:path";

// Client names and logos are approved since the Managing Director's decision of 12 November 2026
// (content/compliance.ts, clientIdentityApproved). The homepage band under the hero shows every
// client once for assistive technology; the second copy that keeps the marquee seamless is hidden.
// Named testimonials are a separate permission and stay off.

test("every source client has an asset and appears once in the homepage logo band", async ({ page }) => {
  test.setTimeout(120000);
  // 93 since 3 Dec 2026: one client may now appear only anonymised, so its logo came out of the band.
  // 91 since 26 Dec 2026: the owner decided two more clients are not to be named.
  expect(clients).toHaveLength(91);
  expect(new Set(clients.map((c) => c.logo)).size).toBe(clients.length);
  expect(clients.some((c) => c.slug === "airports-authority-of-india")).toBeTruthy();
  expect(new Set(clients.map((c) => c.slug)).size).toBe(clients.length);
  for (const client of clients) {
    expect(client.logo, client.name).toBeTruthy();
    expect(existsSync(path.join(process.cwd(), "public", client.logo!)), client.name).toBeTruthy();
  }
  expect(clientIdentityApproved).toBe(true);
  expect(clientTestimonialsApproved).toBe(false);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const band = page.getByRole("region", { name: "Client and client-brand logos" });
  const items = band.locator(".client-ribbon-list [role=listitem]");
  await expect(items).toHaveCount(clients.length);
  for (const [index, client] of clients.entries())
    await expect(items.nth(index)).toHaveAttribute("data-client", client.slug);
  // Every mark carries the client's name as its text alternative.
  expect(
    await band
      .locator(".client-ribbon-list img")
      .evaluateAll((imgs) => imgs.filter((img) => !img.getAttribute("alt")).length),
  ).toBe(0);
  // The marquee's duplicate is hidden from assistive technology and holds no list items.
  const copy = band.locator(".client-ribbon-copy");
  await expect(copy).toHaveCount(1);
  await expect(copy).toHaveAttribute("aria-hidden", "true");
  await expect(copy.locator("[role=listitem]")).toHaveCount(0);
  // The band carries no controls (the pause button and view-all grid went on 2026-09-15).
  await expect(page.getByRole("button", { name: /client ribbon|client entries/ })).toHaveCount(0);
  // Both labels above the band are links.
  await expect(page.getByRole("link", { name: /Our Clients/ }).first()).toHaveAttribute("href", "/our-work/");
});

test("reduced motion lays the logo band out in full without a duplicate", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".client-ribbon-list [role=listitem]")).toHaveCount(clients.length);
  expect(await page.locator(".client-ribbon-copy").evaluate((el) => getComputedStyle(el).display)).toBe("none");
  expect(await page.locator(".client-ribbon-list").evaluate((el) => getComputedStyle(el).flexWrap)).toBe("wrap");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
