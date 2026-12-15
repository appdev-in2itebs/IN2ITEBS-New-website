import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { CareersPage } from "@/components/careers-v1/careers-page";
import type { Role } from "@/components/careers-v1/types";
import { getListedOpenings, kekaListing, type OpeningRow } from "@/lib/cms/store";
import { daysSince, jobHref, places } from "@/lib/careers";
import { kekaPortalUrl } from "@/lib/keka";

export const metadata = pageMetadata("/careers/", {
  title: "Careers",
  description:
    "Open roles at In2IT EBS, read live from our hiring system, and what it is like to work across Advisory, Enterprise Platforms and Digital, Data & AI.",
});

/** The roles are read live from Keka Hire, so the page renders per request. */
export const dynamic = "force-dynamic";

/**
 * Careers (v1, December 2026): see components/careers-v1/careers-page.tsx. It replaces the old
 * hub, Our culture, Events and celebrations (retired, owner 15 Dec 2026) and Current openings,
 * which now redirect here. The previous pages are in git history.
 */
export default async function Page() {
  const [listed, fromKeka] = await Promise.all([
    getListedOpenings().catch(() => [] as OpeningRow[]),
    kekaListing().catch(() => false),
  ]);
  const now = Date.now();
  const roles: Role[] = listed
    .map((o) => {
      const href = jobHref(o);
      return {
        id: o.id,
        // Keka titles use a spaced hyphen as a dash ("Consultant - Freelance"): set it as one.
        title: o.title.replace(/\s+-\s+/g, " – "),
        department: o.department ?? "",
        location: o.location ?? "",
        places: places(o.location ?? ""),
        experience: o.experience ?? "",
        type: o.employment_type ?? "",
        days: daysSince(o.posted_at, now),
        href,
        external: /^https?:\/\//.test(href),
      };
    })
    .sort((a, b) => a.days - b.days);
  const state = roles.length ? "live" : fromKeka ? "none" : "offline";
  return (
    <>
      <BreadcrumbJsonLd path="/careers/" />
      <CareersPage roles={roles} state={state} portal={kekaPortalUrl()} />
    </>
  );
}
