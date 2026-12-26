import { test } from "node:test";
import assert from "node:assert/strict";
import { postLead, postSections } from "../lib/keka/post";
import { jobSlug, feedJobId } from "../lib/careers";
import { kekaExperience } from "../lib/keka";

// The shapes HR's posts take in In2IT's Keka feed (23 Dec 2026), with the wording shortened.
test("a post with headings: numbers and a repeated title go, deeper headings become sub-headings", () => {
  const s = postSections(
    `<h1 style="margin-top: 0">Job Description – SAP PP Consultant</h1><div>Position: Consultant</div><div>Experience: 5 to 6 years</div><h2>1. Job Summary</h2><div>Configure SAP PP &amp; support users at the plant through each release.</div><h2>2. Key Responsibilities</h2><h3>Configuration</h3><ul><li>Set up BOMs</li><li>Test</li></ul><h1>Apply with an updated CV</h1>`,
  );
  assert.deepEqual(
    s.map((x) => x.title),
    ["About the role", "Job Summary", "Key Responsibilities"],
  );
  assert.deepEqual(s[0]!.parts, [
    {
      kind: "facts",
      facts: [
        ["Position", "Consultant"],
        ["Experience", "5 to 6 years"],
      ],
    },
  ]);
  assert.deepEqual(s[2]!.parts, [
    { kind: "sub", text: "Configuration" },
    { kind: "list", items: ["Set up BOMs", "Test"] },
    { kind: "text", text: "Apply with an updated CV" },
  ]);
  assert.match(postLead(s), /^Configure SAP PP & support/);
});

test("bold lines and plain lines work as headings, and typed bullets as lists", () => {
  const bold = postSections(
    `<div><strong>About the Role</strong></div><div>Lead <strong>SAP</strong> projects.</div><div><strong>Education</strong></div><div>• Degree</div><div>• PMP</div>`,
  );
  assert.deepEqual(bold, [
    { title: "About the Role", parts: [{ kind: "text", text: "Lead SAP projects." }] },
    { title: "Education", parts: [{ kind: "list", items: ["Degree", "PMP"] }] },
  ]);
  const plain = postSections(
    `<div>Job Summary</div><div>Build apps.</div><div>Required Skills</div><div>• OData</div>`,
  );
  assert.deepEqual(
    plain.map((x) => x.title),
    ["Job Summary", "Required Skills"],
  );
});

test("text pasted from a PDF: page footers go and comma-ended lines become a list", () => {
  const s = postSections(
    `<div>The consultant will support:</div><div> Backups,</div><div> Patching,</div><div>P a g e 27 | 40</div><div> Security,</div><div> Monitoring</div>`,
  );
  assert.deepEqual(s[0]!.parts, [
    { kind: "text", text: "The consultant will support:" },
    { kind: "list", items: ["Backups", "Patching", "Security", "Monitoring"] },
  ]);
  assert.deepEqual(postSections(""), []);
});

test("markup in a post never reaches the page as markup", () => {
  const s = postSections(`<div onclick="x()">Hello<script>alert(1)</script> <a href="javascript:x">there</a></div>`);
  assert.deepEqual(s[0]!.parts, [{ kind: "text", text: "Hello there" }]);
});

test("a feed role's address carries Keka's job number", () => {
  assert.equal(jobSlug({ id: "keka-150869", title: "SAP FIORI Consultant" }), "sap-fiori-consultant-job-150869");
  assert.equal(feedJobId("sap-fiori-consultant-job-150869"), "150869");
  assert.equal(feedJobId("sap-fico-consultant-4f2a9c1e"), null);
  assert.equal(kekaExperience({ id: "1", title: "x", experience: "5 to 6" }), "5–6 years");
});
