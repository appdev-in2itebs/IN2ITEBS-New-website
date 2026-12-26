import { test, expect } from "@playwright/test";
import { insights } from "../../content/insights";

const news = "section[data-home-news]";

test("unapproved testimonials and client videos stay off the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("section[data-testimonials]")).toHaveCount(0);
  await expect(page.locator("section[data-youtube-ribbon]")).toHaveCount(0);
});
test("the article deck shows one card in front and moves only when asked", async ({ page }) => {
  // A card deck since 1 December 2026 (components/sections/home-news.tsx): one article in front,
  // the next two peeking out behind, Next/Previous buttons, swipes and the arrow keys. It replaced
  // a strip that drifted on its own with cloned copies, so there are no clones and no drift.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator(news).scrollIntoViewIfNeeded();
  await expect(page.locator(news).getByRole("heading", { level: 2 })).toHaveText("News & articles.");

  const deck = page.locator(`${news} [data-news-track]`);
  await expect(deck).toHaveAttribute("aria-roledescription", "carousel");
  const cards = page.locator(`${news} [data-news-article]`);
  await expect(cards).toHaveCount(insights.length);
  for (const [index, article] of insights.slice(0, 3).entries()) {
    const card = cards.nth(index);
    // Most cards open their article here; "grow-with-sap" is an event landing page on the live
    // site with no body, so its card carries an explicit destination instead.
    await expect(card).toHaveAttribute("href", article.href ?? `/insights/${article.slug}/`);
    await expect(card).toContainText(article.title);
    await expect(card).toContainText(article.excerpt);
    await expect(card).toContainText(article.category);
  }

  // Each article appears once. Only the front card is exposed; the rest are hidden and inert.
  await expect(page.locator(`${news} .news-copy`)).toHaveCount(0);
  const slides = deck.locator('[aria-roledescription="slide"]');
  await expect(slides).toHaveCount(insights.length);
  const exposed = slides.and(page.locator(":not([aria-hidden])"));
  await expect(exposed).toHaveCount(1);
  expect(await slides.evaluateAll((els) => els.filter((el) => (el as HTMLElement).inert).length)).toBe(
    insights.length - 1,
  );
  const front = () => exposed.locator("[data-news-article]").getAttribute("data-news-article");
  expect(await front()).toBe(insights[0].slug);

  // Nothing moves on its own.
  await page.waitForTimeout(2500);
  expect(await front()).toBe(insights[0].slug);

  // Next brings the card behind to the front; Previous takes it back. The counter follows.
  const pad = (n: number) => String(n).padStart(2, "0");
  const counter = page.locator(`${news} [aria-live="polite"]`);
  await expect(counter).toHaveText(`${pad(1)} / ${pad(insights.length)}`);
  await page.getByRole("button", { name: "Next article" }).click();
  await expect.poll(front).toBe(insights[1].slug);
  await expect(counter).toHaveText(`${pad(2)} / ${pad(insights.length)}`);
  // The deck ignores presses while a card is still settling, so wait out its short lock.
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Previous article" }).click();
  await expect.poll(front).toBe(insights[0].slug);

  // The arrow keys work on the deck too, and Previous from the first card wraps to the last.
  await page.waitForTimeout(500);
  await deck.focus();
  await page.keyboard.press("ArrowLeft");
  await expect.poll(front).toBe(insights[insights.length - 1].slug);
  await page.waitForTimeout(500);
  await page.keyboard.press("ArrowRight");
  await expect.poll(front).toBe(insights[0].slug);

  await expect(page.locator(news).getByRole("link", { name: "All insights" })).toHaveAttribute("href", "/insights/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
