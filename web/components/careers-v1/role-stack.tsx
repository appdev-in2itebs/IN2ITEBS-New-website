"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { posted, type Role } from "./types";

const SHOWN = 4; // cards visible in the stack at once
const HOLD_MS = 3600; // how long each role stays in front

/**
 * The Careers hero visual: the roles open today, live from Keka, as a stack of cards. Every few
 * seconds the front card lifts away and joins the back, so the hero turns through what is
 * actually open rather than a picture of people.
 *
 * Decorative: the same roles are listed as real links just below the hero, so the stack is
 * hidden from assistive technology and its cards are out of the tab order (a pointer can still
 * open one). It pauses on hover, when it is scrolled away and when the tab is hidden; under
 * reduced motion it stands still.
 */
export function RoleStack({ roles, total }: { roles: Role[]; total: number }) {
  const [head, setHead] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const headRef = useRef(0);
  const n = roles.length;

  useEffect(() => {
    const el = box.current;
    if (!el || n < 2) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let visible = true;
    let settle: ReturnType<typeof setTimeout> | undefined;
    const step = () => {
      if (paused.current || !visible || document.hidden) return;
      const h = headRef.current;
      headRef.current = (h + 1) % n;
      setLeaving(h);
      setHead(headRef.current);
      clearTimeout(settle);
      settle = setTimeout(() => setLeaving(null), 700);
    };
    const tick = setInterval(step, HOLD_MS);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);
    return () => {
      clearInterval(tick);
      clearTimeout(settle);
      io.disconnect();
    };
  }, [n]);

  if (!n) {
    return (
      <div className="cr-stack cr-stack--empty" aria-hidden>
        <div className="cr-card" data-depth="0" style={{ "--depth": 0 } as CSSProperties}>
          <p className="cr-card__title">Open roles are listed here as they become available.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={box}
      className="cr-stack"
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <p className="cr-stack__status">
        <span className="cr-pulse" aria-hidden />
        {total} {total === 1 ? "role" : "roles"} open now
      </p>
      <div className="cr-stack__deck">
        {roles.map((role, i) => {
          const depth = (i - head + n) % n;
          const isLeaving = leaving === i;
          const style = {
            "--depth": Math.min(depth, SHOWN),
            zIndex: isLeaving ? n + 1 : n - depth,
          } as CSSProperties;
          return (
            <a
              key={role.id}
              href={role.href}
              tabIndex={-1}
              target={role.external ? "_blank" : undefined}
              rel={role.external ? "noopener noreferrer" : undefined}
              className="cr-card"
              data-depth={depth >= SHOWN ? "hidden" : depth}
              data-leaving={isLeaving ? "" : undefined}
              style={style}
            >
              <span className="cr-card__dept">{role.department || "Open role"}</span>
              <span className="cr-card__title">{role.title}</span>
              <span className="cr-card__meta">{[role.location, role.experience].filter(Boolean).join(" · ")}</span>
              <span className="cr-card__foot">
                <span>{posted(role.days)}</span>
                <span className="cr-card__go">
                  Apply
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
