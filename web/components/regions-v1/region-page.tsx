import type { CSSProperties } from "react";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { RememberRegion } from "@/components/layout/remember-region";
import { RoleRow } from "@/components/careers-v1/role-row";
import { toRoles } from "@/components/careers-v1/types";
import { StoryCards } from "@/components/our-work/story-cards";
import { Arrow, SvClosing, Words, h1Class } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { Container } from "@/components/ui/container";
import { mapDots } from "@/content/about-map";
import { aboutPlaces } from "@/content/about-v1";
import { publicCaseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { offices } from "@/content/offices";
import { workCards } from "@/content/our-work";
import { regionTiles } from "@/content/region-tiles";
import {
  arabicUae,
  arabicValidated,
  getRegion,
  regionList,
  regionPath,
  type Region,
  type RegionCode,
} from "@/content/regions";
import { servicesHub } from "@/content/services-v1/hub";
import { certifications } from "@/content/site";
import { storyCards } from "@/content/story-cards";
import { getListedOpenings } from "@/lib/cms/store";
import { pageMetadata } from "@/lib/metadata";
import { CountryShape } from "./country-shape";
import { LocalTime } from "./local-time";
import type { Place } from "./region-map";
import { RegionScene } from "./region-scene";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";
import "@/components/careers-v1/careers-v1.css";
import "@/components/regions-v1/regions-v1.css";

/**
 * One country page (v1, second round, 26 December 2026; data in content/regions.ts). It opens on
 * one live map (region-scene.tsx): the country built from the logo mark's triangle, then its
 * office, then the routes to the delivery centres, then the border with the data protection law
 * that applies inside it. After that the services by practice, client stories where they are
 * approved, the nine industries, open roles, the office, and the other four countries. One layout
 * serves every country in English and the UAE in Arabic.
 *
 * Grounds: navy scene -> white services -> off-white work -> white industries and roles ->
 * off-white office -> navy countries and close. No eyebrows, icons or photographs. Client stories
 * use the site's one story card (owner, 26 Dec 2026); nothing else is a card.
 */

/** The city the office is known by on this site. */
const LOCAL: Record<RegionCode, string> = {
  in: "Bengaluru",
  ae: "Dubai",
  ke: "Nairobi",
  za: "Johannesburg",
  sg: "Singapore",
};
const INDIA_ZONE = "Asia/Kolkata";

export function regionMetadata(code: RegionCode) {
  const r = getRegion(code);
  return pageMetadata(regionPath(code), { title: `Enterprise technology services ${r.inName}`, description: r.lead });
}

export function arabicMetadata() {
  return {
    ...pageMetadata(arabicUae.path, { title: { absolute: arabicUae.title }, description: arabicUae.lead }),
    // Kept out of search until a native speaker has checked the text; then add hreflang both ways.
    ...(arabicValidated ? {} : { robots: { index: false, follow: true } }),
  };
}

/**
 * Where each name sits beside its point. The Indian centres are read from abroad, where the map's
 * right edge is close; the offices abroad are read from India.
 */
const SIDE: Record<string, Place["side"]> = {
  "Delhi NCR": "above",
  Hyderabad: "left",
  Bhubaneswar: "above",
  Dubai: "above",
  Singapore: "below",
  Johannesburg: "below",
};

/**
 * The places on the map: the office first, then the centres it works with. India's page turns this
 * round: its centres are named inside the country, and the routes run out to the offices abroad.
 */
function regionPlaces(r: Region): Place[] {
  const tiles = regionTiles[r.code];
  const place = (city: string, role: Place["role"]): Place => {
    const { lat, lon } = aboutPlaces.find((p) => p.city === city)!;
    return { city, lat, lon, role, side: SIDE[city] ?? "right" };
  };
  const [c, row] = tiles.office;
  const office: Place = {
    ...place(LOCAL[r.code], "office"),
    lon: tiles.west + c * tiles.cell,
    lat: tiles.north - row * tiles.cell,
    side: r.code === "ae" ? "left" : r.code === "in" || r.code === "sg" ? "right" : "below",
  };
  const centres = aboutPlaces.filter((p) => p.kind === "centre" && p.city !== office.city).map((p) => p.city);
  if (r.code !== "in")
    return [office, place("Bengaluru", "far"), ...centres.filter((x) => x !== "Bengaluru").map((x) => place(x, "far"))];
  const abroad = aboutPlaces.filter((p) => p.kind === "office").map((p) => place(p.city, "far"));
  return [office, ...abroad, ...centres.map((x) => ({ ...place(x, "near"), side: "right" as const }))];
}

function regionStories(r: Region) {
  if (!r.caseStudies) return [];
  const here = new Set(
    publicCaseStudies.filter((s) => s.markets?.includes(r.code) || r.caseMatch.test(s.region)).map((s) => s.slug),
  );
  return storyCards(
    workCards()
      .filter((c) => c.href && here.has(c.key))
      .slice(0, 6)
      .map((c) => c.key),
  );
}

export async function RegionPage({ code, lang = "en" }: { code: RegionCode; lang?: "en" | "ar" }) {
  const r = getRegion(code);
  const ar = lang === "ar";
  const t = arabicUae.ui;
  const i = (n: number) => ({ "--i": n }) as CSSProperties;

  const stories = ar ? [] : regionStories(r);
  const openings = await getListedOpenings().catch(() => []);
  const roles = toRoles(openings.filter((o) => r.jobMatch.test(o.location))).slice(0, 6);
  const local = r.officeSlugs.flatMap((slug) => offices.find((o) => o.slug === slug) ?? []);
  const single = local.length === 1 ? local[0] : null;
  const country = r.inName.replace(/^in /, "");
  const intro = ar ? arabicUae.intro : r.intro;
  const h1 = ar ? arabicUae.heading : `Enterprise technology services ${r.inName}.`;

  const places = regionPlaces(r);
  // the dots run well past what the camera pulls back to, so the land never stops at an edge
  const wide = (r.map.east - r.map.west) * 0.6;
  const land = {
    west: r.map.west - wide,
    east: r.map.east + wide / 2,
    north: Math.min(66, r.map.north + wide / 2),
    south: Math.max(-40, r.map.south - wide / 2),
  };
  const map = {
    tiles: regionTiles[code],
    window: r.map,
    land,
    dots: mapDots(land, (r.map.east - r.map.west) / 60),
    places,
  };
  const cityName = (city: string) => (ar ? (arabicUae.cities[city] ?? city) : city);
  const certs = certifications
    .map((c) => (ar ? (arabicUae.credentials[c.name] ?? c.name) : c.name))
    .join(ar ? "، " : ", ");
  const clocks =
    code === "in"
      ? (["in", "ae", "ke", "za", "sg"] as const).map((c) => ({ city: LOCAL[c], zone: getRegion(c).zone }))
      : [
          { city: LOCAL[code], zone: r.zone },
          { city: "Bengaluru", zone: INDIA_ZONE },
        ];

  const body = (
    <>
      <SvMotion />
      <BreadcrumbJsonLd path={ar ? arabicUae.path : regionPath(code)} name={ar ? arabicUae.name : r.name} />
      {r.formRegion ? <RememberRegion code={r.formRegion} /> : null}

      <RegionScene
        data={map}
        names={places.map((p) => cityName(p.city))}
        rtl={ar}
        hero={
          <section aria-labelledby="sv-hero-title" className="rg-hero" key="hero" data-stop>
            <Container>
              <nav aria-label="Breadcrumb" className="sv-enter" style={{ "--d": "150ms" } as CSSProperties}>
                <ol className="sv-crumbs">
                  <li>
                    <Link href="/">{ar ? t.home : "Home"}</Link>
                  </li>
                  {ar ? null : (
                    <li>
                      <Link href="/about/markets/">Where we operate</Link>
                    </li>
                  )}
                  <li>
                    <span aria-current="page">{ar ? arabicUae.name : r.name}</span>
                  </li>
                </ol>
              </nav>
              <h1 id="sv-hero-title" className={h1Class(h1)} aria-label={h1}>
                <Words text={h1} accent={ar ? arabicUae.accent : country} />
              </h1>
              <p className="sv-hero__sub sv-enter">{ar ? arabicUae.lead : r.lead}</p>
              <div className="sv-hero__actions sv-enter" style={{ "--d": "720ms" } as CSSProperties}>
                <Link href="/contact/" className="sv-btn sv-btn--primary">
                  {ar ? t.talk : "Contact our regional team"}
                </Link>
                {stories.length ? (
                  <a href="#rg-work" className="sv-btn sv-btn--secondary">
                    See our work {r.inName}
                  </a>
                ) : (
                  <Link href="/our-work/" className="sv-btn sv-btn--secondary">
                    {ar ? t.work : "See our work"}
                  </Link>
                )}
                {code === "ae" ? (
                  <Link href={ar ? regionPath("ae") : arabicUae.path} lang={ar ? "en" : "ar"} className="av-u rg-lang">
                    {ar ? t.english : "العربية"}
                  </Link>
                ) : null}
              </div>
            </Container>
          </section>
        }
      >
        <>
          {/* THE COMPANY HERE: the map comes in to the office */}
          <section aria-labelledby="rg-about" className="rg-stop" data-stop>
            <Container>
              <div className="rg-stop__text" data-sv-reveal>
                <h2 id="rg-about" className="sv-h2">
                  {ar ? t.about : `In2IT EBS ${r.inName}`}
                </h2>
                <p className="rg-stop__lead">{intro[0]}</p>
                <p className="sv-body">{intro[1]}</p>
                <dl className="rg-facts">
                  {single ? (
                    <div>
                      <dt>{ar ? t.officeHeading : "Our office"}</dt>
                      <dd lang="en" dir="ltr">
                        <address className="rg-address">
                          <span>{(single.address ?? "").replace(/(\d)-(\d)/g, "$1\u2011$2")}</span>
                          <a href={`mailto:${single.email}`} className="av-u">
                            {single.email}
                          </a>
                          {single.phone ? (
                            <a href={`tel:${single.phone.replace(/\s/g, "")}`} className="av-u">
                              {single.phone}
                            </a>
                          ) : null}
                        </address>
                      </dd>
                    </div>
                  ) : (
                    <div>
                      <dt>Legal entity</dt>
                      <dd>{r.entity}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </Container>
          </section>

          {/* HOW WORK IS DELIVERED: the map pulls back to the centres */}
          <section aria-labelledby="rg-delivery" className="rg-stop" data-stop>
            <Container>
              <div className="rg-stop__text" data-sv-reveal>
                <h2 id="rg-delivery" className="sv-h2">
                  {ar
                    ? t.deliveryHeading
                    : code === "in"
                      ? "Delivery from India"
                      : "Delivery from our centres in India"}
                </h2>
                <p className="rg-stop__lead">{ar ? t.deliveryBody : r.deliveryNote}</p>
                <dl className="rg-times" data-count={clocks.length}>
                  {clocks.map((c) => (
                    <div key={c.city}>
                      <dt>{cityName(c.city)}</dt>
                      <dd>
                        <LocalTime zone={c.zone} />
                      </dd>
                    </div>
                  ))}
                </dl>
                {ar || r.gap ? <p className="sv-body">{ar ? t.gap : r.gap}</p> : null}
              </div>
            </Container>
          </section>

          {/* DATA PROTECTION: the border lights */}
          <section aria-labelledby="rg-data" className="rg-stop" data-stop>
            <Container>
              <div className="rg-stop__text" data-sv-reveal>
                <h2 id="rg-data" className="sv-h2">
                  {ar ? arabicUae.facts.residency[0] : `Data protection ${r.inName}`}
                </h2>
                <p className="rg-stop__lead">{ar ? arabicUae.facts.residency[1] : r.residency}</p>
                <dl className="rg-facts">
                  <div>
                    <dt>{ar ? t.credentials : "Credentials"}</dt>
                    <dd>{certs}</dd>
                  </div>
                </dl>
              </div>
            </Container>
          </section>
        </>
      </RegionScene>

      {/* SERVICES, BY PRACTICE */}
      <section aria-labelledby="rg-services" className="sv">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="rg-services" className="sv-h2">
              {ar ? t.servicesHeading : `Our services ${r.inName}`}
            </h2>
          </div>
          <div className="sv-catalog">
            {servicesHub.practices.map((p, n) => (
              <section key={p.href} aria-labelledby={`rg-practice-${n}`} data-sv-reveal style={i(n)}>
                <h3 id={`rg-practice-${n}`} className="sv-catalog__head">
                  <Link href={p.href}>
                    <span>{ar ? arabicUae.pillars[p.href] : p.name}</span>
                    <Arrow />
                  </Link>
                </h3>
                <ul>
                  {p.services.map((s) => (
                    <li key={s.href} lang={ar ? "en" : undefined}>
                      <Link href={s.href} className="sv-catalog__item">
                        <span className="sv-catalog__name">
                          <span dir={ar ? "ltr" : undefined}>{s.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      {/* CLIENT STORIES: only where the region's studies are approved (content/regions.ts) */}
      {stories.length ? (
        <section aria-labelledby="rg-work" className="sv sv--off">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="rg-work" className="sv-h2">
                Our work {r.inName}
              </h2>
            </div>
            <StoryCards items={stories} />
            <Link href="/our-work/" className="sv-more sv-more--after">
              See all client stories
              <Arrow />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* INDUSTRIES */}
      <section aria-labelledby="rg-industries" className="sv">
        <Container className="av-split">
          <h2 id="rg-industries" className="sv-h2" data-sv-reveal>
            {ar ? t.industriesHeading : "Industries we serve"}
          </h2>
          <ul className="rg-industries" data-sv-reveal>
            {industries.map((x) => (
              <li key={x.slug}>
                <Link href={`/industries/${x.slug}/`}>{ar ? (arabicUae.industries[x.slug] ?? x.name) : x.name}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* OPEN ROLES */}
      {roles.length ? (
        <section aria-labelledby="rg-roles" className="sv rg-roles">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="rg-roles" className="sv-h2">
                {ar ? t.jobsHeading : `Open roles ${r.inName}`}
              </h2>
            </div>
            <ul className="cr-list" lang={ar ? "en" : undefined}>
              {roles.map((role) => (
                <li key={role.id}>
                  <RoleRow role={role} />
                </li>
              ))}
            </ul>
            <Link href="/careers/#roles" className="sv-more sv-more--after">
              {ar ? t.allJobs : "See all open roles"}
              <Arrow />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* THE OFFICES: only where there are several; a single office is named in the scene above */}
      {single ? null : (
        <section aria-labelledby="rg-office" className="sv sv--off">
          <Container>
            <h2 id="rg-office" className="sv-h2 rg-offices__title" data-sv-reveal>
              Our offices {r.inName}
            </h2>
            <ul className="as-offices__grid">
              {local.map((o, n) => (
                <li key={o.slug} className="as-office" data-sv-reveal style={i(n)}>
                  <span className="as-office__kind as-office__kind--centre">
                    {o.slug === "bangalore" ? "Headquarters and delivery centre" : "Delivery centre"}
                  </span>
                  <h3 className="as-office__city">{o.slug === "delhi-ncr" ? "Delhi NCR" : o.city}</h3>
                  <address className="as-office__address">
                    <span>{o.address}</span>
                    <a href={`mailto:${o.email}`}>{o.email}</a>
                    {o.phone ? <a href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a> : null}
                  </address>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* THE OTHER COUNTRIES */}
      {ar ? null : (
        <section aria-labelledby="rg-others" className="sv sv--navy rg-others" data-theme="dark">
          <Container>
            <h2 id="rg-others" className="sv-h3">
              Where else we operate
            </h2>
            <ul>
              {regionList
                .filter((x) => x.code !== code)
                .map((x, n) => (
                  <li key={x.code} data-sv-reveal style={i(n)}>
                    <Link href={regionPath(x.code)} className="rg-other">
                      <CountryShape tiles={regionTiles[x.code]} />
                      <span>{x.name}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </Container>
        </section>
      )}

      <SvClosing
        heading={ar ? t.closingHeading : `Discuss your technology plans ${r.inName}.`}
        accent={ar ? arabicUae.accent : country}
        body={
          ar
            ? t.closingBody
            : "Speak with our regional team about your business priorities, current systems and delivery requirements."
        }
        primary={{ label: ar ? t.talk : `Contact our ${r.name} team`, href: "/contact/" }}
        secondary={local[0]?.email ? { label: local[0].email, href: `mailto:${local[0].email}` } : null}
      />

      {ar && !arabicValidated ? (
        <p lang="en" dir="ltr" className="rg-draft">
          {t.draft}
        </p>
      ) : null}
    </>
  );

  return ar ? (
    <div lang="ar" dir="rtl" className="arabic">
      {body}
    </div>
  ) : (
    body
  );
}
