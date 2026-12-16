import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHero } from "@/components/about-v1/sub/parts";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import { leadershipClosing, leadershipHero } from "@/content/about-sub";
import type { Leader } from "@/content/types";

/**
 * Leadership (v1, December 2026). A short typographic hero with nothing beside it (owner,
 * 16 December 2026: the portrait index and names were removed from the hero), then the profiles. Portraits are shown as supplied (owner,
 * 15 December 2026); they are small files, so they are never drawn larger than they hold up.
 *
 * Each profile keeps the leader's slug as its id: the assistant links to /about/our-leadership/#slug.
 */
export function LeadershipPage({ leaders }: { leaders: Leader[] }) {
  return (
    <>
      <SvMotion />
      <SubHero
        page="leadership"
        h1={leadershipHero.h1}
        accent={leadershipHero.accent}
        sub={leadershipHero.sub}
      />

      <section aria-label="Leadership profiles" className="sv as-profiles">
        <Container>
          {leaders.map((leader, n) => {
            const [lede, ...rest] = leader.bio.split(/\n\s*\n/);
            return (
              <article
                key={leader.slug}
                id={leader.slug}
                aria-labelledby={`${leader.slug}-name`}
                className="as-person"
                style={{ "--i": n } as CSSProperties}
              >
                <header className="as-person__head" data-sv-reveal>
                  {leader.photo ? (
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      width={160}
                      height={160}
                      sizes="(min-width: 1024px) 7.5rem, 5.5rem"
                      className="as-person__photo"
                    />
                  ) : null}
                  <div>
                    <h2 id={`${leader.slug}-name`} className="as-person__name">
                      {leader.name}
                    </h2>
                    <p className="as-person__title">{leader.title}</p>
                    {leader.linkedin ? (
                      <a href={leader.linkedin} target="_blank" rel="noopener noreferrer" className="as-person__in">
                        <LinkedInMark className="as-person__in-mark" />
                        LinkedIn
                        <span className="sr-only"> profile of {leader.name} (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </header>
                <div className="as-person__bio" data-sv-reveal>
                  {lede ? <p className="as-person__lede">{lede}</p> : null}
                  {rest.map((para, k) => (
                    <p key={k} className="sv-body">
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <AboutMore current="leadership" />
      <SvClosing heading={leadershipClosing.heading} accent={leadershipClosing.accent} body={leadershipClosing.body} />
    </>
  );
}
