import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, Words } from "@/components/services-v1/parts";
import { aboutMoreHeading, aboutPages, type AboutPageKey } from "@/content/about-sub";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";

/**
 * The shared frame of the About sub-pages (v1, December 2026): the navy hero, and the index of
 * the other About pages at the foot of each one. Built on the services-v1 "sv" system so the
 * section reads as one site with the pillar and service pages.
 *
 * Two hero sizes. Reference pages (Who we are, Awards, Partnerships, Where we operate) get a
 * short typographic hero so the content starts in the first screen. Pages with their own visual
 * (Leadership, Credentials, Where we stand) get the full hero with the visual on the right.
 */
export function SubHero({
  page,
  h1,
  accent,
  sub,
  visual,
  aside,
  actions,
  className,
}: {
  page: AboutPageKey;
  h1: string;
  accent?: string;
  sub: string;
  /** A decorative live visual: hidden from assistive technology. */
  visual?: ReactNode;
  /** Real content beside the headline (links, portraits): read by assistive technology. */
  aside?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  const words = h1.split(" ").length;
  const label = aboutPages.find((p) => p.key === page)?.label ?? "";
  const parent = page === "awards" ? aboutPages.find((p) => p.key === "credentials") : undefined;
  const wide = Boolean(visual || aside);
  return (
    <section
      aria-labelledby="sv-hero-title"
      className={[
        "sv sv--navy sv-hero as-hero",
        wide ? "as-hero--wide sv-hero--object sv-hero--live" : "as-hero--short",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-theme="dark"
    >
      <span aria-hidden className="sv-hero__glow" />
      <span aria-hidden className="sv-hero__dots" />
      <Container className="sv-hero__grid">
        <div className="sv-hero__text">
          <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
            <ol className="sv-crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about/">About</Link>
              </li>
              {parent ? (
                <li>
                  <Link href={parent.href}>{parent.label}</Link>
                </li>
              ) : null}
              <li>
                <span aria-current="page">{label}</span>
              </li>
            </ol>
          </nav>
          <h1 id="sv-hero-title" className="sv-h1" aria-label={h1}>
            <Words text={h1} accent={accent} />
          </h1>
          <p className="sv-hero__sub sv-enter" style={{ "--d": `${400 + words * 55}ms` } as CSSProperties}>
            {sub}
          </p>
          {actions ? (
            <div className="sv-hero__actions sv-enter" style={{ "--d": `${520 + words * 55}ms` } as CSSProperties}>
              {actions}
            </div>
          ) : null}
        </div>
        {visual ? (
          <figure className="sv-hero__object sv-hero__object--live" aria-hidden>
            <span className="sv-hero__object-glow" />
            {visual}
          </figure>
        ) : null}
        {aside ? (
          <div className="as-hero__aside sv-enter" style={{ "--d": `${640 + words * 55}ms` } as CSSProperties}>
            {aside}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

/** The other About pages, as one typographic index. The current page is left out. */
export function AboutMore({ current }: { current: AboutPageKey }) {
  const pages = aboutPages.filter((p) => p.key !== current);
  return (
    <section aria-labelledby="as-more" className="sv sv--off as-more">
      <Container>
        <h2 id="as-more" className="sv-h2" data-sv-reveal>
          {aboutMoreHeading}
        </h2>
        <ul className="as-more__list">
          {pages.map((p, n) => (
            <li key={p.key} data-sv-reveal style={{ "--i": n % 3 } as CSSProperties}>
              <Link href={p.href} className="as-more__link">
                <span className="as-more__name">{p.label}</span>
                <span className="as-more__line">{p.line}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** A section heading with its short introduction beside it on wide screens. */
export function SubHead({
  id,
  heading,
  body,
  children,
}: {
  id: string;
  heading: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="as-head" data-sv-reveal>
      <h2 id={id} className="sv-h2">
        {heading}
      </h2>
      {body || children ? (
        <div className="as-head__body">
          {body ? <p className="sv-lede">{body}</p> : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}
