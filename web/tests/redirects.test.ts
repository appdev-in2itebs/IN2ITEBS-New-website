import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { redirects, goneSources } from "../content/redirects.mjs";

/**
 * Legacy URLs that must keep resolving, with the page they must land on.
 *
 * Updated 12 November 2026 for the flat service URLs and the nine-industry list. Where a
 * destination changed, it changed because the page it used to point at no longer exists — not
 * because the requirement went away. Entries are never deleted from this list; a URL that once
 * earned a click keeps its destination.
 */
const required: [string, string][] = [
  [
    "/how-rise-with-sap-s-4hana-cloud-can-transform-your-business",
    "/insights/how-rise-with-sap-s-4hana-cloud-can-transform-your-business/",
  ],
  [
    "/revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions",
    "/insights/revolutionizing-hr-with-sap-successfactors-a-strategic-approach-to-modern-hcm-solutions/",
  ],
  [
    "/igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas",
    "/insights/igniting-organizational-potential-sap-successfactors-ai-innovations-revealed-at-sap-successconnect-las-vegas/",
  ],
  // The two SAP paths got their own ported pages on 2026-09-17; the legacy URLs follow the page
  // that is actually about them, not the one comparing them.
  ["/grow-with-sap", "/insights/grow-with-sap/"],
  ["/sap-grow-fast", "/services/converged-pulse/"],
  ["/sap-rise-with-sap", "/services/erp-transformation/"],
  ["/other-enterprise-solutions", "/services/enterprise-systems/"],
  ["/grow-with-sap-leadership-forum-event", "/services/erp-transformation/"],
  // 15 Dec 2026: the two packages are services, not articles; their article pages went.
  ["/in2it-ebs-simplify-hiring", "/services/hr-and-payroll/"],
  ["/in2it-ebs-simplify-talent-2", "/services/hr-and-payroll/"],
  ["/insights/in2it-ebs-simplify-hiring", "/services/hr-and-payroll/"],
  ["/insights/in2it-ebs-simplify-talent-2", "/services/hr-and-payroll/"],
  ["/sap-successfactors-partner-in-india", "/services/hr-and-payroll/"],
  ["/sap-success-factors-in-bangalore", "/services/hr-and-payroll/"],
  ["/sap-successfactors-partner-in-mumbai", "/services/hr-and-payroll/"],
  ["/sap-successfactors-partner-in-chennai", "/services/hr-and-payroll/"],
  ["/sap-successfactors-partner-in-delhi", "/services/hr-and-payroll/"],
  ["/sap-successfactors-partner-in-kolkata", "/services/hr-and-payroll/"],
  ["/sap-success-factors-in-hyderabad", "/services/hr-and-payroll/"],
  ["/sap-success-factors-in-bhubaneswar", "/services/hr-and-payroll/"],
  ["/unlock-the-power-of-hr-technology-transformation", "/services/hr-and-payroll/"],
  ["/unlock-the-power-of-hr-technology-transformation-register-now", "/services/hr-and-payroll/"],
  ["/unlock-the-power-of-hr-technology-transformation-register-now1", "/services/hr-and-payroll/"],
  ["/join-our-team", "/careers/"],
  ["/apply-now", "/careers/"],
  ["/our-culture", "/careers/"],
  ["/sap-and-success-factor-consultant", "/careers/"],
  ["/events-celebrations-3", "/careers/"],
  ["/careers/our-culture", "/careers/"],
  ["/careers/events-celebrations", "/careers/"],
  ["/faq", "/contact/"],
  ["/dharmendra-sharma", "/about/our-leadership/"],
  ["/anil-kumar-soleti", "/about/our-leadership/"],
  ["/rajat-kapoor", "/about/our-leadership/"],
  ["/news/page/2", "/insights/"],
  ["/global-webinar", "/insights/"],
];
const gone = [
  "/attract-and-retain-quality-high-paying-customers",
  "/coronavirus-lockdown-leads-to-more-gaming-and-e-sports",
  "/future-where-technology-creates-good-jobs",
  "/live-stream-from-awwwards-showcasing-trends",
  "/solutions-for-all-small-and-large-business",
  "/what-you-do-today-improve-your-tomorrows",
  "/case",
  "/case/:path*",
  "/event",
  "/event/:path*",
];

test("every required legacy URL redirects to its new home", () => {
  const map = new Map(redirects.map((r) => [r.source, r.destination]));
  for (const [source, destination] of required) assert.equal(map.get(source), destination, source);
});
test("redirect destinations resolve to a route directory", () => {
  for (const r of redirects) {
    const target = r.destination.replace(/#.*$/, "");
    assert.ok(target.endsWith("/"), `${r.destination} needs a trailing slash`);
    const dir = path.join(process.cwd(), "app", target);
    const dynamicParent = path.join(process.cwd(), "app", target.split("/").slice(0, -2).join("/"), "[slug]");
    assert.ok(
      existsSync(path.join(dir, "page.tsx")) || existsSync(dynamicParent),
      `${r.source} -> ${r.destination} has no page`,
    );
  }
  const sources = new Set(redirects.map((r) => r.source));
  for (const r of redirects)
    assert.ok(!sources.has(r.destination.replace(/\/$/, "")), `${r.source} chains into another redirect`);
});
test("theme-demo URLs are listed as gone, not redirected", () => {
  for (const g of gone) assert.ok(goneSources.includes(g), g);
  const sources = new Set(redirects.map((r) => r.source));
  for (const g of goneSources) assert.ok(!sources.has(g), `${g} is both gone and redirected`);
});

/**
 * A redirect is a safety net for links we do not control — not a way of linking inside our own
 * site. The November 2026 restructure deleted sixteen route folders, and the pages that linked to
 * them kept working only because the redirect map caught them. That is invisible rot: the link
 * still resolves, so nobody notices until the redirect is retired.
 *
 * These two tests make it visible. If one fails, fix the link, not the test.
 */
const INTERNAL_PATH = /["'`]((?:\/(?!\/)[a-z0-9-]+)+\/?)["'`]/g;
/** Paths that are not pages: API routes, static assets and the file-system route segments. */
const NOT_A_PAGE =
  /^\/(api|_next|admin|logos|brand|heroes|images|img|video|videos|diagrams|fonts|icons|photos|hero|rest|auth|storage|speech-to-text|text-to-speech|translate|path|404|opengraph-image)\b/;
/** Dynamic routes, which have no literal path to compare against. */
const DYNAMIC = [
  /^\/insights\/[^/]+\/$/,
  /^\/our-work\/[^/]+\/$/,
  /^\/industries\/[^/]+\/$/,
  /^\/services\/[^/]+\/$/,
  /^\/careers\/(current-openings|apply)\/[^/]+\/$/,
];

const sourceSet = new Set(redirects.map((r) => r.source.replace(/\/?$/, "/")));

test("no page links to a URL that only redirects", () => {
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(tsx?|mjs)$/.test(entry) || full.includes("redirects.mjs")) continue;
      const source = readFileSync(full, "utf8");
      for (const m of source.matchAll(INTERNAL_PATH)) {
        const p = m[1].endsWith("/") ? m[1] : `${m[1]}/`;
        if (NOT_A_PAGE.test(p) || DYNAMIC.some((r) => r.test(p))) continue;
        if (sourceSet.has(p)) offenders.push(`${path.relative(process.cwd(), full)}: ${p}`);
      }
    }
  };
  for (const dir of ["app", "components", "content", "lib"]) walk(path.join(process.cwd(), dir));
  assert.deepEqual([...new Set(offenders)], []);
});

test("the sitemap lists no URL that redirects", async () => {
  const { default: sitemap } = await import("../app/sitemap");
  const listed = (await sitemap()).map((e) => new URL(e.url).pathname);
  assert.deepEqual(
    listed.filter((p) => sourceSet.has(p)),
    [],
  );
});

/**
 * Every page has exactly one accountable role.
 *
 * The November 2026 audit found someone else's vision statement on the About page, withdrawn ISO
 * standards on the certification page and two main navigation items returning 404. None of that
 * was a bad decision; it was nobody being answerable for noticing. This test is the friction that
 * stops a page shipping without an owner — about thirty seconds, once.
 */
test("every page in the sitemap has an accountable owner", async () => {
  const { default: sitemap } = await import("../app/sitemap");
  const { ownerOf } = await import("../content/page-owners");
  const unowned = (await sitemap()).map((e) => new URL(e.url).pathname).filter((p) => !ownerOf(p));
  assert.deepEqual(unowned, []);
});

/**
 * Every owning role resolves to a mailbox that exists.
 *
 * All ten were confirmed live on 18 November 2026. The failure this guards against is the next
 * role: somebody adds a ninth owner with a ninth alias, nobody creates the alias, and a page's
 * accountable contact quietly bounces. The register is only useful if the address at the end of
 * it works, so the build says so rather than a person noticing.
 *
 * It does NOT prove anybody reads the mailbox. That one needs a human.
 */
/**
 * Every published case study is in the sitemap.
 *
 * The sitemap filtered on `named`, which listed nothing: the house style publishes anonymously,
 * so no study is ever named, and sixteen pages of our best evidence were invisible to search
 * while being linked from /our-work/. Pinned because the same conflation — "anonymous" with
 * "not for publication" — is an easy one to make twice.
 */
test("every published case study is in the sitemap", async () => {
  const { default: sitemap } = await import("../app/sitemap");
  const { publicCaseStudies } = await import("../content/case-studies");
  const paths = new Set((await sitemap()).map((e) => new URL(e.url).pathname));
  const missing = publicCaseStudies.map((c) => `/our-work/${c.slug}/`).filter((p) => !paths.has(p));
  assert.deepEqual(missing, []);
});

test("every owning role resolves to a mailbox that exists", async () => {
  const { mailboxes, existingMailboxes } = await import("../content/page-owners");
  const missing = Object.entries(mailboxes)
    .filter(([, address]) => !existingMailboxes.has(address))
    .map(([role, address]) => `${role} -> ${address}`);
  assert.deepEqual(missing, []);
});

/**
 * Legal and privacy enquiries reach Legal, not the catch-all.
 *
 * A data subject request under the DPDP Act carries a statutory response window, and it used to
 * land in info@ alongside everything else. Pinned because it is the kind of routing that gets
 * reverted by a well-meaning find-and-replace.
 */
/**
 * The address the site SHOWS and the address an enquiry GOES TO are different settings.
 *
 * They were one field, and lead delivery ignored it anyway. If a future change collapses them
 * again, a visitor-facing catch-all becomes the new-business inbox without anybody deciding to
 * do that — so the distinction is pinned.
 */
test("displayed contact and lead delivery are separate settings", async () => {
  const { defaultSettings } = await import("../lib/cms/settings");
  const { contact } = defaultSettings;
  assert.equal(contact.email, "info@in2itebs.com", "the site shows the catch-all");
  assert.equal(contact.salesEmail, "sales@in2itebs.com", "enquiries are delivered to new business");
  assert.notEqual(contact.email, contact.salesEmail);
  const unique = new Set([contact.email, contact.salesEmail, contact.hrEmail, contact.accountsEmail]);
  assert.equal(unique.size, 4, "one mailbox, one job");
});

test("the disclaimer sends enquiries to legal@, not to info@", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL(`../app/legal/disclaimer/page.tsx`, import.meta.url), "utf8");
  assert.match(source, /mailto:legal@in2itebs\.com/, "the disclaimer should contact legal@");
  assert.doesNotMatch(source, /mailto:info@in2itebs\.com/, "the disclaimer should not contact info@");
});

/**
 * The Privacy Notice (Legal, 4 Dec 2026) names a Grievance Officer at info@ and asks for "Privacy
 * request" in the subject, so DPDP requests can be picked out of the shared inbox. Pinned so the
 * address and the subject line stay as the approved notice says.
 */
test("the privacy notice sends requests to the Grievance Officer as the notice says", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL(`../app/legal/privacy-policy/page.tsx`, import.meta.url), "utf8");
  assert.match(source, /PRIVACY_EMAIL = "info@in2itebs\.com"/);
  assert.match(source, /encodeURIComponent\("Privacy request"\)/);
  assert.match(source, /Grievance Officer/);
  assert.match(source, /Raveena Choube/);
});

/** Analytics only after consent, as the Privacy Notice promises. */
test("Google Tag Manager loads only from the cookie banner, after consent", async () => {
  const { readFile } = await import("node:fs/promises");
  const layout = await readFile(new URL(`../app/layout.tsx`, import.meta.url), "utf8");
  assert.doesNotMatch(layout, /GoogleTagManager/, "the layout must not load GTM unconditionally");
  assert.match(layout, /<CookieConsent \/>/);
  const banner = await readFile(new URL(`../components/layout/cookie-consent.tsx`, import.meta.url), "utf8");
  assert.match(banner, /if \(consent === "analytics"\) loadGoogleTagManager\(\)/);
});
