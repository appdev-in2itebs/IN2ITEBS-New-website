import { servicePages, type ServicePage } from "@/content/legacy-services";
import { enterpriseSystemsServices, retiredServiceSlugs } from "@/content/services-v1/enterprise-systems";
import { erpAreaPages } from "@/content/services-v1/erp-areas";
import { getFastTrack } from "@/content/services-v1/fast-tracks";
import { getSectorPageV1 } from "@/content/industries-v1-pages";
import { legacyIndustries, type LegacyIndustry } from "@/content/legacy-industries";
import { partnerPages, type PartnerPage } from "@/content/partner-pages";
import { offices as shippedOffices } from "@/content/offices";
import { leadership as shippedLeadership } from "@/content/leadership";
import { publicCaseStudies } from "@/content/case-studies";
import type { Leader, Office } from "@/content/types";
import { tokens, type SiteEntry } from "./engine";

/**
 * Everything on the site the assistant may point to, built from the same typed content modules the
 * pages render. A new service, industry or partner page is searchable as soon as it is deployed.
 */
const clip = (text: string, max = 220) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

/** A page's own words for the assistant: its introduction and what each section covers. */
const detailOf = (intro: string[], sections: { title: string; body?: string }[]) =>
  clip(
    [intro.slice(0, 2).join(" "), sections.length ? `Covers: ${sections.map((s) => s.title).join("; ")}.` : ""]
      .filter(Boolean)
      .join(" "),
    900,
  );

type Sources = {
  services: ServicePage[];
  industries: LegacyIndustry[];
  partners: PartnerPage[];
  offices: Office[];
  leadership?: Leader[];
};
const shipped: Sources = {
  services: servicePages,
  industries: legacyIndustries,
  partners: partnerPages,
  offices: shippedOffices,
  leadership: shippedLeadership,
};

/** Every leader's full profile is on /about/our-leadership/ since 2 December 2026, each at its own anchor. */
export const leaderUrl = (leader: Leader, i: number) =>
  i === 0 || /managing director/i.test(leader.title)
    ? "/about/our-leadership/"
    : `/about/our-leadership/#${leader.slug}`;

/** "Chief Operating Officer (COO)" → ["coo"]; "Managing Director" → ["md"]. */
const titleShort = (title: string) => {
  const inBrackets = title.match(/\(([A-Z]{2,5})\)/)?.[1];
  const initials = title
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("");
  return [...new Set([inBrackets, initials].filter((x): x is string => !!x && x.length >= 2))].map((x) =>
    x.toLowerCase(),
  );
};

/** The search index over the given content: the shipped text by default, the edited text when passed. */
export function siteIndex(sources: Sources = shipped): SiteEntry[] {
  const { services, industries, partners, offices, leadership = shippedLeadership } = sources;
  const entries: SiteEntry[] = [];
  for (const page of services) {
    // The five product pages became Enterprise Systems capabilities (17 Dec 2026); see below.
    if (retiredServiceSlugs.includes(page.slug)) continue;
    // The six Fast tracks render content/services-v1/fast-tracks.ts, so the assistant reads that too,
    // with the terms (timeline, scope, price) a visitor is most likely to ask about.
    const offer = getFastTrack(page.slug);
    if (offer) {
      entries.push({
        title: offer.name,
        summary: clip(offer.metaDescription),
        url: `/services/${offer.slug}/`,
        detail: clip(
          [
            offer.sub,
            ...offer.terms.map((t) => `${t.label}: ${t.value}.`),
            ...offer.whatWeDo.items.map((i) => `${i.title}. ${i.body}`),
          ].join(" "),
          900,
        ),
        keywords: [...tokens(offer.slug.replace(/-/g, " ")), ...offer.whatWeDo.items.flatMap((i) => tokens(i.title))],
      });
      continue;
    }
    entries.push({
      title: page.name,
      summary: clip(page.metaDescription || page.intro[0] || ""),
      url: `/services/${page.slug}/`,
      detail: detailOf(page.intro, page.sections),
      keywords: [...tokens(page.slug.replace(/-/g, " ")), ...page.sections.flatMap((s) => tokens(s.title))],
    });
  }
  // The Enterprise Systems capability pages live in content/services-v1, with the products they
  // cover as keywords so "RISE with SAP" or "Workday" still finds the right page.
  const legacySlugs = new Set(services.map((page) => page.slug));
  for (const page of enterpriseSystemsServices.filter((p) => !legacySlugs.has(p.slug)))
    entries.push({
      title: page.name,
      summary: clip(page.metaDescription),
      url: `/services/${page.slug}/`,
      detail: clip([page.sub, ...page.whatWeDo.items.map((i) => `${i.title}. ${i.body}`)].join(" "), 900),
      // the products a capability covers count as strongly as its name, so "RISE with SAP" lands here
      aliases: (page.platforms ?? []).flatMap((p) => tokens(p)),
      keywords: [
        ...tokens(page.slug.replace(/-/g, " ")),
        ...(page.platforms ?? []).flatMap((p) => tokens(p)),
        ...page.whatWeDo.items.flatMap((i) => tokens(i.title)),
      ],
    });
  for (const page of erpAreaPages)
    entries.push({
      title: page.name,
      summary: clip(page.metaDescription),
      url: `/services/erp-transformation/${page.slug}/`,
      detail: clip([page.sub, ...page.scope.items.map((i) => `${i.title}. ${i.body}`)].join(" "), 900),
      keywords: [
        ...tokens(page.name),
        ...page.platforms.flatMap((p) => tokens(p)),
        ...page.scope.items.flatMap((i) => tokens(i.title)),
      ],
    });
  // The nine sector pages render content/industries-v1-pages.ts, so the assistant reads that too.
  for (const industry of industries) {
    const page = getSectorPageV1(industry.slug);
    entries.push({
      title: industry.name,
      summary: clip(page?.metaDescription || industry.metaDescription || industry.intro[0] || ""),
      url: `/industries/${industry.slug}/`,
      detail: page
        ? clip([page.sub, ...page.work.items.map((i) => `${i.title}. ${i.body}`)].join(" "), 900)
        : detailOf(industry.intro, industry.sections),
      keywords: [...tokens(industry.slug.replace(/-/g, " ")), "industry", "sector"],
    });
  }
  /**
   * Each partner is still indexed by name so a question about a specific vendor finds us. The
   * Partnerships page was removed (owner, 15 December 2026), so every one resolves to /about/,
   * whose partners band lists them.
   */
  for (const partner of partners)
    entries.push({
      title: `${partner.name} partnership`,
      summary: clip(partner.intro[0] || ""),
      url: "/about/",
      detail: detailOf(partner.intro, partner.sections ?? []),
      keywords: [...tokens(partner.name), "partner", "partnership"],
    });
  entries.push({
    title: "Awards and memberships",
    summary:
      "Five SAP partner awards, each named as it appears on the award, and our registrations with STPI and NASSCOM.",
    url: "/about/awards/",
    keywords: tokens("award awards recognition sap partner excellence stpi nasscom membership"),
  });
  entries.push({
    title: "Where we operate",
    summary:
      "Headquartered in Bengaluru, with four delivery centres in India, overseas offices and five legal entities, and the data residency position for each market.",
    url: "/about/markets/",
    keywords: tokens(
      "markets geography countries offices entity delivery centre data residency india kenya south africa singapore dubai",
    ),
  });
  entries.push({
    title: "How we price",
    summary:
      "Two commercial models — fixed scope and managed service — with the risk each side carries, what the client supplies, and what counts as a change request.",
    url: "/services/how-we-price/",
    keywords: tokens(
      "price pricing cost commercial model fixed price managed service rate card change request risk sla credits engagement model how much",
    ),
  });
  entries.push({
    title: "Contact and offices",
    summary: `Offices in ${[...new Set(offices.map((o) => `${o.city} (${o.country})`))].join(", ")}.`,
    url: "/contact/",
    keywords: [
      ...offices.flatMap((o) => [...tokens(o.city), ...tokens(o.country)]),
      ...tokens("global footprint presence locations countries office address"),
    ],
    // Strong terms, so "global footprint" lands here rather than on a study titled "A global …".
    aliases: tokens("footprint presence locations offices"),
  });
  // Each leader, by the name and title shown on the website (never anything more personal). They come
  // before the team entry so "who is the COO" finds the person first.
  for (const [i, leader] of leadership.entries())
    entries.push({
      title: leader.name,
      summary: clip(`${leader.title}. ${leader.bio}`),
      url: leaderUrl(leader, i),
      keywords: [...tokens(leader.name), "leadership"],
      aliases: [...tokens(leader.title.replace(/\(.*?\)/g, "")), ...titleShort(leader.title)],
    });
  // Every published study has a page of its own. publicCaseStudies is what the pages and the sitemap
  // use, so the assistant shows a client's name only once namedCaseStudiesApproved says it may.
  for (const c of publicCaseStudies)
    entries.push({
      title: c.client,
      summary: clip(c.summary ?? c.outcome ?? c.scenario),
      url: `/our-work/${c.slug}/`,
      keywords: [...tokens(c.client), ...tokens(c.industry), ...tokens(c.featuredSolution), "case", "study", "project"],
    });
  entries.push({
    title: "Leadership team",
    summary: clip(leadership.map((l) => `${l.name}, ${l.title}`).join("; ")),
    url: "/about/our-leadership/",
    keywords: tokens("leadership team management leaders founder director officer"),
  });
  return entries;
}
