import type { CSSProperties } from "react";
import Link from "next/link";
import { Arrow } from "@/components/services-v1/parts";
import type { StoryCard } from "@/content/story-cards";
import "@/components/services-v1/services-v1.css";
import "@/components/our-work/story-cards.css";

/**
 * Client stories as cards, in the format of "Selected work" on the services pages (owner, 26 Dec
 * 2026: one card format across the site). Two to a row from 768px, for an off-white section. With
 * an odd number the last card takes the whole row, its line set beside the figure.
 *
 * `note` is the quiet line under the client: the service, or the industry on a page that lists
 * several. `still` leaves out the reveal on scroll, for pages whose other sections have none.
 */
export function StoryCards({
  items,
  note = "service",
  still = false,
}: {
  items: StoryCard[];
  note?: "service" | "sector";
  still?: boolean;
}) {
  return (
    <ul className="sv-work ow-cards">
      {items.map((item, n) => (
        <li
          key={item.slug}
          data-sv-reveal={still ? undefined : ""}
          style={still ? undefined : ({ "--i": n % 2 } as CSSProperties)}
        >
          <Link href={item.href} className="sv-card">
            <span className="sv-card__figure">{item.figure}</span>
            <span className="sv-card__detail">{item.detail}</span>
            <span className="sv-card__foot">
              <span>
                <span className="sv-card__client">{item.client}</span>
                <span className="sv-card__service">{item[note]}</span>
              </span>
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
