import type { CSSProperties } from "react";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { RememberRegion } from "@/components/layout/remember-region";
import { WhereMap, type Pin } from "@/components/about-v1/where-map";
import { RoleRow } from "@/components/careers-v1/role-row";
import { toRoles } from "@/components/careers-v1/types";
import { StoryRows } from "@/components/our-work/story-rows";
import { Arrow, SvClosing, SvHero } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { Container } from "@/components/ui/container";
import { mapDots, mapPins } from "@/content/about-map";
import { publicCaseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { offices } from "@/content/offices";
import { rowMeta, workCards } from "@/content/our-work";
import { arabicUae, arabicValidated, getRegion, regionPath, type Region, type RegionCode } from "@/content/regions";
import { servicesHub } from "@/content/services-v1/hub";
import { certifications } from "@/content/site";
import { getListedOpenings } from "@/lib/cms/store";
import { pageMetadata } from "@/lib/metadata";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";
import "@/components/careers-v1/careers-v1.css";
import "@/components/insights-v1/insights-v1.css";
import "@/components/our-work/our-work.css";
import "@/components/regions-v1/regions-v1.css";

/**
 * One region page (v1, December 2026; data in content/regions.ts). The hero map is the page's one
 * idea: the local office, and a route from it to each delivery centre that does the work. Then the
 * company in that country, the services by practice, client stories where they are approved, the
 * nine industries, open roles and the office. The same layout serves every region in English and
 * the UAE in Arabic.
 *
 * Grounds: navy hero -> white company -> off-white services -> white work -> navy industries ->
 * white roles -> off-white office -> navy close. No eyebrows, cards, icons or photographs.
 */

/** The point each region's routes start from. */
const LOCAL: Record<RegionCode, string> = {
  in: "Bengaluru",
  ae: "Dubai",
  ke: "Nairobi",
  za: "Johannesburg",
  sg: "Singapore",
};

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

/** The local office first, then the centres it works with; other regions' offices are left off. */
function regionPins(r: Region): Pin[] {
  const pins: Pin[] = mapPins(r.map).map(({ city, kind, x, y }) => ({ city, kind, x, y }));
  const local = pins.find((p) => p.city === LOCAL[r.code])!;
  const centres = pins.filter((p) => p.kind === "centre" && p !== local);
  // from abroad India sits near the map's right edge, so the easternmost name goes over its point
  if (r.code !== "in") for (const c of centres) if (c.city === "Bhubaneswar") c.side = "above";
  return [local, ...centres];
}

function regionStories(r: Region) {
  if (!r.caseStudies) return [];
  const here = new Set(
    publicCaseStudies.filter((s) => s.markets?.includes(r.code) || r.caseMatch.test(s.region)).map((s) => s.slug),
  );
  return workCards()
    .filter((c) => c.href && here.has(c.key))
    .slice(0, 6)
    .map((c) => ({
      key: c.key,
      client: c.client,
      line: c.line,
      meta: rowMeta(c.sector, c.pillar, c.place),
      href: c.href,
    }));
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
  const map = mapDots(r.map, (r.map.east - r.map.west) / 64);
  const country = r.inName.replace(/^in /, "");

  const facts: [string, string][] = ar
    ? (["entity", "delivery", "residency"] as const).map((k) => arabicUae.facts[k] as [string, string])
    : [
        ["Legal entity", r.entity],
        ["Delivery", r.delivery],
        ["Data protection", r.residency],
      ];
  facts.push([
    ar ? t.credentials : "Credentials",
    certifications.map((c) => (ar ? (arabicUae.credentials[c.name] ?? c.name) : c.name)).join(ar ? "، " : ", "),
  ]);

  const body = (
    <>
      <SvMotion />
      <BreadcrumbJsonLd path={ar ? arabicUae.path : regionPath(code)} name={ar ? arabicUae.name : r.name} />
      {r.formRegion ? <RememberRegion code={r.formRegion} /> : null}

      <SvHero
        crumbs={
          ar
            ? [{ label: t.home, href: "/" }, { label: arabicUae.name }]
            : [{ label: "Home", href: "/" }, { label: "Where we operate", href: "/about/markets/" }, { label: r.name }]
        }
        h1={ar ? arabicUae.heading : `Enterprise technology services ${r.inName}.`}
        accent={ar ? arabicUae.accent : country}
        sub={ar ? arabicUae.lead : r.lead}
        className="rg-hero"
        live={<WhereMap cols={map.cols} rows={map.rows} hex={map.hex} aspect={map.aspect} pins={regionPins(r)} />}
        actions={
          <>
            <Link href="/contact/" className="sv-btn sv-btn--primary">
              {ar ? t.talk : "Contact our regional team"}
            </Link>
            <Link href="/our-work/" className="sv-btn sv-btn--secondary">
              {ar ? t.work : "See our work"}
            </Link>
            {code === "ae" ? (
              <Link href={ar ? regionPath("ae") : arabicUae.path} lang={ar ? "en" : "ar"} className="av-u rg-lang">
                {ar ? t.english : "العربية"}
              </Link>
            ) : null}
          </>
        }
      />

      {/* THE COMPANY HERE */}
      <section aria-labelledby="rg-about" className="sv">
        <Container className="av-split">
          <h2 id="rg-about" className="sv-h2 av-sticky" data-sv-reveal>
            {ar ? t.about : `In2IT EBS ${r.inName}`}
          </h2>
          <div>
            <div className="rg-intro" data-sv-reveal>
              {(ar ? arabicUae.intro : r.intro).map((p, n) => (
                <p key={p} className={n === 0 ? "av-statement" : "sv-lede"}>
                  {p}
                </p>
              ))}
            </div>
            <dl className="rg-facts" data-sv-reveal>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* SERVICES, BY PRACTICE */}
      <section aria-labelledby="rg-services" className="sv sv--off">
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
        <section aria-labelledby="rg-work" className="sv">
          <Container>
            <div className="sv-head" data-sv-reveal>
              <h2 id="rg-work" className="sv-h2">
                Our work {r.inName}
              </h2>
            </div>
            <StoryRows items={stories} />
            <Link href="/our-work/" className="sv-more sv-more--after">
              See all client stories
              <Arrow />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* INDUSTRIES */}
      <section aria-labelledby="rg-industries" className="sv sv--navy" data-theme="dark">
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
        <section aria-labelledby="rg-roles" className="sv">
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

      {/* THE OFFICE */}
      <section aria-labelledby="rg-office" className="sv sv--off">
        <Container className={single ? "av-split" : undefined}>
          <h2 id="rg-office" className={single ? "sv-h2" : "sv-h2 rg-offices__title"} data-sv-reveal>
            {ar ? t.officeHeading : single ? `Our office in ${LOCAL[code]}` : `Our offices ${r.inName}`}
          </h2>
          {single ? (
            <address className="rg-office" lang="en" dir="ltr" data-sv-reveal>
              <span className="rg-office__address">{(single.address ?? "").replace(/(\d)-(\d)/g, "$1\u2011$2")}</span>
              <span className="rg-office__links">
                <a href={`mailto:${single.email}`} className="av-u">
                  {single.email}
                </a>
                {single.phone ? (
                  <a href={`tel:${single.phone.replace(/\s/g, "")}`} className="av-u">
                    {single.phone}
                  </a>
                ) : null}
              </span>
            </address>
          ) : (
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
          )}
        </Container>
      </section>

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
