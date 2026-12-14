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
  photo: string;
  /**
   * A cut-out object that floats on the navy hero in place of the photograph (transparent
   * background). When set, the photograph is not shown.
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
  services: { heading: string; items: Link[] };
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
  name: string;
  metaTitle: string;
  metaDescription: string;
  photo: string;
  h1: string;
  /** Words of the h1 set in the italic accent. */
  accent?: string;
  sub: string;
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
