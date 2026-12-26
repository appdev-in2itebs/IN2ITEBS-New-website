import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { heroPicture } from "@/components/sections/hero-override";
import { HeroFigure } from "@/components/sections/hero-figure";
import { CaseStudyCard } from "@/components/sections/case-study-card";
import { V2Closing, V2Hero, V2Section, V2StickyNav } from "@/components/sections/v2";
import { Reveal } from "@/components/motion/reveal";
import { RememberRegion } from "@/components/layout/remember-region";
import { publicCaseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { offices } from "@/content/offices";
import { arabicUae, arabicValidated, getRegion, regionPath, type RegionCode } from "@/content/regions-held";
import { SAP_LOGOS, sapLogoSize } from "@/content/sap-logos";
import { SAP_PROFILE_URL } from "@/content/qpps";
import { services } from "@/content/services";
import { certifications } from "@/content/site";
import { getListedOpenings } from "@/lib/cms/store";
import { jobHref } from "@/lib/careers";
import { pageMetadata } from "@/lib/metadata";

/**
 * One region page (content/regions.ts): the hero, what we are in the country, the services and
 * industries, credentials, the region's case studies and open roles, the office, and a closing
 * call to action. The same layout in English for every region and in Arabic for the UAE.
 */

const HERO_ALT = "Illustration of colleagues around a globe with offices on several continents, linked by arcs";

export function regionMetadata(code: RegionCode) {
  const r = getRegion(code);
  return pageMetadata(regionPath(code), { title: `SAP Gold Partner ${r.inName}`, description: r.lead });
}

export function arabicMetadata() {
  return {
    ...pageMetadata(arabicUae.path, { title: { absolute: arabicUae.title }, description: arabicUae.lead }),
    // Kept out of search until a native speaker has checked the text; then add hreflang both ways.
    ...(arabicValidated ? {} : { robots: { index: false, follow: true } }),
  };
}

export async function RegionPage({ code, lang = "en" }: { code: RegionCode; lang?: "en" | "ar" }) {
  const r = getRegion(code);
  const ar = lang === "ar";
  const t = arabicUae.ui;
  const route = ar ? arabicUae.path : regionPath(code);
  const studies = !r.caseStudies
    ? []
    : publicCaseStudies.filter((s) => s.markets?.includes(code) || r.caseMatch.test(s.region)).slice(0, 6);
  const jobs = (await getListedOpenings().catch(() => [])).filter((o) => r.jobMatch.test(o.location)).slice(0, 6);
  const regionOffices = r.officeSlugs.map((slug) => offices.find((o) => o.slug === slug)).filter((o) => !!o);
  const serviceCards = services.filter((s, i, all) => all.findIndex((x) => x.name === s.name) === i);
  const facts: [string, string][] = ar
    ? Object.entries(arabicUae.facts)
        .filter(([key]) => r.caseStudies || key !== "proof")
        .map(([, [k, v]]) => [k, v] as [string, string])
    : [
        ["Legal entity", r.entity],
        ["Delivery", r.delivery],
        ["Data protection", r.residency],
        ...(r.caseStudies ? [["What we have delivered", r.proof] as [string, string]] : []),
      ];
  const anchors = [
    { id: "overview", label: ar ? t.overview : "Overview" },
    { id: "services", label: ar ? t.services : "What we do" },
    ...(r.caseStudies ? [{ id: "work", label: ar ? t.cases : "Case studies" }] : []),
    ...(jobs.length ? [{ id: "careers", label: ar ? t.jobs : "Careers" }] : []),
    { id: "office", label: ar ? t.office : "Our office" },
  ];
  const gold = sapLogoSize(SAP_LOGOS.goldPartner, 56);

  const body = (
    <>
      <BreadcrumbJsonLd path={route} name={ar ? arabicUae.name : r.name} />
      {r.formRegion ? <RememberRegion code={r.formRegion} /> : null}
      {ar && !arabicValidated ? (
        <p
          lang="en"
          dir="ltr"
          className="fixed inset-x-0 bottom-0 z-40 bg-gold-soft px-4 py-2 text-center text-xs font-semibold text-foreground"
        >
          {t.draft}
        </p>
      ) : null}
      <V2Hero
        route={route}
        path={ar ? [] : [{ label: "Where we operate", href: "/about/markets/" }, { label: r.name }]}
        eyebrow={ar ? `⁦In2IT EBS⁩ · ${arabicUae.name}` : `In2IT EBS ${r.inName}`}
        title={ar ? arabicUae.heading : `Enterprise technology services ${r.inName}.`}
        lead={ar ? arabicUae.lead : r.lead}
        ctaLabel={ar ? t.talk : "Contact our regional team"}
        exploreId={null}
        secondary={ar ? undefined : { label: "See our work", href: "/our-work/" }}
        media={heroPicture("/hero/about-markets-flat.webp", <HeroFigure figureKey="about/markets" />, HERO_ALT)}
      />
      <V2StickyNav anchors={anchors} />

      <V2Section
        id="overview"
        eyebrow={ar ? t.overview : "Overview"}
        heading={ar ? arabicUae.name : `What we are ${r.inName}`}
        tone="canvas"
      >
        {code === "ae" ? (
          <p className="-mt-6 mb-8">
            <Link
              href={ar ? regionPath("ae") : arabicUae.path}
              lang={ar ? "en" : "ar"}
              className="btn-tint inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong/50 px-5 text-sm font-semibold text-foreground hover:border-action hover:text-action"
            >
              {ar ? t.english : "العربية"}
            </Link>
          </p>
        ) : null}
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-foreground-muted lg:col-span-7">
            {(ar ? arabicUae.intro : r.intro).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="lg:col-span-5">
            <dl className="divide-y divide-border-subtle rounded-feature border border-border-subtle bg-surface p-6">
              {facts.map(([k, v]) => (
                <div key={k} className="py-4 first:pt-0 last:pb-0">
                  <dt className="label-caps text-gold">{k}</dt>
                  <dd className="mt-1.5 text-foreground-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </V2Section>

      <V2Section
        id="services"
        eyebrow={ar ? t.services : "What we do"}
        heading={ar ? t.servicesHeading : `Services we deliver ${r.inName}`}
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((s) => (
            <li key={s.name}>
              <Link
                href={s.href}
                lang="en"
                className="group flex h-full min-h-28 flex-col justify-between rounded-feature border border-border-subtle/70 bg-surface p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold-soft/70 hover:shadow-glass"
              >
                <span className="text-base font-semibold leading-snug text-foreground">{s.name}</span>
                <ArrowRight
                  aria-hidden
                  size={18}
                  className="mt-5 text-action transition-transform group-hover:translate-x-1 rtl:-scale-x-100"
                />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <h3 className="label-caps text-gold">{ar ? t.industriesHeading : "Industries we serve"}</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link
                  href={`/industries/${i.slug}/`}
                  className="btn-tint inline-flex min-h-11 items-center rounded-full border border-border-subtle bg-surface px-5 text-sm font-semibold text-foreground hover:border-action hover:text-action"
                >
                  {ar ? (arabicUae.industries[i.slug] ?? i.name) : i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-14 flex flex-col gap-6 rounded-feature border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center">
          <a href={SAP_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="shrink-0">
            <Image
              src={SAP_LOGOS.goldPartner}
              alt="SAP Gold Partner"
              width={gold.width}
              height={gold.height}
              className="h-14 w-auto max-w-none"
            />
          </a>
          <div>
            <h3 className="label-caps text-gold">{ar ? t.credentials : "Credentials"}</h3>
            <p className="mt-2 text-foreground-muted">
              {certifications.map((c) => (ar ? (arabicUae.credentials[c.name] ?? c.name) : c.name)).join(" · ")}
            </p>
          </div>
        </div>
      </V2Section>

      {/* Case studies only where the region's studies are approved (content/regions.ts). */}
      {r.caseStudies ? (
        <V2Section
          id="work"
          eyebrow={ar ? t.cases : "Case studies"}
          heading={ar ? t.casesHeading : `Our work ${r.inName}`}
          tone="canvas"
        >
          {studies.length && !ar ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((s) => (
                <CaseStudyCard key={s.slug} study={s} />
              ))}
            </div>
          ) : (
            <p className="max-w-2xl text-lg text-foreground-muted">
              {ar ? t.casesEmpty : `Ask us for references from our clients ${r.inName}.`}{" "}
              <Link href="/contact/" className="font-semibold text-action hover:underline">
                {ar ? t.talk : "Contact our regional team"}
              </Link>
            </p>
          )}
        </V2Section>
      ) : null}

      {jobs.length ? (
        <V2Section
          id="careers"
          eyebrow={ar ? t.jobs : "Careers"}
          heading={ar ? t.jobsHeading : `Open roles ${r.inName}`}
        >
          <ul className="grid gap-4 md:grid-cols-2">
            {jobs.map((o) => (
              <li key={o.id}>
                <Link
                  href={jobHref(o)}
                  {...(o.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  lang="en"
                  className="flex h-full flex-col gap-1 rounded-feature border border-border-subtle bg-surface p-5 transition-colors hover:border-action"
                >
                  <span className="font-semibold text-foreground">{o.title}</span>
                  <span className="text-sm text-foreground-muted">{o.location}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/careers/#roles"
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-action hover:underline"
          >
            {ar ? t.allJobs : "See all current openings"}{" "}
            <ArrowRight aria-hidden size={16} className="rtl:-scale-x-100" />
          </Link>
        </V2Section>
      ) : null}

      <V2Section
        id="office"
        eyebrow={ar ? t.office : regionOffices.length > 1 ? "Our offices" : "Our office"}
        heading={ar ? t.officeHeading : "Visit us or write to us"}
        tone="canvas"
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {regionOffices.map((o) => (
            <li key={o.slug} className="rounded-feature border border-border-subtle bg-surface p-7">
              <h3 lang="en" className="font-display text-h3 text-foreground">
                {o.name}
              </h3>
              <p lang="en" className="mt-1 text-sm font-semibold text-foreground-muted">
                {o.legalEntity}
              </p>
              <p lang="en" className="mt-4 flex gap-2 text-foreground-muted">
                <MapPin aria-hidden size={18} className="mt-1 shrink-0 text-gold" />
                {o.address}
              </p>
              {o.email ? (
                <a
                  href={`mailto:${o.email}`}
                  className="mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-action hover:underline"
                >
                  <Mail aria-hidden size={18} /> {o.email}
                </a>
              ) : null}
              {o.phone ? (
                <a
                  href={`tel:${o.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="flex min-h-11 items-center gap-2 font-medium text-action hover:underline"
                >
                  <Phone aria-hidden size={18} /> {o.phone}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </V2Section>

      <V2Closing
        eyebrow={ar ? t.closingEyebrow : ""}
        heading={ar ? t.closingHeading : `Discuss your technology plans ${r.inName}.`}
        ctaLabel={ar ? t.talk : `Contact our ${r.name} team`}
        body={
          ar
            ? t.closingBody
            : "Speak with our regional team about your business priorities, current systems and delivery requirements."
        }
      />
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
