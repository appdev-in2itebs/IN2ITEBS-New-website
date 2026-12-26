import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies } from "../content/case-studies";
import { storyCardGaps, storyCards } from "../content/story-cards";
import { industriesV1 } from "../content/industries-v1";
import { sectorPagesV1 } from "../content/industries-v1-pages";

/**
 * The client story card is one format across the site (owner, 26 Dec 2026), so every published
 * story needs a figure and a line for it. A client switched to anonymous changes slug, which shows
 * up here as a story without a card: write one that does not lead back to the client.
 */
test("every published story has a card, and no card outlives its story", () => {
  assert.deepEqual(storyCardGaps(), { missing: [], orphaned: [] });
});

test("the Industries hub and sector pages list only stories that have a card", () => {
  for (const slugs of [industriesV1.stories.items, ...sectorPagesV1.map((p) => p.stories)])
    assert.deepEqual(
      storyCards(slugs).map((c) => c.slug),
      slugs,
    );
});

test("a withheld client's card carries its anonymous name", () => {
  for (const study of caseStudies.filter((c) => c.withhold && c.anonymous)) {
    const [card] = storyCards([study.slug]);
    assert.ok(card, study.slug);
    assert.equal(card.slug, study.anonymous!.slug);
    assert.ok(!JSON.stringify(card).includes(study.client), study.slug);
  }
});

test("a card's line carries on from its figure", () => {
  for (const card of storyCards(caseStudies.map((c) => c.slug))) {
    // short enough for one line of the card at desktop size
    assert.ok(card.figure.length <= 17, `${card.slug}: "${card.figure}"`);
    assert.doesNotMatch(card.detail, /\.$/, card.slug);
    assert.ok(card.detail.length <= 125, `${card.slug}: ${card.detail.length} characters`);
  }
});
