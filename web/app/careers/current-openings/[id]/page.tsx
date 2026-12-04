import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { Briefcase, Building2, CalendarDays, Clock, MapPin } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ApplyForm } from "@/components/forms/apply-form";
import { applyOnKeka } from "@/lib/keka/apply";
import { kekaEnabled } from "@/lib/keka/config";
import { formQuestions } from "@/lib/keka/questions";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ShareJob } from "@/components/sections/share-job";
import { closedRecently, getListedOpenings, getOpeningAnyStatus, kekaFeedLive, type OpeningRow } from "@/lib/cms/store";
import {
  daysSince,
  jobDescription,
  jobHref,
  jobPath,
  jobSlug,
  lines,
  paragraphs,
  places,
  postedLabel,
  skillList,
} from "@/lib/careers";
import { SITE_URL } from "@/lib/utils";

/** Openings change in /admin at any time, so the post is read on every visit. */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const found = await getOpeningAnyStatus(id);
  if (found && found.status !== "open" && closedRecently(found))
    return pageMetadata(jobPath(found), {
      title: `${found.title} (closed) · Careers`,
      description: `This role at In2IT EBS has closed. See the current openings.`,
      robots: { index: false, follow: true },
    });
  const o = found?.status === "open" ? found : null;
  return pageMetadata(o ? jobPath(o) : `/careers/current-openings/${id}/`, {
    title: o ? `${o.title} · Careers` : "Job opening",
    description: o ? jobDescription(o) : "A job opening at In2IT EBS.",
  });
}

/**
 * One job post, laid out like the in2itebs Keka careers page: the title with location, experience
 * and job type, then Job Overview, Job Description, Key Responsibilities, Required Qualifications
 * and Key Skills, a summary card with "Apply for this job", and the application form underneath.
 * Everything comes from /admin/openings.
 */
export default async function JobPage({ params }: Props) {
  const { id } = await params;
  // While the roles come from Keka's careers feed, a role typed in /admin is not listed anywhere,
  // so its old address goes to the list rather than offering a role HR has not published in Keka.
  // Temporary (307): the page returns if Keka is disconnected.
  if (await kekaFeedLive()) redirect("/careers/current-openings/");
  const found = await getOpeningAnyStatus(id);
  // The old address (the full id) and a renamed role's old words move to the readable address.
  if (found && decodeURIComponent(id) !== jobSlug(found)) permanentRedirect(jobPath(found));
  // A role closed recently (it has a closing date, e.g. synced from Keka) keeps its address and says
  // so; anything else that is not open is gone, as before.
  if (found && found.status !== "open" && closedRecently(found)) return <ClosedJob opening={found} />;
  const o = found?.status === "open" ? found : null;
  if (!o) notFound();
  const days = daysSince(o.posted_at);
  const responsibilities = lines(o.responsibilities);
  const qualifications = lines(o.requirements);
  const skills = skillList(o.skills);
  // A role from Keka: the candidate applies on Keka's own form, so the CV goes straight to HR in Keka.
  const kekaApply = applyOnKeka(o);
  const applyHref = kekaApply ?? "#apply";
  const facts = [
    { icon: MapPin, label: "Location", value: o.location },
    { icon: Briefcase, label: "Experience", value: o.experience },
    { icon: Clock, label: "Job type", value: o.employment_type },
    { icon: Building2, label: "Department", value: o.department },
    { icon: CalendarDays, label: "Posted", value: postedLabel(days).replace(/^Posted /, "") },
  ].filter((f) => f.value);

  return (
    <>
      <BreadcrumbJsonLd path={jobPath(o)} name={o.title} />
      <JobPostingJsonLd opening={o} />
      <section className="relative isolate overflow-hidden bg-canvas pb-16 pt-36 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient" />
        <Container className="relative">
          <Breadcrumb items={jobTrail(o.title)} />
          <h1 className="mt-6 max-w-4xl text-h1 font-medium">{o.title}</h1>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[0.98rem] text-foreground-muted">
            {facts.slice(0, 4).map(({ icon: Icon, label, value }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon size={17} aria-hidden className="text-gold" />
                <span className="sr-only">{label}:</span>
                {value}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-foreground-muted">{postedLabel(days)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={applyHref} external={Boolean(kekaApply)} variant="primary" withArrow>
              Apply for this job
            </Button>
            <ShareJob
              title={o.title}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
            />
          </div>
        </Container>
      </section>

      <section className="bg-surface-subtle py-16 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <article className="space-y-10 lg:col-span-8">
              {o.overview ? (
                <Block title="Job Overview">
                  {paragraphs(o.overview).map((p, i) => (
                    <p key={i} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </Block>
              ) : null}
              {o.description ? (
                <Block title="Job Description">
                  {paragraphs(o.description).map((p, i) => (
                    <p key={i} className="whitespace-pre-line leading-relaxed">
                      {p}
                    </p>
                  ))}
                </Block>
              ) : null}
              {responsibilities.length ? (
                <Block title="Key Responsibilities">
                  <Bullets items={responsibilities} />
                </Block>
              ) : null}
              {qualifications.length ? (
                <Block title="Required Qualifications">
                  <Bullets items={qualifications} />
                </Block>
              ) : null}
              {skills.length ? (
                <Block title="Key Skills">
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-sm font-medium text-foreground"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : null}
              {o.keka_url && !o.description ? (
                <Block title="Full job description">
                  <p className="leading-relaxed">The complete description for this role is on our Keka careers page.</p>
                  <p className="mt-3">
                    <a
                      href={o.keka_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-action underline-offset-4 hover:underline"
                    >
                      Read the full job description ↗
                    </a>
                  </p>
                </Block>
              ) : null}
              {!o.keka_url && !o.overview && !o.description && !responsibilities.length && !qualifications.length ? (
                <p className="leading-relaxed text-foreground-muted">
                  Tell us about yourself and attach your CV. Our HR team reads every application and will contact you if
                  your profile fits the role.
                </p>
              ) : null}
            </article>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-feature border border-border-subtle bg-surface p-6 shadow-glass">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground-muted">Job summary</h2>
                {/* A dl may only group dt/dd inside a div, so the icon sits in the dt (WCAG: axe definition-list). */}
                <dl className="mt-4 space-y-3">
                  {facts.map(({ icon: Icon, label, value }) => (
                    <div key={label}>
                      <dt className="flex items-center gap-3 text-xs text-foreground-muted">
                        <Icon size={18} aria-hidden className="shrink-0 text-gold" />
                        {label}
                      </dt>
                      <dd className="pl-[30px] text-sm font-semibold text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Button
                  href={applyHref}
                  external={Boolean(kekaApply)}
                  variant="primary"
                  withArrow
                  className="mt-6 w-full"
                >
                  Apply for this job
                </Button>
                <Link
                  href="/careers/current-openings/"
                  className="mt-4 block text-center text-sm font-semibold text-action hover:underline"
                >
                  View all openings
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-24 bg-canvas py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="label-caps text-gold">Apply</span>
              <h2 className="mt-4 text-h2 font-medium">Apply for this job</h2>
              <p className="mt-4 leading-relaxed text-foreground-muted">
                {kekaApply ? (
                  <>
                    Applications for <strong className="text-foreground">{o.title}</strong> go straight to our HR team
                    in Keka, our recruitment system.
                  </>
                ) : (
                  <>
                    Send your details and CV for <strong className="text-foreground">{o.title}</strong>. Our HR team
                    reads every application and will contact you if your profile fits.
                  </>
                )}
              </p>
            </div>
            <div className="lg:col-span-8">
              {kekaApply ? (
                <div className="rounded-feature border border-border-subtle bg-surface p-7 shadow-glass">
                  <h3 className="text-lg font-medium text-foreground">Apply on our Keka careers page</h3>
                  <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-foreground-muted">
                    <li>Select the button below. Keka&apos;s application form for this role opens in a new tab.</li>
                    <li>Fill in your details and upload your CV (PDF or Word).</li>
                    <li>
                      Submit. Your application reaches our HR team in Keka, and they will contact you if your profile
                      fits.
                    </li>
                  </ol>
                  <div className="mt-6">
                    <Button href={kekaApply} external variant="primary" withArrow>
                      Apply on Keka
                    </Button>
                  </div>
                  <p className="mt-4 text-sm text-foreground-muted">
                    Keka is the recruitment system our HR team uses. Your details are handled under our{" "}
                    <Link href="/legal/privacy-policy/" className="font-semibold text-action hover:underline">
                      Privacy Notice
                    </Link>
                    .
                  </p>
                </div>
              ) : (
                <ApplyForm
                  openingId={o.id}
                  title={o.title}
                  questions={o.source === "keka" && kekaEnabled() ? formQuestions(o.keka_fields) : []}
                />
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/** A role that has closed: no apply form, no job-posting markup, and a way on to open roles. */
async function ClosedJob({ opening }: { opening: OpeningRow }) {
  const others = (await getListedOpenings().catch(() => [])).slice(0, 4);
  const closedOn = new Date(opening.closed_at ?? Date.now()).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  return (
    <>
      <BreadcrumbJsonLd path={jobPath(opening)} name={opening.title} />
      <section className="relative isolate overflow-hidden bg-canvas pb-16 pt-36 md:pt-44">
        <div aria-hidden className="pointer-events-none absolute inset-0 hero-ambient" />
        <Container className="relative">
          <Breadcrumb items={jobTrail(opening.title)} />
          <h1 className="mt-6 max-w-4xl text-h1 font-medium">{opening.title}</h1>
          <p className="mt-4 inline-flex items-center gap-2 text-[0.98rem] text-foreground-muted">
            <MapPin size={17} aria-hidden className="text-gold" />
            {opening.location}
          </p>
          <div
            role="status"
            className="mt-8 max-w-2xl rounded-feature border border-border-subtle bg-surface p-6 shadow-glass"
          >
            <p className="text-lg font-semibold text-foreground">This role closed on {closedOn}.</p>
            <p className="mt-2 leading-relaxed text-foreground-muted">
              It is no longer taking applications. Have a look at our current openings, or ask the assistant to find a
              role that fits your experience.
            </p>
            <div className="mt-5">
              <Button href="/careers/current-openings/" variant="primary" withArrow>
                See current openings
              </Button>
            </div>
          </div>
        </Container>
      </section>
      {others.length ? (
        <section className="bg-surface-subtle py-16">
          <Container>
            <h2 className="text-h3 font-medium">Open now</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((r) => (
                <li key={r.id}>
                  <Link
                    href={jobHref(r)}
                    className="block rounded-feature border border-border-subtle bg-surface p-5 transition-colors hover:border-action"
                  >
                    <span className="block font-semibold text-foreground">{r.title}</span>
                    <span className="mt-1 block text-sm text-foreground-muted">
                      {[r.location, r.experience, r.employment_type].filter(Boolean).join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </>
  );
}

/** Home › Careers › Current openings › <role> (on phones: Home › Current openings). */
const jobTrail = (title: string) => [
  { label: "Careers", href: "/careers/" },
  { label: "Current openings", href: "/careers/current-openings/" },
  { label: title },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-h3 font-medium text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 text-foreground-muted">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const EMPLOYMENT: Record<string, string> = {
  "full time": "FULL_TIME",
  "full-time": "FULL_TIME",
  "part time": "PART_TIME",
  "part-time": "PART_TIME",
  contract: "CONTRACTOR",
  internship: "INTERN",
};

/** Google's job-posting markup, so the role can appear in Google's job search. */
function JobPostingJsonLd({ opening: o }: { opening: OpeningRow }) {
  const html = [
    o.overview && `<p>${esc(o.overview)}</p>`,
    o.description &&
      paragraphs(o.description)
        .map((p) => `<p>${esc(p)}</p>`)
        .join(""),
    lines(o.responsibilities).length &&
      `<h3>Key Responsibilities</h3><ul>${lines(o.responsibilities)
        .map((l) => `<li>${esc(l)}</li>`)
        .join("")}</ul>`,
    lines(o.requirements).length &&
      `<h3>Required Qualifications</h3><ul>${lines(o.requirements)
        .map((l) => `<li>${esc(l)}</li>`)
        .join("")}</ul>`,
    skillList(o.skills).length && `<h3>Key Skills</h3><p>${esc(skillList(o.skills).join(", "))}</p>`,
  ]
    .filter(Boolean)
    .join("");
  const data = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: o.title,
    description: html || `<p>${esc(o.title)} at In2IT EBS.</p>`,
    datePosted: o.posted_at,
    employmentType: EMPLOYMENT[o.employment_type.toLowerCase()] ?? "OTHER",
    hiringOrganization: { "@type": "Organization", name: "In2IT EBS", sameAs: SITE_URL },
    jobLocation: places(o.location).map((city) => ({
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "IN" },
    })),
    url: `${SITE_URL}${jobPath(o)}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
