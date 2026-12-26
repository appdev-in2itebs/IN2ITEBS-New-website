import type { Leader } from "./types";

/** "RSS" from "Rudra Shankar Shatapathy" — used wherever a leader has no cleared photograph. */
export function leaderInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0])
    .join("");
}

/**
 * Senior leadership, shared by the About page and the homepage "Meet our team" section.
 *
 * Copied 1:1 from the live site on 2026-09-16: the roster, order, titles and photographs are the
 * homepage "Meet Our Team" carousel at in2itebs.com, and the photographs in /public/team are the
 * same files that carousel serves (Rudra's was already byte-identical to ours). Where the carousel
 * truncates a bio with "..", the full text is taken from that leader's own page — Rudra from
 * /our-leadership/, Abhijit Shukla from /abhijit-shukla/ — and is otherwise verbatim.
 *
 * Two people the previous roster carried, Parichay Joshi and Gangadhar Panda, are no longer on the
 * live site in any form (/our-leadership/ now lists Shatapathy alone, and the old /out-leadership/
 * URL is a 404). They were dropped here on the owner's ruling of 2026-09-16 to keep this list and
 * the live site identical. Sudhansu Mishra's title moved from "AGM IT Application" to Chief
 * Operating Officer on the same pass, and Abhijit Shukla is new.
 *
 * On 2026-09-22 the owner reordered the roster to Rudra, Abhijit, Sudhansu, Kunwar, and replaced
 * Sudhansu's bio with new copy of their own; that entry is no longer verbatim from the live site.
 *
 * Every leader now carries a LinkedIn profile: Rudra's from the earlier scrape, and the other
 * three supplied by the owner on 2026-09-18. They are stored as canonical `/in/<profile>/` URLs —
 * the links as sent were LinkedIn share links carrying `utm_source=share_via` tracking, which has
 * no business being published on the site. The live cards themselves link only to a leader's own
 * page. Named leadership remains a `docs/LEGAL_REVIEW.md` item.
 *
 * On 19 December 2026 the owner asked for every portrait on white: the `*-w.jpg` files are the
 * same photographs with the background removed on-device (Apple Vision), set at one head size.
 * Sudhansu's portrait was replaced with a new one the owner supplied, and Sridhar Ayalam, Chief
 * Solutions Architect, was added; his bio is rewritten from his own blurb. `summary` is the one
 * line on each leader's tile (new wording, for the owner's review). The order (Rudra, Kunwar,
 * Sridhar, then Abhijit and Sudhansu) is the owner's, 19 December 2026; the leadership tiles
 * and the homepage ribbon both follow it.
 */
export const leadership: Leader[] = [
  {
    slug: "rudra-shankar-shatapathy",
    name: "Rudra Shankar Shatapathy",
    title: "Managing Director",
    photo: "/team/rudra-shankar-shatapathy-w.jpg",
    summary:
      "Leads the firm, and has opened and grown markets for IT companies in India, the USA, Africa and Singapore.",
    linkedin: "https://www.linkedin.com/in/rudra-shankar-shatapathy-34b798a3/",
    bio: "Rudra has provided vision and dedicated leadership in building and aligning solutions to clients across multiple geographies. His vast experience in opening up and growing large geographies for IT organizations has helped multiple IT companies expand in India, USA, Africa and Singapore within a short span of time. Rudra's unwavering focus has been towards simplifying the complex corporate world by connecting technology seamlessly to business. He is a passionate advocate of ordinary people coming together to do extraordinary things. Rudra holds an MBA in International Business and B. Tech in Mechanical Engineering.",
  },
  {
    slug: "kunwar-krishna-menon",
    name: "Kunwar Krishna Menon",
    title: "Managing Partner, Global Business",
    // New portrait supplied by the owner on 2 December 2026.
    photo: "/team/kunwar-krishna-menon-w.jpg",
    summary: "Leads the global business across India, APAC, EMEA and Africa, with a focus on SAP-led programmes.",
    linkedin: "https://www.linkedin.com/in/kunwar-krishna-a3a24a1a/",
    // Bio supplied by the owner on 2026-11-30 (three paragraphs, separated by blank lines).
    bio: "Kunwar Menon is a Managing Partner at In2IT EBS, where he leads the firm's global business. He helps organisations across India, APAC, EMEA and Africa turn enterprise technology investments into measurable business results.\n\nOver more than 16 years in enterprise technology, Kunwar has led SAP, Oracle and Microsoft engagements for large and mid-sized organisations. His work centres on SAP-led transformation, including SAP SuccessFactors, S/4HANA, HCM and payroll, and application management services. He advises senior executives on where to invest, how to sequence change, and how to build the partner ecosystems needed to deliver it.\n\nDuring his eight years at In2IT EBS, Kunwar has grown from AVP Sales – Global Business to a partner-level leadership role. He has expanded the firm's presence across regions, built strategic alliances and consortium partnerships, and strengthened long-term client relationships. His approach combines commercial rigour with a clear view of what it takes to deliver.",
  },
  {
    slug: "sridhar-ayalam",
    name: "Sridhar Ayalam",
    title: "Chief Solutions Architect",
    photo: "/team/sridhar-ayalam-w.jpg",
    summary:
      "Sets the solution design for client programmes, after 28 years in industry and SAP consulting with more than 160 clients in 12 countries.",
    bio: "Sridhar Ayalam is Chief Solutions Architect at In2IT EBS. He has worked in industry and SAP consulting for more than 28 years, with over 160 clients in 12 countries.\n\nHe designs business process solutions for large and mid-market organisations in automotive, retail, manufacturing, FMCG and consumer goods, utilities, EPC, metals and apparel. His specialist areas are supply chain, manufacturing, project systems, asset management and product lifecycle management, along with supplier and customer relationship management.\n\nAt In2IT EBS he leads solution architecture for client programmes and heads the SAP practice.",
  },
  {
    slug: "abhijit-shukla",
    name: "Abhijit Shukla",
    title: "Chief Revenue Officer (CRO)",
    photo: "/team/abhijit-shukla-w.jpg",
    summary: "Heads global sales and strategic partnerships, and the firm's entry into new markets.",
    linkedin: "https://www.linkedin.com/in/abhijitshukla/",
    bio: "Abhijit Shukla serves as Chief Revenue Officer (CRO) at In2IT EBS, leading global sales, revenue growth, strategic partnerships, and market expansion. With extensive experience in enterprise technology and digital transformation, he has a proven track record of building high-performing teams and delivering customer-centric outcomes across international markets. Abhijit combines strategic vision with execution excellence to accelerate sustainable growth and strengthen the company's global footprint.",
  },
  {
    slug: "sudhansu-mishra",
    name: "Sudhansu Mishra",
    title: "Chief Operating Officer (COO)",
    photo: "/team/sudhansu-mishra-w.jpg",
    summary: "Runs the firm's operations. He has worked in IT and digital transformation for more than 25 years.",
    linkedin: "https://www.linkedin.com/in/sudhansu-s-mishra/",
    bio: "Sudhansu Mishra brings over 25 years of experience in IT, digital transformation, business strategy and technology leadership. He drives business growth, operational excellence and strategic initiatives at In2IT EBS, with a strong focus on building innovative, customer-centric technology solutions.",
  },
];
