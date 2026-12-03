import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow, Accent, SectionHeading } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, Heart, Sprout } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { HeroFigure } from "@/components/sections/hero-figure";
import { heroPicture } from "@/components/sections/hero-override";
import { CtaSection } from "@/components/sections/cta-section";
import { social } from "@/content/site";
import { getListedOpenings, kekaListing, type OpeningRow } from "@/lib/cms/store";
import { daysSince, jobPath } from "@/lib/careers";

export const metadata = pageMetadata("/careers/", {
  title: "Careers",
  description:
    "Build a career with In2IT EBS — a performance-oriented culture built on people, with learning, growth and lasting impact.",
});

const whyWeSucceed = [
  {
    Icon: Heart,
    title: "A values-led mindset",
    body: "A customer-oriented mindset driven by our core values — customer focus, inclusion, accountability, integrity, teamwork, innovation, open communication, enthusiasm and empowerment.",
  },
  {
    Icon: BookOpen,
    title: "Knowledge that's shared",
    body: "Knowledge management that makes business systems and process documentation available to everyone, promoting continuous learning across our teams.",
  },
  {
    Icon: Sprout,
    title: "Talent that's developed",
    body: "Recruiting, developing and retaining talent through coaching, extensive training, fair compensation and effective talent management.",
  },
];

/** The open-roles count is read live from Keka Hire, so the page renders per request. */
export const dynamic = "force-dynamic";

export default async function CareersPage() {
  // Up to three of the roles the site lists; only Keka's roles count as "live" here.
  const [fromKeka, roles] = await Promise.all([
    kekaListing().catch(() => false),
    getListedOpenings().catch(() => [] as OpeningRow[]),
  ]);
  const keka = { ok: fromKeka, jobs: fromKeka ? roles : [] };
  return (
    <>
      <BreadcrumbJsonLd path="/careers/" />
      <PageHero
        path={[{ label: "Careers" }]}
        route="/careers/"
        eyebrow="Careers"
        headline="Build a career with endless"
        accentWord="opportunities."
        subhead="Are you ready to thrive in a welcoming, diverse and open environment where you can keep learning, growing and making a lasting impact? You've found your destination."
        cta={false}
        media={heroPicture("/hero/careers-hub-illus.webp", <HeroFigure figureKey="pages/careers" />, "Careers")}
        frame={false}
      />

      {/* OUR CULTURE */}
      <Section tone="light">
        <Container>
          <Reveal className="mb-12">
            <SectionHeading
              split
              eyebrow="Our culture"
              lead="Our performance-oriented culture and responsible approach are the foundations of our success. We keep work appealing and let people find their own rhythm — because creativity, dedication and performance are what our business depends on. We encourage achievement through collaboration and innovation."
            >
              A performance-oriented culture, built on <Accent>people</Accent>.
            </SectionHeading>
          </Reveal>

          {/* A mosaic rather than one box floating alone above three identical cards (owner's
              pick, 1 December 2026, round 3 of the section review): Diversely united as a tall
              navy panel with a slow light behind it, the three reasons arranged around it. */}
          <Stagger className="grid gap-4 lg:grid-cols-[1.15fr_1fr_1fr]">
            <StaggerItem className="h-full lg:row-span-2">
              <div className="culture-light theme-on-brand relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-feature bg-brand p-8 text-on-brand md:p-10">
                <h3 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium leading-tight">Diversely united</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-on-brand/80">
                  Our team comes from many walks of life. In2IT EBS is committed to equality of opportunity, fairness,
                  mutual respect and dignity at work for all — valuing differences across disability, sexual
                  orientation, race, ethnicity, age, thinking styles, gender and religion.
                </p>
              </div>
            </StaggerItem>
            {whyWeSucceed.map(({ title, body, Icon }) => (
              <StaggerItem key={title} className="h-full">
                <div className="culture-card group relative flex h-full flex-col overflow-hidden rounded-feature border border-border-subtle/70 bg-surface p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-glass-hover">
                  <span className="icon-tile h-12 w-12 rounded-surface">
                    <Icon size={22} strokeWidth={1.4} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-h3 font-medium text-foreground">{title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-foreground-muted">{body}</p>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
              <div className="culture-card relative flex h-full flex-col justify-center overflow-hidden rounded-feature border border-border-subtle/70 bg-surface p-7">
                <Eyebrow>Why we succeed</Eyebrow>
                <p className="mt-3 font-display text-h3 font-medium leading-snug text-foreground">
                  Values, shared knowledge and developed talent.
                </p>
                <Link
                  href="/careers/current-openings/"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-action hover:underline"
                >
                  See current openings <ArrowRight aria-hidden size={16} />
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </Container>
      </Section>

      {/* CURRENT OPENINGS */}
      <Section tone="white" id="openings">
        <Container>
          <Reveal className="mb-10 max-w-2xl">
            <SectionHeading eyebrow="Current openings">
              Open <Accent>roles</Accent>.
            </SectionHeading>
          </Reveal>
          {/* Real job cards rather than one sentence listing titles, which read like a system message
              (review, 1 December 2026). Up to three roles, each with what a candidate scans for. */}
          {keka.ok && keka.jobs.length ? (
            <Reveal delay={0.1}>
              <p className="mb-5 flex items-center gap-2.5 text-sm text-foreground-muted">
                <span aria-hidden className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                </span>
                <span>
                  <span className="font-semibold text-foreground">
                    {keka.jobs.length} open {keka.jobs.length === 1 ? "role" : "roles"}
                  </span>
                  , live from our careers portal
                </span>
              </p>
              <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {keka.jobs.slice(0, 3).map((job) => {
                  const facts = [job.department, job.location, job.experience, job.employment_type].filter(
                    (fact): fact is string => Boolean(fact),
                  );
                  // A feed role opens on Keka; a synced role opens its page here, where the candidate applies.
                  const href = job.href ?? jobPath(job);
                  const posted = daysSince(job.posted_at);
                  return (
                    <li key={job.id}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex h-full flex-col gap-4 rounded-feature border border-border-subtle/70 bg-surface p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-glass-hover"
                      >
                        <span className="flex items-start justify-between gap-4">
                          <span className="icon-tile h-11 w-11 shrink-0 rounded-surface">
                            <Briefcase size={20} strokeWidth={1.5} aria-hidden />
                          </span>
                          <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-xs font-medium text-foreground-muted">
                            {posted === 0 ? "Posted today" : `Posted ${posted} ${posted === 1 ? "day" : "days"} ago`}
                          </span>
                        </span>
                        <span className="font-display text-h3 font-medium leading-snug text-foreground transition-colors group-hover:text-action">
                          {job.title}
                        </span>
                        {facts.length ? (
                          <span className="flex flex-wrap gap-2">
                            {facts.map((fact) => (
                              <span
                                key={fact}
                                className="rounded-full border border-border-subtle px-2.5 py-1 text-xs text-foreground-muted"
                              >
                                {fact}
                              </span>
                            ))}
                          </span>
                        ) : null}
                        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-action">
                          View and apply
                          <ArrowRight
                            aria-hidden
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="/careers/current-openings/" variant="primary" withArrow>
                  {keka.jobs.length > 3 ? `See all ${keka.jobs.length} open roles` : "See all open roles"}
                </Button>
                <p className="text-sm text-foreground-muted">
                  Apply through the role itself. Please do not send CVs through the business enquiry form.
                </p>
              </div>
            </Reveal>
          ) : null}
          <Reveal delay={0.1} className="max-w-3xl">
            {keka.ok && keka.jobs.length ? null : keka.ok ? (
              <Card tone="light" bezel>
                <p className="font-display text-h3 font-medium text-foreground">No open roles right now.</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-foreground-muted">
                  This list is read live from our careers portal, so new roles appear here as soon as HR publishes them.
                  Please do not send CVs through the business enquiry form.
                </p>
                <div className="mt-6">
                  <Button href="/careers/current-openings/" variant="primary" withArrow>
                    Current openings
                  </Button>
                </div>
              </Card>
            ) : (
              <Card tone="light" bezel>
                <p className="text-[0.95rem] leading-relaxed text-foreground-muted">
                  Vacancies and applications are not managed through this website yet. Visit our official LinkedIn page
                  for company updates. Do not send CVs or sensitive personal documents through the business enquiry
                  form.
                </p>
                <div className="mt-6">
                  <Button href={social.linkedin} variant="primary" withArrow>
                    In2IT EBS on LinkedIn
                  </Button>
                </div>
              </Card>
            )}
          </Reveal>
        </Container>
      </Section>

      <CtaSection
        eyebrow="Join us"
        heading={
          <>
            Ready to build your <Accent>career</Accent> with us?
          </>
        }
        body="Explore our people, work and company updates on our official LinkedIn page."
        ctaLabel="Visit our LinkedIn page"
        ctaHref={social.linkedin}
      />
    </>
  );
}
