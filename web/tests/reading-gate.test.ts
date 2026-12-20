import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { insights } from "../content/insights";
import { insightBodies } from "../content/insight-bodies";
import { blockText, GATE_PARAGRAPHS, newestFirst, readingMinutes, splitForGate } from "../content/insights-v1";
import { handleReader, READER_COOKIE, resetReaderLimitsForTest, type Reader } from "../lib/reader-service";

/**
 * The white paper (owner, 20 Dec 2026) and the reading gate on every article: the first two
 * paragraphs show, then an email opens the rest.
 */

const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf8");
const SLUG = "integrated-enterprise-harness";

test("the Harness paper is the newest piece, so it leads the homepage and /insights/", () => {
  const first = newestFirst(insights)[0];
  assert.equal(first.slug, SLUG);
  assert.equal(first.format, "Article", "shown as an article (owner, 20 Dec)");
  assert.equal(first.authorName, insightBodies[SLUG].author);
  assert.ok(first.excerpt.length <= 160, "excerpt fits the cards");
});

test("the white paper keeps its structure: sections, figures on disk, and whole tables", () => {
  const blocks = insightBodies[SLUG].blocks;
  const headings = blocks.filter((b) => b.type === "heading" && b.level !== 3);
  assert.ok(headings.length >= 18, "every section of the paper is there");
  const figures = blocks.flatMap((b) => (b.type === "figure" ? [b] : []));
  assert.equal(figures.length, 2);
  for (const f of figures) {
    assert.ok(existsSync(path.join(process.cwd(), "public", f.src)), `${f.src} is missing`);
    assert.ok(f.alt.length > 80, `${f.src}: the alt text describes the diagram`);
  }
  for (const b of blocks)
    if (b.type === "table")
      for (const row of b.rows) assert.equal(row.length, b.head.length, `a row of "${b.head[0]}" lost a cell`);
  assert.ok(readingMinutes(blocks) >= 15, "tables and callouts count towards the reading time");
  // no italics, and no leftover markup from the document
  for (const b of blocks) {
    const t = blockText(b);
    assert.ok(!/<\/?em>/.test(t), "italic markup");
    assert.equal((t.match(/\*\*/g)?.length ?? 0) % 2, 0, `unpaired bold markers: ${t.slice(0, 60)}`);
    assert.ok(!/(^|[^*])\*([^*]|$)/.test(t), `a lone asterisk: ${t.slice(0, 60)}`);
  }
});

test("every article shows its first two paragraphs and holds the rest behind the form", () => {
  for (const a of insights) {
    const { preview, rest } = splitForGate(insightBodies[a.slug].blocks);
    assert.equal(preview.filter((b) => b.type === "paragraph").length, GATE_PARAGRAPHS, `${a.slug}: preview`);
    assert.equal(preview.at(-1)?.type, "paragraph", `${a.slug}: the preview ends on the paragraph that fades`);
    assert.ok(rest.length > 0, `${a.slug}: nothing held back`);
  }
});

test("a body too short to hold anything back shows whole, with no form", () => {
  const short = [
    { type: "paragraph" as const, text: "One." },
    { type: "paragraph" as const, text: "Two." },
    { type: "link" as const, text: "More", href: "/services/" },
  ];
  assert.deepEqual(splitForGate(short), { preview: short, rest: [] });
});

test("the hidden part is the one the structured data names, and no-JS readers get the whole text", () => {
  const page = read("components/insights-v1/article-page.tsx");
  assert.match(page, /className="iv-prose iv-rest"/);
  assert.match(read("components/seo/json-ld.tsx"), /cssSelector: "\.iv-rest"/);
  assert.match(page, /<noscript>[\s\S]*\.iv-rest\{display:block!important\}/);
  const css = read("components/insights-v1/insights-v1.css");
  assert.match(css, /html\[data-reader="open"\] \.iv-rest \{\s*display: block;/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*iv-rest/);
});

// ------------------------------------------------------------------ /api/reader/
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/reader/", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
beforeEach(resetReaderLimitsForTest);

test("a valid email is stored, lower-cased, and opens the gate for a year", async () => {
  const saved: Reader[] = [];
  const res = await handleReader(request({ email: " Reader@Example.com ", slug: SLUG }), async (r) => {
    saved.push(r);
  });
  assert.equal(res.status, 200);
  assert.deepEqual(
    saved.map((r) => [r.email, r.slug]),
    [["reader@example.com", SLUG]],
  );
  const cookie = res.headers.get("set-cookie") ?? "";
  assert.match(cookie, new RegExp(`^${READER_COOKIE}=1;`));
  assert.match(cookie, /Max-Age=31536000/);
  assert.doesNotMatch(cookie, /HttpOnly/, "the page script reads it");
});

test("bad input is refused with a message for the field", async () => {
  const noop = async () => {};
  const bad = await handleReader(request({ email: "nope", slug: SLUG }), noop);
  assert.equal(bad.status, 400);
  assert.equal(((await bad.json()) as { field?: string }).field, "email");
  assert.equal((await handleReader(request({ email: "a@b.co", slug: "not-an-article" }), noop)).status, 400);
  const form = new Request("http://localhost/api/reader/", { method: "POST", body: "email=a@b.co" });
  assert.equal((await handleReader(form, noop)).status, 415);
  const foreign = request({ email: "a@b.co", slug: SLUG }, { origin: "https://elsewhere.example" });
  assert.equal((await handleReader(foreign, noop)).status, 403);
});

test("a bot that fills the honeypot is answered like a person and nothing is saved", async () => {
  let calls = 0;
  const res = await handleReader(request({ email: "bot@example.com", slug: SLUG, website: "x" }), async () => {
    calls++;
  });
  assert.equal(res.status, 200);
  assert.equal(calls, 0);
});

test("a failed save still opens the article", async () => {
  const res = await handleReader(request({ email: "reader@example.com", slug: SLUG }), async () => {
    throw new Error("database down");
  });
  assert.equal(res.status, 200);
});

test("one email is limited to five tries a minute", async () => {
  const statuses: number[] = [];
  for (let i = 0; i < 6; i++)
    statuses.push((await handleReader(request({ email: "same@example.com", slug: SLUG }), async () => {})).status);
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});
