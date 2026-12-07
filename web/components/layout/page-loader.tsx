"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/** Fired on `window` when the splash starts to fade, so entrance animations can begin with it. */
export const SPLASH_DONE = "in2it:splash-done";

/** When the splash starts to clear, in milliseconds after the page began loading. Matches globals.css. */
const SPLASH_HOLD = 450;
/** When it has fully gone: the hold plus the 300ms fade in `.page-splash`. */
const SPLASH_GONE = 750;

/**
 * The logo splash on a first visit — short, and timed by CSS, never by JavaScript.
 *
 * It used to clear 700ms after React hydrated, plus a 500ms fade. Hydration on the demo server took
 * up to six seconds, so the splash covered pages for 1.9 to 6.8 seconds while their content had been
 * ready for most of that time (measured 1 December 2026). Now `.page-splash` fades itself out at
 * 450ms from the first paint and is gone by 750ms, whether or not any script has run, and it never
 * takes a click. Under reduced motion it is not shown at all.
 *
 * The script's only jobs are announcing the moment the splash clears, so the hero's entrance plays
 * as it goes (immediately, if hydration came later than that), and removing the element afterwards.
 */
export function PageLoader() {
  const [present, setPresent] = useState(true);

  useEffect(() => {
    const announce = () => {
      document.documentElement.dataset.splash = "done";
      window.dispatchEvent(new Event(SPLASH_DONE));
    };
    const elapsed = performance.now();
    const announceTimer = setTimeout(announce, Math.max(0, SPLASH_HOLD - elapsed));
    const removeTimer = setTimeout(() => setPresent(false), Math.max(0, SPLASH_GONE - elapsed));
    return () => {
      clearTimeout(announceTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!present) return null;

  return (
    <div
      aria-hidden
      className="page-splash pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-canvas"
    >
      <Image
        src="/brand/in2it-ebs-navy.svg"
        alt=""
        width={280}
        height={68}
        priority
        className="page-splash-logo h-12 w-auto md:h-14"
      />
    </div>
  );
}
