import { test } from "node:test";
import assert from "node:assert/strict";
import { jobHref, jobPath } from "../lib/careers";

test("every role opens on its page here unless it carries its own link", () => {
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
        {
          id: 77,
          title: "SAP HCM consultant",
          jobLocations: [{ city: "Bhubaneshwar" }],
          experience: "5-8",
          description: "<p>Run payroll.</p>",
          salaryRange: { minimum: 987654 },
        },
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
    assert.equal(jobHref(roles[0]!), "/careers/current-openings/sap-hcm-consultant-job-77/");
    const { getFeedOpening } = await import("../lib/cms/store");
    const post = await getFeedOpening("an-older-title-job-77");
    assert.equal(post?.post, "<p>Run payroll.</p>");
    assert.equal(post?.keka_url, "https://in2itebs.keka.com/careers/jobdetails/77");
    assert.equal(await getFeedOpening("sap-hcm-consultant-job-78"), null);
    assert.ok(!JSON.stringify([roles, post]).includes("987654"), "Keka's salary range must not reach the site");
  } finally {
    globalThis.fetch = realFetch;
    process.env = saved;
  }
});
