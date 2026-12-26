"use client";

import Link from "next/link";
import { useState } from "react";
import type { StoryRowItem } from "@/components/our-work/story-rows";

/**
 * Client stories as a list of names. From 1024px the names stand large on the left and what we did
 * for the one under the pointer (or in keyboard focus) is held beside them; the first is open to
 * begin with. Below that every name carries its own line. Each line is in the markup once per
 * layout, and the side panel is hidden from assistive tech because each link already says it.
 */
export function ClientNames({ items }: { items: StoryRowItem[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="rg-clients">
      <ul className="rg-clients__list">
        {items.map((item, i) => (
          <li key={item.key} data-sv-reveal>
            <Link
              href={item.href!}
              className="rg-client"
              data-on={i === on || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
              onFocus={() => setOn(i)}
            >
              <span className="rg-client__name">{item.client}</span>
              <span className="rg-client__line">{item.line}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="rg-clients__panel" aria-hidden>
        {items.map((item, i) => (
          <div key={item.key} data-on={i === on || undefined}>
            <p className="rg-clients__line">{item.line}</p>
            <ul>
              {item.meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
