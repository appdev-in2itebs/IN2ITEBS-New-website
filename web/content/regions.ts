/**
 * REGION PAGES (/in/, /ae/, /ke/, /za/, /sg/, and the Arabic UAE page /ae/ar/).
 *
 * Asked for by the MD on 2 December 2026, after Wipro's regional pages (wipro.com/en-ME/): a region
 * menu in the header and one generic page per country we have a company in. The case studies for
 * each region are being written by the team; the page shows them as soon as they exist (a study
 * whose `region` names the country, or whose `markets` lists the code).
 *
 * Every claim here is one the site already makes on /about/markets/ (entity, delivery, data
 * residency, what we have delivered) or in content/offices.ts. Do not add figures, client names or
 * staff counts until the region's owner has confirmed them.
 *
 * Case studies on the UAE and Singapore pages wait for internal approval (Sudhansu, 4 December
 * 2026: "we will upload only after internal approval … let the page be created without case
 * studies"). Those two carry `caseStudies: false`: no case-study section, no "What we have
 * delivered" line and no client named in the text. Flip it to true once a region's studies are
 * approved and added to content/our-work.ts. Kenya and South Africa were confirmed the same day
 * (Kenya Railways and Devyani Food; South Africa shows none).
 *
 * The Arabic UAE page is a DRAFT until a native speaker has checked it: while `arabicValidated` is
 * false it carries noindex, stays out of the sitemap and shows a "draft for review" note.
 *
 * 23 December 2026: moved to the v1 design (components/regions-v1), and the introductions rewritten
 * so that no page leads with SAP alone. The Arabic was rewritten to match and is still a draft.
 */

export type RegionCode = "in" | "ae" | "ke" | "za" | "sg";

export interface Region {
  code: RegionCode;
  /** The name in the region menu and the page title. */
  name: string;
  /** The country as a sentence uses it: "in India", "in the UAE". */
  inName: string;
  /** The enquiry form's region (content/site.ts `regions`); Singapore has none yet. */
  formRegion?: "IN" | "KE" | "ZA" | "ME";
  /** Offices (content/offices.ts slugs) shown in "Our office". */
  officeSlugs: string[];
  /** The part of the world the map pulls back to, wide enough to hold the office and the centres it works with. */
  map: { west: number; east: number; north: number; south: number };
  lead: string;
  intro: string[];
  entity: string;
  delivery: string;
  /** How work reaches clients here, as a sentence. */
  deliveryNote: string;
  /** The office's time zone. None of the five countries changes its clocks, so `gap` holds all year. */
  zone: string;
  gap?: string;
  residency: string;
  proof: string;
  /** False until the region's case studies are approved: the page then shows none, and no proof line. */
  caseStudies: boolean;
  /** Case studies whose `region` text names this market. */
  caseMatch: RegExp;
  /** Openings whose location names a city in this market. */
  jobMatch: RegExp;
}

export const regionList: Region[] = [
  {
    code: "in",
    name: "India",
    inName: "in India",
    formRegion: "IN",
    officeSlugs: ["bangalore", "bhubaneswar", "hyderabad", "delhi-ncr"],
    map: { west: 12, east: 116, north: 38, south: -36 },
    lead: "Our teams deliver enterprise technology programmes across India from our Bengaluru headquarters and delivery centres in Delhi NCR, Bhubaneswar and Hyderabad.",
    intro: [
      "In2IT EBS was incorporated in India in 2016 and is headquartered in Bengaluru. All four of our delivery centres are here, and their teams work for our clients in India and abroad.",
      "In India we work with public sector undertakings, state transmission and distribution utilities, Navratna mining and metals companies, listed manufacturers and hospital groups.",
    ],
    entity: "In2IT Enterprise Business Services Pvt Ltd",
    delivery: "Bengaluru (headquarters and registered office), Delhi NCR, Bhubaneswar, Hyderabad",
    deliveryNote:
      "Teams in Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad work with our offices in Dubai, Nairobi, Johannesburg and Singapore.",
    zone: "Asia/Kolkata",
    residency:
      "MeitY-compliant hosting for government workloads, with data centre and disaster recovery inside Indian jurisdiction. Aligned to the DPDP Act and the IT Act 2000.",
    proof:
      "Public sector undertakings, state transmission and distribution utilities, Navratna mining and metals enterprises, listed manufacturers and hospital groups.",
    caseStudies: true,
    caseMatch: /India|Odisha|Telangana|Andhra Pradesh|Delhi/i,
    jobMatch:
      /India|Bangalore|Bengaluru|Bhubaneswar|Hyderabad|Noida|Delhi|Gurgaon|Gurugram|Mumbai|Pune|Chennai|Kolkata/i,
  },
  {
    code: "ae",
    name: "UAE",
    inName: "in the UAE",
    formRegion: "ME",
    officeSlugs: ["dubai"],
    map: { west: 44, east: 91, north: 38, south: 2 },
    lead: "We support organisations across the Middle East from our Dubai office, working with delivery teams in India on enterprise technology programmes.",
    intro: [
      "IN2IT EB Solutions L.L.C. is our company in the United Arab Emirates. From our Dubai office we work with clients across the Middle East, with delivery from our centres in India.",
      "Our services cover technology strategy and architecture, enterprise systems such as SAP, and applications, data and AI.",
    ],
    entity: "IN2IT EB Solutions L.L.C.",
    delivery: "Dubai office, with delivery from our centres in India",
    deliveryNote: "Our Dubai office works with delivery teams in Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad.",
    zone: "Asia/Dubai",
    gap: "India is one and a half hours ahead of the UAE.",
    residency: "Aligned to the UAE Personal Data Protection Law.",
    proof: "Middle East client coverage and regional delivery.",
    caseStudies: false,
    caseMatch: /UAE|Emirates|Dubai|Abu Dhabi|Middle East|Saudi|KSA|Qatar|Oman|Bahrain|Kuwait/i,
    jobMatch: /UAE|Dubai|Abu Dhabi|Sharjah/i,
  },
  {
    code: "ke",
    name: "Kenya",
    inName: "in Kenya",
    formRegion: "KE",
    officeSlugs: ["kenya"],
    map: { west: 27, east: 92, north: 37, south: -15 },
    lead: "Our Nairobi office supports clients in Kenya and across East Africa with enterprise systems and technology services.",
    intro: [
      "In2IT Enterprise Business Services Kenya Limited is our company in Kenya, with an office in Nairobi. We work with organisations across Kenya and East Africa, with delivery from our centres in India.",
      "Our clients in Kenya include a state rail corporation and the food and dairy business of a multinational beverage group.",
    ],
    entity: "In2IT Enterprise Business Services Kenya Limited",
    delivery: "Nairobi office, with delivery from our centres in India",
    deliveryNote: "Our Nairobi office works with delivery teams in Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad.",
    zone: "Africa/Nairobi",
    gap: "India is two and a half hours ahead of Kenya.",
    residency: "Aligned to the Kenyan Data Protection Act.",
    proof: "A state rail corporation, and the Kenyan food and dairy business of a multinational beverage group.",
    caseStudies: true,
    // Only studies based in Kenya: a multi-country study that lists Kenya among others stays off.
    caseMatch: /^Kenya/i,
    jobMatch: /Kenya|Nairobi|Mombasa/i,
  },
  {
    code: "za",
    name: "South Africa",
    inName: "in South Africa",
    formRegion: "ZA",
    officeSlugs: ["south-africa"],
    map: { west: 10, east: 92, north: 38, south: -37 },
    lead: "Our Gauteng office supports organisations in South Africa with enterprise platforms and technology services.",
    intro: [
      "IN2IT Enterprise Business Services (Pty) Ltd is our company in South Africa, with an office in Germiston, Gauteng. We work with organisations across South Africa, with delivery from our centres in India.",
      "Our services cover technology strategy and architecture, enterprise systems such as SAP, and applications, data and AI.",
    ],
    entity: "IN2IT Enterprise Business Services (Pty) Ltd",
    delivery: "Germiston (Johannesburg) office, with delivery from our centres in India",
    deliveryNote: "Our office in Gauteng works with delivery teams in Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad.",
    zone: "Africa/Johannesburg",
    gap: "India is three and a half hours ahead of South Africa.",
    residency: "Aligned to the Protection of Personal Information Act (POPIA).",
    proof: "",
    // Owner, 26 Dec 2026: the client here is not to be named, and a story placed on this page would give it away.
    caseStudies: false,
    caseMatch: /South Africa/i,
    jobMatch: /South Africa|Johannesburg|Germiston|Pretoria|Cape Town|Durban/i,
  },
  {
    code: "sg",
    name: "Singapore",
    inName: "in Singapore",
    officeSlugs: ["singapore"],
    map: { west: 70, east: 121, north: 36, south: -10 },
    lead: "Our Singapore office supports organisations in Singapore and across South-East Asia, working with our wider delivery network.",
    intro: [
      "In2IT Enterprise Business Services Pte Ltd is our company in Singapore. From here we work with clients across South-East Asia, with delivery from our centres in India.",
      "Our services cover technology strategy and architecture, enterprise systems such as SAP, and applications, data and AI.",
    ],
    entity: "In2IT Enterprise Business Services Pte Ltd",
    delivery: "Singapore office, with delivery from our centres in India",
    deliveryNote: "Our Singapore office works with delivery teams in Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad.",
    zone: "Asia/Singapore",
    gap: "India is two and a half hours behind Singapore.",
    residency: "Aligned to the Personal Data Protection Act (PDPA).",
    proof: "Regional delivery and client coverage across South-East Asia.",
    caseStudies: false,
    caseMatch: /Singapore|South-?East Asia|Southeast Asia|Malaysia|Indonesia|Thailand|Vietnam|Philippines/i,
    jobMatch: /Singapore/i,
  },
];

export const regionPath = (code: RegionCode) => `/${code}/`;

export function getRegion(code: RegionCode): Region {
  return regionList.find((r) => r.code === code)!;
}

/** The region whose page this path is on ("/ae/ar/" → ae), or null on every other page. */
export function regionOfPath(pathname: string): RegionCode | null {
  const first = pathname.split("/")[1];
  return regionList.some((r) => r.code === first) ? (first as RegionCode) : null;
}

/** Flip to true once a native Arabic speaker has checked `arabicUae`. */
export const arabicValidated = false;

/**
 * The UAE page in Arabic. A DRAFT written for review; see the note at the top of this file.
 *
 * English names inside the Arabic text ("IN2IT EB Solutions L.L.C.", "RISE with SAP") are wrapped
 * in invisible direction marks (U+2066 … U+2069), so the browser keeps them in English order and
 * the full stop on the correct side. Keep the marks when editing those sentences.
 */
export const arabicUae = {
  path: "/ae/ar/",
  name: "الإمارات العربية المتحدة",
  title: "In2IT EBS في الإمارات العربية المتحدة",
  heading: "خدمات تقنية المؤسسات في الإمارات.",
  accent: "الإمارات",
  lead: "ندعم المؤسسات في منطقة الشرق الأوسط من مكتبنا في دبي، بالتعاون مع فرق التسليم في الهند، في برامج تقنية المؤسسات.",
  intro: [
    "شركة ⁦IN2IT EB Solutions L.L.C.⁩ هي شركتنا في دولة الإمارات العربية المتحدة. من مكتبنا في دبي نعمل مع العملاء في منطقة الشرق الأوسط، ويتم التسليم من مراكزنا في الهند.",
    "تشمل خدماتنا استراتيجية التقنية وبنيتها، والأنظمة المؤسسية مثل ⁦SAP⁩، والتطبيقات والبيانات والذكاء الاصطناعي.",
  ],
  pillars: {
    "/services/advisory/": "الاستشارات",
    "/services/enterprise-systems/": "الأنظمة المؤسسية",
    "/services/digital-data-ai/": "الحلول الرقمية والبيانات والذكاء الاصطناعي",
  } as Record<string, string>,
  facts: {
    entity: ["الكيان القانوني", "⁦IN2IT EB Solutions L.L.C.⁩"],
    delivery: ["التسليم", "مكتب دبي، مع التسليم من مراكزنا في الهند"],
    residency: ["حماية البيانات", "متوافقون مع قانون حماية البيانات الشخصية في دولة الإمارات العربية المتحدة."],
    proof: ["ما قدّمناه", "تغطية العملاء في منطقة الشرق الأوسط والتسليم الإقليمي."],
  },
  industries: {
    "metals-mining-steel": "المعادن والتعدين والصلب",
    "power-utilities": "الطاقة والمرافق",
    "government-public-sector": "الحكومة والقطاع العام",
    manufacturing: "التصنيع",
    "consumer-goods-distribution": "السلع الاستهلاكية والتوزيع",
    "pharma-healthcare-life-sciences": "الأدوية والرعاية الصحية وعلوم الحياة",
    "technology-digital-natives": "التكنولوجيا والشركات الرقمية",
    "banking-financial-services": "الخدمات المصرفية والمالية",
    "real-estate-infrastructure": "العقارات والبنية التحتية",
  } as Record<string, string>,
  credentials: {
    "CMMI Level 3": "CMMI المستوى 3",
    "ISO 9001": "ISO 9001",
    "ISO/IEC 27001": "ISO/IEC 27001",
    "SAP Gold Partner": "شريك SAP الذهبي",
  } as Record<string, string>,
  cities: {
    Dubai: "دبي",
    Bengaluru: "بنغالورو",
    Hyderabad: "حيدر آباد",
    "Delhi NCR": "دلهي",
    Bhubaneswar: "بوبانسوار",
  } as Record<string, string>,
  ui: {
    deliveryHeading: "التسليم من مراكزنا في الهند",
    deliveryBody: "يعمل مكتبنا في دبي مع فرق التسليم في بنغالورو ودلهي وبوبانسوار وحيدر آباد.",
    gap: "تتقدم الهند على الإمارات بساعة ونصف.",
    home: "الرئيسية",
    talk: "تواصل مع فريقنا الإقليمي",
    work: "اطّلع على أعمالنا",
    about: "شركة ⁦In2IT EBS⁩ في الإمارات",
    servicesHeading: "خدماتنا في الإمارات",
    industriesHeading: "القطاعات التي نخدمها",
    credentials: "الاعتمادات",
    jobsHeading: "وظائف شاغرة في الإمارات",
    allJobs: "جميع الوظائف الشاغرة",
    officeHeading: "مكتبنا في دبي",
    closingHeading: "ناقش خططك التقنية في الإمارات.",
    closingBody: "تحدّث مع فريقنا الإقليمي عن أولويات عملك وأنظمتك الحالية ومتطلبات التسليم.",
    english: "English",
    draft:
      "Arabic draft for review. A native speaker has not checked this page yet, and it is hidden from search engines.",
  },
};
