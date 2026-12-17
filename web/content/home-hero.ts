/**
 * The homepage hero's slides: the copy over each clip of footage. Editable in /admin (Website
 * content → Homepage hero, or the visual editor); these are the words the site ships with.
 */
export type HeroSlide = {
  id: string;
  label: string;
  heading: string[];
  body: string;
  cta: { href: string; label: string };
  secondary: { href: string; label: string };
};

export const homeHeroSlides: HeroSlide[] = [
  {
    id: "brand",
    label: "SAP for asset-heavy and regulated India",
    heading: ["Change with confidence.", "Run without compromise."],
    // Rewritten 18 November 2026. The previous body described a category — "connects enterprise
    // platforms, digital engineering and managed operations through one accountable
    // transformation partner" — which is true of every firm in this market and names nobody. The
    // replacement names four sectors, names the condition that unites them (somebody is always
    // checking), and puts a number a reader can verify in the first screen.
    body: "We run SAP for mining, power, manufacturing and the public sector — the estates where an audit, a tender or a regulator is always watching. 500+ people, four delivery centres, one accountable partner.",
    cta: { href: "/contact/", label: "Talk to us" },
    // Changed 18 November 2026. The secondary slot held "See our services", which is the link the
    // header already provides and which nobody has ever needed a hero button to find. It now
    // points at the capability register — the page that says what we do NOT do.
    //
    // A firm offering to disqualify itself in the first screen is saying something no competitor
    // on the same long-list is saying, and it is the one claim here that cannot be matched by
    // writing better copy. It also pre-qualifies: somebody who clicks it and finds their
    // requirement under "Ahead of us" has saved a meeting, which is a fair trade both ways.
    //
    // Deliberately the SECOND button, not the first. The primary call to action is still the
    // commercial one. A sales site whose main CTA is "here is why not to hire us" is a posture
    // rather than a position, and the difference is the whole distance between this working and
    // this being insufferable.
    // (Owner, 15 December 2026: the register page was removed, so this slot points at the work.)
    secondary: { href: "/our-work/", label: "See our work" },
  },
  {
    id: "sap",
    label: "SAP enterprise solutions",
    heading: ["Transform your enterprise with SAP."],
    body: "From S/4HANA and cloud migration to SuccessFactors, analytics and managed services. Connect the platform to the way your business operates.",
    cta: { href: "/services/erp-transformation/", label: "See our SAP practice" },
    secondary: { href: "/contact/", label: "Talk to us" },
  },
  {
    id: "applications",
    label: "Application development & maintenance",
    heading: ["Applications built around your business."],
    body: "Design, build, integrate and maintain business applications, with engineering and ongoing support connected from the start.",
    cta: { href: "/services/application-engineering/", label: "See application services" },
    secondary: { href: "/contact/", label: "Talk to us" },
  },
  {
    id: "platforms",
    label: "People, finance & customer platforms",
    heading: ["Connect people, processes and performance."],
    /*
     * Reworded 19 November 2026. This read "SuccessFactors, Workday, Salesforce, Oracle and
     * Microsoft practices", which /about/where-we-stand/ contradicts in terms: the register
     * publishes Oracle, ServiceNow, Microsoft Dynamics and Adobe as "Ahead of us — we hold no
     * designation from any of them and we do not implement them."
     *
     * It survived every gate because it is a sentence rather than a figure, and the checks that
     * run on each build read figures, banned words and review dates. None of them read a
     * marketing sentence against the register. scripts/check-build.mjs now does.
     *
     * This is the most-read page on the site, so of the two statements this was the one costing
     * the most. The register is the least copyable asset here and not the one to undermine.
     */
    body: "Explore our SuccessFactors, Salesforce and Workday practices for the systems your teams rely on every day.",
    cta: { href: "/services/enterprise-systems/", label: "See our platform practices" },
    secondary: { href: "/contact/", label: "Talk to us" },
  },
  {
    id: "data-ai",
    label: "Cloud, data & AI",
    heading: ["Turn enterprise data into everyday decisions."],
    body: "Bring data, analytics, integration and AI into the flow of work, with architecture and delivery grounded in your business priorities.",
    cta: { href: "/services/digital-data-ai/", label: "See data and AI services" },
    secondary: { href: "/contact/", label: "Talk to us" },
  },
];
