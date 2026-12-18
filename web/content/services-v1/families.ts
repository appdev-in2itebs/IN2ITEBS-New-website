import { advisoryPillar } from "./advisory";
import { digitalDataAiPillar } from "./digital-data-ai";
import { enterpriseSystemsPillar } from "./enterprise-systems";
import { erpAreaLinks } from "./erp-areas";

/**
 * Each pillar's services as one family, for the "you are here" field on the service page heroes
 * (owner, 14 Dec 2026: drawn visuals in place of photographs). Tile names are shortened where the
 * full service name would not fit on a tile; the page itself always shows the full name.
 */
const SHORT: Record<string, string> = {
  "transformation-strategy-and-governance": "Strategy and governance",
  "data-protection-and-privacy": "Data protection",
  "data-engineering-analytics": "Data and analytics",
  "enterprise-data-management": "Data management",
  "application-engineering": "Application engineering",
  "erp-transformation": "ERP",
  "cloud-migration": "Cloud migration",
  "integration-and-automation": "Integration",
  "managed-services": "Managed services",
};

const AREA_SHORT: Record<string, string> = {
  manufacturing: "Manufacturing",
  sales: "Sales",
  "hr-and-payroll": "HR and payroll",
};

/**
 * HR and payroll is a sub-page of ERP transformation, not a capability of its own (owner, 18 Dec
 * 2026): it stands in the ERP family of tiles, never in the pillar's.
 */
const ERP_SUB_PAGES = ["hr-and-payroll"];

const slugOf = (href: string) => href.split("/").filter(Boolean).pop() ?? href;

export function serviceFamily(pillarHref: string) {
  // ERP transformation's business areas are a family of their own (17 Dec 2026).
  if (pillarHref.endsWith("/erp-transformation/")) {
    const areas = erpAreaLinks.filter(
      (a) => a.href.includes("/erp-transformation/") || ERP_SUB_PAGES.includes(slugOf(a.href)),
    );
    const items = areas.map((a) => ({
      slug: slugOf(a.href),
      label: AREA_SHORT[slugOf(a.href)] ?? a.name,
      href: a.href,
    }));
    return {
      tiles: items.map(({ slug, label }) => ({ slug, label })),
      links: Object.fromEntries(items.map((s) => [s.slug, s.href])),
    };
  }
  const pillar = [advisoryPillar, enterpriseSystemsPillar, digitalDataAiPillar].find((p) =>
    pillarHref.endsWith(`/${p.slug}/`),
  );
  if (!pillar) return null;
  const items = pillar.services.items
    .filter((s) => !ERP_SUB_PAGES.includes(slugOf(s.href)))
    .map((s) => ({
      slug: slugOf(s.href),
      label: SHORT[slugOf(s.href)] ?? s.name,
      href: s.href,
    }));
  return {
    tiles: items.map(({ slug, label }) => ({ slug, label })),
    links: Object.fromEntries(items.map((s) => [s.slug, s.href])),
  };
}
