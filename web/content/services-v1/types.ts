import type { PlatformGroup, PlatformId } from "@/content/platforms";

/**
 * The two v1 services templates (December 2026): one for the three pillar pages and one for every
 * individual service page. Every pillar and service fills the same shape so the pages read as one
 * site. Optional blocks are left out of the page when empty rather than padded.
 */

export type Link = { name: string; body: string; href: string };

/** A business area of ERP transformation, as the area tiles show it (18 Dec 2026). */
export type AreaLink = {
  name: string;
  /** The processes in scope, as a short list. */
  scope: string;
  /** The client whose story the area page tells. */
  client: string;
  href: string;
};

export type PillarPage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  /**
   * A cut-out object that floats on the navy hero (transparent background). No photographs are
   * used on these pages (owner, 14 Dec 2026).
   */
  heroObject?: { src: string; width: number; height: number };
  /**
   * A live, drawn visual for the hero in place of the photograph or object: "course" (a route
   * plotted across options), "core" (stacked platform layers) or "neural" (a neural-network stack).
   */
  heroVisual?: "course" | "core" | "neural";
  h1: string;
  /** Words of the h1 set in the accent colour (upright: no italics on the site). */
  accent?: string;
  sub: string;
  services: {
    heading: string;
    items: Link[];
    /**
     * Vendor platforms under the services as greyed logos, grouped by the job they do (owner, 26
     * Dec 2026). Never listed as services (owner, 17 Dec 2026).
     */
    platforms?: { heading: string; groups: PlatformGroup[] };
  };
  /**
   * The business areas the pillar's ERP work covers, each with its client story (Enterprise Systems,
   * 18 Dec 2026). Shown as a navy band of tiles in place of `fit`.
   *
   * Section headings stand alone on these pages: no text beside them (owner, 26 Dec 2026).
   */
  areas?: { heading: string; items: AreaLink[] };
  /** Where each service sits across the life of a programme; bars span phase indices [from, to). */
  fit?: {
    heading: string;
    phases: string[];
    rows: { label: string; from: number; to: number; strong?: boolean; href: string }[];
  };
  /** Client story cards. Only confirmed figures. */
  work?: {
    heading: string;
    items: { figure: string; detail: string; client: string; service: string; href: string }[];
  };
  standards?: { heading: string; note?: string; items: { code: string; name: string }[] };
  closing: { heading: string; accent?: string; body: string };
};

export type ServicePageV1 = {
  slug: string;
  pillar: { name: string; href: string };
  /** A page one level below a service, e.g. an ERP transformation business area (17 Dec 2026). */
  parent?: { name: string; href: string };
  /** Which family of tiles the hero field shows, when not the pillar's (defaults to pillar.href). */
  familyHref?: string;
  /** Sub-pages of this service, shown as tiles under the overview (17 Dec 2026). */
  areas?: { heading: string; items: AreaLink[] };
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Words of the h1 set in the accent colour (upright: no italics on the site). */
  accent?: string;
  sub: string;
  /** Vendor platforms this service works on, shown as greyed logos in the overview. */
  platforms?: PlatformId[];
  overview: { for: string; receive: string };
  /** Optional context block, e.g. a regulatory timetable. */
  keyDates?: {
    heading: string;
    /** Set below the heading, never beside it (owner, 26 Dec 2026). */
    intro?: string;
    dates: { when: string; what: string }[];
    markets?: { lead: string; items: { market: string; law: string }[] };
  };
  whatWeDo: { heading: string; items: { title: string; body: string }[] };
  /**
   * Who operates each layer of a system once it is in the cloud, by hosting model (Cloud migration,
   * 18 Dec 2026). Each cell is "provider" or "you"; the intro, set below the heading (owner, 26 Dec
   * 2026), says who can take on the "you" cells.
   */
  split?: {
    heading: string;
    intro: string;
    columns: { name: string; example: string }[];
    rows: { item: string; cells: ("provider" | "you")[] }[];
  };
  steps: { title: string; body: string }[];
  receive: { heading: string; items: { title: string; detail: string }[] };
  story?: {
    client: string;
    facts: string[];
    /** Only confirmed figures. */
    results: { figure: string; detail: string }[];
    situation: string;
    whatWeDid: { title: string; body: string }[];
    /** The full case study, where one is published. */
    href?: string;
  };
  /** Several client moves as rows, in place of one story (Cloud migration, 18 Dec 2026). */
  moves?: {
    heading: string;
    rows: { client: string; moved: string; to: string; result: string; href: string }[];
  };
  faqs: { q: string; a: string }[];
  related: (Link & { pillar: string })[];
  closing: { heading: string; accent?: string; body: string };
};

/**
 * A business-area page under a service (/services/erp-transformation/<area>/, 18 Dec 2026). Shorter
 * than a service page: the programme steps and deliverables live on the parent service, so an area
 * page holds the scope, the client story, questions and the other areas.
 */
export type AreaPage = {
  slug: string;
  pillar: { name: string; href: string };
  parent: { name: string; href: string };
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Words of the h1 set in the accent colour. */
  accent?: string;
  sub: string;
  platforms: PlatformId[];
  scope: { heading: string; intro: string; items: { title: string; body: string }[] };
  story: NonNullable<ServicePageV1["story"]> & { href: string };
  faqs: { q: string; a: string }[];
  closing: { heading: string; accent?: string; body: string };
};
