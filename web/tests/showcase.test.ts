import { test } from "node:test";
import assert from "node:assert/strict";
import { around, glide, landing, pulled, spring, type Motion } from "../components/showcase/engine";
import { latestStories, sectors, storyPlacement } from "../content/our-work";
import { storyCards } from "../content/story-cards";

/** Every 60th of a second until it comes to rest. */
function run(motion: Motion) {
  const path = [];
  for (let t = 0; t < 6; t += 1 / 60) {
    const now = motion(t);
    path.push(now);
    if (now.done) return path;
  }
  assert.fail("never comes to rest");
}

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("a card's distance from the front goes round, with the one just gone on the left", () => {
  near(around(0, 9, 0.8), 0);
  near(around(8, 9, 0.8), 8);
  near(around(-0.5, 9, 0.8), -0.5);
  near(around(-1, 9, 0.8), 8); // wholly gone: it joins the far end
  // with cards waiting on both sides (Insights), the last one waits on the left
  near(around(4, 5, 2.5), -1);
});

test("its own step starts from rest, only moves forward and stops on the card", () => {
  const path = run(glide(3, 4));
  assert.equal(path[0].at, 3);
  assert.equal(path[0].speed, 0);
  for (let i = 1; i < path.length; i++) assert.ok(path[i].at >= path[i - 1].at && path[i].at <= 4);
  assert.ok(4 - path.at(-1)!.at < 0.001);
});

test("letting go never swings a card past the place it is heading for", () => {
  for (const speed of [-20, -6, 0, 6, 20])
    for (const from of [0.2, 0.6, 1.4]) {
      const path = run(spring(from, 1, speed));
      const side = Math.sign(from - 1);
      for (const { at } of path) assert.ok(Math.sign(at - 1) * side >= -1e-9, `${from} at ${speed}: ${at}`);
    }
  // and it carries on at the speed it was let go
  assert.equal(spring(0.5, 1, 3)(0).speed, 3);
});

test("a held card stays under the pointer, in front and further back", () => {
  const pitch = { front: 400, waiting: 80 };
  near(pulled(0, -200, pitch), -0.5);
  near(pulled(3, -80, pitch), 2);
  near(pulled(2, -280, pitch), 0.5);
});

test("a swipe brings one card, a nudge none, a hard flick three at most", () => {
  const carry = 0.17;
  assert.equal(landing(0.08, 0, 0, carry), 0);
  assert.equal(landing(0.3, 0, 0, carry), 1);
  assert.equal(landing(-0.3, 0, 0, carry), -1);
  assert.equal(landing(0.5, 3.5, 0, carry), 1);
  assert.equal(landing(0.8, 3.5, 0, carry), 1);
  assert.equal(landing(0.9, 60, 0, carry), 4);
});

test("the stories beside the Our work headline are published, one from each industry", () => {
  const cards = storyCards(latestStories);
  assert.deepEqual(
    cards.map((c) => c.slug),
    latestStories,
  );
  assert.deepEqual(latestStories.map((slug) => storyPlacement(slug)?.sector).sort(), sectors.map((s) => s.id).sort());
});
