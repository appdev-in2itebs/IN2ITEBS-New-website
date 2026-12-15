import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { SAP_LOGOS, sapLogoSize } from "@/content/sap-logos";
import { SAP_PROFILE_URL } from "@/content/qpps";
import {
  alliances,
  cloudPartners,
  dataPartners,
  integratedSystems,
  partnershipsClosing,
  partnershipsHero,
  platformPartners,
} from "@/content/about-sub";

/**
 * Partnerships (v1, December 2026). One page for every relationship, sorted by what the
 * relationship is: platforms we are designated on, the clouds RISE runs on, the data and content
 * platforms we work with, the systems we integrate to and do not sell, and the firms we deliver
 * alongside. Partners we hold no designation from are named as absent rather than implied by a logo.
 *
 * Grounds: navy hero -> white platforms -> off-white cloud -> white data -> navy integrations ->
 * white alliances -> off-white index -> navy close.
 */
const PRODUCTS = [
  { name: "RISE with SAP", src: SAP_LOGOS.rise, h: 44 },
  { name: "GROW with SAP", src: SAP_LOGOS.grow, h: 36 },
  { name: "SAP S/4HANA", src: SAP_LOGOS.s4hana, h: 18 },
];

export function PartnershipsPage() {
  const i = (n: number) => ({ "--i": n }) as CSSProperties;
  const badge = sapLogoSize(SAP_LOGOS.goldPartner, 80);
  return (
    <>
      <SvMotion />
      <SubHero
        page="partnerships"
        h1={partnershipsHero.h1}
        accent={partnershipsHero.accent}
        sub={partnershipsHero.sub}
      />

      {/* PLATFORM PARTNERS */}
      <section aria-labelledby="as-platforms" className="sv as-platforms">
        <Container>
          <SubHead id="as-platforms" heading={platformPartners.heading} body={platformPartners.body} />

          <article className="as-sapcard" aria-labelledby="as-sapcard-name" data-sv-reveal>
            <div className="as-sapcard__side">
              {/* SAP asks that its partner logo, on screen, links to our profile on sap.com. No SAP
                  corporate logo: SAP reserves it, and the Gold Partner logo carries the name. */}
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
              <h3 id="as-sapcard-name" className="as-sapcard__name">
                SAP
              </h3>
              <ul className="as-sapcard__tiers" aria-label="Our SAP designations">
                {platformPartners.sap.tier.map((t) => (
                  <li key={t}>
                    <span className="as-glyph" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="as-sapcard__main">
              <p className="as-sapcard__label">What we deliver under it</p>
              <ul className="as-chips">
                {platformPartners.sap.delivers.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="as-sapcard__marks" aria-label="SAP programmes we deliver">
                {PRODUCTS.map((p) => {
                  const size = sapLogoSize(p.src, p.h);
                  return (
                    <li key={p.name}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.src}
                        alt={p.name}
                        width={size.width}
                        height={size.height}
                        loading="lazy"
                        style={{ height: p.h }}
                      />
                    </li>
                  );
                })}
              </ul>
              <Link href={platformPartners.sap.service.href} className="as-link">
                {platformPartners.sap.service.label}
                <Arrow />
              </Link>
            </div>
          </article>

          <ul className="as-others">
            {platformPartners.others.map((p, n) => (
              <li key={p.name} className="as-other" data-sv-reveal style={i(n)}>
                <div className="as-other__top">
                  <h3 className="as-other__name">{p.name}</h3>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt="" width={140} height={48} loading="lazy" className="as-other__logo" />
                </div>
                <p className="as-other__tier">{p.tier}</p>
                <p className="sv-body">{p.delivers}</p>
                <Link href={p.service.href} className="as-link">
                  {p.service.label}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
          <p className="as-note">
            {platformPartners.standNote}{" "}
            <Link href="/about/where-we-stand/" className="as-inline">
              Where we stand
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* CLOUD */}
      <section aria-labelledby="as-cloud" className="sv sv--off as-cloud">
        <Container>
          <SubHead id="as-cloud" heading={cloudPartners.heading} body={cloudPartners.body}>
            <p className="sv-body">{cloudPartners.proof}</p>
          </SubHead>
          <ul className="as-cloud__logos">
            {cloudPartners.logos.map((c, n) => (
              <li key={c.name} data-sv-reveal style={i(n)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt={c.name} width={180} height={64} loading="lazy" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* DATA AND CONTENT PLATFORMS */}
      <section aria-labelledby="as-data" className="sv as-data">
        <Container>
          <SubHead id="as-data" heading={dataPartners.heading} body={dataPartners.body} />
          <table className="as-table">
            <thead>
              <tr>
                {dataPartners.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataPartners.items.map((d) => (
                <tr key={d.name} data-sv-reveal>
                  <th scope="row">{d.name}</th>
                  <td data-label={dataPartners.columns[1]}>{d.what}</td>
                  <td data-label={dataPartners.columns[2]}>{d.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      {/* SYSTEMS WE INTEGRATE WITH */}
      <section aria-labelledby="as-integrate" className="sv sv--navy as-integrate" data-theme="dark">
        <Container>
          <SubHead id="as-integrate" heading={integratedSystems.heading} body={integratedSystems.body} />
          <ul className="as-tokens" data-sv-reveal>
            {integratedSystems.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="as-integrate__note" data-sv-reveal>
            <span className="as-glyph" aria-hidden />
            {integratedSystems.note}
          </p>
        </Container>
      </section>

      {/* WORKING ALONGSIDE OTHER FIRMS */}
      <section aria-labelledby="as-alliances" className="sv as-alliances">
        <Container>
          <div className="as-alliances__grid">
            <h2 id="as-alliances" className="sv-h2" data-sv-reveal>
              {alliances.heading}
            </h2>
            <div className="as-alliances__body">
              {alliances.items.map((p, n) => (
                <p key={n} className="as-alliances__line" data-sv-reveal style={i(n)}>
                  {p}
                </p>
              ))}
              <p className="as-note" data-sv-reveal>
                {alliances.absent}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <AboutMore current="partnerships" />
      <SvClosing
        heading={partnershipsClosing.heading}
        accent={partnershipsClosing.accent}
        body={partnershipsClosing.body}
      />
    </>
  );
}
