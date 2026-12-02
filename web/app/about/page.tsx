import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow, Accent, SectionHeading } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { HeroFigure } from "@/components/sections/hero-figure";
import { heroPicture } from "@/components/sections/hero-override";
import { StatBand } from "@/components/sections/stat-band";
import { CtaSection } from "@/components/sections/cta-section";
import { PillarsSection } from "@/components/sections/pillars";
import { StructureCycle } from "@/components/sections/structure-cycle";
import { footerCertifications } from "@/content/site";
import { LeadershipSelector } from "@/components/sections/leadership-selector";
import { getCms } from "@/lib/cms/content";

export const metadata = pageMetadata("/about/", {
  title: "Who We Are",
  description:
    "Three pillars, one converged enterprise: the structure, scale, footprint, credentials and leadership behind 10+ years of enterprise transformation.",
});

/** Why the three-pillar structure wins — Blueprint §4, Deck slide 4. */
const structureReasons = [
  {
    title: "Aligned across the lifecycle",
    body: "Consulting, platform and engineering services pull in one direction, under shared delivery and account ownership — not three vendors stitched together after the fact.",
  },
  {
    title: "Stronger enterprise positioning",
    body: "A single accountable partner for the whole transformation agenda, credible enough for large, complex programmes while keeping the agility and domain depth of a specialist.",
  },
  {
    title: "Cross-sell across pillars",
    body: "Advisory frames the decision, Platforms build the core and Digital, Data & AI extend it — so value compounds across the engagement rather than stopping at a project boundary.",
  },
  {
    title: "Future-ready for AI-led transformation",
    body: "AI is woven across every pillar rather than bolted on, positioning the enterprise for continuous, intelligence-led change as platforms and operating models evolve.",
  },
];

/** What each credential is about, as the standard itself defines it. Not the issuer: that and the
 *  certificates live on /about/credentials/. */
const credentialSubject: Record<string, string> = {
  "CMMI Level 3": "Delivery process maturity",
  "ISO 9001": "Quality management",
  "ISO/IEC 27001": "Information security management",
  "SAP Gold Partner": "SAP partner status",
};

/** Footprint exactly as the deck states — Blueprint §4 / proof register. */
const deliveryCentres = ["Bengaluru", "Hyderabad", "Delhi NCR", "Bhubaneswar"];
const salesOffices = ["Mumbai", "Chennai", "Singapore", "Dubai", "Nairobi", "Johannesburg"];

export default async function AboutPage() {
  const { leadership, stats } = await getCms();
  return (
    <>
      <BreadcrumbJsonLd path="/about/" />
      <PageHero
        path={[{ label: "About" }]}
        route="/about/"
        eyebrow="Who we are"
        headline="Three pillars."
        accentWord="One converged enterprise."
        media={heroPicture(
          "/hero/pages-about-flat.webp",
          <HeroFigure figureKey="pages/about" />,
          "Illustration of three pillars holding up one platform, with the team standing on it together",
        )}
        frame={false}
        subhead="We are structured for Platforms, Advisory and Digital Engineering under shared delivery, governance and account ownership — so you get one accountable partner for the whole transformation, not a patchwork of vendors."
      />

      {/* AT A GLANCE — corporate proof strip */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12 max-w-2xl">
            <SectionHeading eyebrow="At a glance">
              10+ years of scale, credentials and reach, <Accent>in numbers</Accent>.
            </SectionHeading>
          </Reveal>
          <StatBand stats={stats} />
        </Container>
      </Section>

      {/* ENTERPRISE STRUCTURE — three pillars + delivery layer */}
      <PillarsSection tone="white" />

      {/* WHY THIS STRUCTURE WINS */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Why this structure wins"
              lead="Each pillar has distinct ownership, but a common delivery and governance foundation. That is what turns three capabilities into one converged enterprise."
            >
              One structure, built to <Accent>compound</Accent>.
            </SectionHeading>
          </Reveal>
          <StructureCycle reasons={structureReasons} />
        </Container>
      </Section>

      {/* GLOBAL FOOTPRINT — 4 delivery centres + 6 sales offices */}
      <Section tone="white" id="footprint">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Global footprint"
              lead="Four India delivery centres anchor follow-the-sun delivery, with sales offices placed close to clients across South Asia, South-East Asia, the Middle East and Africa."
            >
              Close to delivery, close to <Accent>clients</Accent>.
            </SectionHeading>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <Card tone="white" className="h-full">
                <Eyebrow>Delivery centres</Eyebrow>
                <ul className="mt-5 flex flex-wrap gap-x-2.5 gap-y-3">
                  {deliveryCentres.map((city) => (
                    <li key={city} className="glass-pill px-4 py-1.5 text-sm font-medium text-foreground">
                      {city}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={0.1}>
              <Card tone="white" className="h-full">
                <Eyebrow>Sales offices</Eyebrow>
                <ul className="mt-5 flex flex-wrap gap-x-2.5 gap-y-3">
                  {salesOffices.map((city) => (
                    <li key={city} className="glass-pill px-4 py-1.5 text-sm font-medium text-foreground">
                      {city}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* CREDENTIALS & CERTIFICATIONS — the headline credentials only. The awards themselves, the
          certificates, the issuing bodies and the gap we name on purpose live on
          /about/credentials/. */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Credentials & certifications"
              lead="Partner status and process credentials that underpin every engagement."
            >
              Backed by recognised <Accent>standards</Accent>.
            </SectionHeading>
          </Reveal>
          {/* Round seals whose ring draws itself, then a tick lands (owner's pick, 1 December 2026). */}
          <Reveal className="r3-own seals-in">
            <ul className="grid max-w-4xl grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
              {footerCertifications.map((cert, i) => (
                <li
                  key={cert}
                  className="seal grid justify-items-center gap-3 text-center"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="relative grid h-36 w-36 place-items-center">
                    <svg aria-hidden viewBox="0 0 150 150" className="absolute inset-0 h-full w-full overflow-visible">
                      <circle className="seal-orbit" cx="75" cy="75" r="72" />
                      <circle className="seal-ring" cx="75" cy="75" r="62" pathLength={1} />
                    </svg>
                    {cert === "SAP Gold Partner" ? (
                      // SAP's own badge in place of the words (owner, 2 December 2026).
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        // SAP's file as supplied, 96px wide (SAP's minimum is 92px), and outside the
                        // seal's pop-in animation: SAP logos are never animated.
                        src="/logos/sap/sap-gold-partner.svg"
                        alt="SAP Gold Partner"
                        width={96}
                        height={56}
                        className="relative w-[6rem]"
                      />
                    ) : (
                      <span className="seal-text relative max-w-[7.5rem] font-display text-lg font-medium leading-tight text-foreground">
                        {cert}
                      </span>
                    )}
                    <span
                      aria-hidden
                      className="seal-tick absolute bottom-2.5 right-1.5 grid h-8 w-8 place-items-center rounded-full bg-success text-on-action ring-4 ring-surface-subtle"
                    >
                      <Check size={16} strokeWidth={2.4} />
                    </span>
                  </span>
                  {credentialSubject[cert] ? (
                    <span className="seal-text text-[0.82rem] text-foreground-muted">{credentialSubject[cert]}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10">
            <Link
              href="/about/credentials/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline"
            >
              See every credential and who issued it <ArrowUpRight aria-hidden size={17} />
            </Link>
          </Reveal>
        </Container>
      </Section>

      {/* LEADERSHIP — the shared list in content/leadership.ts, also shown on the homepage. */}
      <Section tone="white" id="leadership">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Leadership"
              lead="Founder-led, with leadership that has built and scaled enterprise practices across India, the Middle East, Africa and South-East Asia."
            >
              Led by people who have done it <Accent>before</Accent>.
            </SectionHeading>
          </Reveal>
          {/* Layout D of the owner's leadership review (2026-11-30): portraits, then one full profile. */}
          <Reveal>
            <LeadershipSelector leaders={leadership} />
          </Reveal>
        </Container>
      </Section>

      <CtaSection />
    </>
  );
}
