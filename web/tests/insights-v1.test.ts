import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { insights, insightArticles } from "../content/insights";
import { insightBodies } from "../content/insight-bodies";
import { blockedInsightSlugs } from "../content/compliance";
import { redirects, goneSources } from "../content/redirects.mjs";
import {
  flagshipSeries,
  insightPillars,
  newestFirst,
  pillarCounts,
  readingMinutes,
  relatedServices,
  relatedStories,
  toListItem,
  WORDS_PER_MINUTE,
} from "../content/insights-v1";
import { applyEdits } from "../lib/cms/content";
import { latestInsights } from "../content/home-v1";

const KEPT = [
  "integrated-enterprise-harness",
  "revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions",
  "igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas",
  "grow-with-sap",
  "how-rise-with-sap-s-4hana-cloud-can-transform-your-business",
];
const PACKAGES = ["in2it-ebs-simplify-talent-2", "in2it-ebs-simplify-hiring"];

test("Insights lists the white paper and the four kept articles, on their existing slugs", () => {
  assert.deepEqual(
    insights.map((i) => i.slug),
    KEPT,
  );
  assert.equal(insightArticles.length, 5);
});

test("every article carries the v1 fields: pillar, format, standfirst and a full ISO date", () => {
  const pillarIds = new Set(insightPillars.map((p) => p.id));
  for (const a of insights) {
    assert.ok(a.pillar && pillarIds.has(a.pillar), `${a.slug}: pillar`);
    assert.ok(["Article", "Point of view", "Report"].includes(a.format ?? ""), `${a.slug}: format`);
    assert.ok(a.standfirst && a.standfirst.length <= 120, `${a.slug}: one-line standfirst`);
    assert.match(a.date, /^\d{4}-\d{2}-\d{2}$/, `${a.slug}: date with year`);
    assert.ok(!a.image, `${a.slug}: no image on the v1 list`);
    if (a.authorRole) assert.ok(a.authorName, `${a.slug}: a role without a name`);
  }
});

test("bylines are only the ones the articles print", () => {
  for (const a of insights) {
    const body = insightBodies[a.slug];
    if (a.authorName) assert.equal(a.authorName, body.author, `${a.slug}: author differs from the article's byline`);
  }
});

test("the packages and the six theme-demo bodies are gone", () => {
  for (const slug of [...PACKAGES, ...blockedInsightSlugs]) {
    assert.ok(!insightBodies[slug], `${slug} still has a body`);
    assert.ok(!insights.some((i) => i.slug === slug), `${slug} still listed`);
  }
  assert.deepEqual(Object.keys(insightBodies).sort(), [...KEPT].sort());
});

test("the packages' URLs redirect to the SuccessFactors service page, with no chain", () => {
  const map = new Map(redirects.map((r) => [r.source, r.destination]));
  for (const slug of PACKAGES) {
    assert.equal(map.get(`/insights/${slug}`), "/services/hr-and-payroll/");
    assert.equal(map.get(`/${slug}`), "/services/hr-and-payroll/");
  }
  // The theme-demo URLs stay 410 Gone rather than redirecting.
  for (const slug of blockedInsightSlugs) assert.ok(goneSources.includes(`/${slug}`), slug);
});

test("reading time is computed from the body", () => {
  const blocks = [
    {
      type: "paragraph" as const,
      text: Array(WORDS_PER_MINUTE * 2 + 1)
        .fill("word")
        .join(" "),
    },
  ];
  assert.equal(readingMinutes(blocks), 3);
  assert.equal(readingMinutes([]), 1);
  for (const slug of KEPT) assert.ok(readingMinutes(insightBodies[slug].blocks) >= 1);
});

test("list items: newest first, ties keep content order, dates print with the year", () => {
  const items = newestFirst(applyEdits([]).articles.map(toListItem));
  assert.equal(items[0].slug, KEPT[0]);
  for (const item of items) {
    assert.match(item.dateText, /\b20\d\d$/);
    assert.match(item.dateShort, /\b20\d\d$/);
    assert.ok(item.minutes >= 1);
  }
  const older = { date: "2025-01-01" };
  const newer = { date: "2026-12-01" };
  assert.deepEqual(newestFirst([older, newer]), [newer, older]);
});

test("pillar counts cover every pillar, so an empty one can say so", () => {
  const counts = pillarCounts(insights);
  assert.equal(counts.all, 5);
  assert.equal(counts.advisory + counts["enterprise-systems"] + counts["digital-data-ai"], 5);
  assert.equal(counts.advisory, 1, "the white paper is Advisory's first piece");
});

test("related services come from the article's pillar, the ones it links to first", () => {
  const sequencing = insightBodies[KEPT[1]].blocks;
  const services = relatedServices("enterprise-systems", sequencing);
  assert.equal(services[0].href, "/services/hr-and-payroll/");
  assert.ok(services.length > 1);
  assert.deepEqual(relatedServices(undefined), []);
});

test("client stories come from the same pillar and link to a page", () => {
  for (const a of insights) {
    for (const s of relatedStories(a.pillar, a.topics)) {
      assert.equal(s.pillar, a.pillar);
      assert.ok(s.href?.startsWith("/our-work/"));
    }
  }
});

test("the flagship slot is empty until a series exists", () => {
  assert.equal(flagshipSeries, null);
});

test("the feed and sitemap read the same article list", () => {
  const feed = readFileSync(path.join(process.cwd(), "app/insights/feed.xml/route.ts"), "utf8");
  assert.match(feed, /insightArticles/);
  const sitemap = readFileSync(path.join(process.cwd(), "app/sitemap.ts"), "utf8");
  assert.match(sitemap, /\/insights\/\$\{p\.slug\}\//);
});

test("the v1 Insights pages and the homepage band carry no images", () => {
  for (const file of [
    "components/insights-v1/insights-page.tsx",
    "components/insights-v1/article-page.tsx",
    "components/insights-v1/insight-row.tsx",
  ]) {
    const src = readFileSync(path.join(process.cwd(), file), "utf8");
    assert.ok(!/<(Image|img)\b/.test(src), `${file} renders an image`);
  }
  const band = readFileSync(path.join(process.cwd(), "components/home-v1/home-bands.tsx"), "utf8");
  const insightsBand = band.slice(band.indexOf("export function InsightsBand"));
  assert.ok(
    !/<(Image|img)\b/.test(insightsBand.slice(0, insightsBand.indexOf("\n}\n"))),
    "homepage band renders an image",
  );
});

test("the homepage's insight tiles are the newest articles, from the same list as /insights/", () => {
  const src = readFileSync(path.join(process.cwd(), "components/home-v1/latest-insights.tsx"), "utf8");
  assert.match(src, /newestFirst\(insights\.filter\(\(a\) => !a\.href\)\.map\(toListItem\)\)/);
  const sections = readFileSync(path.join(process.cwd(), "components/sections/home-sections.tsx"), "utf8");
  assert.match(sections, /<LatestInsights insights=\{cms\.articles\} \/>/, "the homepage renders the row");
  const shown = newestFirst(insightArticles.map(toListItem)).slice(0, latestInsights.count);
  assert.equal(shown.length, latestInsights.count);
  for (const item of shown) assert.ok(insightBodies[item.slug], `${item.slug} has no article page`);
});

test("the homepage's insight tiles carry the previous site's renders, never a photograph", () => {
  // owner, 20 Dec 2026: the metallic art from the previous site; the 14 Dec no-photos rule stands
  const files = [...Object.values(latestInsights.art), latestInsights.fallback];
  for (const file of files) {
    assert.match(file, /^\/hero\/(service|advisory)-[a-z0-9-]+\.webp$/, `${file} is not one of the service renders`);
    assert.ok(existsSync(path.join(process.cwd(), "public", file)), `${file} is missing`);
  }
  for (const item of newestFirst(insightArticles.map(toListItem)).slice(0, latestInsights.count))
    assert.ok(latestInsights.art[item.slug], `${item.slug} has no art of its own`);
});
