import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { notFound, permanentRedirect } from "next/navigation";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow, Accent, SectionHeading } from "@/components/ui/typography";
import { Card } from "@/components/ui/card";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { CtaSection } from "@/components/sections/cta-section";
import { Explainer, isExplainer } from "@/components/explainers/explainer";
import { DiagramBand } from "@/components/sections/diagram-band";
import { MetricsBand } from "@/components/sections/metrics-band";
import { heroPicture } from "@/components/sections/hero-override";
import { HeroFigure } from "@/components/sections/hero-figure";
import { publicCaseStudies, getCaseStudy, canonicalCaseStudySlug } from "@/content/case-studies";

export async function generateStaticParams() {
  return publicCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return pageMetadata(`/case-studies/${slug}/`, { title: "Case study" });
  /*
   * `${client} — ${featuredSolution}` ran to 142 characters on the longest study and past 60 on
   * every single one, because both halves are already full sentences under the house style:
   * "A beverage bottling group, South Asia and Africa" plus "GROW with SAP Public Cloud" is a
   * paragraph, not a title tag.
   *
   * Nobody noticed because these pages were absent from the sitemap, so no audit crawled them.
   * The title is now the client label alone, which is what a searcher would recognise and what
   * the H1 already says; the solution stays on the page, where it belongs.
   *
   * The description falls back to a sentence boundary rather than a hard 155-character cut, so a
   * study without its own summary does not end mid-word.
   */
  const fallback = study.scenario.slice(0, 152);
  const cut = fallback.lastIndexOf(". ");
  return pageMetadata(`/case-studies/${slug}/`, {
    title: study.metaTitle ?? study.client,
    description: study.summary ?? (cut > 70 ? fallback.slice(0, cut + 1) : `${fallback.trimEnd()}…`),
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const moved = canonicalCaseStudySlug(slug);
  if (moved) permanentRedirect(`/case-studies/${moved}/`);
  if (!study) notFound();

  /*
   * The first word of the featured solution becomes the headline accent — but only where the
   * client label is a short name.
   *
   * It was written when every study was named: "TGNPDCL" plus an italic "RISE" reads as one
   * headline. Under the anonymised house style the label is a sector-and-region phrase, and
   * "A B2B ICT services operator, Belgium S/4HANA" reads as a label with a product name stuck
   * to the end of it.
   *
   * A comma is the tell: the house style writes "<what they are>, <where>", and a real company
   * name does not contain one. The subhead carries the solution either way, so nothing is lost.
   */
  // An anonymised label can also be a phrase without a comma ("A national retail chain").
  const labelIsPhrase = study.client.includes(",") || /^(A|An) /.test(study.client);
  // "SAP" and "24x7" say nothing about the engagement, so the accent skips them ("POWERGRID SuccessFactors").
  const accentWord = labelIsPhrase
    ? undefined
    : study.featuredSolution.split(" ").find((w) => !/^(SAP|24x7)$/i.test(w));

  const facts = [
    { value: study.industry, label: "Industry" },
    { value: study.sapPath, label: "SAP path" },
    { value: study.employees, label: "Employees" },
    { value: study.region, label: "Region" },
  ].filter((f): f is { value: string; label: string } => Boolean(f.value));

  return (
    <>
      <BreadcrumbJsonLd path={`/case-studies/${study.slug}/`} name={study.client} />
      <PageHero
        path={[{ label: "Client work", href: "/case-studies/" }, { label: study.client }]}
        route={`/case-studies/${study.slug}/`}
        eyebrow={study.industry}
        headline={study.client}
        accentWord={accentWord}
        subhead={study.featuredSolution}
        media={heroPicture(
          study.heroImage ?? "/hero/pages-case-studies.webp",
          <HeroFigure figureKey={`case-studies/${study.slug}`} />,
          study.client,
        )}
      />

      {/* FACTS STRIP */}
      <Section tone="white">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="At a glance"
              lead="The shape of the engagement — industry, SAP path, scale and reach."
            >
              The engagement at a <Accent>glance</Accent>.
            </SectionHeading>
          </Reveal>
          <Stagger className={`grid gap-5 md:grid-cols-2 ${facts.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {facts.map((f) => (
              <StaggerItem key={f.label} className="h-full">
                <Card className="h-full">
                  <p className="label-caps text-gold">{f.label}</p>
                  <p className="mt-3 text-h3 font-bold leading-tight text-foreground">{f.value}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* THE CHALLENGE */}
      <Section tone="white">
        <Container>
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-12">
            <SectionHeading eyebrow="The challenge" className="lg:col-span-5">
              Where they <Accent>started</Accent>.
            </SectionHeading>
            <p className="text-lg leading-relaxed text-foreground-muted md:text-xl lg:col-span-7 lg:pt-10">
              {study.scenario}
            </p>
          </Reveal>
        </Container>
      </Section>

      {study.diagram ? (
        isExplainer(study.diagram) ? (
          <Explainer spec={study.diagram} tone="subtle" />
        ) : (
          <DiagramBand src={study.diagram.src} alt={study.diagram.alt} tone="subtle" />
        )
      ) : null}

      {/*
        The figures come before the narrative of what we delivered, not after it. A reader who is
        going to check a number wants it early; a reader who is not will scroll past the band
        either way. Renders nothing when a study has no sourced figures, which is most of them.
      */}
      <MetricsBand
        metrics={study.metrics}
        heading={study.metrics?.length === 1 ? "One figure, sourced." : "The figures, sourced."}
      />

      {/* WHAT WE DELIVERED */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="What we delivered"
              lead="The outcomes we built — and the SAP components that delivered them."
            >
              What we <Accent>delivered</Accent>.
            </SectionHeading>
          </Reveal>
          <FeatureGrid features={study.benefits.map((b) => ({ title: b }))} columns={2} />
          <Reveal className="mt-10">
            <p className="label-caps text-gold">Solution components</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {study.solution.map((s) => (
                <span key={s} className="glass-pill px-4 py-2 text-sm font-medium text-foreground">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* PROOF BAND — differentiator + outcome */}
      <Section tone="navy" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <div className="absolute -right-24 top-10 h-[30rem] w-[30rem] origin-center rotate-45 border-[64px] border-gold-on-brand" />
        </div>
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <Eyebrow onDark>The difference</Eyebrow>
            <h2 className="mt-5 text-h2 font-medium">
              Why it <Accent>mattered</Accent>.
            </h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-2">
            <StaggerItem className="h-full">
              <Card tone="navy" bezel={false} className="h-full">
                <p className="label-caps text-gold-on-brand">Our differentiator</p>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-on-brand">{study.differentiator}</p>
              </Card>
            </StaggerItem>
            {study.outcome ? (
              <StaggerItem className="h-full">
                <Card tone="navy" bezel={false} className="h-full">
                  <p className="label-caps text-gold-on-brand">The outcome</p>
                  <p className="mt-4 text-[1.05rem] leading-relaxed text-on-brand">{study.outcome}</p>
                </Card>
              </StaggerItem>
            ) : null}
          </Stagger>
          {study.clientQuote ? (
            <Reveal className="mt-5">
              <figure className="rounded-feature border border-gold-on-brand/30 p-8 md:p-10">
                <p className="label-caps text-gold-on-brand">In the client&apos;s words</p>
                <blockquote className="mt-5 text-xl leading-relaxed text-on-brand md:text-2xl">
                  &ldquo;{study.clientQuote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-on-brand">
                  <span className="font-semibold">{study.clientQuote.name}</span>
                  <span className="block text-sm opacity-80">{study.clientQuote.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}
        </Container>
      </Section>

      <CtaSection
        eyebrow="Case study"
        heading={
          <>
            Discuss a similar <Accent>transformation</Accent>.
          </>
        }
        body="Tell us where you are today. We'll map the SAP path, the components and the proof — and outline your first move in a single conversation."
      />
    </>
  );
}
