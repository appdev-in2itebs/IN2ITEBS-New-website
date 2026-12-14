/**
 * The v1 Industries page (/industries/), December 2026.
 *
 * Copy agreed with the owner in the project copy doc, "Industries" tab (14 Dec 2026): a hero with a
 * sector picker, the nine sectors as a scroll-through, four client stories, the five offices on a
 * map, and the closing. The sector-by-pillar grid was dropped by the owner. Client names and facts
 * come only from published case studies (content/case-studies.ts); a sector with none says
 * "Client stories coming soon" until one is published.
 *
 * Sector names and slugs are the industry pages' own (content/industries.ts).
 */

export type SectorRow = {
  slug: string;
  name: string;
  line: string;
  /** Published client stories in this sector; 0 shows "Client stories coming soon". */
  stories: number;
  clients: string[];
  photo: string;
  /** The sector's illustration (owner-supplied, 14 Dec 2026), on a pure white ground. */
  art: string;
};

export type StoryCard = {
  slug: string;
  client: string;
  sector: string;
  place: string;
  body: string;
  photo: string;
};

export type OfficePin = {
  country: string;
  cities: string[];
  /** [lat, lon] of the pin. */
  at: [number, number];
  /** Published stories set in or near this office's market. */
  stories: { client: string; href?: string }[];
};

const photo = (slug: string) => `/hero/photos/industries-${slug}.webp`;
/** The sector's illustration; white ground, so it sits on white sections (or multiply on light ones). */
export const sectorArt = (slug: string) => `/hero/industry-art/${slug}.webp`;

export const industriesV1 = {
  hero: {
    h1: "Delivered across industries. Built around how yours runs.",
    accent: "how yours runs",
    sub: "We implement and run enterprise systems for mining companies, power utilities, public bodies, manufacturers and consumer brands in several countries. Choose your industry to see our work in it.",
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
        photo: photo("metals-mining-steel"),
        art: sectorArt("metals-mining-steel"),
      },
      {
        slug: "power-utilities",
        name: "Power and utilities",
        line: "SAP for power distribution, transmission and generation companies.",
        stories: 4,
        clients: ["POWERGRID", "TGNPDCL", "APTRANSCO", "Delhi Transco"],
        photo: photo("power-utilities"),
        art: sectorArt("power-utilities"),
      },
      {
        slug: "government-public-sector",
        name: "Government and public sector",
        line: "Systems for public sector undertakings and state-owned enterprises.",
        stories: 3,
        clients: ["Kenya Railways", "A South African state-owned port operator", "A Southern African development-finance agency"],
        photo: photo("government-public-sector"),
        art: sectorArt("government-public-sector"),
      },
      {
        slug: "manufacturing",
        name: "Manufacturing",
        line: "S/4HANA and RISE programmes for industrial manufacturers.",
        stories: 4,
        clients: ["Hero MotoCorp", "Wipro Infrastructure Engineering", "Triveni Turbines", "Welspun Group"],
        photo: photo("manufacturing"),
        art: sectorArt("manufacturing"),
      },
      {
        slug: "consumer-goods-distribution",
        name: "Consumer goods and distribution",
        line: "HR, ERP and tax systems for food, beverage and retail businesses.",
        stories: 5,
        clients: ["Varun Beverages", "Devyani Food Industries (Kenya)", "WayCool Foods", "VAHDAM India"],
        photo: photo("consumer-goods-distribution"),
        art: sectorArt("consumer-goods-distribution"),
      },
      {
        slug: "pharma-healthcare-life-sciences",
        name: "Pharma, healthcare and life sciences",
        line: "HR and ERP systems for drug makers, hospitals and diagnostics companies.",
        stories: 0,
        clients: [],
        photo: photo("pharma-healthcare-life-sciences"),
        art: sectorArt("pharma-healthcare-life-sciences"),
      },
      {
        slug: "technology-digital-natives",
        name: "Technology and digital natives",
        line: "Cloud ERP and HR systems for fast-growing technology companies.",
        stories: 6,
        clients: ["AVASO Technology Solutions", "Tredence", "Livspace", "Proximus NXT"],
        photo: photo("technology-digital-natives"),
        art: sectorArt("technology-digital-natives"),
      },
      {
        slug: "banking-financial-services",
        name: "Banking and financial services",
        line: "S/4HANA for a state-established development finance institution.",
        stories: 0,
        clients: [],
        photo: photo("banking-financial-services"),
        art: sectorArt("banking-financial-services"),
      },
      {
        slug: "real-estate-infrastructure",
        name: "Real estate and infrastructure",
        line: "S/4HANA Cloud for a flexible workspace operator.",
        stories: 0,
        clients: [],
        photo: photo("real-estate-infrastructure"),
        art: sectorArt("real-estate-infrastructure"),
      },
    ] satisfies SectorRow[],
  },

  stories: {
    heading: "Client stories.",
    link: { label: "See all client stories", href: "/case-studies/" },
    items: [
      {
        slug: "kenya-railways",
        client: "Kenya Railways",
        sector: "Government",
        place: "Kenya",
        body: "A new SAP ECC system for the national railway operator, replacing its legacy systems.",
        photo: "/hero/case-study-state-railway-operator-east-africa.webp",
      },
      {
        slug: "nmdc-steel",
        client: "NMDC Steel",
        sector: "Metals and steel",
        place: "India",
        body: "24x7 S/4HANA support for an integrated steel plant.",
        photo: "/hero/case-study-integrated-steel-plant-india.webp",
      },
      {
        slug: "varun-beverages",
        client: "Varun Beverages",
        sector: "Consumer goods",
        place: "Seven countries",
        body: "SuccessFactors for HR across seven countries, with statutory e-invoicing in each.",
        photo: "/hero/case-study-beverage-bottling-group-south-asia-africa.webp",
      },
      {
        slug: "tgnpdcl",
        client: "TGNPDCL",
        sector: "Power",
        place: "India",
        body: "A state distribution utility moved from ECC to S/4HANA on RISE.",
        photo: "/hero/case-study-state-power-distribution-south-india.webp",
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
          { client: "NMDC", href: "/case-studies/nmdc/" },
          { client: "NALCO", href: "/case-studies/nalco/" },
          { client: "POWERGRID", href: "/case-studies/powergrid/" },
          { client: "Hero MotoCorp", href: "/case-studies/hero-motocorp/" },
          { client: "WayCool Foods", href: "/case-studies/waycool-foods/" },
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
          { client: "Kenya Railways", href: "/case-studies/kenya-railways/" },
          { client: "Devyani Food Industries", href: "/case-studies/devyani-food-industries-kenya/" },
        ],
      },
      {
        country: "South Africa",
        cities: ["Germiston"],
        at: [-26.22, 28.17],
        stories: [
          { client: "A state-owned port operator", href: "/case-studies/state-port-operator-south-africa/" },
          { client: "A development-finance agency", href: "/case-studies/development-finance-agency-southern-africa/" },
        ],
      },
      {
        country: "Singapore",
        cities: ["Singapore"],
        at: [1.35, 103.82],
        stories: [{ client: "Livspace", href: "/case-studies/livspace/" }],
      },
    ] satisfies OfficePin[],
    note: { label: "Also in Belgium: Proximus NXT", href: "/case-studies/proximus-nxt/" },
  },

  closing: {
    heading: "Plan your next change.",
    accent: "next change",
    body: "Tell us what you are planning. We will put you in touch with a consultant who works in your industry.",
  },
};
