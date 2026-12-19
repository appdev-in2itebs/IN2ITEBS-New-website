"use client";

import { useCallback, useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import type { Leader } from "@/content/types";

/**
 * The leadership tiles (owner, 19 December 2026: "a tile like layout"). Each leader is one white
 * tile: the portrait on white, name, role and one line. The whole tile opens the leader's full
 * profile in a native <dialog> (focus handling, Escape and an inert page come with it); the
 * LinkedIn link sits above that and keeps its own job.
 *
 * Every profile is rendered into the page's HTML, closed, so search engines and visitors without
 * script still have the full bios. Each tile keeps the leader's slug as its id, because the
 * assistant links to /about/our-leadership/#slug; arriving on such a link opens that profile, and
 * opening a profile puts its #slug in the address so it can be shared.
 */
const firstSentence = (bio: string) => {
  const m = bio.match(/^.+?[.!?](\s|$)/);
  return (m ? m[0] : bio).trim();
};

const dialogOf = (slug: string) => document.getElementById(`${slug}-profile`) as HTMLDialogElement | null;

export function LeaderTiles({ leaders }: { leaders: Leader[] }) {
  const opener = useRef<HTMLElement | null>(null);
  const downOnBackdrop = useRef(false);

  const open = useCallback((slug: string, from?: HTMLElement | null) => {
    const dialog = dialogOf(slug);
    if (!dialog || dialog.open) return;
    opener.current = from ?? document.getElementById(`${slug}-open`);
    dialog.showModal();
    if (window.location.hash !== `#${slug}`) history.replaceState(history.state, "", `#${slug}`);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (leaders.some((l) => l.slug === slug)) open(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [leaders, open]);

  const onClose = (slug: string) => {
    if (window.location.hash === `#${slug}`) {
      history.replaceState(history.state, "", window.location.pathname + window.location.search);
    }
    opener.current?.focus({ preventScroll: true });
  };

  // A click on the backdrop closes the profile; a text selection that ends there does not.
  const onPointerDown = (e: PointerEvent<HTMLDialogElement>) => {
    downOnBackdrop.current = e.target === e.currentTarget;
  };
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (downOnBackdrop.current && e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <>
      <ul className="ld-grid">
        {leaders.map((leader) => (
          <li key={leader.slug} id={leader.slug} className="ld-tile">
            <div className="ld-tile__photo">
              {leader.photo ? (
                <Image
                  src={leader.photo}
                  alt={`Portrait of ${leader.name}`}
                  width={900}
                  height={756}
                  sizes="(min-width: 640px) 14rem, 5.5rem"
                />
              ) : (
                <span className="ld-tile__mono" aria-hidden>
                  {leader.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="ld-tile__text">
              <h2 className="ld-tile__name">{leader.name}</h2>
              <p className="ld-tile__role">{leader.title}</p>
              <p className="ld-tile__line">{leader.summary ?? firstSentence(leader.bio)}</p>
            </div>
            <div className="ld-tile__actions">
              <button
                type="button"
                id={`${leader.slug}-open`}
                className="ld-tile__more"
                onClick={(e) => open(leader.slug, e.currentTarget)}
                aria-haspopup="dialog"
                aria-controls={`${leader.slug}-profile`}
              >
                Read profile<span className="sr-only"> of {leader.name}</span>
              </button>
              {leader.linkedin ? (
                <a
                  href={leader.linkedin}
                  className="ld-tile__in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn profile of ${leader.name} (opens in a new tab)`}
                >
                  <LinkedInMark className="h-5 w-5" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {leaders.map((leader) => (
        <dialog
          key={leader.slug}
          id={`${leader.slug}-profile`}
          className="ld-dialog"
          aria-labelledby={`${leader.slug}-name`}
          onClose={() => onClose(leader.slug)}
          onPointerDown={onPointerDown}
          onClick={onClick}
        >
          <div className="ld-dialog__panel">
            <button
              type="button"
              className="ld-dialog__close"
              onClick={(e) => e.currentTarget.closest("dialog")?.close()}
              aria-label="Close profile"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
            <div className="ld-dialog__photo">
              {leader.photo ? (
                <Image src={leader.photo} alt="" width={900} height={756} sizes="(min-width: 900px) 20rem, 80vw" />
              ) : null}
            </div>
            <div className="ld-dialog__text">
              <h2 id={`${leader.slug}-name`} className="ld-dialog__name">
                {leader.name}
              </h2>
              <p className="ld-dialog__role">{leader.title}</p>
              <div className="ld-dialog__bio">
                {leader.bio.split(/\n\s*\n/).map((para, k) => (
                  <p key={k}>{para}</p>
                ))}
              </div>
              {leader.linkedin ? (
                <a href={leader.linkedin} className="ld-dialog__in" target="_blank" rel="noopener noreferrer">
                  <LinkedInMark className="h-4 w-4" />
                  LinkedIn
                  <span className="sr-only"> profile of {leader.name} (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        </dialog>
      ))}
    </>
  );
}
