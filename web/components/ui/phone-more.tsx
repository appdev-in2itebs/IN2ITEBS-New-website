"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** How many items show on a phone before the button. Matches `.phone-more` in globals.css. */
const LIMIT = 4;

/**
 * On a phone, show the first four items of a long list and a "Show all" button; from the tablet
 * breakpoint up, show everything as before (review of 1 December 2026: Client work ran to almost
 * nineteen screens on a phone, eleven of them one card grid).
 *
 * `children` must be a single list element (a grid or a `<ul>`) whose direct children are the
 * items. Every item stays in the page for search engines and assistive technology: the extra ones
 * are only hidden on narrow screens until the button is pressed.
 */
export function PhoneMore({ children, count, noun }: { children: ReactNode; count: number; noun: string }) {
  const [open, setOpen] = useState(false);
  const hidden = count - LIMIT;
  return (
    <div className="phone-more" data-collapsed={!open && hidden > 0 ? "" : undefined}>
      {children}
      {!open && hidden > 0 ? (
        <div className="mt-6 flex justify-center md:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-strong/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
          >
            Show all {count} {noun} <ChevronDown aria-hidden size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
