import type { ReactNode } from "react";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { ApplyForm } from "@/components/forms/apply-form";
import { RoleRow } from "@/components/careers-v1/role-row";
import { ShareJob } from "@/components/careers-v1/share-job";
import { toRoles, type Role } from "@/components/careers-v1/types";
import { Arrow, Words, h1Class } from "@/components/services-v1/parts";
import { SvMotion } from "@/components/services-v1/sv-motion";
import { applyOnKeka } from "@/lib/keka/apply";
import { kekaEnabled } from "@/lib/keka/config";
import { postLead, postSections, type PostPart, type PostSection } from "@/lib/keka/post";
import { formQuestions } from "@/lib/keka/questions";
import {
  closedRecently,
  getListedOpenings,
  getOpeningAnyStatus,
  getFeedOpening,
  kekaFeedLive,
  type OpeningRow,
} from "@/lib/cms/store";
import {
  daysSince,
  jobDescription,
  jobPath,
  jobSlug,
  lines,
  paragraphs,
  places,
  postedLabel,
  skillList,
} from "@/lib/careers";
import { SITE_URL } from "@/lib/utils";
import "@/components/services-v1/services-v1.css";
import "@/components/about-v1/about-v1.css";
import "@/components/about-v1/about-sub.css";
import "@/components/careers-v1/careers-v1.css";
import "@/components/careers-v1/job-v1.css";

/** Openings change in /admin at any time, so the post is read on every visit. */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const feed = await getFeedOpening(id);
  const lead = feed ? postLead(postSections(feed.post, feed.title)) : "";
  const found = feed ? { ...feed, overview: lead } : await getOpeningAnyStatus(id);
  if (found && found.status !== "open" && closedRecently(found))
    return pageMetadata(jobPath(found), {
      title: `${found.title} (closed) · Careers`,
      description: "This role at In2IT EBS has closed. See the roles that are open now on our Careers page.",
      robots: { index: false, follow: true },
    });
  const o = found?.status === "open" ? found : null;
  return pageMetadata(o ? jobPath(o) : `/careers/current-openings/${id}/`, {
    title: o ? `${o.title} · Careers` : "Job opening",
    description: o ? jobDescription(o) : "A job opening at In2IT EBS.",
  });
}

/**
 * One job post (v1, December 2026): the role's facts in the navy hero, the description beside a
 * short column that stays in view with "Apply for this job", then the application form. Everything
 * comes from /admin/openings or, with the Keka API keys set, from Keka Hire.
 */
export default async function JobPage({ params }: Props) {
  const { id } = await params;
  const feed = await getFeedOpening(id);
  const post = feed ? postSections(feed.post, feed.title) : [];
  // While the roles come from Keka's careers feed, only roles in it have a page: one HR has taken
  // down there, or one typed in /admin, goes to the list. Temporary (307).
  if (!feed && (await kekaFeedLive())) redirect("/careers/#roles");
  const found: OpeningRow | null = feed ?? (await getOpeningAnyStatus(id));
  // The old address (the full id) and a renamed role's old words move to the readable address.
  if (found && decodeURIComponent(id) !== jobSlug(found)) permanentRedirect(jobPath(found));
  // A role closed recently (it has a closing date, e.g. synced from Keka) keeps its address and says
  // so; anything else that is not open is gone, as before.
  if (found && found.status !== "open" && closedRecently(found)) return <ClosedJob opening={found} />;
  const o = found?.status === "open" ? found : null;
  if (!o) notFound();
  const responsibilities = lines(o.responsibilities);
  const qualifications = lines(o.requirements);
  const skills = skillList(o.skills);
  // A role from Keka: the candidate applies on Keka's own form, so the CV goes straight to HR in Keka.
  const kekaApply = applyOnKeka(o);
  // Keka's feed can leave the description out; its link then sits in "How to apply", with no empty section.
  const onPortalOnly =
    Boolean(o.keka_url && kekaApply) &&
    !post.length &&
    !o.overview &&
    !o.description &&
    !responsibilities.length &&
    !qualifications.length &&
    !skills.length;
  const others = await otherRoles(o.id);
  const facts: [string, string][] = [
    ["Location", o.location],
    ["Experience", o.experience ?? ""],
    ["Job type", o.employment_type],
    ["Department", o.department ?? ""],
    ["Posted", sentence(postedLabel(daysSince(o.posted_at)).replace(/^Posted /, ""))],
  ];
  const apply = (className: string) =>
    kekaApply ? (
      <a href={kekaApply} target="_blank" rel="noopener noreferrer" className={className}>
        Apply for this job<span className="sr-only"> (opens our careers portal in a new tab)</span>
      </a>
    ) : (
      <a href="#apply" className={className}>
        Apply for this job
      </a>
    );

  return (
    <>
      <SvMotion />
      <BreadcrumbJsonLd path={jobPath(o)} name={o.title} />
      <JobPostingJsonLd opening={o} post={post} />
      <JobHero title={o.title} facts={facts}>
        {apply("sv-btn sv-btn--primary")}
        <ShareJob title={o.title} className="sv-btn sv-btn--secondary jb-share" />
      </JobHero>

      {onPortalOnly ? null : (
        <section aria-label="Job description" className="sv">
          <Container className="jb-layout">
            <div className="jb-body">
              {post.map((section, i) => (
                <Block key={i} title={section.title}>
                  {section.parts.map((part, k) => (
                    <Part key={k} part={part} />
                  ))}
                </Block>
              ))}
              {o.overview ? (
                <Block title="Overview">
                  {paragraphs(o.overview).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </Block>
              ) : null}
              {o.description ? (
                <Block title="About the role">
                  {paragraphs(o.description).map((p, i) => (
                    <p key={i} className="whitespace-pre-line">
                      {p}
                    </p>
                  ))}
                </Block>
              ) : null}
              {responsibilities.length ? (
                <Block title="Responsibilities">
                  <Bullets items={responsibilities} />
                </Block>
              ) : null}
              {qualifications.length ? (
                <Block title="Qualifications">
                  <Bullets items={qualifications} />
                </Block>
              ) : null}
              {skills.length ? (
                <Block title="Skills">
                  <ul className="sv-platforms__list">
                    {skills.map((s) => (
                      <li key={s} className="sv-platforms__tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : null}
              {o.keka_url && !o.description && !post.length ? (
                <Block title="Full job description">
                  <p>The full description of this role is on our careers portal.</p>
                  <a href={o.keka_url} target="_blank" rel="noopener noreferrer" className="av-u jb-portal">
                    Read the full job description<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Block>
              ) : null}
              {!o.keka_url && !o.overview && !o.description && !responsibilities.length && !qualifications.length ? (
                <Block title="About the role">
                  <p>Send us your details and CV below. Our HR team will contact you if your profile fits the role.</p>
                </Block>
              ) : null}
            </div>
            <aside className="jb-aside" aria-label="Apply">
              <p className="jb-aside__title">{o.title}</p>
              {apply("sv-btn sv-btn--ink")}
              <Link href="/careers/#roles" className="av-u">
                View all open roles
              </Link>
            </aside>
          </Container>
        </section>
      )}

      <section id="apply" aria-labelledby="jb-apply" className="sv sv--off jb-apply">
        <Container className="av-split">
          <div className="jb-apply__intro">
            <h2 id="jb-apply" className="sv-h2">
              {kekaApply ? "How to apply" : "Apply for this job"}
            </h2>
            <p className="sv-lede">
              {kekaApply
                ? "Applications for this role go to our HR team through our careers portal."
                : "Send us your details and CV. Our HR team will contact you if your profile fits the role."}
            </p>
          </div>
          {kekaApply ? (
            <div>
              <ol className="jb-steps">
                {onPortalOnly ? (
                  <li>
                    <span>
                      Read the{" "}
                      <a href={o.keka_url ?? kekaApply} target="_blank" rel="noopener noreferrer" className="jb-inline">
                        full job description<span className="sr-only"> (opens in a new tab)</span>
                      </a>{" "}
                      on our careers portal.
                    </span>
                  </li>
                ) : null}
                <li>Open the application form for this role. It opens in a new tab.</li>
                <li>Fill in your details and upload your CV as a PDF or Word file.</li>
                <li>Submit the form. Our HR team will contact you if your profile fits the role.</li>
              </ol>
              <a href={kekaApply} target="_blank" rel="noopener noreferrer" className="sv-btn sv-btn--ink">
                Open the application form<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="cr-small">
                We handle your details as described in our{" "}
                <Link href="/legal/privacy-policy/" className="jb-inline">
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
        </Container>
      </section>

      <OtherRoles roles={others} heading="Other open roles" />
    </>
  );
}

/** A role that has closed: no apply form, no job-posting markup, and a way on to open roles. */
async function ClosedJob({ opening }: { opening: OpeningRow }) {
  const others = await otherRoles(opening.id);
  const closedOn = new Date(opening.closed_at ?? Date.now()).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
  return (
    <>
      <SvMotion />
      <BreadcrumbJsonLd path={jobPath(opening)} name={opening.title} />
      <JobHero
        title={opening.title}
        note={`This role closed on ${closedOn} and is no longer taking applications.`}
        facts={[
          ["Location", opening.location],
          ["Experience", opening.experience ?? ""],
          ["Closed", closedOn],
        ]}
      >
        <Link href="/careers/#roles" className="sv-btn sv-btn--primary">
          View open roles
        </Link>
      </JobHero>
      <OtherRoles roles={others} heading="Open roles" />
    </>
  );
}

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

async function otherRoles(id: string): Promise<Role[]> {
  const listed = await getListedOpenings().catch(() => []);
  return toRoles(listed.filter((r) => r.id !== id)).slice(0, 4);
}

/** The role's name with its facts on one line under it. */
function JobHero({
  title,
  note,
  facts,
  children,
}: {
  title: string;
  note?: string;
  facts: [string, string][];
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="jb-title" className="sv sv--navy sv-hero as-hero--short jb-hero" data-theme="dark">
      <span aria-hidden className="sv-hero__glow" />
      <span aria-hidden className="sv-hero__dots" />
      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="sv-crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/careers/">Careers</Link>
            </li>
            <li>
              <span aria-current="page">{title}</span>
            </li>
          </ol>
        </nav>
        <h1 id="jb-title" className={h1Class(title.padEnd(41))} aria-label={title}>
          <Words text={title} />
        </h1>
        {note ? (
          <p role="status" className="sv-hero__sub sv-enter">
            {note}
          </p>
        ) : null}
        <div className="sv-hero__actions sv-enter">{children}</div>
        <dl className="jb-facts sv-enter">
          {facts
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
      </Container>
    </section>
  );
}

function OtherRoles({ roles, heading }: { roles: Role[]; heading: string }) {
  if (!roles.length) return null;
  return (
    <section aria-labelledby="jb-others" className="sv">
      <Container>
        <div className="sv-head">
          <h2 id="jb-others" className="sv-h2">
            {heading}
          </h2>
        </div>
        <ul className="cr-list">
          {roles.map((role) => (
            <li key={role.id}>
              <RoleRow role={role} />
            </li>
          ))}
        </ul>
        <Link href="/careers/#roles" className="sv-more sv-more--after">
          See all open roles
          <Arrow />
        </Link>
      </Container>
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="jb-block">
      <h2 className="jb-block__title">{title}</h2>
      <div className="jb-block__text">{children}</div>
    </section>
  );
}

/** One piece of a post written in Keka. */
function Part({ part }: { part: PostPart }) {
  if (part.kind === "text") return <p>{part.text}</p>;
  if (part.kind === "sub") return <h3 className="jb-sub">{part.text}</h3>;
  if (part.kind === "list") return <Bullets items={part.items} />;
  return (
    <dl className="jb-pairs">
      {part.facts.map(([label, value], i) => (
        <div key={i}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function partHtml(part: PostPart): string {
  if (part.kind === "text") return `<p>${esc(part.text)}</p>`;
  if (part.kind === "sub") return `<h4>${esc(part.text)}</h4>`;
  if (part.kind === "list") return `<ul>${part.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  return part.facts.map(([label, value]) => `<p>${esc(label)}: ${esc(value)}</p>`).join("");
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="jb-bullets">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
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
function JobPostingJsonLd({ opening: o, post }: { opening: OpeningRow; post: PostSection[] }) {
  const html = [
    ...post.map((s) => `<h3>${esc(s.title)}</h3>${s.parts.map(partHtml).join("")}`),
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
