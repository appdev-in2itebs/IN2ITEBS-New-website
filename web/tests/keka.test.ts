import { test } from "node:test";
import assert from "node:assert/strict";
import { kekaConfig } from "../lib/keka/config";
import { candidateId, kekaClient, readPage, type KekaJob } from "../lib/keka/client";
import { htmlToText, isListed, mapJob, sections } from "../lib/keka/map";
import { planSync } from "../lib/keka/sync";
import { splitPhone, toCandidate } from "../lib/keka/forward";
import { closedRecently } from "../lib/cms/store";
import { kekaPublicConfig } from "../lib/keka/config";
import { fromPublic, listPublicJobs } from "../lib/keka/public-feed";
import { applicationAlertTo, applicationRows } from "../lib/mail/application-alert";
import { applyOnKeka, kekaApplyUrl } from "../lib/keka/apply";
import { kekaExperience } from "../lib/keka";
import { readFields, type KekaField } from "../lib/keka/client";
import { answerLines, answerText, formQuestions, readAnswers, toKekaExtra } from "../lib/keka/questions";

const PUBLIC_ENV = {
  KEKA_PUBLIC_FEED: "true",
  KEKA_COMPANY: "in2itebs",
  KEKA_CAREERS_ID: "e8d0f704-5505-4f9d-86f2-50f71665d03d",
  KEKA_SYNC_SECRET: "a-sync-secret-of-24-chars+",
};

const ENV = {
  KEKA_ENABLED: "true",
  KEKA_COMPANY: "in2itebs",
  KEKA_CLIENT_ID: "client-id",
  KEKA_CLIENT_SECRET: "client-secret",
  KEKA_API_KEY: "api-key",
  KEKA_SYNC_SECRET: "a-sync-secret-of-24-chars+",
};

/** A job shaped like Keka's JobDTO in developers.keka.com/reference/get_v1-hire-jobs. */
const job = (over: Partial<KekaJob> = {}): KekaJob => ({
  id: "job-1",
  title: "SAP FICO Consultant",
  description:
    "<p>Join our finance team.</p><p>You will run S/4HANA rollouts.</p><h3>Key Responsibilities</h3><ul><li>Lead fit-gap workshops</li><li>Configure GL &amp; AP</li></ul><h3>Qualifications:</h3><ul><li>CA or MBA Finance</li></ul>",
  departmentName: "SAP",
  jobType: "Full Time",
  jobLocations: [{ name: "Bhubaneswar Office", city: "Bhubaneswar" }, { city: "Bengaluru" }],
  status: 1,
  canListOnCareersSite: true,
  publishedOn: "2026-11-20T05:30:00Z",
  experience: "4-7 years",
  customFields: [{ fieldName: "Key skills", value: ["SAP FICO", "S/4HANA"] }],
  ...over,
});

test("Keka stays off unless switched on with every key", () => {
  assert.equal(kekaConfig({}), null);
  assert.equal(kekaConfig({ ...ENV, KEKA_ENABLED: "false" }), null);
  assert.equal(kekaConfig({ ...ENV, KEKA_API_KEY: "" }), null);
  assert.equal(kekaConfig({ ...ENV, KEKA_SYNC_SECRET: "short" }), null);
  assert.equal(kekaConfig({ ...ENV, KEKA_COMPANY: "in2itebs.keka.com/x" }), null);
  const cfg = kekaConfig(ENV);
  assert.equal(cfg?.baseUrl, "https://in2itebs.keka.com/api");
  assert.equal(cfg?.tokenUrl, "https://login.keka.com/connect/token");
  const sandbox = kekaConfig({ ...ENV, KEKA_ENVIRONMENT: "kekademo" });
  assert.equal(sandbox?.baseUrl, "https://in2itebs.kekademo.com/api");
  assert.equal(sandbox?.tokenUrl, "https://login.kekademo.com/connect/token");
  assert.equal(
    kekaConfig({ ...ENV, KEKA_TOKEN_URL: "https://login.kekad.com/connect/token" })?.tokenUrl,
    "https://login.kekad.com/connect/token",
  );
  assert.equal(kekaConfig({ ...ENV, KEKA_TOKEN_URL: "http://insecure" }), null);
});

test("a Keka job becomes a job post in our layout", () => {
  const row = mapJob(job());
  assert.equal(row.keka_job_id, "job-1");
  assert.equal(row.source, "keka");
  assert.equal(row.title, "SAP FICO Consultant");
  assert.equal(row.location, "Bhubaneswar, Bengaluru");
  assert.equal(row.employment_type, "Full Time");
  assert.equal(row.experience, "4-7 years");
  assert.equal(row.overview, "Join our finance team.");
  assert.equal(row.description, "You will run S/4HANA rollouts.");
  assert.equal(row.responsibilities, "Lead fit-gap workshops\nConfigure GL & AP");
  assert.equal(row.requirements, "CA or MBA Finance");
  assert.equal(row.skills, "SAP FICO, S/4HANA");
  assert.equal(row.posted_at, "2026-11-20T05:30:00.000Z");
});

test("job types and locations fall back sensibly", () => {
  const row = mapJob(
    job({ jobType: 2, jobLocations: [], publishedOn: "nonsense", createdOn: null }),
    new Date("2026-11-30T00:00:00Z"),
  );
  assert.equal(row.employment_type, "Full Time");
  assert.equal(row.location, "India");
  assert.equal(row.posted_at, "2026-11-30T00:00:00.000Z");
  assert.equal(mapJob(job({ jobType: "internship" })).employment_type, "Internship");
});

test("only jobs Keka lists on the careers site are shown", () => {
  assert.equal(isListed(job()), true);
  assert.equal(isListed(job({ canListOnCareersSite: false })), false);
  assert.equal(isListed(job({ canListOnCareersSite: null })), false);
  assert.equal(isListed(job({ publishedOn: null })), false);
  assert.equal(isListed(job({ status: "Archived" })), false);
  assert.equal(isListed(job({ status: 1 }), ["1"]), true);
  assert.equal(isListed(job({ status: 3 }), ["1"]), false);
});

test("HTML descriptions keep their paragraphs and bullets", () => {
  assert.equal(
    htmlToText("<p>A &amp; B</p><ul><li>One</li><li>Two&nbsp;</li></ul><script>x()</script>"),
    "A & B\n\n- One\n- Two",
  );
  const s = sections("About the role\nGreat team.\n\nResponsibilities:\n- Build\n- Test\nSkills\n- ABAP");
  assert.equal(s.overview, "Great team.");
  assert.equal(s.responsibilities, "Build\nTest");
  assert.equal(s.skills, "ABAP");
});

test("the sync opens listed jobs, closes the rest, and never closes on an empty answer", () => {
  const now = new Date("2026-11-30T10:00:00Z");
  const existing = [
    { id: "a", keka_job_id: "job-1", status: "open", closed_at: null },
    { id: "b", keka_job_id: "job-2", status: "open", closed_at: null },
    { id: "c", keka_job_id: "job-3", status: "closed", closed_at: "2026-11-01T00:00:00Z" },
  ];
  const plan = planSync(
    [job(), job({ id: "job-2", canListOnCareersSite: false }), job({ id: "job-4" })],
    existing,
    now,
  );
  assert.deepEqual(
    plan.upserts.map((u) => [u.keka_job_id, u.status]),
    [
      ["job-1", "open"],
      ["job-4", "open"],
    ],
  );
  assert.deepEqual(plan.close, [{ id: "b", closed_at: "2026-11-30T10:00:00.000Z" }]);

  // An empty answer closes one or two roles normally (HR closed them)...
  const fewer = planSync([], existing, now);
  assert.equal(fewer.skippedClosing, false);
  assert.equal(fewer.close.length, 2);
  // ...but never three or more at once (more likely a Keka problem).
  const many = [...existing, { id: "d", keka_job_id: "job-5", status: "open", closed_at: null }];
  const empty = planSync([], many, now);
  assert.equal(empty.skippedClosing, true);
  assert.deepEqual(empty.close, []);
});

test("no-key mode reads Keka's public careers feed", async () => {
  assert.equal(kekaPublicConfig({}), null);
  assert.equal(kekaPublicConfig({ ...PUBLIC_ENV, KEKA_CAREERS_ID: "not-an-id" }), null);
  const cfg = kekaPublicConfig(PUBLIC_ENV)!;
  assert.equal(
    cfg.feedUrl,
    "https://in2itebs.keka.com/careers/api/embedjobs/default/active/e8d0f704-5505-4f9d-86f2-50f71665d03d",
  );
  const now = new Date("2026-11-30T15:00:00Z");
  const feed = [
    {
      id: "8d1f0c2e-1111-4a2b-9c3d-000000000001",
      title: "SAP ABAP Developer",
      jobLocations: [{ name: "Bhubaneswar", city: "Bhubaneswar", countryName: "India" }],
      experience: "3",
      jobType: 2,
      departmentName: "SAP",
      publishedSinceDays: 4,
    },
    { id: null, title: "broken" },
  ];
  const fake = (async (url: string) => {
    assert.equal(url, cfg.feedUrl);
    return Response.json(feed);
  }) as typeof fetch;
  const jobs = await listPublicJobs(cfg, fake, now);
  assert.equal(jobs.length, 1);
  const row = mapJob(jobs[0], now);
  assert.equal(row.keka_job_id, "8d1f0c2e-1111-4a2b-9c3d-000000000001");
  assert.equal(row.title, "SAP ABAP Developer");
  assert.equal(row.location, "Bhubaneswar");
  assert.equal(row.employment_type, "Full Time");
  assert.equal(row.experience, "3+ years");
  assert.equal(row.posted_at, "2026-11-26T00:00:00.000Z");
  assert.equal(row.keka_url, "https://in2itebs.keka.com/careers/jobdetails/8d1f0c2e-1111-4a2b-9c3d-000000000001");
  assert.equal(isListed(jobs[0]), true);
  assert.equal(fromPublic({ id: 7, title: "Intern", jobType: 1 }, cfg, now)?.jobType, "Part Time");
  await assert.rejects(listPublicJobs(cfg, (async () => new Response("x", { status: 500 })) as typeof fetch));
});

test("HR's application email lists the details that were given", () => {
  assert.deepEqual(applicationAlertTo({ APPLICATION_NOTIFY_EMAIL: "hr@in2itebs.com, bad, talent@in2itebs.com" }), [
    "hr@in2itebs.com",
    "talent@in2itebs.com",
  ]);
  assert.deepEqual(applicationAlertTo({}), []);
  const rows = applicationRows(
    {
      role_applied: "SAP ABAP Developer",
      name: "Asha",
      email: "a@b.in",
      phone: "98765",
      source: "chatbot",
      notice_period: null,
    },
    { location: "Bhubaneswar" },
  );
  assert.deepEqual(rows, [
    ["Role", "SAP ABAP Developer"],
    ["Location of role", "Bhubaneswar"],
    ["Name", "Asha"],
    ["Email", "a@b.in"],
    ["Phone", "98765"],
    ["Applied through", "Website assistant"],
  ]);
});

test("Keka pages are read as a bare list or wrapped", () => {
  assert.equal(readPage([job()]).items.length, 1);
  const wrapped = readPage({ data: [job(), { nope: true }], pageNumber: 1, totalPages: 2 });
  assert.equal(wrapped.items.length, 1);
  assert.equal(wrapped.hasNext, true);
  assert.equal(readPage({ data: [], nextPage: null }).hasNext, false);
});

test("the candidate id is found however Keka returns it", () => {
  assert.equal(candidateId('"3f2c9a1e-0000-4000-8000-000000000001"'), "3f2c9a1e-0000-4000-8000-000000000001");
  assert.equal(candidateId('{"data":{"candidateId":"cand-42"}}'), "cand-42");
  assert.equal(candidateId('{"id":"cand-7"}'), "cand-7");
  assert.equal(candidateId("cand-0000123"), "cand-0000123");
  assert.equal(candidateId('{"succeeded":true}'), null);
  assert.equal(candidateId(""), null);
});

test("names and phone numbers go to Keka in its shape", () => {
  assert.deepEqual(toCandidate({ name: "Asha Rani Mohanty", email: " a@b.in ", phone: "98765 43210" }), {
    firstName: "Asha",
    lastName: "Rani Mohanty",
    email: "a@b.in",
    phone: { countryCode: "+91", mobileNumber: "9876543210" },
  });
  assert.equal(toCandidate({ name: "Ravi" }).lastName, ".");
  assert.deepEqual(splitPhone("+91 98765-43210"), { countryCode: "+91", mobileNumber: "9876543210" });
  assert.deepEqual(splitPhone("+44 7700 900123"), { countryCode: "+44", mobileNumber: "7700900123" });
  assert.equal(splitPhone("123"), null);
});

test("a closed role keeps its page for 60 days", () => {
  const now = Date.parse("2026-11-30T00:00:00Z");
  assert.equal(closedRecently({ status: "closed", closed_at: "2026-11-20T00:00:00Z" }, 60, now), true);
  assert.equal(closedRecently({ status: "closed", closed_at: "2026-09-01T00:00:00Z" }, 60, now), false);
  assert.equal(closedRecently({ status: "closed", closed_at: null }, 60, now), false);
  assert.equal(closedRecently({ status: "open", closed_at: "2026-11-20T00:00:00Z" }, 60, now), false);
});

test("the client signs in once, pages through jobs and adds a candidate", async () => {
  const cfg = kekaConfig(ENV)!;
  const calls: { url: string; method: string; body?: unknown }[] = [];
  const fake = (async (url: string, init: RequestInit = {}) => {
    calls.push({ url, method: init.method ?? "GET", body: init.body });
    if (url === cfg.tokenUrl) return Response.json({ access_token: "tok", expires_in: 86400, token_type: "Bearer" });
    assert.equal((init.headers as Record<string, string>).authorization, "Bearer tok");
    if (url.includes("/v1/hire/jobs?pageNumber=1"))
      return Response.json({ data: [job()], pageNumber: 1, totalPages: 2 });
    if (url.includes("/v1/hire/jobs?pageNumber=2"))
      return Response.json({ data: [job({ id: "job-2" })], pageNumber: 2, totalPages: 2 });
    if (url.endsWith("/v1/hire/jobs/job-1/candidate")) return new Response('"cand-1"');
    return new Response("nope", { status: 404 });
  }) as typeof fetch;
  const client = kekaClient(cfg, fake);
  const jobs = await client.listJobs();
  assert.deepEqual(
    jobs.map((j) => j.id),
    ["job-1", "job-2"],
  );
  const id = await client.createCandidate(
    "job-1",
    toCandidate({ name: "Asha Rani", email: "a@b.in", phone: "9876543210" }),
  );
  assert.equal(id, "cand-1");
  assert.equal(calls.filter((c) => c.url === cfg.tokenUrl).length, 1);
  const tokenBody = String(calls[0].body);
  assert.match(tokenBody, /grant_type=kekaapi/);
  assert.match(tokenBody, /api_key=api-key/);
  const created = JSON.parse(String(calls.at(-1)?.body));
  assert.deepEqual(created, {
    firstName: "Asha",
    lastName: "Rani",
    email: "a@b.in",
    // Keka refuses an object ("Invalid phone field Format"); it takes [countryCode, mobileNumber].
    phone: ["+91", "9876543210"],
  });
});

test("Keka roles are applied for on Keka's own form until the API is connected", () => {
  const jobUrl = "https://in2itebs.keka.com/careers/jobdetails/8d1f0c2e-1111-4a2b-9c3d-000000000001";
  const apply = "https://in2itebs.keka.com/careers/applyjob/8d1f0c2e-1111-4a2b-9c3d-000000000001?source=website";
  assert.equal(kekaApplyUrl(jobUrl), apply);
  assert.equal(
    kekaApplyUrl("https://in2itebs.keka.com/careers/hr/jobdetails/42"),
    "https://in2itebs.keka.com/careers/hr/applyjob/42?source=website",
  );
  assert.equal(kekaApplyUrl("https://evil.example.com/careers/jobdetails/1"), null);
  assert.equal(kekaApplyUrl("http://in2itebs.keka.com/careers/jobdetails/1"), null);
  assert.equal(kekaApplyUrl(null), null);
  // Keka role, no API: apply on Keka.
  assert.equal(applyOnKeka({ source: "keka", keka_url: jobUrl }, false), apply);
  // Keka role with the API: our form, sent into Keka by the server.
  assert.equal(applyOnKeka({ source: "keka", keka_url: jobUrl }, true), null);
  // Roles typed in /admin: always our form.
  assert.equal(applyOnKeka({ source: "admin", keka_url: null }, false), null);
  assert.equal(applyOnKeka({}, false), null);
});

test("the careers feed's experience reads as years, whether a number or a range", () => {
  const exp = (experience: string) => kekaExperience({ id: "1", title: "t", experience });
  assert.equal(exp("3"), "3 years");
  assert.equal(exp("5-8"), "5–8 years");
  assert.equal(exp("5 - 8"), "5–8 years");
  assert.equal(exp("2-5 years"), "2-5 years");
  assert.equal(exp(""), "");
});

// The application form Keka returned for In2IT's test job on 3 Dec 2026 (ids shortened).
const KEKA_FIELDS: KekaField[] = readFields({
  data: [
    { fieldName: "First Name", id: "firstName", required: true, fieldType: 1, fieldOptions: [] },
    { fieldName: "Email", id: "email", required: true, fieldType: 1, fieldOptions: [] },
    { fieldName: "Mobile Phone", id: "phone", required: true, fieldType: 1, fieldOptions: [] },
    { fieldName: "Expected Salary", id: "expectedSalary", required: true, fieldType: 1, fieldOptions: [] },
    { fieldName: "Available To Join (in days)", id: "availability", required: true, fieldType: 9, fieldOptions: [] },
    {
      fieldName: "Notice Period",
      id: "notice-id",
      required: true,
      fieldType: 5,
      fieldOptions: [
        { id: "opt-serving", value: "Serving" },
        { id: "opt-immediate", value: "Immediate Joiner" },
      ],
    },
    { fieldName: "Current/Previous Organization", id: "org-id", required: false, fieldType: 1, fieldOptions: [] },
    { id: "", fieldName: "broken" },
  ],
});

const formOf = (entries: Record<string, string | string[]>) => ({
  getAll: (name: string) => {
    const v = entries[name];
    return v == null ? [] : Array.isArray(v) ? v : [v];
  },
});

test("a Keka job's own questions: the base form's fields are not asked twice", () => {
  assert.equal(KEKA_FIELDS.length, 7);
  assert.deepEqual(
    formQuestions(KEKA_FIELDS).map((f) => f.id),
    ["expectedSalary", "availability", "notice-id", "org-id"],
  );
});

test("answers are checked against the job's fields and sent in Keka's shape", () => {
  const missing = readAnswers(formOf({ kq_expectedSalary: "1200000" }), KEKA_FIELDS);
  assert.match(missing.error ?? "", /Available To Join/);
  const wrongOption = readAnswers(
    formOf({ kq_expectedSalary: "1200000", kq_availability: "30", "kq_notice-id": "made-up" }),
    KEKA_FIELDS,
  );
  assert.match(wrongOption.error ?? "", /choose an option/);
  const notNumber = readAnswers(formOf({ kq_expectedSalary: "a lot" }), KEKA_FIELDS);
  assert.match(notNumber.error ?? "", /enter a number/);

  const ok = readAnswers(
    formOf({ kq_expectedSalary: "12,00,000", kq_availability: "30", "kq_notice-id": "opt-immediate" }),
    KEKA_FIELDS,
  );
  assert.equal(ok.error, undefined);
  assert.deepEqual(ok.answers, { expectedSalary: "1200000", availability: "30", "notice-id": "opt-immediate" });
  // As Keka accepted it on in2itebs.keka.com: money as [currency, number], the rest as strings.
  assert.deepEqual(toKekaExtra(ok.answers, KEKA_FIELDS), {
    expectedSalary: ["INR", 1200000],
    availability: "30",
    "notice-id": "opt-immediate",
  });
  assert.equal(answerText(ok.answers, KEKA_FIELDS, /notice/i), "Immediate Joiner");
  assert.ok(answerLines(ok.answers, KEKA_FIELDS).includes("Notice Period: Immediate Joiner"));
});

test("the job's answers go to Keka with the candidate", async () => {
  const calls: { url: string; body?: unknown }[] = [];
  const fake = (async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), body: init?.body });
    if (String(url).includes("/connect/token"))
      return new Response(JSON.stringify({ access_token: "t", expires_in: 86400 }), { status: 200 });
    return new Response(JSON.stringify({ data: "cand-1", succeeded: true }), { status: 200 });
  }) as typeof fetch;
  const cfg = kekaConfig({
    KEKA_ENABLED: "true",
    KEKA_COMPANY: "in2itebs",
    KEKA_CLIENT_ID: "id",
    KEKA_CLIENT_SECRET: "secret",
    KEKA_API_KEY: "api-key",
    KEKA_SYNC_SECRET: "a-sync-secret-of-24-chars+",
  });
  assert.ok(cfg);
  const id = await kekaClient(cfg, fake).createCandidate("job-1", {
    ...toCandidate({ name: "Asha Rani", email: "a@b.in", phone: "+91 98765 43210" }),
    extra: toKekaExtra({ expectedSalary: "900000", "notice-id": "opt-serving" }, KEKA_FIELDS),
  });
  assert.equal(id, "cand-1");
  const sent = JSON.parse(String(calls.at(-1)?.body));
  assert.deepEqual(sent.expectedSalary, ["INR", 900000]);
  assert.equal(sent["notice-id"], "opt-serving");
  assert.deepEqual(sent.phone, ["+91", "9876543210"]);
});

test("API jobs show the job type code and the experience range as words", () => {
  const at = new Date("2026-12-04T00:00:00Z");
  assert.equal(mapJob(job({ jobType: "2" }), at).employment_type, "Full Time");
  assert.equal(mapJob(job({ jobType: 2 }), at).employment_type, "Full Time");
  assert.equal(mapJob(job({ jobType: "1" }), at).employment_type, "Part Time");
  assert.equal(mapJob(job({ jobType: "9" }), at).employment_type, "Full Time");
  assert.equal(mapJob(job({ experience: "5-8" }), at).experience, "5–8 years");
  assert.equal(mapJob(job({ experience: "3" }), at).experience, "3 years");
  assert.equal(mapJob(job({ experience: "4-7 years" }), at).experience, "4-7 years");
});
