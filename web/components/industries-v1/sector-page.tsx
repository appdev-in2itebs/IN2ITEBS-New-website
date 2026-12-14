import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, SvHero } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { SectorStatement } from "@/components/industries-v1/sector-statement";
import { industriesV1, sectorArt } from "@/content/industries-v1";
import type { SectorPageV1 as Sector } from "@/content/industries-v1-pages";
import "@/components/services-v1/services-v1.css";
import "@/components/industries-v1/industries-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * The v1 sector page (December 2026), the same sections on all nine: hero with the sector's
 * photograph, what we do there, one statement that lights up as it crosses the screen (the page's
 * one moment), client stories (or "coming soon"), related services, the other industries, closing.
 * Copy: content/industries-v1-pages.ts. Grounds alternate navy, white, off-white, white,
 * off-white, white, navy.
 */
export function SectorPage({ page }: { page: Sector }) {
  const others = industriesV1.sectors.items.filter((s) => s.slug !== page.slug);
  const hasStories = page.stories.length > 0;
  const photo = `/hero/photos/industries-${page.slug}.webp`;

  return (
    <>
      <SvMotion />
      <SvHero
        className="iv-sp-hero"
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries/" }, { label: page.name }]}
        h1={page.h1}
        accent={page.accent}
        sub={page.sub}
        photo={photo}
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Plan your next change
            </Link>
            {hasStories ? (
              <a href="#stories" className="sv-btn sv-btn--secondary">
                Read client stories
              </a>
            ) : (
              <Link href="/case-studies/" className="sv-btn sv-btn--secondary">
                See our work
              </Link>
            )}
          </>
        }
      />

      <section aria-labelledby="iv-work" className="sv">
        <Container className="sv-split">
          <div className="sv-sticky" data-sv-reveal>
            <h2 id="iv-work" className="sv-h2">
              {page.work.heading}
            </h2>
            <figure className="iv-work__art" aria-hidden>
              <Image
                src={sectorArt(page.slug)}
                alt=""
                width={1200}
                height={966}
                sizes="(min-width: 1024px) 34vw, 70vw"
                className="iv-art-img"
              />
            </figure>
          </div>
          <ul className="iv-work" data-count={page.work.items.length}>
            {page.work.items.map((item, n) => (
              <li key={item.title} data-sv-reveal style={i(n % 2)}>
                <h3 className="sv-h3">{item.title}</h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-label={`${page.name}: in one line`} className="sv sv--off iv-say">
        <Container>
          <SectorStatement text={page.statement.text} accent={page.statement.accent} />
        </Container>
      </section>

      <section id="stories" aria-labelledby="iv-sp-stories" className="sv iv-sp-stories">
        <Container>
          <div className="sv-head iv-head-row" data-sv-reveal>
            <h2 id="iv-sp-stories" className="sv-h2">
              Client stories.
            </h2>
            <Link href="/case-studies/" className="iv-textlink">
              {hasStories ? "See all client stories" : "Read stories from other industries"}
              <Arrow />
            </Link>
          </div>
          {hasStories ? (
            <ul className="sv-index iv-index">
              {page.stories.map((story, n) => (
                <li key={story.slug} data-sv-reveal style={i(n)}>
                  <Link href={`/case-studies/${story.slug}/`} className="sv-index__row iv-index__row">
                    <span className="sv-index__name">{story.client}</span>
                    <span className="sv-index__body">
                      {story.body}
                      <span className="iv-index__place">{story.place}</span>
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="iv-soon" data-sv-reveal>
              Client stories in this sector are coming soon.
            </p>
          )}
        </Container>
      </section>

      <section aria-labelledby="iv-sp-related" className="sv sv--off">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="iv-sp-related" className="sv-h2">
              Related services.
            </h2>
          </div>
          <ul className="iv-svc">
            {page.related.map((r, n) => (
              <li key={r.href} data-sv-reveal style={i(n)}>
                <Link href={r.href} className="iv-svc__card">
                  <span className="iv-svc__photo">
                    <Image src={r.photo} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="iv-svc__img" />
                  </span>
                  <span className="iv-svc__text">
                    <span className="iv-svc__pillar">{r.pillar}</span>
                    <span className="iv-svc__name">{r.name}</span>
                    <span className="sv-body">{r.body}</span>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="iv-sp-others" className="sv iv-others">
        <Container>
          <div className="sv-head iv-head-row" data-sv-reveal>
            <h2 id="iv-sp-others" className="sv-h2">
              Other industries.
            </h2>
            <Link href="/industries/" className="iv-textlink">
              See all industries
              <Arrow />
            </Link>
          </div>
          <ul className="iv-others__grid" data-sv-reveal>
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/industries/${s.slug}/`} className="iv-other">
                  <span className="iv-other__photo">
                    <Image src={s.art} alt="" fill sizes="112px" className="iv-art-img iv-other__img" />
                  </span>
                  <span className="iv-other__name">{s.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <SvClosing
        heading="Plan your next change."
        accent="next change"
        body={`Tell us what you are planning. We will put you in touch with a consultant who works with ${page.closingWho}.`}
      />
    </>
  );
}
