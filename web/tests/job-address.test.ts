import { test } from "node:test";
import assert from "node:assert/strict";
import { idEndsWith, jobDescription, jobKey, jobPath, jobSlug } from "../lib/careers";

const id = "3f2b8a10-1c2d-4e5f-8a9b-0c1d4f2a9c1e";

test("a job address is the title in words and the end of the id", () => {
  assert.equal(jobSlug({ id, title: "SAP FICO Consultant (S/4HANA)" }), "sap-fico-consultant-s-4hana-4f2a9c1e");
  assert.equal(jobPath({ id, title: "Management Trainee" }), "/careers/current-openings/management-trainee-4f2a9c1e/");
  assert.equal(jobSlug({ id, title: "!!!" }), "4f2a9c1e");
});

test("the readable address and the old full-id address both find the role", () => {
  assert.deepEqual(jobKey("management-trainee-4f2a9c1e"), { tail: "4f2a9c1e" });
  assert.deepEqual(jobKey(id.toUpperCase()), { uuid: id });
  assert.equal(jobKey("not-a-job"), null);
  assert.equal(idEndsWith(id, "4f2a9c1e"), true);
  assert.equal(idEndsWith(id, "00000000"), false);
});

test("a role with a short overview still gets a 120 to 160 character search description", () => {
  const d = jobDescription({ title: "Management Trainee", location: "Mumbai", experience: "0-1 years", overview: "" });
  assert.ok(d.length >= 120 && d.length <= 160, `${d.length}: ${d}`);
  const long = jobDescription({ title: "X", location: "Y", overview: "word ".repeat(60) });
  assert.ok(long.length <= 160 && long.endsWith("…"));
});
