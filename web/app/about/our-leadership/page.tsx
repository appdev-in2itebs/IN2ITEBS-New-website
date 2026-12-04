import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import { heroPicture } from "@/components/sections/hero-override";
import { HeroFigure } from "@/components/sections/hero-figure";
import { V2Hero, V2StickyNav, V2Section, V2Rail, V2Closing } from "@/components/sections/v2";
import { getCms } from "@/lib/cms/content";
import type { Leader } from "@/content/types";

export const metadata = pageMetadata("/about/our-leadership/", {
  title: "Our Leadership",
  description:
    "Meet the leadership team of In2IT EBS: Rudra Shankar Shatapathy, Abhijit Shukla, Sudhansu Mishra and Kunwar Krishna Menon, with their roles and full profiles.",
});

/**
 * Our Leadership: every leader, with their full profile, on one page (owner, 2 December 2026:
 * "it should not give a view the company does not have leaders"). Until then the page profiled
 * the Managing Director alone and sent readers to /about/#leadership for the rest. The Managing
 * Director leads as the feature card; the others follow in the roster order of
 * content/leadership.ts.
 */
export default async function OurLeadershipPage() {
  const { leadership } = await getCms();
  const [lead, ...team] = leadership;
  return (
    <>
      <BreadcrumbJsonLd path="/about/our-leadership/" name="Our Leadership" />
      <V2Hero
        route="/about/our-leadership/"
        path={[{ label: "About", href: "/about/" }, { label: "Our leadership" }]}
        title="Our Leadership"
        lead="Meet Our Leaders"
        media={heroPicture(
          "/hero/about-our-leadership-illus.webp",
          <HeroFigure figureKey="about/our-leadership" />,
          "Illustration of the leadership team around a round boardroom table, one leader presenting a rising chart and world map",
        )}
        exploreId="leaders"
      />
      <V2StickyNav
        anchors={[
          { id: "leaders", label: "Meet Our Leaders" },
          { id: "related", label: "More about us" },
          { id: "talk", label: "Talk to us" },
        ]}
      />
      <V2Section id="leaders" eyebrow="Meet Our Leaders" heading="Led from the front.">
        <div className="flex flex-col gap-6">
          {lead ? (
            <Reveal>
              <LeaderProfile leader={lead} featured />
            </Reveal>
          ) : null}
          {team.map((leader) => (
            <Reveal key={leader.slug}>
              <LeaderProfile leader={leader} />
            </Reveal>
          ))}
        </div>
      </V2Section>
      <V2Rail
        eyebrow="About"
        heading="More about us."
        items={[
          { label: "Who we are", href: "/about/who-we-are/" },
          { label: "Credentials", href: "/about/credentials/" },
          { label: "Client work", href: "/case-studies/" },
        ]}
      />
      <V2Closing body="Tell us where you want to go. We will bring the platforms, the people and the proof, and map your first move in a single conversation." />
    </>
  );
}

/** One leader: photograph, name, title, the full bio (paragraphs kept) and LinkedIn. */
function LeaderProfile({ leader, featured = false }: { leader: Leader; featured?: boolean }) {
  return (
    <article
      id={leader.slug}
      className={
        featured
          ? "theme-on-brand relative flex scroll-mt-40 flex-col gap-6 overflow-hidden rounded-feature bg-brand p-8 text-on-brand sm:flex-row sm:gap-8 md:p-10"
          : "relative flex scroll-mt-40 flex-col gap-6 rounded-feature border border-border-subtle bg-surface p-8 shadow-glass sm:flex-row sm:gap-8 md:p-10"
      }
    >
      {featured ? <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient opacity-70" /> : null}
      {leader.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={leader.photo}
          alt={leader.name}
          className="relative h-44 w-44 shrink-0 rounded-surface bg-logo-surface object-cover object-top"
        />
      ) : null}
      <div className="relative flex flex-col gap-3">
        <div>
          <h3 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-medium leading-tight tracking-[-0.01em]">
            {leader.name}
          </h3>
          <span className={`label-caps ${featured ? "text-gold-on-brand" : "text-gold"}`}>{leader.title}</span>
        </div>
        {leader.bio.split(/\n\s*\n/).map((para, i) => (
          <p
            key={i}
            className={`max-w-[78ch] text-[0.95rem] leading-relaxed md:text-base ${featured ? "text-on-brand/85" : "text-foreground-muted"}`}
          >
            {para}
          </p>
        ))}
        {leader.linkedin ? (
          <a
            href={leader.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${leader.name} on LinkedIn`}
            className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold ${featured ? "text-gold-on-brand" : "text-action hover:underline"}`}
          >
            <LinkedInMark className="h-4 w-4 fill-current" /> LinkedIn
          </a>
        ) : null}
      </div>
    </article>
  );
}
