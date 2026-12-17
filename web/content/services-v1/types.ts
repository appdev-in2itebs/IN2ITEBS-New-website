/**
 * The two v1 services templates (December 2026): one for the three pillar pages and one for every
 * individual service page. Every pillar and service fills the same shape so the pages read as one
 * site. Optional blocks are left out of the page when empty rather than padded.
 */

export type Link = { name: string; body: string; href: string };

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
  /** Words of the h1 set in the italic accent. */
  accent?: string;
  sub: string;
  services: {
    heading: string;
    items: Link[];
    /** Vendor products shown as tags under the services, never as services (owner, 17 Dec 2026). */
    platforms?: { heading: string; items: string[] };
  };
  /** Where each service sits across the life of a programme; bars span phase indices [from, to). */
  fit?: {
    heading: string;
    intro: string;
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
  /** Sub-pages of this service, listed as an index under the overview (17 Dec 2026). */
  areas?: { heading: string; intro?: string; items: Link[] };
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Words of the h1 set in the italic accent. */
  accent?: string;
  sub: string;
  /** Vendor products this service works on, shown as tags in the overview (owner, 17 Dec 2026). */
  platforms?: string[];
  overview: { for: string; receive: string };
  /** Optional context block, e.g. a regulatory timetable. */
  keyDates?: {
    heading: string;
    intro: string;
    dates: { when: string; what: string }[];
    markets?: { lead: string; items: { market: string; law: string }[] };
  };
  whatWeDo: { heading: string; items: { title: string; body: string }[] };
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
  faqs: { q: string; a: string }[];
  related: (Link & { pillar: string })[];
  closing: { heading: string; accent?: string; body: string };
};
