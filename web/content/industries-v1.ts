/**
 * The v1 Industries page (/industries/), December 2026.
 *
 * Copy agreed with the owner in the project copy doc, "Industries" tab (14 Dec 2026): a hero with a
 * sector picker, the nine sectors as a scroll-through, four client stories, the five offices on a
 * map, and the closing. The sector-by-pillar grid was dropped by the owner. Client names and facts
 * come only from published case studies (content/our-work.ts); a sector with none says
 * "Client stories coming soon" until one is published.
 *
 * Sector names and slugs are the industry pages' own (content/industries.ts).
 *
 * Story counts, client names and story links are filled in from the published stories at the
 * bottom of this file, so they follow Our work (including any client switched to anonymous).
 */

import { publicStory, storiesInSector, type SectorSlug } from "./our-work";

export type SectorRow = {
  slug: string;
  name: string;
  /** What we build and for whom, in general words: no product names (owner, 26 Dec 2026). */
  line: string;
  /** Published client stories in this sector; 0 shows "Client stories coming soon". */
  stories: number;
  clients: string[];
  /** The sector's illustration (owner-supplied, 14 Dec 2026), on a pure white ground. */
  art: string;
};

export type OfficePin = {
  country: string;
  cities: string[];
  /** [lat, lon] of the pin. */
  at: [number, number];
  /** Published stories set in or near this office's market. */
  stories: { client: string; href?: string }[];
};

/** The sector's illustration; white ground, so it sits on white sections (or multiply on light ones). */
export const sectorArt = (slug: string) => `/hero/industry-art/${slug}.webp`;

export const industriesV1 = {
  hero: {
    h1: "Technology programmes shaped around your industry.",
    accent: "your industry",
    sub: "We implement and support enterprise systems for mining companies, utilities, public bodies, manufacturers and consumer businesses. Our work reflects the operating requirements, regulations and delivery environments of each sector.",
    pickerLabel: "I work in",
    pickerPlaceholder: "Choose a sector",
    pickerButton: "See our work",
  },

  sectors: {
    heading: "Industries we work in",
    items: [
      {
        slug: "metals-mining-steel",
        name: "Metals, mining and steel",
        line: "Enterprise and AI systems for mines, steel plants and more.",
        stories: 4,
        clients: ["NMDC", "NMDC Steel", "NALCO", "Odisha Mining Corporation"],
        art: sectorArt("metals-mining-steel"),
      },
      {
        slug: "power-utilities",
        name: "Power and utilities",
        line: "Enterprise, data and AI systems for electricity and water utilities.",
        stories: 4,
        clients: ["POWERGRID", "APTRANSCO", "Delhi Transco"],
        art: sectorArt("power-utilities"),
      },
      {
        slug: "government-public-sector",
        name: "Government and public sector",
        line: "Digital and enterprise systems for public institutions and state-owned enterprises.",
        stories: 3,
        clients: [
          "Kenya Railways",
          "A public sector logistics operator, Southern Africa",
          "A development finance agency, Southern Africa",
        ],
        art: sectorArt("government-public-sector"),
      },
      {
        slug: "manufacturing",
        name: "Manufacturing",
        line: "Enterprise and AI systems for factories, engineering companies and industrial groups.",
        stories: 4,
        clients: ["Hero MotoCorp", "Wipro Infrastructure Engineering", "Triveni Turbines", "Welspun Group"],
        art: sectorArt("manufacturing"),
      },
      {
        slug: "consumer-goods-distribution",
        name: "Consumer goods and distribution",
        line: "Enterprise and digital systems for food, beverage and retail brands and their distributors.",
        stories: 5,
        clients: ["Varun Beverages", "Devyani Food Industries (Kenya)", "WayCool Foods", "VAHDAM India"],
        art: sectorArt("consumer-goods-distribution"),
      },
      {
        slug: "pharma-healthcare-life-sciences",
        name: "Pharma, healthcare and life sciences",
        line: "Enterprise and data systems for drug makers, hospitals and diagnostics companies.",
        stories: 0,
        clients: [],
        art: sectorArt("pharma-healthcare-life-sciences"),
      },
      {
        slug: "technology-digital-natives",
        name: "Technology and digital natives",
        line: "Cloud, data and AI platforms for software, internet and IT services companies.",
        stories: 6,
        clients: ["A global IT infrastructure and services provider", "Tredence", "Livspace", "Proximus NXT"],
        art: sectorArt("technology-digital-natives"),
      },
      {
        slug: "banking-financial-services",
        name: "Banking and financial services",
        line: "Enterprise and data systems for lenders, insurers and development finance institutions.",
        stories: 0,
        clients: [],
        art: sectorArt("banking-financial-services"),
      },
      {
        slug: "real-estate-infrastructure",
        name: "Real estate and infrastructure",
        line: "Enterprise and digital systems for property developers, workspace operators and infrastructure firms.",
        stories: 0,
        clients: [],
        art: sectorArt("real-estate-infrastructure"),
      },
    ] satisfies SectorRow[],
  },

  stories: {
    heading: "Client stories",
    link: { label: "View client stories", href: "/our-work/" },
    /** Published slugs, in order; drawn as cards from content/story-cards.ts. */
    items: ["kenya-railways", "nmdc-steel", "varun-beverages", "state-power-distribution-south-india"],
  },

  offices: {
    /* No line beside the heading (owner, 26 Dec 2026). */
    heading: "Our offices",
    pins: [
      {
        country: "India",
        cities: ["Bengaluru", "Bhubaneswar", "Hyderabad", "Noida"],
        at: [17.4, 78.5],
        stories: [
          { client: "NMDC", href: "/our-work/nmdc/" },
          { client: "NALCO", href: "/our-work/nalco/" },
          { client: "POWERGRID", href: "/our-work/powergrid/" },
          { client: "Hero MotoCorp", href: "/our-work/hero-motocorp/" },
          { client: "WayCool Foods", href: "/our-work/waycool-foods/" },
        ],
      },
      {
        country: "UAE",
        cities: ["Dubai"],
        at: [25.2, 55.27],
        stories: [],
      },
      {
        country: "Kenya",
        cities: ["Nairobi"],
        at: [-1.29, 36.82],
        stories: [
          { client: "Kenya Railways", href: "/our-work/kenya-railways/" },
          { client: "Devyani Food Industries", href: "/our-work/devyani-food-industries-kenya/" },
        ],
      },
      {
        country: "South Africa",
        cities: ["Germiston"],
        at: [-26.22, 28.17],
        stories: [],
      },
      {
        country: "Singapore",
        cities: ["Singapore"],
        at: [1.35, 103.82],
        stories: [{ client: "Livspace", href: "/our-work/livspace/" }],
      },
    ] satisfies OfficePin[],
    note: { label: "Also in Belgium: Proximus NXT", href: "/our-work/proximus-nxt/" },
  },

  closing: {
    heading: "Discuss a programme in your industry.",
    accent: "your industry",
    body: "Tell us about your sector and the change you need to deliver. We will connect you with people who understand the operating context.",
  },
};

/** Short names for the tiles of the live sector field (Industries hero, and sector page heroes). */
const FIELD_LABELS: Record<string, string> = {
  "metals-mining-steel": "Mining and steel",
  "power-utilities": "Power",
  "government-public-sector": "Public sector",
  manufacturing: "Manufacturing",
  "consumer-goods-distribution": "Consumer goods",
  "pharma-healthcare-life-sciences": "Life sciences",
  "technology-digital-natives": "Technology",
  "banking-financial-services": "Financial services",
  "real-estate-infrastructure": "Real estate",
};
export const fieldSectors = industriesV1.sectors.items.map((s) => ({
  slug: s.slug,
  label: FIELD_LABELS[s.slug] ?? s.name,
}));
export const sectorLinks = Object.fromEntries(
  industriesV1.sectors.items.map((s) => [s.slug, `/industries/${s.slug}/`]),
);

// Counts and names follow the published stories, not hand-kept lists.
for (const row of industriesV1.sectors.items) {
  const stories = storiesInSector(row.slug as SectorSlug);
  row.stories = stories.length;
  row.clients = stories.slice(0, 4).map((c) => c.client);
}
for (const pin of industriesV1.offices.pins) {
  for (const entry of pin.stories as { client: string; href?: string }[]) {
    const story = entry.href ? publicStory(entry.href.split("/").filter(Boolean).pop() ?? "") : undefined;
    if (story) Object.assign(entry, { client: story.client, href: `/our-work/${story.slug}/` });
  }
}
