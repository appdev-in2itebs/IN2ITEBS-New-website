import type { CSSProperties } from "react";
import { Showcase } from "@/components/showcase/showcase";
import { posted, type Role } from "./types";
import "./role-deck.css";

/** The newest roles are in the deck; the list below the hero has them all. */
const IN_DECK = 12;

/** "9 years" says little on its own line. */
const experience = (years: string) => (/years?$/.test(years) ? `${years} of experience` : years);

/**
 * The Careers hero visual: the roles open today, live from Keka, as a deck that runs back to the
 * right (owner, 26 Dec 2026: "make the cards scrollable beside the hero"). The front card is slid
 * off to the left and the next one comes up from behind it, by itself or by hand; see
 * components/showcase/showcase.tsx. It was a decorative stack before that; now each card is a link
 * to its post.
 */
export function RoleDeck({ roles }: { roles: Role[] }) {
  if (!roles.length) {
    return (
      <div className="cr-deck">
        <p className="cr-card cr-card--empty sv-enter" style={{ "--d": "500ms" } as CSSProperties}>
          Open roles are listed here as they become available.
        </p>
      </div>
    );
  }
  return (
    <Showcase
      label="Open roles"
      status={
        <p className="cr-deck__status">
          <span className="cr-pulse" aria-hidden />
          {roles.length} {roles.length === 1 ? "role" : "roles"} open now
        </p>
      }
      noun="role"
      className="cr-deck"
      back={0.95}
      seen={4}
      hold={3600}
      items={roles.slice(0, IN_DECK).map((role) => ({
        key: role.id,
        href: role.href,
        external: role.external,
        name: role.title,
        card: <RoleCard role={role} />,
      }))}
    />
  );
}

function RoleCard({ role }: { role: Role }) {
  // "SAP HCM Consultant – Freelance": what follows the dash is a detail, so it goes with the others
  const [title, ...notes] = role.title.split(" – ");
  return (
    <span className="cr-card">
      <span className="cr-card__in">
        <span className="cr-card__dept">{role.department || "Open role"}</span>
        <span className="cr-card__title">{title}</span>
        <span className="cr-card__meta">
          {notes.length ? <span>{notes.join(" – ")}</span> : null}
          {role.location ? <span>{role.location}</span> : null}
          {role.experience ? <span>{experience(role.experience)}</span> : null}
        </span>
        <span className="cr-card__foot">
          <span>{posted(role.days)}</span>
          <span className="cr-card__go">
            Apply
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </span>
        </span>
      </span>
    </span>
  );
}
