import type { MetadataRoute } from "next";
import { servicePages } from "@/content/legacy-services";
import { enterpriseSystemsServices, retiredServiceSlugs } from "@/content/services-v1/enterprise-systems";
import { erpAreaPages } from "@/content/services-v1/erp-areas";
import { advisoryPages } from "@/content/advisory";
import { industries } from "@/content/industries";
import { legacyIndustries } from "@/content/legacy-industries";

import { publicCaseStudies } from "@/content/case-studies";
import { contentUpdated } from "@/content/site";
import { SITE_URL } from "@/lib/utils";
import { getCms } from "@/lib/cms/content";
import { livePagePaths } from "@/lib/builder/store";
import { getListedOpenings } from "@/lib/cms/store";
import { jobPath } from "@/lib/careers";
import { arabicUae, arabicValidated, regionList, regionPath } from "@/content/regions";

/**
 * Canonical route inventory. All paths use trailing slashes.
 *
 * Rule: a sitemap lists pages that return 200, never ones that redirect. Every path retired in the
 * November 2026 restructure was removed from this list on the same day its route folder was
 * deleted, and lives on only in content/redirects.mjs. If you delete a route, delete it here too.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Articles as published in /admin/content, including ones added there.
  const articles = (await getCms()).articles.filter((a) => !a.href);
  const staticPaths = [
    "/",
    // What we do
    "/services/",
    "/services/how-we-price/",
    "/services/ecc-prism/brief/",
    // Proof
    "/industries/",
    "/our-work/",
    "/insights/",
    // Company
    "/about/",
    "/about/who-we-are/",
    "/about/our-leadership/",
    // Region pages (content/regions.ts). The Arabic UAE page joins once it has been checked.
    ...regionList.map((r) => regionPath(r.code)),
    ...(arabicValidated ? [arabicUae.path] : []),
    "/about/awards/",
    "/about/markets/",
    // Careers
    "/careers/",
    // Contact and legal
    "/contact/",
    "/legal/privacy-policy/",
    "/legal/disclaimer/",
  ];

  const dynamicPaths = [
    // every service page, pillar hubs included; the Enterprise Systems capabilities replaced five
    // product pages on 17 Dec 2026
    ...[
      ...new Set([
        ...servicePages.map((p) => p.slug).filter((slug) => !retiredServiceSlugs.includes(slug)),
        ...enterpriseSystemsServices.map((p) => p.slug),
      ]),
    ].map((slug) => `/services/${slug}/`),
    ...advisoryPages.map((p) => `/services/advisory/${p.slug}/`), // the four Advisory service pages
    ...erpAreaPages.map((p) => `/services/erp-transformation/${p.slug}/`), // ERP business areas (17 Dec 2026)
    ...industries.map((i) => `/industries/${i.slug}/`),
    ...legacyIndustries.map((i) => `/industries/${i.slug}/`),
    ...articles.map((p) => `/insights/${p.slug}/`),
    // Every published study, not only the named ones.
    //
    // This filtered on `named` and therefore listed nothing at all, because the house style is to
    // publish anonymously: sixteen case-study pages were being prerendered, linked from
    // /our-work/, and left out of the sitemap. The filter conflated two different things —
    // whether a client is named, and whether the study publishes. `publicCaseStudies` already
    // answers the second, which is the only one a sitemap cares about.
    ...publicCaseStudies.map((c) => `/our-work/${c.slug}/`),
  ];

  // Pages published from the admin's page builder.
  const built = await livePagePaths();
  // Every open job post (from Keka's careers feed, or written in /admin/openings).
  // Never the Keka sample roles (lib/keka/sample.ts, ids 5a3c1f00-0000-4000-8000-…): they are
  // demonstration rows, and the demo's sitemap was sending crawlers to two of them that 404.
  const jobs = (await getListedOpenings().catch(() => []))
    // A role that carries its own link has no page here.
    .filter((o) => !o.href)
    .filter((o) => !o.id.startsWith("5a3c1f00-0000-4000-8000-"))
    .map((o) => jobPath(o));

  const all = Array.from(new Set([...staticPaths, ...dynamicPaths, ...built, ...jobs]));

  const dateFor = (path: string) => {
    const slug = path.match(/^\/insights\/([^/]+)\/$/)?.[1];
    const articleDate = slug ? (articles.find((i) => i.slug === slug)?.date ?? "") : "";
    return new Date(articleDate || contentUpdated);
  };

  return all.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: dateFor(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
