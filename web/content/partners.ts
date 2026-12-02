import type { Partner } from "./types";

export const partners: Partner[] = [
  { slug: "sap", name: "SAP Gold Partner", logo: "/logos/sap/sap-gold-partner.svg" }, // never the SAP corporate logo
  { slug: "salesforce", name: "Salesforce", logo: "/logos/partners/salesforce.svg" },
  { slug: "workday", name: "Workday", logo: "/logos/partners/workday.svg" },
  { slug: "aws", name: "Amazon Web Services", logo: "/logos/partners/aws.svg" },
  { slug: "microsoft-azure", name: "Microsoft Azure", logo: "/logos/partners/microsoft-azure.svg" },
  { slug: "google-cloud", name: "Google Cloud", logo: "/logos/partners/google-cloud.svg" },
  { slug: "syniti", name: "Syniti", logo: null },
];
