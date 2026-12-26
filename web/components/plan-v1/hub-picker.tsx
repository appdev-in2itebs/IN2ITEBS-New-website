"use client";

import { useEffect, useRef, useState } from "react";
import { PLAN_REGION } from "@/components/plan-v1/brief-builder";
import { planHubs as copy } from "@/content/plan-v1";

export type Hub = {
  id: string;
  region: string;
  city: string;
  address: string;
  email: string;
  timeZone: string;
  lead: string;
  at: readonly [number, number];
  also: string[];
};

type Globe = { destroy: () => void; focus: (i: number) => void };
const MODULE_URL = "/assets/fx/in2it-globe.js";
const PALETTE = { bg: "#0D2149", ink: "#94B8D0", accent: "#A3CBE6" };

/**
 * Pick a hub: the homepage's dotted globe (public/assets/fx/in2it-globe.js), small and whole, turns
 * to the office chosen in the list and marks it in sand. Each row shows that office's local time,
 * read from the visitor's clock with the office's time zone. Times only: nothing says who is on shift.
 * The globe is made after first paint and only once the section is near the screen; without WebGL
 * the kit paints its CSS still, and under reduced motion it jumps between offices.
 */
export function HubPicker({ hubs }: { hubs: Hub[] }) {
  const [sel, setSel] = useState(0);
  const [now, setNow] = useState<Date | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const globe = useRef<Globe | null>(null);
  const selRef = useRef(0);
  const hub = hubs[sel];

  // the clock: a tick at the start of every minute
  useEffect(() => {
    setNow(new Date());
    let timer = 0;
    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    const start = async () => {
      try {
        const mod = await import(/* webpackIgnore: true */ MODULE_URL);
        if (cancelled) return;
        globe.current = mod.default.mount(el, {
          palette: PALETTE,
          seed: "in2it-contact",
          cities: hubs.map((h) => [h.at[0], h.at[1]]),
          mark: "#ECD6AA",
          params: {
            speed: 0,
            size: 0.84,
            spacing: 5,
            dot: 1.2,
            sea: 0.13,
            back: 0.07,
            arcs: 3.6,
            glow: 0,
            tilt: 14,
            calm: 0,
            bleed: 0,
            view: Math.round(hubs[0]?.at[0] ?? 60),
          },
        });
        globe.current?.focus(selRef.current);
        el.dataset.ready = "true";
      } catch {
        // no module or no canvas: the navy ground stands on its own
      }
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void start();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      globe.current?.destroy();
      globe.current = null;
    };
  }, [hubs]);

  useEffect(() => {
    selRef.current = sel;
    globe.current?.focus(sel);
  }, [sel]);

  const time = (tz: string) =>
    now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now) : "";
  const day = (tz: string) =>
    now ? new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: tz }).format(now) : "";
  const offset = (tz: string) => {
    if (!now) return "";
    const part = new Intl.DateTimeFormat("en-GB", { timeZone: tz, timeZoneName: "shortOffset" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName");
    return part?.value ?? "";
  };
  const also = (list: string[]) =>
    list.length ? `Also in ${list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0]}.` : "";

  return (
    <div className="pn-hubs">
      <div className="pn-hubs__globe">
        <div ref={host} className="pn-globe" aria-hidden />
      </div>
      <div className="pn-hubs__pick">
        <ul className="pn-hubs__list" aria-label={copy.heading}>
          {hubs.map((h, i) => (
            <li key={h.id}>
              <button
                type="button"
                className="pn-hub"
                aria-pressed={i === sel}
                aria-controls="pn-hub-detail"
                onClick={() => setSel(i)}
              >
                <span className="pn-hub__name">
                  {h.region}
                  <span className="pn-hub__city">{h.city}</span>
                </span>
                <span className="pn-hub__time" aria-label={now ? `${copy.localTime} ${time(h.timeZone)}` : undefined}>
                  {time(h.timeZone)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div id="pn-hub-detail" className="pn-hub-detail" aria-live="polite">
          <div key={hub.id} className="pn-hub-detail__in">
            <p className="pn-hub-detail__when">
              {copy.localTime} <span>{time(hub.timeZone)}</span> {day(hub.timeZone)} · {offset(hub.timeZone)}
            </p>
            <p className="pn-hub-detail__address">{hub.address}</p>
            {hub.also.length ? <p className="pn-hub-detail__also">{also(hub.also)}</p> : null}
            <div className="pn-hub-detail__actions">
              <button
                type="button"
                className="sv-btn sv-btn--primary"
                onClick={() => window.dispatchEvent(new CustomEvent(PLAN_REGION, { detail: hub.lead }))}
              >
                {copy.cta}
              </button>
              {hub.email ? (
                <a href={`mailto:${hub.email}`} className="pn-hub-detail__mail">
                  {hub.email}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
