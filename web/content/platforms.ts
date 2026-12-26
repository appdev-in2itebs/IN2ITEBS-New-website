/**
 * THE PLATFORMS WE WORK ON, and how each one is shown.
 *
 * Owner, 26 Dec 2026: greyed logos in place of the text tags, grouped logically, covering the nine
 * competencies on our SAP partner profile. Read there on 26 Dec 2026, in SAP's own words: Human
 * capital management, SAP Business AI Platform (SAP's new name for the platform that holds BTP),
 * Business transformation management, Customer relationship management, Enterprise resource
 * planning, SAP Business Data Cloud, Spend management, Supply chain management and Financial
 * management.
 *
 * WHICH ONES ARE LOGO FILES. A vendor's own file is used wherever we hold one. SAP issues partners
 * four (content/sap-logos.ts), and three of them are products: RISE, GROW and S/4HANA. Its other
 * products have no mark of their own. On SAP's sites they are the SAP corporate logo with the name
 * beside it, and SAP keeps that logo for itself, so here they are set as plain names in the same
 * grey. If SAP issues artwork for one, add `logo` to its entry and every page picks it up.
 *
 * SAP's files are shown unaltered, greyed with transparency only.
 */

export type Platform = {
  /** The vendor's own name for the product. */
  name: string;
  logo?: {
    src: string;
    /** Width over height of the file. */
    ratio: number;
    /** Height on screen in px, set by eye so every mark carries about the same weight. */
    height: number;
    /** A product name set after the vendor's logo, as Microsoft shows Azure on its own site. */
    suffix?: string;
  };
};

const register = {
  // ERP
  s4hana: { name: "SAP S/4HANA", logo: { src: "/logos/sap/sap-s4hana.png", ratio: 935 / 105, height: 13 } },
  rise: { name: "RISE with SAP", logo: { src: "/logos/sap/rise-with-sap.svg", ratio: 82.46 / 78.77, height: 45 } },
  grow: { name: "GROW with SAP", logo: { src: "/logos/sap/grow-with-sap.svg", ratio: 103 / 51.05, height: 29 } },
  ecc: { name: "SAP ECC" },
  fiori: { name: "SAP Fiori" },
  mii: { name: "SAP MII" },
  ehs: { name: "SAP EHS" },
  // HR and payroll
  successfactors: { name: "SAP SuccessFactors" },
  hcm: { name: "SAP HCM" },
  workday: { name: "Workday", logo: { src: "/logos/partners/workday.svg", ratio: 1024 / 507, height: 40 } },
  // Procurement and supply chain
  ariba: { name: "SAP Ariba" },
  concur: { name: "SAP Concur" },
  srm: { name: "SAP SRM" },
  scm: { name: "SAP Supply Chain Management" },
  // CRM
  salesCloud: { name: "SAP Sales Cloud" },
  serviceCloud: { name: "SAP Service Cloud" },
  salesforce: {
    name: "Salesforce",
    logo: { src: "/logos/partners/salesforce-cutout.svg", ratio: 273 / 191, height: 44 },
  },
  // Data, AI and process
  businessAi: { name: "SAP Business AI Platform" },
  businessData: { name: "SAP Business Data Cloud" },
  signavio: { name: "SAP Signavio" },
  integrationSuite: { name: "SAP Integration Suite" },
  pipo: { name: "SAP PI/PO" },
  // Cloud
  azure: {
    name: "Microsoft Azure",
    logo: { src: "/logos/partners/microsoft.svg", ratio: 337.6 / 72, height: 23, suffix: "Azure" },
  },
  aws: { name: "Amazon Web Services", logo: { src: "/logos/partners/aws.svg", ratio: 304 / 182, height: 32 } },
  googleCloud: {
    name: "Google Cloud",
    logo: { src: "/logos/partners/google-cloud.svg", ratio: 2899.66 / 512, height: 23 },
  },
} satisfies Record<string, Platform>;

export type PlatformId = keyof typeof register;

export const PLATFORMS: Record<PlatformId, Platform> = register;

export type PlatformGroup = { name: string; items: PlatformId[] };
