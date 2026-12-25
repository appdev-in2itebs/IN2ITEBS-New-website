"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The insights row's hover (owner, 25 Dec 2026). One tile is "on"; the ones before it and after it
 * are marked too, and home-v1.css turns those marks into one shared movement: transform only, so
 * nothing is laid out again and a heading never re-wraps while its tile grows.
 *
 * In script rather than :hover for three reasons. The row keeps its shape while the pointer crosses
 * the gap between two tiles. It answers a pointer that moves, not tiles that arrive under a resting
 * pointer as the page scrolls. And a tile reached with the keyboard grows the same way.
 *
 * No React state: the marks go straight onto the elements.
 */
export function InsightsDock({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const items = [...ul.children] as HTMLElement[];
    let on = -1;
    let lastX = -1;
    let lastY = -1;

    const set = (next: number) => {
      if (next === on) return;
      on = next;
      items.forEach((li, i) => {
        if (on < 0) delete li.dataset.dock;
        else li.dataset.dock = i === on ? "on" : i < on ? "before" : "after";
      });
    };
    const indexOf = (target: EventTarget | null) =>
      target instanceof Element ? items.findIndex((li) => li.contains(target)) : -1;

    // Listened to on the window, so the pointer's last place is known before the row reaches it: the
    // browser also reports a "move" when the page scrolls a tile under a pointer that is standing still.
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const still = e.screenX === lastX && e.screenY === lastY;
      lastX = e.screenX;
      lastY = e.screenY;
      if (still) return;
      const i = indexOf(e.target);
      if (i >= 0) set(i); // between two tiles: keep the one that was on
    };
    const onLeave = () => set(-1);
    const onFocus = (e: FocusEvent) => {
      if (e.target instanceof Element && e.target.matches(":focus-visible")) set(indexOf(e.target));
    };
    const onBlur = (e: FocusEvent) => {
      if (indexOf(e.relatedTarget) < 0) set(-1);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    ul.addEventListener("pointerleave", onLeave);
    ul.addEventListener("focusin", onFocus);
    ul.addEventListener("focusout", onBlur);
    return () => {
      set(-1);
      window.removeEventListener("pointermove", onMove);
      ul.removeEventListener("pointerleave", onLeave);
      ul.removeEventListener("focusin", onFocus);
      ul.removeEventListener("focusout", onBlur);
    };
  }, []);

  return (
    <ul ref={list} className="v1-hi__list">
      {children}
    </ul>
  );
}
