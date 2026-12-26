/**
 * "Plan your next change" (/contact/), v1, December 2026. Every line on the page lives here.
 *
 * The owner picked four ideas for this page (17 Dec 2026): a brief builder that ends in a
 * one-page brief, a "what happens next" timeline, an optional document with the enquiry, and a
 * small globe with local time at each office. Booking a named lead was left out.
 *
 * The brief is rule-based (lib/brief.ts), never AI: each answer maps to a pillar, a capability
 * page and, where one fits, a Fast track.
 */

export const planHero = {
  h1: "Plan your next change.",
  accent: "change",
  sub: "Answer four short questions to create a one-page brief. You will receive a copy, and our team will receive the same details with your enquiry.",
  primary: { label: "Start your brief", href: "#brief" },
  secondary: { label: "Email our team", href: "mailto:sales@in2itebs.com" },
  /** The other doors (site sections review, 13 Dec 2026). Support is left out until a support mailbox is confirmed. */
  doors: [
    { label: "Careers", href: "/careers/" },
    { label: "Invoices and suppliers", href: "mailto:accounts@in2itebs.com" },
    { label: "General enquiries", href: "mailto:info@in2itebs.com" },
  ],
};

export const planBuilder = {
  heading: "Build your brief",
  lede: "Pick what fits. You can change any answer before you send it.",
  steps: {
    change: {
      legend: "What do you want to change?",
      hint: "Choose up to three.",
      // "Something else" opens a short text field (owner, 26 Dec 2026)
      other: "Something else",
      otherLabel: "Tell us in a few words",
    },
    driver: { legend: "What is driving it?", hint: "Choose the main one." },
    start: { legend: "When would you like to start?" },
    region: { legend: "Where is the work?" },
    industry: { label: "Your industry", none: "Choose an industry (optional)" },
    contact: { legend: "Where should we reply?" },
  },
  fields: {
    name: "Your name",
    email: "Work email",
    company: "Company",
    note: "Anything else we should know (optional)",
    document: "Add a document (optional)",
    documentHint: "An RFP, a system landscape or a board paper. PDF, Word, PowerPoint or Excel, up to 10 MB.",
    documentRemove: "Remove",
  },
  privacy: {
    before: "We use these details only to reply to you. Read our ",
    link: "privacy notice",
    href: "/legal/privacy-policy/",
  },
  /** Client stories that match the answers (lib/brief.ts matchStories; owner, 26 Dec 2026). */
  stories: {
    heading: "Client stories like yours",
  },
  /** The brief is kept on this device while it is written (owner, 26 Dec 2026). */
  saved: {
    restored: "Your answers are as you left them.",
    document: "Attach your document again before you send.",
    startOver: "Start a new brief",
  },
  send: "Send your brief",
  sending: "Sending",
  download: "Download your brief (PDF)",
  sent: {
    heading: "Your brief is with our team.",
    body: "We have sent it to the practice leads it concerns. Keep your copy for your own records.",
    reference: "Reference",
    documentFailed: "Your document did not come through. Please email it to sales@in2itebs.com with your reference.",
    again: "Start another brief",
  },
  errors: {
    change: "Choose at least one thing you want to change.",
    other: "Tell us what you want to change, or untick Something else.",
    name: "Enter your name.",
    email: "Enter a work email we can reply to.",
    company: "Enter your company name.",
    region: "Choose where the work is.",
    fileType: "Attach a PDF, Word, PowerPoint or Excel file.",
    fileSize: "The document must be 10 MB or smaller.",
    send: "We could not send your brief. Please try again, or email sales@in2itebs.com.",
  },
};

/** The paper brief beside the questions (and the PDF). */
export const planSheet = {
  title: "Brief",
  companyEmpty: "Your company",
  rows: {
    change: "What is changing",
    driver: "What is driving it",
    start: "Start",
    region: "Where",
    industry: "Industry",
    practices: "Practices involved",
    starts: "Where we would start",
    tracks: "Fast track to look at",
    stories: "Client stories like yours",
    note: "Note",
    document: "Document",
  },
  empty: "Not answered yet",
  footer: "in2itebs.com · sales@in2itebs.com",
};

/** What happens after a brief is sent. No reply times: none has been confirmed (owner, 26 Dec 2026). */
export const planNext = {
  heading: "After you send your brief",
  steps: [
    {
      title: "A reply from a practice lead",
      body: "The lead for the area your brief names reads it and writes back to arrange a first call.",
    },
    {
      title: "A first conversation",
      body: "We go through the brief with you, ask about your systems and constraints, and agree a useful next step.",
    },
    {
      title: "A written point of view",
      body: "A short document on how we would approach the change, who would be involved and what it would take.",
    },
  ],
};

export const planHubs = {
  heading: "Choose the team for your region.",
  lede: "We have offices in five regions. Pick one to see its local time and address.",
  localTime: "Local time",
  cta: "Start a brief for this region",
};

/**
 * The five regions on the hub globe. Addresses and mailboxes come from the offices list
 * (content/offices.ts, as edited in /admin), by slug. India shows the Bengaluru head office and
 * names the other three. The homepage globe's India node is Mumbai; there is no Mumbai office, so
 * this globe uses Bengaluru.
 */
export const planHubList = [
  {
    id: "india",
    region: "India",
    lead: "IN",
    timeZone: "Asia/Kolkata",
    office: "bangalore",
    also: ["hyderabad", "delhi-ncr", "bhubaneswar"],
    at: [77.59, 12.97],
  },
  {
    id: "uae",
    region: "United Arab Emirates",
    lead: "ME",
    timeZone: "Asia/Dubai",
    office: "dubai",
    also: [],
    at: [55.27, 25.2],
  },
  {
    id: "kenya",
    region: "Kenya",
    lead: "KE",
    timeZone: "Africa/Nairobi",
    office: "kenya",
    also: [],
    at: [36.82, -1.29],
  },
  {
    id: "south-africa",
    region: "South Africa",
    lead: "ZA",
    timeZone: "Africa/Johannesburg",
    office: "south-africa",
    also: [],
    at: [28.17, -26.22],
  },
  {
    id: "singapore",
    region: "Singapore",
    lead: "SG",
    timeZone: "Asia/Singapore",
    office: "singapore",
    also: [],
    at: [103.82, 1.35],
  },
] as const;
