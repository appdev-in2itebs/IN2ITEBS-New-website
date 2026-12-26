import { test, expect } from "@playwright/test";
import { DEFAULT_HOME_ORDER } from "../../lib/builder/blocks";

// The YouTube ribbon is gated on client identity (now approved) but is not part of the shipped
// homepage order; it stays available to add from the builder. The article deck closes the page.
test("the client video ribbon is not shipped while the article deck closes the homepage", async ({ page }) => {
  expect(DEFAULT_HOME_ORDER).not.toContain("youtube");
  expect(DEFAULT_HOME_ORDER.at(-1)).toBe("news");
  await page.goto("/");
  await expect(page.locator("section[data-youtube-ribbon]")).toHaveCount(0);
  await expect(page.locator("main > section[data-home-news]")).toHaveCount(1);
  await expect(page.locator("main > section").last()).toHaveAttribute("data-home-news");
});
