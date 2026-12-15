/**
 * About (v1, December 2026). Copy and data for components/about-v1.
 *
 * Every figure comes from a source the site already publishes: people, clients and countries from
 * `stats` in content/site.ts, the founding year from `incorporatedYear`, cities from
 * content/offices.ts, credentials from `footerCertifications`. Nothing here adds a claim.
 */
import { incorporatedYear, stats } from "./site";

const stat = (label: string) => stats.find((s) => s.label === label)?.value ?? "";

export const aboutHero = {
  h1: "Started in Bengaluru. Now delivering in 30+ countries.",
  accent: "30+ countries",
  sub: `An enterprise technology firm of ${stat("People")} people, with delivery centres in India and offices in the Middle East, Africa and South-East Asia.`,
};

export const aboutWho = {
  heading: "One firm, three practices.",
  body: "We advise on, implement and run the platforms, data and AI that organisations depend on. The work is organised in three practices.",
  /** A fact sheet, read as a list: label then value. */
  facts: [
    { label: "Founded", value: String(incorporatedYear) },
    { label: "Headquarters", value: "Bengaluru" },
    { label: "People", value: stat("People") },
    { label: "Clients", value: stat("Global customers") },
    { label: "Countries delivered in", value: stat("Countries delivered in") },
    { label: "Delivery centres in India", value: "4" },
  ],
  pillars: [
    {
      name: "Advisory",
      href: "/services/advisory/",
      line: "Strategy, architecture, data protection and AI governance for organisations planning their next major change.",
    },
    {
      name: "Enterprise Platforms",
      href: "/services/enterprise-platforms/",
      line: "SAP, Salesforce and Workday, implemented, modernised and run as one connected platform.",
    },
    {
      name: "Digital, Data & AI",
      href: "/services/digital-data-ai/",
      line: "Applications, data platforms and applied AI, engineered around your core systems and built to run in production.",
    },
  ],
};

export const aboutHow = {
  heading: "How we work.",
  items: [
    {
      title: "One accountable team.",
      body: "Advisory, Enterprise Platforms and Digital, Data & AI work under shared delivery and governance. One team owns your programme, whichever practices it draws on.",
    },
    {
      title: "Certified ways of working.",
      body: "Our delivery runs to CMMI Level 3 processes. We are certified to ISO 9001 for quality management and ISO/IEC 27001 for information security, and we are an SAP Gold Partner.",
      link: { label: "Credentials", href: "/about/credentials/" },
    },
    {
      title: "Clear about what we do.",
      body: "We publish the status of every capability we list, including the ones we do not offer, so you can judge the fit before the first meeting.",
      link: { label: "Where we stand", href: "/about/where-we-stand/" },
    },
  ],
};

export const aboutLeaders = {
  heading: "Leadership.",
};

/**
 * The map: four delivery centres (all in India) and four offices with their own legal entity.
 * Coordinates are city centres, for placing a pin only. Johannesburg stands for the South African
 * entity's Germiston address, as everywhere else on the site.
 */
export type Place = { city: string; lat: number; lon: number; kind: "centre" | "office"; note?: string };

export const aboutPlaces: Place[] = [
  { city: "Bengaluru", lat: 12.97, lon: 77.59, kind: "centre", note: "Headquarters" },
  { city: "Hyderabad", lat: 17.39, lon: 78.49, kind: "centre" },
  { city: "Delhi NCR", lat: 28.54, lon: 77.39, kind: "centre" },
  { city: "Bhubaneswar", lat: 20.3, lon: 85.82, kind: "centre" },
  { city: "Dubai", lat: 25.2, lon: 55.27, kind: "office" },
  { city: "Nairobi", lat: -1.29, lon: 36.82, kind: "office" },
  { city: "Johannesburg", lat: -26.2, lon: 28.05, kind: "office" },
  { city: "Singapore", lat: 1.35, lon: 103.82, kind: "office" },
];

export const aboutWhere = {
  heading: "Where we are.",
  body: "Headquartered in Bengaluru, with four delivery centres in India and offices in Dubai, Nairobi, Johannesburg and Singapore.",
  centresLabel: "Delivery centres",
  officesLabel: "Offices",
  more: { label: "Markets and legal entities", href: "/about/markets/" },
};

export const aboutClosing = {
  heading: "Work with us, or join us.",
  accent: "join us",
  body: "Tell us about the change you are planning, or see the roles open across our offices.",
  secondary: { label: "See open roles", href: "/careers/current-openings/" },
};
