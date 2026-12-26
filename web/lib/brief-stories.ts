import type { StoryLite } from "./brief";
import { workCards } from "@/content/our-work";

/**
 * The client stories the brief builder can suggest: every story with a page of its own, in the
 * Our work order. They come from publicCaseStudies, so a withheld client appears only under its
 * anonymous name (Transnet, CEDA, Physics Wallah, Nippon Koei and AVASO, owner 26 Dec 2026).
 * Server-only: the page passes this slim list to the builder, and the API uses it to note the
 * stories in the brief our team receives.
 */
export function briefStories(): StoryLite[] {
  return workCards().flatMap((c) =>
    c.href
      ? [
          {
            key: c.key,
            client: c.client,
            what: c.what,
            line: c.line,
            href: c.href,
            pillar: c.pillar,
            sector: c.sector,
            regions: c.regions,
          },
        ]
      : [],
  );
}
