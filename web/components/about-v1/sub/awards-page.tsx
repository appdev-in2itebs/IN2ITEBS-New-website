import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { AwardView } from "@/components/about-v1/sub/award-view";
import { accreditations, awards, qualityStatement } from "@/content/awards";
import { awardDetails, awardsBoard, awardsClosing, awardsHero, registrations } from "@/content/about-sub";

/**
 * Awards and memberships (v1, December 2026). An honours board: each SAP award by its own name,
 * with what the award itself says about when and where it was presented. Dated awards first, most
 * recent first; the two that print no year follow in the order of content/awards.ts.
 *
 * Grounds: navy hero -> navy board (one continuous scene) -> white registrations -> off-white
 * index -> navy close.
 */
export function AwardsPage() {
  const board = awards
    .map((a, order) => ({ ...a, order, ...awardDetails[a.slug] }))
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.order - b.order);
  const logo = (slug: string) => accreditations.find((a) => a.slug === slug)?.logo;

  return (
    <>
      <SvMotion />
      <SubHero page="awards" h1={awardsHero.h1} accent={awardsHero.accent} sub={awardsHero.sub} />

      {/* THE HONOURS BOARD */}
      <section aria-labelledby="as-board" className="sv sv--navy as-board" data-theme="dark">
        <Container>
          <SubHead id="as-board" heading={awardsBoard.heading} body={awardsBoard.body} />
          <ol className="as-board__list">
            {board.map((award, n) => (
              <li key={award.slug} className="as-award" data-sv-reveal style={{ "--i": n } as CSSProperties}>
                <span className="as-glyph as-award__glyph" aria-hidden />
                <div className="as-award__text">
                  <h3 className="as-award__name">{award.name}</h3>
                  {award.presented ? <p className="as-award__presented">{award.presented}</p> : null}
                  {award.by ? <p className="as-award__by">{award.by}</p> : null}
                </div>
                <span className="as-award__year">{award.year ?? ""}</span>
                <AwardView
                  name={award.name}
                  image={award.image}
                  width={award.width}
                  height={award.height}
                  label={awardsBoard.view}
                />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* REGISTRATIONS AND MEMBERSHIPS */}
      <section aria-labelledby="as-reg" className="sv as-reg">
        <Container>
          <SubHead id="as-reg" heading={registrations.heading} />
          <ul className="as-reg__grid">
            {registrations.items.map((item, n) => {
              const src = logo(item.slug);
              return (
                <li key={item.slug} className="as-reg__item" data-sv-reveal style={{ "--i": n } as CSSProperties}>
                  {src ? (
                    <span className="as-reg__logo">
                      <Image src={src} alt={`${item.name} logo`} width={160} height={96} />
                    </span>
                  ) : null}
                  <h3 className="as-reg__name">{item.name}</h3>
                  <p className="sv-body">{item.body}</p>
                </li>
              );
            })}
          </ul>
          <div className="as-reg__quality" data-sv-reveal>
            <p className="sv-body">{qualityStatement}</p>
            <Link href="/about/credentials/" className="as-link">
              Credentials
              <Arrow />
            </Link>
          </div>
        </Container>
      </section>

      <AboutMore current="awards" />
      <SvClosing
        heading={awardsClosing.heading}
        accent={awardsClosing.accent}
        body={awardsClosing.body}
        secondary={{ label: "See our work", href: "/our-work/" }}
      />
    </>
  );
}
