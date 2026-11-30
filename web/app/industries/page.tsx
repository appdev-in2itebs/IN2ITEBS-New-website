import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Building2, GitBranch, Network } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow, Accent, SectionHeading } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { HeroFigure } from "@/components/sections/hero-figure";
import { heroPicture } from "@/components/sections/hero-override";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { CtaSection } from "@/components/sections/cta-section";
import { industries } from "@/content/industries";
import { getClientsBySectors } from "@/lib/content";

export const metadata = pageMetadata("/industries/", {
  title: "Industries",
  description:
    "Selected clients across the regulated, complex sectors where In2IT EBS has delivered SAP, Salesforce, Workday and application transformation programmes.",
});

const howEachPageWorks = [
  {
    title: "Sector body",
    body: "An overview, SAP solution offerings and capability sub-sections drawn from our delivery experience in that industry.",
  },
  {
    /*
     * Reworded 19 November 2026. This promised "logos for that industry only, grouped exactly as
     * they appear in our portfolio" — and not one industry page shows a logo row.
     *
     * Not a consent problem: client identity has been approved since 12 November. The row is
     * driven by `customers` in content/legacy-industries.ts, which is empty on all nine, and the
     * 116 marks that would fill it sit under the OLD fourteen industry slugs while
     * legacy-industry-page.tsx builds `/industries/<current slug>/<logo>`. The restructure renamed
     * every slug and nothing connected the two, so the path cannot resolve for any of them.
     *
     * So this page was advertising a section that does not exist on the page it sends you to.
     * Wiring the marks up is a content decision — which clients, on what evidence — and until it
     * is taken, this says what the pages actually do. See claude/image-asset-inventory.md.
     */
    title: "Who we have delivered for",
    body: "The named engagements behind each sector, and the clients we publish a reference for — listed on the client page rather than implied by a wall of marks.",
  },
  {
    title: "Case studies, on request",
    body: "Detailed transformation case studies are shared on request, under NDA — never published on the open site.",
  },
];

/** Moved off the homepage on 2026-09-17: the three sectors that carry a photograph, as the
 *  opening band of this page. Names, copy, links and artwork are unchanged. */
const featuredIndustries = [
  {
    name: "Manufacturing",
    detail: "Automotive, heavy engineering and industrial products",
    href: "/industries/manufacturing/",
    image: "/hero/photos/industries-manufacturing.webp",
    Icon: GitBranch,
    className: "md:col-span-7 md:row-span-2",
  },
  {
    name: "Energy & utilities",
    detail: "Critical infrastructure and public enterprises",
    href: "/industries/power-utilities/",
    image: "/hero/photos/industries-power-utilities.webp",
    Icon: Network,
    className: "md:col-span-5",
  },
  {
    name: "Consumer products",
    detail: "Food, beverage and high-velocity supply chains",
    href: "/industries/consumer-goods-distribution/",
    image: "/hero/photos/industries-consumer-goods-distribution.webp",
    Icon: Building2,
    className: "md:col-span-5",
  },
];

export default function IndustriesPage() {
  const otherSectorClients = getClientsBySectors(["Others"]);

  return (
    <>
      <BreadcrumbJsonLd path="/industries/" />
      <PageHero
        path={[{ label: "Industries" }]}
        route="/industries/"
        eyebrow="Industries"
        headline="150+ global enterprises. Across regulated, complex"
        accentWord="industries"
        subhead="Selected clients across the sectors where we've delivered SAP, Salesforce, Workday and application transformation programmes."
        media={heroPicture(
          "/hero/pages-industries-illus.webp",
          <HeroFigure figureKey="pages/industries" />,
          "Illustration of a small district of industries on one platform: factory, power pylon and solar, warehouse and truck, hospital, bank and telecom tower, with two consultants",
        )}
        frame={false}
      />

      <section
        data-operating-context
        className="seamless-section relative scroll-mt-20 overflow-hidden bg-surface py-24 md:py-32"
      >
        <div aria-hidden className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-action/[0.06] blur-[100px]" />
        <Container className="relative">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Operating context</p>
              <h2 className="mt-5 max-w-[12ch] text-[clamp(2.65rem,5vw,5rem)] font-semibold leading-[0.97] tracking-[-0.05em]">
                Enterprise experience, grounded in the real world.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
              <p className="max-w-[52ch] text-base leading-relaxed text-foreground-muted">
                Transformation behaves differently on a factory floor, across a transmission network and inside a
                regulated enterprise. Our work starts with that context.
              </p>
            </div>
          </Reveal>

          <Stagger className="mt-14 grid auto-rows-[19rem] gap-3 md:grid-cols-12">
            {featuredIndustries.map((industry) => (
              <StaggerItem key={industry.name} className={industry.className}>
                <Link
                  href={industry.href}
                  className="industry-tile group relative block h-full overflow-hidden rounded-feature bg-brand"
                >
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-brand/95 via-brand/[0.12] to-transparent transition-colors duration-300 group-hover:from-brand"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-on-brand md:p-8">
                    <div>
                      <industry.Icon aria-hidden size={18} strokeWidth={1.5} className="mb-4 text-gold-on-brand" />
                      <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{industry.name}</h3>
                      <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-on-brand/70">{industry.detail}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      size={20}
                      className="shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Industries we serve"
              lead="Deep delivery experience across each sector — every card links to a dedicated page showing that industry's overview, capabilities and clients."
            >
              The sectors where we go <Accent>deep</Accent>.
            </SectionHeading>
          </Reveal>

          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <StaggerItem key={ind.slug} className="h-full">
                <Link
                  href={`/industries/${ind.slug}/`}
                  className="group glass-card flex h-full flex-col justify-between gap-6 rounded-surface p-7"
                >
                  <h3 className="text-h3 font-bold leading-snug text-foreground">{ind.name}</h3>
                  <span className="inline-flex min-h-6 items-center gap-2 text-sm font-semibold text-gold">
                    See clients in this sector
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* HOW EACH INDUSTRY PAGE WORKS */}
      <Section tone="white">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="How each page works"
              lead="Every industry page follows the same structure, so you can move between sectors and find what you need in the same place."
            >
              A consistent view of every <Accent>sector</Accent>.
            </SectionHeading>
          </Reveal>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {howEachPageWorks.map((item, i) => (
              <StaggerItem key={item.title} className="h-full">
                <Card className="flex h-full flex-col">
                  <span className="label-caps text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-h3 font-bold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground-muted">{item.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* CASE STUDIES — UNDER NDA */}
      <Section tone="light">
        <Container>
          <Reveal>
            <Card tone="navy" className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-10">
              <div className="max-w-xl">
                <Eyebrow onDark>Case studies</Eyebrow>
                <h2 className="mt-4 text-h2 font-bold leading-tight">
                  Detailed case studies, on <Accent>request</Accent>.
                </h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-brand-muted">
                  Our detailed transformation case studies are available on request, under NDA.
                </p>
              </div>
              <div className="shrink-0">
                <Button href="/contact/" variant="on-dark" withArrow>
                  Request case studies under NDA
                </Button>
              </div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      {/* OTHER SECTORS */}
      {otherSectorClients.length ? (
        <Section tone="white">
          <Container>
            <Reveal className="mb-10 max-w-2xl">
              <SectionHeading eyebrow="Other sectors">
                Enterprises beyond the named <Accent>verticals</Accent>.
              </SectionHeading>
            </Reveal>
          </Container>
          <LogoMarquee clients={otherSectorClients} />
        </Section>
      ) : null}

      <CtaSection />
    </>
  );
}
