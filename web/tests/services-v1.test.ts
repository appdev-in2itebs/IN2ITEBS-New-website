import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { glance } from "../content/home-v1";
import { digitalDataAiChildren, servicesMenuPractices } from "../content/nav";
import { PLATFORMS } from "../content/platforms";
import { digitalDataAiPillar } from "../content/services-v1/digital-data-ai";
import { fastTrackSlugs, getFastTrack } from "../content/services-v1/fast-tracks";
import { servicesHub } from "../content/services-v1/hub";
import { fastTracks } from "../lib/brief";
import { siteIndex } from "../lib/chatbot/site-index";

/** Owner, 26 Dec 2026: "Bring Applied AI to the top of Digital, Data and AI section everywhere." */
test("Applied AI comes first wherever the Digital, Data & AI services are listed", () => {
  const isDdai = (p: { href: string }) => p.href === `/services/${digitalDataAiPillar.slug}/`;
  const lists: Record<string, { href: string }[] | undefined> = {
    "homepage card": glance.pillars.find(isDdai)?.links,
    "services menu": servicesMenuPractices.practices.find(isDdai)?.links,
    "section list": digitalDataAiChildren,
    "pillar page list": digitalDataAiPillar.services.items,
    "data lifecycle chart": digitalDataAiPillar.fit?.rows,
  };
  for (const [name, list] of Object.entries(lists)) assert.equal(list?.[0].href, "/services/applied-ai/", name);
  assert.equal(digitalDataAiPillar.work?.items[0].service, "Applied AI");
});

test("every platform shown as a logo has its file, and every other name starts with the vendor's", () => {
  for (const { name, logo } of Object.values(PLATFORMS)) {
    if (logo) assert.ok(existsSync(path.join(process.cwd(), "public", logo.src)), `${name}: ${logo.src}`);
    // set as "SAP" in bold and then the product (components/services-v1/parts.tsx)
    else assert.match(name, /^SAP \S/, name);
  }
});

/** Owner, 26 Dec 2026: 12 and 16 weeks are not firm commitments, so "soften the wording just a tad bit". */
test("the Converged timelines are worded as planned, and the same on every surface", () => {
  const packages = { "converged-pulse": "pulse", "converged-flow": "flow", "converged-momentum": "momentum" } as const;
  for (const [slug, id] of Object.entries(packages)) {
    const page = getFastTrack(slug)!;
    const href = `/services/${slug}/`;
    const term = page.terms.find((t) => t.label === "Timeline")?.value;
    assert.match(term ?? "", /^Live in about \d+ weeks$/, slug);
    assert.doesNotMatch(JSON.stringify(page), /\bin \d+ weeks/, slug);
    assert.equal(servicesHub.tracks.items.find((t) => t.href === href)?.term, term, `${slug}: Services list`);
    assert.equal(fastTracks[id].term, term, `${slug}: Contact brief`);
  }
});

test("the website assistant answers from the Fast track pages' own text", () => {
  const index = siteIndex();
  for (const slug of fastTrackSlugs) {
    const page = getFastTrack(slug)!;
    const entry = index.find((e) => e.url === `/services/${slug}/`);
    assert.equal(entry?.summary, page.metaDescription, slug);
    assert.ok(entry?.detail?.startsWith(page.sub), slug);
  }
});
