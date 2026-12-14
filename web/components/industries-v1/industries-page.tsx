import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Arrow, SvClosing, SvHero } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { SectorField } from "@/components/industries-v1/sector-field";
import { SectorPicker, SectorScroll } from "@/components/industries-v1/industries-client";
import { industriesV1 as page } from "@/content/industries-v1";
import { WORLD_LAND_PATH, WORLD_LAT, WORLD_VIEWBOX } from "@/content/world-map";
import "@/components/services-v1/services-v1.css";
import "@/components/industries-v1/industries-v1.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Short names for the tiles of the live field, in the order of the sector list. */
const FIELD_LABELS: Record<string, string> = {
  "metals-mining-steel": "Mining and steel",
  "power-utilities": "Power",
  "government-public-sector": "Public sector",
  manufacturing: "Manufacturing",
  "consumer-goods-distribution": "Consumer goods",
  "pharma-healthcare-life-sciences": "Life sciences",
  "technology-digital-natives": "Technology",
  "banking-financial-services": "Financial services",
  "real-estate-infrastructure": "Real estate",
};
const FIELD = page.sectors.items.map((s) => ({ slug: s.slug, label: FIELD_LABELS[s.slug] ?? s.name }));

/** The same equirectangular projection content/world-map.ts was drawn in. */
const project = ([lat, lon]: [number, number]) => ({
  x: ((lon + 180) / 360) * WORLD_VIEWBOX.width,
  y: ((WORLD_LAT.top - lat) / (WORLD_LAT.top - WORLD_LAT.bottom)) * WORLD_VIEWBOX.height,
});
// Africa to Singapore: 18°E to 112°E, 36°N to 35°S.
const VIEW = (() => {
  const a = project([36, 18]);
  const b = project([-35, 112]);
  return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
})();

/**
 * The v1 Industries page (December 2026): hero with a sector picker and the live sector field,
 * the nine sectors as a scroll-through, recent client stories, the five offices on a map, and the
 * closing. Copy: content/industries-v1.ts. The "Thinking by sector" row waits until at least
 * three Insights articles are tagged to sectors (owner, 14 Dec 2026), so it is not built yet.
 */
export function IndustriesPageV1() {
  const pins = page.offices.pins.map((pin) => ({ ...pin, p: project(pin.at) }));
  const india = pins[0].p;

  return (
    <>
      <SvMotion />
      <SvHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        h1={page.hero.h1}
        accent={page.hero.accent}
        sub={page.hero.sub}
        photo={page.sectors.items[0].photo}
        live={<SectorField sectors={FIELD} />}
        actions={
          <SectorPicker
            sectors={page.sectors.items.map(({ slug, name }) => ({ slug, name }))}
            label={page.hero.pickerLabel}
            placeholder={page.hero.pickerPlaceholder}
            button={page.hero.pickerButton}
          />
        }
      />

      <section aria-labelledby="iv-sectors" className="sv iv-sectors">
        <Container>
          <div className="sv-head" data-sv-reveal>
            <h2 id="iv-sectors" className="sv-h2">
              {page.sectors.heading}
            </h2>
          </div>
          <SectorScroll items={page.sectors.items} />
        </Container>
      </section>

      <section aria-labelledby="iv-stories" className="sv sv--off">
        <Container>
          <div className="sv-head iv-head-row" data-sv-reveal>
            <h2 id="iv-stories" className="sv-h2">
              {page.stories.heading}
            </h2>
            <Link href={page.stories.link.href} className="iv-textlink">
              {page.stories.link.label}
              <Arrow />
            </Link>
          </div>
          <ul className="iv-stories">
            {page.stories.items.map((story, n) => (
              <li key={story.slug} data-sv-reveal style={i(n)}>
                <Link href={`/case-studies/${story.slug}/`} className="iv-story">
                  <span className="iv-story__photo">
                    <Image
                      src={story.photo}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                      className="iv-story__img"
                    />
                  </span>
                  <span className="iv-story__tag">
                    {story.sector} · {story.place}
                  </span>
                  <span className="iv-story__client">{story.client}</span>
                  <span className="iv-story__body">{story.body}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="iv-offices" className="sv sv--navy iv-offices" data-theme="dark">
        <Container>
          <div className="sv-head sv-head--split" data-sv-reveal>
            <h2 id="iv-offices" className="sv-h2">
              {page.offices.heading}
            </h2>
            <p className="sv-lede">{page.offices.lede}</p>
          </div>
          <div className="iv-map-wrap">
            <figure className="iv-map" data-sv-watch aria-hidden>
              <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="iv-map__svg">
                <defs>
                  <pattern id="iv-dots" width="9" height="9" patternUnits="userSpaceOnUse">
                    <circle cx="4.5" cy="4.5" r="1.7" />
                  </pattern>
                  <clipPath id="iv-view">
                    <rect x={VIEW.x} y={VIEW.y} width={VIEW.w} height={VIEW.h} />
                  </clipPath>
                </defs>
                <g clipPath="url(#iv-view)">
                  <path d={WORLD_LAND_PATH} className="iv-map__land" fill="url(#iv-dots)" />
                </g>
                {pins.slice(1).map((pin, n) => {
                  const mx = (india.x + pin.p.x) / 2;
                  const my = (india.y + pin.p.y) / 2;
                  const len = Math.hypot(pin.p.x - india.x, pin.p.y - india.y);
                  return (
                    <path
                      key={pin.country}
                      d={`M${india.x} ${india.y} Q${mx} ${my - len * 0.32} ${pin.p.x} ${pin.p.y}`}
                      className="iv-map__arc"
                      pathLength={1}
                      style={i(n)}
                    />
                  );
                })}
                {pins.map((pin, n) => (
                  <g key={pin.country} className="iv-pin" data-k={n} style={i(n)}>
                    <circle cx={pin.p.x} cy={pin.p.y} r="26" className="iv-pin__ring" />
                    <circle cx={pin.p.x} cy={pin.p.y} r="9" className="iv-pin__dot" />
                  </g>
                ))}
              </svg>
              {pins.map((pin, n) => (
                <span
                  key={pin.country}
                  className="iv-map__label"
                  data-k={n}
                  style={{
                    left: `${((pin.p.x - VIEW.x) / VIEW.w) * 100}%`,
                    top: `${((pin.p.y - VIEW.y) / VIEW.h) * 100}%`,
                  }}
                >
                  {pin.country}
                </span>
              ))}
            </figure>
            <ul className="iv-offices__list">
              {pins.map((pin, n) => (
                <li key={pin.country} className="iv-office" data-k={n} data-sv-reveal style={i(n)}>
                  <h3 className="iv-office__country">{pin.country}</h3>
                  <p className="iv-office__cities">{pin.cities.join(", ")}</p>
                  {pin.stories.length ? (
                    <ul className="iv-office__stories">
                      {pin.stories.map((s) => (
                        <li key={s.client}>
                          {s.href ? <Link href={s.href}>{s.client}</Link> : s.client}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li className="iv-office iv-office--note" data-sv-reveal style={i(pins.length)}>
                <Link href={page.offices.note.href}>{page.offices.note.label}</Link>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <SvClosing heading={page.closing.heading} accent={page.closing.accent} body={page.closing.body} />
    </>
  );
}
