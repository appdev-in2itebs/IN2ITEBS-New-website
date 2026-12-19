import Image from "next/image";
import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";
import { MaskedLines } from "@/components/motion/masked-lines";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Statement } from "@/components/sections/statement";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Words } from "@/components/motion/words";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { SectionNav } from "@/components/sections/section-nav";
import { heroOverride, overrideMedia } from "./hero-override";
import type { CSSProperties, ReactNode } from "react";

export { V2Card, V2Bento, type BentoItem } from "./v2-cards";

/**
 * The design applied to the cloned pages on 2026-09-20, after the owner approved the demo: a light
 * mesh hero with a breadcrumb path, a headline that arrives word by word and frameless media that
 * arrives with it; a sticky navy in-page navigator; the copy set as an editorial column; the
 * sections as a bento grid with the first on a navy plate; a card rail for related pages; and a
 * full-bleed navy closing band. Same tokens and type as the rest of the site, so it still reads as
 * one site with the landing page. No boxes, grids or shapes behind anything: colour only.
 */

export type { Crumb } from "@/components/ui/breadcrumb";

export async function V2Hero({
  path,
  title: pageTitle,
  lead: pageLead,
  media: pageMedia,
  cta = true,
  ctaLabel = "Talk to us",
  ctaHref = site.primaryCta.href,
  exploreId = "overview",
  secondary,
  route,
  eyebrow,
}: {
  path: Crumb[];
  /** A short line above the headline, usually the words people search for. */
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  media?: ReactNode;
  cta?: boolean;
  /** The primary button's words and target; the Advisory pages say "Talk to an advisor". */
  ctaLabel?: string;
  ctaHref?: string;
  exploreId?: string | null;
  /** An optional second button (region pages: "See our work"), shown in place of the explore link. */
  secondary?: { label: string; href: string };
  /** This page's URL path, so an edit made in /admin/pages can replace the title, intro or picture. */
  route?: string;
}) {
  const override = await heroOverride(route);
  const title = override?.title ?? pageTitle;
  const lead = override?.intro ?? pageLead;
  const media = overrideMedia(override, pageMedia);
  return (
    <section className="relative isolate overflow-hidden bg-canvas pt-36 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient" />
      <div
        aria-hidden
        className="ambient-orb pointer-events-none absolute -left-32 top-24 h-[28rem] w-[28rem] rounded-full bg-gold-soft/30 blur-[120px]"
      />
      <div
        aria-hidden
        className="ambient-orb ambient-orb-b pointer-events-none absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-action/15 blur-[120px]"
      />
      <Container className="relative">
        <div className={cn("grid items-center gap-12 pb-20 lg:gap-10 lg:pb-28", media && "lg:grid-cols-12")}>
          <Reveal className={cn("flex flex-col gap-7", media ? "lg:col-span-6" : "max-w-4xl")}>
            {/* Option 2 hero choreography: a rule draws, the breadcrumb fades, the headline lines
                rise from their masks, the lead and buttons fade last (globals.css, `.hero-lines`). */}
            <div className="flex flex-col gap-4">
              <span aria-hidden className="hero-rule" />
              {path.length ? (
                <div className="hero-fade" style={{ "--hero-fade-delay": "60ms" } as CSSProperties}>
                  <Breadcrumb items={path} />
                </div>
              ) : null}
            </div>
            {eyebrow ? (
              <p
                className="hero-fade label-caps -mb-3 text-gold"
                style={{ "--hero-fade-delay": "120ms" } as CSSProperties}
              >
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-display font-medium">
              <MaskedLines text={title} />
            </h1>
            {lead ? (
              <p
                className="hero-fade max-w-[62ch] text-lg leading-relaxed text-foreground-muted md:text-xl"
                style={{ "--hero-fade-delay": "650ms" } as CSSProperties}
              >
                {lead}
              </p>
            ) : null}
            {cta || exploreId || secondary ? (
              <div
                className="hero-fade flex flex-wrap items-center gap-4 pt-2"
                style={{ "--hero-fade-delay": "760ms" } as CSSProperties}
              >
                {cta ? (
                  <Button href={ctaHref} variant="primary" withArrow>
                    {ctaLabel}
                  </Button>
                ) : null}
                {secondary ? (
                  <Link
                    href={secondary.href}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
                  >
                    {secondary.label}
                  </Link>
                ) : null}
                {exploreId ? (
                  <a
                    href={`#${exploreId}`}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
                  >
                    Explore the page <ChevronDown size={16} aria-hidden />
                  </a>
                ) : null}
              </div>
            ) : null}
          </Reveal>
          {media ? (
            // The picture's own entrance is the curtain on `.hero-media`; it does not also travel.
            <div className="lg:col-span-6">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-xl lg:max-w-none">
                <div aria-hidden className="absolute inset-8 rounded-full bg-gold-soft/25 blur-3xl" />
                {media}
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

/** The sticky navy bar under the hero: one link per section of the page. */
export function V2StickyNav({ anchors }: { anchors: { id: string; label: string }[] }) {
  return <SectionNav anchors={anchors} />;
}

/** Copy as an editorial column: a heading on the left, the paragraphs beside a gold rule. */
export function V2Overview({
  id = "overview",
  eyebrow,
  heading,
  paragraphs,
  link,
  tone = "canvas",
  children,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  link?: { label: string; href: string };
  tone?: "canvas" | "subtle";
  children?: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", tone === "canvas" ? "bg-canvas" : "bg-surface-subtle")}>
      {tone === "canvas" ? <div aria-hidden className="absolute inset-0 section-tint-a" /> : null}
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="label-caps text-gold">{eyebrow}</span>
            <h2 className="mt-5 text-h2 font-medium">
              <Words variant="bloom">{heading}</Words>
            </h2>
            {link ? (
              <Link
                href={link.href}
                className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-action"
              >
                {link.label} <ArrowRight size={16} aria-hidden />
              </Link>
            ) : null}
            {children}
          </Reveal>
          {/* The text arrives as you scroll to it: the gold rule draws down, the lead paragraph comes into
              focus word by word, and the rest are unveiled line by line (globals.css, "Text reveals"). */}
          <Reveal delay={0.08} className="text-reveal lg:col-span-7">
            <div className="relative pl-6 md:pl-8">
              <span aria-hidden className="text-rule absolute inset-y-0 left-0 w-0.5 bg-gold/60" />
              {paragraphs.map((paragraph, index) =>
                index === 0 ? (
                  <p
                    key={paragraph}
                    className="max-w-[70ch] text-lg font-medium leading-relaxed text-foreground md:text-xl"
                  >
                    <Words variant="blur" step={22} maxCascade={900}>
                      {paragraph}
                    </Words>
                  </p>
                ) : (
                  <p
                    key={paragraph}
                    style={{ "--sweep-delay": `${500 + index * 220}ms` } as CSSProperties}
                    className="text-sweep mt-5 max-w-[70ch] text-base leading-relaxed text-foreground-muted"
                  >
                    {paragraph}
                  </p>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/**
 * THE POSITION SLAB.
 *
 * ── WHY THIS EXISTS ──────────────────────────────────────────────────────────────────────────
 * Every service page on this site ended with its best sentence. The `closing[]` paragraphs are
 * where the writing stops describing the service and states a position — "Depth is a number and a
 * name. It should not be an adjective anywhere on this site." was the last thing on the SAP page,
 * below a card grid, where a reader who had already decided would never reach it.
 *
 * That is backwards. The sharpest claim is the reason to keep reading, not the reward for having
 * read. This band takes the first closing paragraph and puts it third on the page, directly after
 * the overview, on navy, alone.
 *
 * ── WHY IT LOOKS LIKE THIS ───────────────────────────────────────────────────────────────────
 * One column, 60 characters wide, display scale, one Sand hairline above it. No image, no button,
 * no card, nothing beside it. The constraint is the design: a page that has been alternating
 * white and off-white sections suddenly goes dark and holds a single thought, and the reader has
 * nowhere else to look. Add a CTA here and it becomes an advertisement; add an image and it
 * becomes a banner. It only works while it is the one thing on the screen.
 *
 * It renders nothing when a page has no closing paragraph, which is correct — a page with no
 * position should not be given a slab to put one in.
 * ─────────────────────────────────────────────────────────────────────────────────────────────
 */
export function V2PositionSlab({ children, id }: { children: ReactNode; id?: string }) {
  // Centred, and read in word by word with the scroll: components/sections/statement.tsx.
  return <Statement id={id}>{children}</Statement>;
}

/** A section frame: eyebrow, bloomed heading, optional note on the right, then whatever it holds. */
export function V2Section({
  id,
  eyebrow,
  heading,
  note,
  tone = "subtle",
  children,
  className,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  note?: ReactNode;
  tone?: "canvas" | "subtle";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("relative py-20 md:py-28", tone === "subtle" ? "bg-surface-subtle" : "bg-canvas", className)}
    >
      <Container>
        <Reveal className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="label-caps text-gold">{eyebrow}</span>
            <h2 className="mt-5 max-w-3xl text-h2 font-medium">
              <Words variant="bloom">{heading}</Words>
            </h2>
          </div>
          {note ? <p className="max-w-xs text-sm text-foreground-muted">{note}</p> : null}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

/** Related pages as a rail of small cards. */
export function V2Rail({
  id = "related",
  eyebrow,
  heading,
  items,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  items: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <section id={id} className="relative bg-canvas py-20 md:py-24">
      <Container>
        <Reveal className="mb-8">
          <span className="label-caps text-gold">{eyebrow}</span>
          <h2 className="mt-4 text-h2 font-medium">
            <Words variant="bloom">{heading}</Words>
          </h2>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem key={item.label} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full min-h-32 flex-col justify-between rounded-feature border border-border-subtle/70 bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold-soft/70 hover:shadow-glass"
              >
                <span className="text-base font-semibold leading-snug text-foreground">{item.label}</span>
                <span
                  aria-hidden
                  className="mt-6 inline-flex min-h-6 items-center gap-2 text-sm font-semibold text-action"
                >
                  Open <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/** A strip of marks with their white ground multiplied away, no tiles. */
export function V2Logos({ logos }: { logos: { src: string; alt: string }[] }) {
  return (
    <Stagger className="grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      {logos.map((logo) => (
        <StaggerItem key={logo.src} className="flex items-center justify-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={220}
            height={120}
            sizes="(min-width: 1024px) 16vw, 40vw"
            className="h-auto max-h-20 w-auto max-w-full object-contain mix-blend-multiply"
          />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** The full-bleed navy closing band. */
export function V2Closing({
  id = "talk",
  eyebrow = "Looking for Digital Transformation?",
  heading = "Talk to us.",
  body,
  ctaLabel = "Talk to us",
  ctaHref = site.primaryCta.href,
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section id={id} className="theme-on-brand relative isolate overflow-hidden bg-brand py-24 text-on-brand md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient opacity-80" />
      <div
        aria-hidden
        className="ambient-orb pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-gold/15 blur-[140px]"
      />
      <Container className="relative">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            {eyebrow ? <span className="label-caps text-gold-on-brand">{eyebrow}</span> : null}
            <h2 className="heading-plain mt-6 text-band font-medium">
              <Words variant="rise">{heading}</Words>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-base leading-relaxed text-on-brand/80">{body}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Button href={ctaHref} variant="on-dark" withArrow>
                {ctaLabel}
              </Button>
              <a
                href={`mailto:${site.primaryEmail}`}
                className="inline-block min-h-6 text-sm font-semibold text-on-brand underline decoration-gold-on-brand/50 underline-offset-4"
              >
                {site.primaryEmail}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
