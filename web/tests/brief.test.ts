import { test } from "node:test";
import assert from "node:assert/strict";
import { briefText, buildBrief, cleanAnswers, docType, suggestTracks } from "../lib/brief";
import { leadSchema } from "../lib/lead-schema";

test("brief: answers map to practices in pillar order, capability pages and the lead interest", () => {
  const b = buildBrief({ change: ["data", "erp"], driver: "growth", start: "half", region: "IN" });
  assert.deepEqual(
    b.practices.map((p) => p.label),
    ["Enterprise Systems", "Digital, Data & AI"],
  );
  assert.deepEqual(
    b.starts.map((s) => s.href),
    ["/services/data-engineering-analytics/", "/services/erp-transformation/"],
  );
  assert.equal(b.interest, "Digital, Data & AI");
  assert.equal(b.region, "India");
});

test("brief: AI in a process brings in Advisory and AI governance", () => {
  const b = buildBrief({ change: ["ai"] });
  assert.deepEqual(
    b.practices.map((p) => p.id),
    ["advisory", "ddai"],
  );
  assert.ok(b.starts.some((s) => s.href.endsWith("/ai-governance/")));
});

test("brief: Fast tracks follow the rules, at most two", () => {
  assert.deepEqual(suggestTracks({ change: ["ecc"] }), ["ecc-prism"]);
  assert.deepEqual(suggestTracks({ change: ["unsure"] }), ["estate-review"]);
  assert.deepEqual(suggestTracks({ change: ["erp"], industry: "power-utilities" }), ["smart-meter"]);
  assert.deepEqual(suggestTracks({ change: ["erp"], industry: "manufacturing" }), ["flow"]);
  assert.deepEqual(suggestTracks({ change: ["erp"], industry: "real-estate-infrastructure" }), ["momentum"]);
  assert.deepEqual(suggestTracks({ change: ["erp"], start: "now" }), ["pulse"]);
  assert.deepEqual(suggestTracks({ change: ["erp"], start: "later" }), []);
  assert.deepEqual(suggestTracks({ change: ["software"], driver: "cost" }), ["estate-review"]);
  assert.equal(suggestTracks({ change: ["ecc", "unsure", "erp"], start: "now" }).length, 2);
});

test("brief: unknown ids are dropped and changes are capped at three", () => {
  const a = cleanAnswers({ change: "erp,nope,ai,data,hr", driver: "x", region: "SG", start: "now" });
  assert.deepEqual(a.change, ["erp", "ai", "data"]);
  assert.equal(a.driver, "");
  assert.equal(a.region, "SG");
});

test("brief: the text carries every answer and no AI-style dashes", () => {
  const b = buildBrief({ change: ["erp"], driver: "deadline", start: "now", region: "KE", industry: "manufacturing" });
  const text = briefText(b, { company: "Acme", note: "Board meets in March.", document: "rfp.pdf" });
  for (const part of [
    "Acme",
    "Our ERP or core business system",
    "A date we have to meet",
    "Within a month",
    "East Africa",
    "Manufacturing",
    "Converged Flow",
    "rfp.pdf",
    "Board meets in March.",
  ])
    assert.ok(text.includes(part), part);
  assert.ok(!text.includes("\u2014"));
});

test("brief: the lead pipeline accepts what the brief sends", () => {
  for (const region of ["IN", "ME", "KE", "ZA", "SG", "OT"])
    for (const interest of ["Advisory", "Enterprise Systems", "Digital, Data & AI", "Not sure"])
      assert.ok(
        leadSchema.safeParse({ name: "Ana Rao", email: "ana@example.com", company: "Acme", region, interest }).success,
        `${region} ${interest}`,
      );
});

test("documents: the type comes from the bytes and the name together", () => {
  const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]);
  const zip = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);
  const ole = new Uint8Array([0xd0, 0xcf, 0x11, 0xe0]);
  assert.equal(docType(pdf, "RFP.PDF")?.ext, "pdf");
  assert.equal(docType(pdf, "rfp.docx"), null);
  assert.equal(docType(zip, "landscape.pptx")?.ext, "pptx");
  assert.equal(docType(zip, "archive.zip"), null);
  assert.equal(docType(ole, "board.xls")?.ext, "xls");
  assert.equal(docType(new Uint8Array([0x4d, 0x5a]), "setup.pdf"), null);
});

test("brief: Something else keeps the visitor's words and still names a practice from them", () => {
  const a = cleanAnswers({ change: "other", other: "  An Ariba   rollout for procurement " });
  assert.equal(a.other, "An Ariba rollout for procurement");
  const b = buildBrief(a);
  assert.deepEqual(b.change, ["An Ariba rollout for procurement"]);
  assert.deepEqual(
    b.practices.map((p) => p.id),
    ["enterprise-systems"],
  );
  // words ignored unless "Something else" is picked
  assert.equal(cleanAnswers({ change: "erp", other: "x" }).other, "");
  assert.equal(buildBrief(cleanAnswers({ change: "other", other: "Opening a new office" })).interest, "Not sure");
});

test("client stories: matches need a specific reason, and withheld clients stay anonymous", async () => {
  const { briefStories } = await import("../lib/brief-stories");
  const { matchStories } = await import("../lib/brief");
  const stories = briefStories();
  assert.ok(stories.length > 10);
  for (const name of ["Transnet", "CEDA", "Physics Wallah", "Nippon Koei", "AVASO"])
    assert.ok(!stories.some((s) => `${s.client} ${s.what} ${s.line}`.includes(name)), name);
  assert.ok(matchStories({ change: ["hr"] }, stories).length > 0);
  assert.ok(matchStories({ change: ["hr"] }, stories).length <= 3);
  assert.ok(
    matchStories({ change: ["other"], other: "railway asset maintenance" }, stories).some((s) =>
      /Railways/.test(s.client),
    ),
  );
  // only a region or a practice in common: no stories
  assert.deepEqual(matchStories({ change: ["unsure"], region: "ZA" }, stories), []);
  assert.deepEqual(matchStories({ change: ["other"], other: "We are opening a new office in Lisbon" }, stories), []);
});

test("webhook documents: only with LEAD_WEBHOOK_DOCUMENTS=1, as a top-level document object", async () => {
  const { configuredTransport } = await import("../lib/lead-service");
  const lead = {
    name: "Test Person",
    email: "test@example.com",
    company: "Test Company",
    region: "IN",
    interest: "SAP",
    message: "Test only",
    offer: "conversation",
    assessment: "",
    company_url: "",
  } as const;
  const document = { name: "rfp.pdf", mimeType: "application/pdf", contentBase64: "JVBERi0=" };
  const bodies: Record<string, unknown>[] = [];
  const realFetch = globalThis.fetch;
  const env = { ...process.env };
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    bodies.push(JSON.parse(String(init.body)));
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  try {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example/lead";
    process.env.LEAD_WEBHOOK_TOKEN = "t";
    delete process.env.LEAD_WEBHOOK_DOCUMENTS;
    await configuredTransport(lead, "r1", document);
    process.env.LEAD_WEBHOOK_DOCUMENTS = "1";
    await configuredTransport(lead, "r2", document);
    await configuredTransport(lead, "r3");
  } finally {
    globalThis.fetch = realFetch;
    process.env = env;
  }
  assert.equal("document" in bodies[0], false);
  assert.deepEqual(bodies[1].document, document);
  assert.equal((bodies[1].lead as { name: string }).name, "Test Person");
  assert.equal("document" in bodies[2], false);
});

test("webhook documents: a refused document still delivers the lead, without it", async () => {
  const { handleLead, resetRateLimitsForTest } = await import("../lib/lead-service");
  resetRateLimitsForTest();
  const calls: { id: string; doc: boolean }[] = [];
  const result: { delivered: boolean; documentDelivered?: boolean } = { delivered: false };
  const res = await handleLead(
    new Request("http://localhost/api/brief/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Test Person",
        email: "doc-test@example.com",
        company: "Test Company",
        region: "IN",
        interest: "SAP",
        message: "Test only",
      }),
    }),
    async (_lead, id, doc) => {
      calls.push({ id, doc: Boolean(doc) });
      if (doc) throw new Error("too large");
    },
    undefined,
    { document: { name: "rfp.pdf", mimeType: "application/pdf", contentBase64: "JVBERi0=" }, result },
  );
  assert.equal(res.status, 200);
  assert.deepEqual(
    calls.map((c) => c.doc),
    [true, false],
  );
  assert.equal(calls[0].id, calls[1].id);
  assert.equal(result.delivered, true);
  assert.notEqual(result.documentDelivered, true);
});
