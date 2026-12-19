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
  line: string;
  /** Published client stories in this sector; 0 shows "Client stories coming soon". */
  stories: number;
  clients: string[];
  /** The sector's illustration (owner-supplied, 14 Dec 2026), on a pure white ground. */
  art: string;
};

export type StoryCard = {
  slug: string;
  client: string;
  sector: string;
  place: string;
  body: string;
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
    heading: "Industries we work in.",
    items: [
      {
        slug: "metals-mining-steel",
        name: "Metals, mining and steel",
        line: "SAP for mines, steel plants and metals producers.",
        stories: 4,
        clients: ["NMDC", "NMDC Steel", "NALCO", "Odisha Mining Corporation"],
        art: sectorArt("metals-mining-steel"),
      },
      {
        slug: "power-utilities",
        name: "Power and utilities",
        line: "SAP for power distribution, transmission and generation companies.",
        stories: 4,
        clients: ["POWERGRID", "APTRANSCO", "Delhi Transco"],
        art: sectorArt("power-utilities"),
      },
      {
        slug: "government-public-sector",
        name: "Government and public sector",
        line: "Systems for public sector undertakings and state-owned enterprises.",
        stories: 3,
        clients: [
          "Kenya Railways",
          "A South African state-owned port operator",
          "A Southern African development-finance agency",
        ],
        art: sectorArt("government-public-sector"),
      },
      {
        slug: "manufacturing",
        name: "Manufacturing",
        line: "S/4HANA and RISE programmes for industrial manufacturers.",
        stories: 4,
        clients: ["Hero MotoCorp", "Wipro Infrastructure Engineering", "Triveni Turbines", "Welspun Group"],
        art: sectorArt("manufacturing"),
      },
      {
        slug: "consumer-goods-distribution",
        name: "Consumer goods and distribution",
        line: "HR, ERP and tax systems for food, beverage and retail businesses.",
        stories: 5,
        clients: ["Varun Beverages", "Devyani Food Industries (Kenya)", "WayCool Foods", "VAHDAM India"],
        art: sectorArt("consumer-goods-distribution"),
      },
      {
        slug: "pharma-healthcare-life-sciences",
        name: "Pharma, healthcare and life sciences",
        line: "HR and ERP systems for drug makers, hospitals and diagnostics companies.",
        stories: 0,
        clients: [],
        art: sectorArt("pharma-healthcare-life-sciences"),
      },
      {
        slug: "technology-digital-natives",
        name: "Technology and digital natives",
        line: "Cloud ERP and HR systems for fast-growing technology companies.",
        stories: 6,
        clients: ["AVASO Technology Solutions", "Tredence", "Livspace", "Proximus NXT"],
        art: sectorArt("technology-digital-natives"),
      },
      {
        slug: "banking-financial-services",
        name: "Banking and financial services",
        line: "S/4HANA for a state-established development finance institution.",
        stories: 0,
        clients: [],
        art: sectorArt("banking-financial-services"),
      },
      {
        slug: "real-estate-infrastructure",
        name: "Real estate and infrastructure",
        line: "S/4HANA Cloud for a flexible workspace operator.",
        stories: 0,
        clients: [],
        art: sectorArt("real-estate-infrastructure"),
      },
    ] satisfies SectorRow[],
  },

  stories: {
    heading: "Client stories.",
    link: { label: "View client stories", href: "/our-work/" },
    items: [
      {
        slug: "kenya-railways",
        client: "Kenya Railways",
        sector: "Government",
        place: "Kenya",
        body: "A new SAP ECC system for the national railway operator, replacing its legacy systems.",
      },
      {
        slug: "nmdc-steel",
        client: "NMDC Steel",
        sector: "Metals and steel",
        place: "India",
        body: "24x7 S/4HANA support for an integrated steel plant.",
      },
      {
        slug: "varun-beverages",
        client: "Varun Beverages",
        sector: "Consumer goods",
        place: "Seven countries",
        body: "SuccessFactors for HR across seven countries, with statutory e-invoicing in each.",
      },
      {
        slug: "tgnpdcl",
        client: "TGNPDCL",
        sector: "Power",
        place: "India",
        body: "A state distribution utility moved from ECC to S/4HANA on RISE.",
      },
    ] satisfies StoryCard[],
  },

  offices: {
    heading: "Our offices.",
    lede: "We have offices in India, the UAE, Kenya, South Africa and Singapore. Under each are some of the clients we work with there.",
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
        stories: [
          { client: "Transnet Port Terminals", href: "/our-work/transnet-port-terminals/" },
          { client: "CEDA Botswana", href: "/our-work/ceda-botswana/" },
        ],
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
for (const card of industriesV1.stories.items) {
  const story = publicStory(card.slug);
  if (story) Object.assign(card, story);
}
for (const pin of industriesV1.offices.pins) {
  for (const entry of pin.stories as { client: string; href?: string }[]) {
    const story = entry.href ? publicStory(entry.href.split("/").filter(Boolean).pop() ?? "") : undefined;
    if (story) Object.assign(entry, { client: story.client, href: `/our-work/${story.slug}/` });
  }
}
