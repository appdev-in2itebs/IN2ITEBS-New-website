import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { SealField } from "@/components/about-v1/sub/seal-field";
import { SAP_LOGOS, sapLogoSize } from "@/content/sap-logos";
import { SAP_PROFILE_URL } from "@/content/qpps";
import {
  assessed,
  credentialsClosing,
  credentialsHero,
  notClaimed,
  posture,
  sapRelationship,
} from "@/content/about-sub";
import { deliveryCentres, headquarters, internationalOffices, legalEntities } from "@/content/site";

/**
 * Credentials (v1, December 2026). One rule from the November remediation still governs the page:
 * every claim names the body that granted it, and the page names its gaps on purpose ("What we do
 * not claim"). The seal in the hero is drawn from the mark's own triangle.
 *
 * Grounds: navy hero -> white SAP -> off-white assessments -> white security -> navy footprint ->
 * white "not claimed" -> off-white index -> navy close.
 */
export function CredentialsPage({ footprint }: { footprint: { heading: string; note: string } }) {
  const i = (n: number) => ({ "--i": n }) as CSSProperties;
  const badge = sapLogoSize(SAP_LOGOS.goldPartner, 72);
  return (
    <>
      <SvMotion />
      <SubHero
        page="credentials"
        h1={credentialsHero.h1}
        accent={credentialsHero.accent}
        sub={credentialsHero.sub}
        visual={<SealField />}
        className="as-hero--seal"
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              Ask for a certificate
            </Link>
            <Link href="/about/credentials/awards/" className="sv-btn sv-btn--secondary">
              See our awards
            </Link>
          </>
        }
      />

      {/* OUR SAP RELATIONSHIP */}
      <section aria-labelledby="as-sap" className="sv as-sap">
        <Container>
          <SubHead id="as-sap" heading={sapRelationship.heading} body={sapRelationship.body} />
          <div className="as-sap__grid">
            <div className="as-sap__badge" data-sv-reveal>
              {/* SAP asks that its partner logo, on screen, links to our profile on sap.com. */}
              <a href={SAP_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="as-sap__plate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SAP_LOGOS.goldPartner}
                  alt="SAP Gold Partner: our profile on sap.com (opens in a new tab)"
                  width={badge.width}
                  height={badge.height}
                  loading="lazy"
                />
              </a>
              <p className="sv-body">{sapRelationship.bench}</p>
            </div>
            <ul className="as-sap__list" aria-label="Our SAP designations">
              {sapRelationship.designations.map((d, n) => (
                <li key={d} data-sv-reveal style={i(n)}>
                  <span className="as-glyph" aria-hidden />
                  {d}
                </li>
              ))}
              <li className="as-sap__awards" data-sv-reveal style={i(3)}>
                <span>{sapRelationship.awardsLine}</span>
                <Link href="/about/credentials/awards/" className="as-link">
                  The awards
                  <Arrow />
                </Link>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* HOW OUR DELIVERY IS ASSESSED */}
      <section aria-labelledby="as-assessed" className="sv sv--off as-assessed">
        <Container>
          <SubHead id="as-assessed" heading={assessed.heading} body={assessed.body} />
          <ul className="as-register">
            {assessed.items.map((item, n) => (
              <li key={item.code} className="as-register__row" data-sv-reveal style={i(n)}>
                <span className="as-register__code">{item.code}</span>
                <span className="as-register__title">{item.title}</span>
                <p className="as-register__body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SECURITY AND AUDIT */}
      <section aria-labelledby="as-posture" className="sv as-posture">
        <Container>
          <SubHead id="as-posture" heading={posture.heading} body={posture.body} />
          <ul className="as-posture__grid">
            {posture.items.map((item, n) => (
              <li key={item.title} className="as-posture__item" data-sv-reveal style={i(n % 2)}>
                <h3 className="as-posture__title">
                  <span className="as-glyph" aria-hidden />
                  {item.title}
                </h3>
                <p className="sv-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* REGISTERED WHERE WE WORK: the footprint, counted the way our bids count it */}
      <section aria-labelledby="as-footprint" className="sv sv--navy as-footprint" data-theme="dark">
        <Container>
          <SubHead id="as-footprint" heading={footprint.heading} body={footprint.note} />
          <dl className="as-footprint__facts" data-sv-reveal>
            <div>
              <dt>Headquarters and registered office</dt>
              <dd>
                <strong>{headquarters.city}</strong>
                <span>{headquarters.country}</span>
              </dd>
            </div>
            <div>
              <dt>Delivery centres</dt>
              <dd>
                <strong>{deliveryCentres.length}</strong>
                <span>{deliveryCentres.join(", ")}</span>
              </dd>
            </div>
            <div>
              <dt>Legal entities</dt>
              <dd>
                <strong>{legalEntities.length}</strong>
                <span>{legalEntities.map((e) => e.country).join(", ")}</span>
              </dd>
            </div>
            <div>
              <dt>Offices, not delivery centres</dt>
              <dd>
                <strong>{internationalOffices.length}</strong>
                <span>{internationalOffices.join(", ")}</span>
              </dd>
            </div>
          </dl>
          <Link href="/about/markets/" className="as-link as-footprint__more">
            Where we operate
            <Arrow />
          </Link>
        </Container>
      </section>

      {/* WHAT WE DO NOT CLAIM */}
      <section aria-labelledby="as-not" className="sv as-not">
        <Container>
          <SubHead id="as-not" heading={notClaimed.heading}>
            <p className="sv-lede">
              Credentials say what a third party has assessed. What we can actually build is a separate question,
              answered capability by capability on{" "}
              <Link href="/about/where-we-stand/" className="as-inline">
                Where we stand
              </Link>
              .
            </p>
          </SubHead>
          <ul className="as-not__list">
            {notClaimed.items.map((item, n) => (
              <li key={item.title} className="as-not__item" data-sv-reveal style={i(n)}>
                <span className="as-glyph as-glyph--open" aria-hidden />
                <div>
                  <h3 className="as-not__title">{item.title}</h3>
                  <p className="sv-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AboutMore current="credentials" />
      <SvClosing
        heading={credentialsClosing.heading}
        accent={credentialsClosing.accent}
        body={credentialsClosing.body}
        secondary={{ label: "Where we stand", href: "/about/where-we-stand/" }}
      />
    </>
  );
}
