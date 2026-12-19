"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import type { Leader } from "@/content/types";

/**
 * The leadership tiles (owner, 19 December 2026: "a tile like layout"). Each leader is one white
 * tile: the portrait on white, name, role and one line. "Read profile" opens the full bio in a
 * native <dialog>, which brings focus handling, Escape to close and an inert page for free.
 *
 * Each tile keeps the leader's slug as its id, because the assistant links to
 * /about/our-leadership/#slug; arriving on such a link opens that leader's profile.
 */
const firstSentence = (bio: string) => {
  const m = bio.match(/^.+?[.!?](\s|$)/);
  return (m ? m[0] : bio).trim();
};

export function LeaderTiles({ leaders }: { leaders: Leader[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Leader | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = (leader: Leader, from?: HTMLElement | null) => {
    opener.current = from ?? null;
    setOpen(leader);
  };

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  // a link to /about/our-leadership/#slug opens that profile
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const leader = leaders.find((l) => l.slug === slug);
      if (leader) show(leader, document.getElementById(`${slug}-open`));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [leaders]);

  const close = () => dialog.current?.close();

  return (
    <>
      <ul className="ld-grid">
        {leaders.map((leader, n) => (
          <li key={leader.slug} id={leader.slug} className="ld-tile" data-sv-reveal style={{ "--i": n % 3 } as CSSProperties}>
            <div className="ld-tile__photo">
              {leader.photo ? (
                <Image src={leader.photo} alt={`Portrait of ${leader.name}`} width={900} height={756} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw" />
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
                onClick={(e) => show(leader, e.currentTarget)}
                aria-haspopup="dialog"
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

      <dialog
        ref={dialog}
        className="ld-dialog"
        aria-labelledby="ld-dialog-name"
        onClose={() => {
          setOpen(null);
          if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
          opener.current?.focus();
        }}
        onClick={(e) => {
          // a click on the backdrop (the dialog element itself, outside the panel) closes it
          if (e.target === e.currentTarget) close();
        }}
      >
        {open ? (
          <div className="ld-dialog__panel">
            <button type="button" className="ld-dialog__close" onClick={close} aria-label="Close profile">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
            <div className="ld-dialog__photo">
              {open.photo ? <Image src={open.photo} alt="" width={900} height={756} sizes="(min-width: 900px) 20rem, 80vw" /> : null}
            </div>
            <div className="ld-dialog__text">
              <h2 id="ld-dialog-name" className="ld-dialog__name">
                {open.name}
              </h2>
              <p className="ld-dialog__role">{open.title}</p>
              <div className="ld-dialog__bio">
                {open.bio.split(/\n\s*\n/).map((para, k) => (
                  <p key={k}>{para}</p>
                ))}
              </div>
              {open.linkedin ? (
                <a href={open.linkedin} className="ld-dialog__in" target="_blank" rel="noopener noreferrer">
                  <LinkedInMark className="h-4 w-4" />
                  LinkedIn
                  <span className="sr-only"> profile of {open.name} (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
