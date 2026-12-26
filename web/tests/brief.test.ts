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
