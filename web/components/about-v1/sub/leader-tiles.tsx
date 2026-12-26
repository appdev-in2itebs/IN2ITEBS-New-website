"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { LinkedInMark } from "@/components/ui/linkedin-mark";
import type { Leader } from "@/content/types";

/**
 * The leadership cards (owner, 19 December 2026: "a tile like layout"; 26 December: "grow when
 * hover", and on a click the card "grows and takes up the space and shows the details" in place of
 * the pop-up it used to open).
 *
 * - Hover (a fine pointer, or the keyboard): the card under the pointer grows and the others in its
 *   row give up exactly the width it takes, so the row's two edges stay put. The same movement as
 *   the homepage's insight tiles (home-v1/insights-dock.tsx), worked out per visual row because these
 *   cards wrap. Transform only, so nothing is laid out again while the pointer moves.
 * - Click: the card becomes the open profile. It takes the grid's full width at the head of the
 *   grid, the portrait on the left and the full bio beside it, and the other leaders step down into
 *   a row of small cards in the same order, each of which opens its own profile. On a phone the card
 *   opens where it is. The change is one view transition: every card and portrait moves from where
 *   it was to where it lands, and the open card's words are revealed as its frame grows. It
 *   closes the same way, a little faster. Escape or the close button closes it; focus goes to the
 *   close button and back to the card's "Read profile" afterwards.
 * - Reduced motion, or a browser without view transitions: the same states, switched at once.
 *
 * Every bio is in the page's HTML (hidden until opened), so search engines and visitors without
 * script still have it. Each card keeps the leader's slug as its id, because the assistant links to
 * /about/our-leadership/#slug: arriving on such a link opens that profile, and opening one puts its
 * #slug in the address so it can be shared.
 */
const firstSentence = (bio: string) => {
  const m = bio.match(/^.+?[.!?](\s|$)/);
  return (m ? m[0] : bio).trim();
};

const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

/** The transition's own rules, written for the names on this page and the card that moves most. */
function transitionCss(count: number, focus: number, opening: boolean) {
  const d = opening ? 560 : 460;
  const all = (part: string) =>
    Array.from({ length: count }, (_, i) => `::view-transition-group(ld-${part}-${i})`).join(",");
  const pair = (kind: "old" | "new") =>
    Array.from({ length: count }, (_, i) => `::view-transition-${kind}(ld-card-${i})`).join(",");
  return `
${all("card")},${all("photo")}{animation-duration:${d}ms;animation-timing-function:${EASE}}
${all("card")}{overflow:clip;background:#fff;box-shadow:0 1px 2px rgb(18 30 59/.05),0 18px 36px -18px rgb(18 30 59/.16)}
${pair("old")},${pair("new")}{inline-size:100%;block-size:100%;object-fit:none;object-position:50% 0}
${pair("old")}{animation:${Math.round(d * 0.3)}ms ease both ld-vt-out}
${pair("new")}{animation:${Math.round(d * 0.45)}ms ease ${Math.round(d * 0.16)}ms both ld-vt-in}
::view-transition-new(ld-card-${focus}){object-position:0 0}
::view-transition-group(ld-card-${focus}){z-index:2}
::view-transition-group(ld-photo-${focus}){z-index:3}
::view-transition-group(root){animation-duration:200ms}
@keyframes ld-vt-out{to{opacity:0}}
@keyframes ld-vt-in{from{opacity:0}}`;
}

export function LeaderTiles({ leaders }: { leaders: Leader[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const clearDock = useRef<() => void>(() => {});

  const after = useCallback((next: string | null, prev: string | null) => {
    if (next) {
      if (window.location.hash !== `#${next}`) history.replaceState(history.state, "", `#${next}`);
      const card = document.getElementById(next);
      card?.querySelector<HTMLElement>(".ld-tile__close")?.focus({ preventScroll: true });
      // the open card's head in view, under the site's floating header
      const top = card?.getBoundingClientRect().top ?? 0;
      if (top < 96 || top > window.innerHeight * 0.55) {
        window.scrollTo({ top: window.scrollY + top - 112, behavior: "instant" });
      }
    } else if (prev) {
      if (window.location.hash === `#${prev}`) {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      }
      document.getElementById(`${prev}-open`)?.focus({ preventScroll: true });
      const top = document.getElementById(prev)?.getBoundingClientRect().top ?? 0;
      if (top < 96) window.scrollTo({ top: window.scrollY + top - 112, behavior: "instant" });
    }
  }, []);

  const go = useCallback(
    (next: string | null) => {
      const prev = openSlug;
      if (next === prev) return;
      const update = () => {
        clearDock.current();
        flushSync(() => setOpenSlug(next));
        after(next, prev);
      };
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (still || typeof document.startViewTransition !== "function") {
        update();
        return;
      }
      const focusSlug = next ?? prev;
      const style = document.createElement("style");
      style.textContent = transitionCss(
        leaders.length,
        Math.max(
          0,
          leaders.findIndex((l) => l.slug === focusSlug),
        ),
        Boolean(next),
      );
      document.head.append(style);
      const t = document.startViewTransition(update);
      t.finished.finally(() => style.remove());
    },
    [after, leaders, openSlug],
  );

  // #slug: open that profile on arrival (at once, then in view) and when the hash changes.
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (!leaders.some((l) => l.slug === slug)) return;
    setOpenSlug(slug);
    requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView({ block: "start" }));
  }, [leaders]);
  useEffect(() => {
    const onHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (leaders.some((l) => l.slug === slug)) go(slug);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [go, leaders]);

  // Escape closes the open profile.
  useEffect(() => {
    if (!openSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) go(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, openSlug]);

  // The hover: one card "on", the others in its visual row marked before or after it, and the row's
  // size and each card's place in it handed to the CSS. Off while a profile is open.
  useEffect(() => {
    const ul = list.current;
    if (!ul || openSlug) return;
    const items = [...ul.children] as HTMLElement[];
    let on = -1;
    let lastX = -1;
    let lastY = -1;

    const set = (next: number) => {
      if (next === on) return;
      on = next;
      const top = on < 0 ? NaN : items[on].offsetTop;
      const row = items.filter((li) => li.offsetTop === top);
      const at = on < 0 ? -1 : row.indexOf(items[on]);
      items.forEach((li) => {
        const k = row.indexOf(li);
        if (k < 0 || row.length < 2) {
          delete li.dataset.dock;
          return;
        }
        li.dataset.dock = k === at ? "on" : k < at ? "before" : "after";
        li.dataset.n = String(row.length);
        li.style.setProperty("--i", String(k));
        li.style.setProperty("--n", String(row.length));
      });
    };
    clearDock.current = () => set(-1);
    const indexOf = (target: EventTarget | null) =>
      target instanceof Element ? items.findIndex((li) => li.contains(target)) : -1;

    // On the window, so a card that scrolls under a pointer standing still does not grow by itself.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const still = e.screenX === lastX && e.screenY === lastY;
      lastX = e.screenX;
      lastY = e.screenY;
      if (still) return;
      const i = indexOf(e.target);
      if (i >= 0) set(i); // in the gap between two cards: keep the one that was on
    };
    const onLeave = () => set(-1);
    const onFocus = (e: FocusEvent) => {
      if (e.target instanceof Element && e.target.matches(":focus-visible")) set(indexOf(e.target));
    };
    const onBlur = (e: FocusEvent) => {
      if (indexOf(e.relatedTarget) < 0) set(-1);
    };
    const onResize = () => set(-1);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    ul.addEventListener("pointerleave", onLeave);
    ul.addEventListener("focusin", onFocus);
    ul.addEventListener("focusout", onBlur);
    return () => {
      set(-1);
      clearDock.current = () => {};
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      ul.removeEventListener("pointerleave", onLeave);
      ul.removeEventListener("focusin", onFocus);
      ul.removeEventListener("focusout", onBlur);
    };
  }, [openSlug]);

  return (
    <ul ref={list} className="ld-grid" data-open={openSlug ? "" : undefined}>
      {leaders.map((leader, n) => {
        const isOpen = openSlug === leader.slug;
        const state = openSlug ? (isOpen ? "open" : "chip") : "tile";
        const named = (part: string) => ({ viewTransitionName: `ld-${part}-${n}` }) as CSSProperties;
        return (
          <li key={leader.slug} id={leader.slug} className="ld-tile" data-state={state}>
            <article className="ld-card" style={named("card")} aria-labelledby={`${leader.slug}-name`}>
              <div className="ld-tile__photo" style={named("photo")}>
                {leader.photo ? (
                  <Image
                    src={leader.photo}
                    alt={`Portrait of ${leader.name}`}
                    width={900}
                    height={756}
                    sizes="(min-width: 640px) 20rem, 7rem"
                  />
                ) : (
                  <span className="ld-tile__mono" aria-hidden>
                    {leader.name.charAt(0)}
                  </span>
                )}
              </div>
              <div className="ld-tile__text">
                <h2 id={`${leader.slug}-name`} className="ld-tile__name">
                  {leader.name}
                </h2>
                <p className="ld-tile__role">{leader.title}</p>
                <p className="ld-tile__line">{leader.summary ?? firstSentence(leader.bio)}</p>
              </div>
              <div className="ld-tile__bio" id={`${leader.slug}-profile`} hidden={!isOpen}>
                {leader.bio.split(/\n\s*\n/).map((para, k) => (
                  <p key={k}>{para}</p>
                ))}
                {leader.linkedin ? (
                  <a href={leader.linkedin} className="ld-tile__link" target="_blank" rel="noopener noreferrer">
                    <LinkedInMark className="h-4 w-4" />
                    LinkedIn
                    <span className="sr-only"> profile of {leader.name} (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
              <div className="ld-tile__actions">
                <button
                  type="button"
                  id={`${leader.slug}-open`}
                  className="ld-tile__more"
                  onClick={() => go(leader.slug)}
                  aria-expanded={isOpen}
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
              {isOpen ? (
                <button
                  type="button"
                  className="ld-tile__close"
                  onClick={() => go(null)}
                  aria-label={`Close the profile of ${leader.name}`}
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
              ) : null}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
