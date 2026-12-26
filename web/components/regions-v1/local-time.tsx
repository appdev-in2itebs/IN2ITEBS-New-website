"use client";

import { useEffect, useState } from "react";

/** The time now in one place. Filled in by the browser, so a cached page never shows an old hour. */
export function LocalTime({ zone, locale = "en-GB" }: { zone: string; locale?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const clock = new Intl.DateTimeFormat(locale, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      numberingSystem: "latn",
    });
    const set = () => setNow(clock.format(new Date()));
    set();
    const id = window.setInterval(set, 10_000);
    return () => window.clearInterval(id);
  }, [zone, locale]);
  return <span className="rg-clock">{now ?? "\u2007\u2007:\u2007\u2007"}</span>;
}
