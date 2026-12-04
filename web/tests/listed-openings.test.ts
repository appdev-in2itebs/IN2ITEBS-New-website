import { test } from "node:test";
import assert from "node:assert/strict";
import { jobHref, jobPath } from "../lib/careers";

test("a role read from Keka opens on Keka; a role typed in /admin opens on its page here", () => {
  const admin = { id: "3f2b8a10-1c2d-4e5f-8a9b-0c1d4f2a9c1e", title: "Manager - Finance" };
  assert.equal(jobHref(admin), jobPath(admin));
  const keka = { ...admin, id: "keka-123", href: "https://in2itebs.keka.com/careers/jobdetails/123" };
  assert.equal(jobHref(keka), keka.href);
});

test("while Keka's careers feed is live, the site lists Keka's roles only", async () => {
  const saved = { ...process.env };
  const realFetch = globalThis.fetch;
  process.env.KEKA_CAREERS_DOMAIN = "in2itebs.keka.com";
  process.env.KEKA_CAREERS_ID = "11111111-2222-3333-4444-555555555555";
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify([
        { id: 77, title: "SAP HCM consultant", jobLocations: [{ city: "Bhubaneshwar" }], experience: "5-8" },
      ]),
      { status: 200, headers: { "content-type": "application/json" } },
    )) as typeof fetch;
  try {
    const { getListedOpenings, kekaFeedLive } = await import("../lib/cms/store");
    assert.equal(await kekaFeedLive(), true);
    const roles = await getListedOpenings();
    assert.equal(roles.length, 1);
    assert.equal(roles[0]!.title, "SAP HCM consultant");
    assert.equal(roles[0]!.location, "Bhubaneshwar");
    assert.equal(roles[0]!.source, "keka");
    assert.equal(jobHref(roles[0]!), "https://in2itebs.keka.com/careers/jobdetails/77");
  } finally {
    globalThis.fetch = realFetch;
    process.env = saved;
  }
});
