/**
 * HELD: the text of the country pages in their earlier design, kept only while that design is what
 * the demo shows. Delete this file, components/sections/region-page.tsx and the switch in
 * components/regions-v1/index.tsx when the new pages are released.
 *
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
 * (Kenya Railways and Devyani Food; the South African port operator).
 *
 * The Arabic UAE page is a DRAFT until a native speaker has checked it: while `arabicValidated` is
 * false it carries noindex, stays out of the sitemap and shows a "draft for review" note.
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
  lead: string;
  intro: string[];
  entity: string;
  delivery: string;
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
    lead: "Our teams deliver enterprise technology programmes across India from our Bengaluru headquarters and delivery centres in Delhi NCR, Bhubaneswar and Hyderabad.",
    intro: [
      "India is where we started and where all four of our delivery centres are. The teams that implement, run and support SAP for our clients everywhere work from Bengaluru, Delhi NCR, Bhubaneswar and Hyderabad.",
      "In India we work with public sector undertakings, state transmission and distribution utilities, Navratna mining and metals enterprises, listed manufacturers and hospital groups.",
    ],
    entity: "In2IT Enterprise Business Services Pvt Ltd",
    delivery: "Bengaluru (headquarters and registered office), Delhi NCR, Bhubaneswar, Hyderabad",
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
    lead: "We support organisations across the Middle East from our Dubai office, working with delivery teams in India on enterprise technology programmes.",
    intro: [
      "IN2IT EB Solutions L.L.C. is our company in the United Arab Emirates, with an office in Dubai. From Dubai we cover clients across the Middle East, and the work is delivered by our teams in India.",
      "As an SAP Gold Partner we implement, run and support SAP, from RISE with SAP and GROW with SAP to SAP SuccessFactors, alongside data, analytics, AI and application development.",
    ],
    entity: "IN2IT EB Solutions L.L.C.",
    delivery: "Dubai office, with delivery from our centres in India",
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
    lead: "Our Nairobi office supports clients in Kenya and across East Africa with enterprise systems and technology services.",
    intro: [
      "In2IT Enterprise Business Services Kenya Limited is our company in Kenya, with an office in Nairobi. We work with organisations across Kenya and East Africa, with delivery from our centres in India.",
      "In Kenya we have delivered for a state rail corporation and for the Kenyan food and dairy business of a multinational beverage group.",
    ],
    entity: "In2IT Enterprise Business Services Kenya Limited",
    delivery: "Nairobi office, with delivery from our centres in India",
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
    lead: "Our Gauteng office supports organisations in South Africa with enterprise platforms and technology services.",
    intro: [
      "IN2IT Enterprise Business Services (Pty) Ltd is our company in South Africa, with an office in Germiston, Gauteng. We work with organisations across South Africa, with delivery from our centres in India.",
      "In South Africa we have delivered for a state-owned freight rail, port and pipeline operator of more than fifty-five thousand people.",
    ],
    entity: "IN2IT Enterprise Business Services (Pty) Ltd",
    delivery: "Germiston (Johannesburg) office, with delivery from our centres in India",
    residency: "Aligned to the Protection of Personal Information Act (POPIA).",
    proof: "A state-owned freight rail, port and pipeline operator of more than fifty-five thousand people.",
    caseStudies: true,
    caseMatch: /South Africa/i,
    jobMatch: /South Africa|Johannesburg|Germiston|Pretoria|Cape Town|Durban/i,
  },
  {
    code: "sg",
    name: "Singapore",
    inName: "in Singapore",
    officeSlugs: ["singapore"],
    lead: "Our Singapore office supports organisations in Singapore and across South-East Asia, working with our wider delivery network.",
    intro: [
      "In2IT Enterprise Business Services Pte Ltd is our company in Singapore. From Singapore we cover clients across Southeast Asia, with delivery from our centres in India.",
      "As an SAP Gold Partner we implement, run and support SAP, from RISE with SAP and GROW with SAP to SAP SuccessFactors, alongside data, analytics, AI and application development.",
    ],
    entity: "In2IT Enterprise Business Services Pte Ltd",
    delivery: "Singapore office, with delivery from our centres in India",
    residency: "Aligned to the Personal Data Protection Act (PDPA).",
    proof: "Regional delivery and client coverage across Southeast Asia.",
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
  heading: "حلول SAP والمنصات المؤسسية في الإمارات",
  lead: "حلول SAP والمنصات المؤسسية للمؤسسات في منطقة الشرق الأوسط، من مكتبنا في دبي ومراكز التسليم لدينا في الهند.",
  intro: [
    "شركة ⁦IN2IT EB Solutions L.L.C.⁩ هي شركتنا في دولة الإمارات العربية المتحدة، ولدينا مكتب في دبي. من دبي نخدم العملاء في منطقة الشرق الأوسط، وتتولى فرقنا في الهند تنفيذ الأعمال.",
    "بصفتنا شريكًا ذهبيًا لـ SAP، نتولى تطبيق حلول SAP وتشغيلها ودعمها، من ⁦RISE with SAP⁩ و⁦GROW with SAP⁩ إلى ⁦SAP SuccessFactors⁩، إلى جانب البيانات والتحليلات والذكاء الاصطناعي وتطوير التطبيقات.",
  ],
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
  ui: {
    talk: "تواصل معنا",
    overview: "نظرة عامة",
    services: "ما نقدمه",
    servicesHeading: "الخدمات التي نقدمها في الإمارات",
    industries: "القطاعات",
    industriesHeading: "القطاعات التي نخدمها",
    credentials: "الاعتمادات",
    credentialsHeading: "شريك SAP الذهبي ومعتمدون",
    cases: "دراسات الحالة",
    casesHeading: "أعمالنا في المنطقة",
    casesEmpty: "اطلب منا مراجع من عملائنا في المنطقة.",
    jobs: "الوظائف",
    jobsHeading: "وظائف شاغرة في الإمارات",
    allJobs: "جميع الوظائف الشاغرة",
    office: "مكتبنا",
    officeHeading: "تفضل بزيارتنا أو راسلنا",
    closingEyebrow: "هل تخطط للتحول الرقمي؟",
    closingHeading: "تواصل معنا.",
    closingBody: "أخبرنا بما تريد تحقيقه، وسنحدد معك الخطوة الأولى في محادثة واحدة.",
    english: "English",
    draft:
      "Arabic draft for review: this page is not yet checked by a native speaker and is hidden from search engines.",
  },
};
