/**
 * Careers (v1, December 2026). Copy for components/careers-v1.
 *
 * Nothing here adds a claim. The figures come from `stats` in content/site.ts; the values, the
 * knowledge-sharing, talent and equal-opportunity lines are the existing Careers and Our culture
 * copy, rewritten plainly; the practice lines follow the About page. The roles themselves are read
 * live from Keka Hire (lib/keka.ts, lib/cms/store.ts getListedOpenings).
 */
import { stats } from "./site";

const stat = (label: string) => stats.find((s) => s.label === label)?.value ?? "";

export const careersHero = {
  h1: "Build your career in enterprise technology.",
  accent: "enterprise technology",
  sub: `Join more than ${stat("People").replace(/\+$/, "")} colleagues working across consulting, enterprise platforms, software engineering, data and AI for clients in over ${stat("Countries delivered in").replace(/\+$/, "")} countries.`,
};

export const careersRoles = {
  heading: "Open roles.",
  body: "This list is read live from our hiring system, so new roles appear here as soon as they are published.",
  /** Under the list, while the roles open on Keka's own pages. */
  viaPortal: "Each role opens on our careers portal, where you apply.",
  none: {
    title: "No roles are open right now.",
    body: "New roles appear here as soon as they are published. Follow us on LinkedIn to hear when they do.",
  },
  offline: {
    title: "The list of roles could not be loaded.",
    body: "Our careers portal lists every open role, and LinkedIn carries our news.",
  },
};

export const careersWork = {
  heading: "Working here.",
  items: [
    {
      title: "Knowledge is shared.",
      body: "Our business systems and process documentation are open to everyone, so what one team learns, the next can use.",
    },
    {
      title: "People are developed.",
      body: "We recruit, coach and keep good people through training programmes, fair pay and careful talent management.",
    },
    {
      title: "Work should hold your interest.",
      body: "We let people find their own rhythm in their work. Creativity, dedication and performance are what our business depends on.",
    },
    {
      title: "Everyone is welcome.",
      body: "We are committed to equal opportunity, fairness, mutual respect and dignity at work, whatever a person's disability, sexual orientation, race, ethnicity, age, thinking style, gender or religion.",
    },
  ],
};

/** Read as one sentence: "We value customer focus, inclusion, ... and empowerment." */
export const careersValues = {
  lead: "We value",
  values: [
    "customer focus",
    "inclusion",
    "accountability",
    "integrity",
    "teamwork",
    "innovation",
    "open communication",
    "enthusiasm",
    "empowerment",
  ],
};

export const careersPractices = {
  heading: "Where you could work.",
  body: "Three practices under one delivery team, with delivery centres in Bengaluru, Hyderabad, Delhi NCR and Bhubaneswar, and offices in Dubai, Nairobi, Johannesburg and Singapore.",
  facts: [
    { label: "People", value: stat("People") },
    { label: "SAP consultants, across eleven practices", value: stat("SAP consultants, across eleven practices") },
    {
      label: "Engineers in development, data, cloud and quality",
      value: stat("Engineers in development, data, cloud and quality"),
    },
    { label: "Delivery centres in India", value: stat("Delivery centres in India") },
  ],
  pillars: [
    {
      name: "Advisory",
      href: "/services/advisory/",
      line: "Strategy, architecture, data protection and AI governance for organisations planning their next major change.",
    },
    {
      name: "Enterprise Systems",
      href: "/services/enterprise-systems/",
      line: "We implement the systems your finance, supply chain, manufacturing, sales and HR teams work in, connect them and support them after go-live.",
    },
    {
      name: "Digital, Data & AI",
      href: "/services/digital-data-ai/",
      line: "Applications, data platforms and applied AI, engineered around core systems and built to run in production.",
    },
  ],
};

export const careersApply = {
  heading: "How to apply.",
  steps: [
    {
      title: "Choose a role.",
      body: "Read the post on our careers portal: what the role involves, where it is based and the experience it needs.",
    },
    {
      title: "Apply on the portal.",
      body: "Upload your CV and answer the questions for that role. It goes straight to our HR team.",
    },
    {
      title: "Hear from us.",
      body: "Our HR team contacts shortlisted candidates about the next steps.",
    },
  ],
  note: "Please apply through the role itself, and do not send CVs through the business enquiry form.",
};

export const careersClosing = {
  heading: "Find your next role at In2IT EBS.",
  accent: "next role",
  body: "Explore current openings and learn how to apply. We update this page as roles become available.",
};
