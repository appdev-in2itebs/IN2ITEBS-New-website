import { daysSince, jobHref, places } from "@/lib/careers";
import type { OpeningRow } from "@/lib/cms/store";

/** One open role as the Careers page shows it: plain strings, safe to hand to client components. */
export type Role = {
  id: string;
  title: string;
  department: string;
  location: string;
  /** The individual places in `location`, for the location filter. */
  places: string[];
  experience: string;
  type: string;
  /** Whole days since the role was published. */
  days: number;
  /** The role's own post: its Keka page, or its page on this site in the API-sync mode. */
  href: string;
  /** True when `href` leaves the site (Keka), so it opens in a new tab. */
  external: boolean;
};

export function posted(days: number): string {
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}

/** Openings as roles, newest first. */
export function toRoles(openings: OpeningRow[], now = Date.now()): Role[] {
  return openings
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
}
