import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { SvClosing } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { AboutMore, SubHead, SubHero } from "@/components/about-v1/sub/parts";
import { MarketExplorer, type ExplorerMarket, type ExplorerPin } from "@/components/about-v1/sub/market-explorer";
import { addresses, marketsClosing, marketsExplorer, residency } from "@/content/about-sub";
import { aboutMapDots, aboutMapPins } from "@/content/about-map";
import { COUNTRY_PAGES_SHOWN } from "@/content/nav";
import { regionList, regionPath, type RegionCode } from "@/content/regions";
import { legalEntities } from "@/content/site";
import { offices } from "@/content/offices";

/**
 * Where we operate (v1, December 2026). The market explorer is the page: five markets, each with
 * its legal entity, where its work is delivered from, its data protection law and what we have
 * delivered there, over the same dot map as the About page. Then residency side by side, and the
 * addresses.
 *
 * Facts come from content/regions.ts (the country pages' own model) and content/site.ts (entity
 * names). A market whose case studies are still awaiting approval shows no "what we have
 * delivered" line, the same rule its country page follows.
 *
 * Grounds: navy hero -> navy explorer (one scene) -> off-white residency -> white offices ->
 * off-white index -> navy close.
 */
const COUNTRY: Record<RegionCode, string> = {
  in: "India",
  ae: "United Arab Emirates",
  ke: "Kenya",
  za: "South Africa",
  sg: "Singapore",
};
const MARKET_OF: Record<string, RegionCode> = {
  Bengaluru: "in",
  Hyderabad: "in",
  "Delhi NCR": "in",
  Bhubaneswar: "in",
  Dubai: "ae",
  Nairobi: "ke",
  Johannesburg: "za",
  Singapore: "sg",
};
/** The city each office is known by on this site (the map, the footer, the country pages). */
const OFFICE_CITY: Record<string, string> = {
  "delhi-ncr": "Delhi NCR",
  "south-africa": "Johannesburg",
};
const OFFICE_ORDER = [
  "bangalore",
  "hyderabad",
  "delhi-ncr",
  "bhubaneswar",
  "dubai",
  "kenya",
  "south-africa",
  "singapore",
];

export function MarketsPage({ hero }: { hero: { h1: string; accent: string; sub: string } }) {
  const map = aboutMapDots();
  const pins: ExplorerPin[] = aboutMapPins().map((p) => ({
    city: p.city,
    kind: p.kind,
    x: p.x,
    y: p.y,
    market: MARKET_OF[p.city],
  }));
  const markets: ExplorerMarket[] = regionList.map((r) => ({
    code: r.code,
    name: r.name,
    lead: r.lead,
    entity: legalEntities.find((e) => e.country === COUNTRY[r.code])?.name ?? r.entity,
    delivery: r.delivery,
    residency: r.residency,
    proof: r.caseStudies ? r.proof : undefined,
    href: COUNTRY_PAGES_SHOWN ? regionPath(r.code) : undefined,
    linkLabel: marketsExplorer.regionLink(r.inName),
  }));
  const officeList = OFFICE_ORDER.map((slug) => offices.find((o) => o.slug === slug)).filter(
    (o): o is NonNullable<typeof o> => Boolean(o),
  );

  return (
    <>
      <SvMotion />
      <SubHero page="markets" h1={hero.h1} accent={hero.accent} sub={hero.sub} />

      {/* THE MARKET EXPLORER */}
      <section aria-labelledby="as-explore" className="sv sv--navy as-explore" data-theme="dark">
        <Container>
          <h2 id="as-explore" className="sr-only">
            {marketsExplorer.heading}
          </h2>
          <MarketExplorer
            markets={markets}
            pins={pins}
            cols={map.cols}
            rows={map.rows}
            hex={map.hex}
            aspect={map.aspect}
            labels={{ ...marketsExplorer.labels, tabs: marketsExplorer.heading }}
          />
        </Container>
      </section>

      {/* DATA RESIDENCY, SIDE BY SIDE */}
      <section aria-labelledby="as-residency" className="sv sv--off as-residency">
        <Container>
          <SubHead id="as-residency" heading={residency.heading}>
            {residency.body.map((p) => (
              <p key={p} className="sv-body">
                {p}
              </p>
            ))}
          </SubHead>
          <table className="as-table as-table--residency">
            <thead>
              <tr>
                <th scope="col">Market</th>
                <th scope="col">Legal entity</th>
                <th scope="col">Data protection</th>
              </tr>
            </thead>
            <tbody>
              {markets.map((m) => (
                <tr key={m.code} data-sv-reveal>
                  <th scope="row">{m.name}</th>
                  <td data-label="Legal entity">{m.entity}</td>
                  <td data-label="Data protection">{m.residency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      {/* OUR OFFICES */}
      <section aria-labelledby="as-offices" className="sv as-offices">
        <Container>
          <SubHead id="as-offices" heading={addresses.heading} body={addresses.body} />
          <ul className="as-offices__grid">
            {officeList.map((o, n) => {
              const centre = o.kind.includes("delivery-centre");
              const hq = o.slug === "bangalore";
              return (
                <li key={o.slug} className="as-office" data-sv-reveal style={{ "--i": n % 4 } as CSSProperties}>
                  <span className={centre ? "as-office__kind as-office__kind--centre" : "as-office__kind"}>
                    {hq ? "Headquarters and delivery centre" : centre ? "Delivery centre" : "Office"}
                  </span>
                  <h3 className="as-office__city">{OFFICE_CITY[o.slug] ?? o.city}</h3>
                  <address className="as-office__address">
                    <span>{o.address}</span>
                    <a href={`mailto:${o.email}`}>{o.email}</a>
                    {o.phone ? <a href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a> : null}
                  </address>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <AboutMore current="markets" />
      <SvClosing
        heading={marketsClosing.heading}
        accent={marketsClosing.accent}
        body={marketsClosing.body}
        secondary={{ label: "Contact", href: "/contact/" }}
      />
    </>
  );
}
