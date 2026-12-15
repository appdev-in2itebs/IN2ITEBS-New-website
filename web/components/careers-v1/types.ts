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
