"use client";

/**
 * The /contact/ form and office sections (approved 3 Dec 2026, from the /contact-demo/ rounds).
 *
 * Each office card opens on a watercolour of a landmark in that office's city, tinted to the
 * office's real local time: a warm wash at dawn and dusk, a darkened sky with stars at night.
 * The card tilts toward the cursor, a light follows it, and a border runs round on hover. The
 * email can be copied in one tap, and Directions opens Google Maps at the office address.
 *
 * Styles (.cd-*, .oc-*) are in app/globals.css. Landmark pictures are in ./office-landmarks.ts.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Moon, Phone, Sun } from "lucide-react";
import { DemoForm } from "@/components/forms/demo-form";
import { officeLandmarks } from "@/components/sections/office-landmarks";
import type { Office } from "@/content/types";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/** The headquarters office (content/site.ts `headquarters`: Bengaluru). */
const HQ_SLUG = "bangalore";

const zones: Record<string, { tz: string; label: string }> = {
  India: { tz: "Asia/Kolkata", label: "IST" },
  UAE: { tz: "Asia/Dubai", label: "GST" },
  Singapore: { tz: "Asia/Singapore", label: "SGT" },
  Kenya: { tz: "Africa/Nairobi", label: "EAT" },
  "South Africa": { tz: "Africa/Johannesburg", label: "SAST" },
};

/** The current time, set after mount (so the server and first paint agree) and every 30 s. */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function LocalTime({ country, now, dark }: { country: string; now: Date | null; dark?: boolean }) {
  const z = zones[country];
  if (!z) return null;
  const time = now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z.tz }) : "--:--";
  const hour = now ? Number(now.toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: z.tz })) : 12;
  const Icon = hour >= 6 && hour < 18 ? Sun : Moon;
  return (
    <span
      title={`Local time in ${country}`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold tabular-nums",
        dark
          ? "border-on-brand/15 bg-on-brand/10 text-on-brand/85"
          : "border-border-subtle/70 bg-surface text-foreground-muted",
      )}
    >
      <Icon aria-hidden size={13} className={dark ? "text-gold-on-brand" : "text-action"} />
      {time} {z.label}
    </span>
  );
}

/** Splits "Delhi NCR — Noida" into a title and a locality line. */
function splitName(name: string) {
  const [title, place] = name.split(/\s+[—–-]\s+/);
  return { title, place };
}

/** Local hour as a fraction (13.5 = half past one in the afternoon). */
function localHour(now: Date | null, tz?: string) {
  if (!now || !tz) return 12;
  const [h, m] = now
    .toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz })
    .split(":")
    .map(Number);
  return h + m / 60;
}

const skies = {
  night: {
    bg: "#0E1830",
    tint: "linear-gradient(180deg,rgba(10,20,48,.78) 0%,rgba(14,24,48,.35) 70%,rgba(14,24,48,.25) 100%)",
  },
  dawn: {
    bg: "#F6EADA",
    tint: "linear-gradient(180deg,rgba(243,190,160,.38) 0%,rgba(246,234,218,.08) 70%,transparent 100%)",
  },
  day: { bg: "#EDF3F9", tint: "transparent" },
  dusk: {
    bg: "#F0D5C0",
    tint: "linear-gradient(180deg,rgba(214,140,120,.42) 0%,rgba(240,213,192,.12) 70%,transparent 100%)",
  },
};
const STARS = [
  [12, 18],
  [24, 42],
  [38, 14],
  [56, 30],
  [70, 12],
  [84, 38],
  [92, 20],
  [48, 52],
  [6, 56],
  [64, 46],
];

/** The card's picture: the landmark, tinted to the office's local time of day. */
function Scene({ office, now, badge }: { office: Office; now: Date | null; badge: string }) {
  const reduce = useReducedMotion();
  const lm = officeLandmarks[office.slug];
  const h = localHour(now, zones[office.country]?.tz);
  const phase = h < 5.5 || h >= 19.5 ? "night" : h < 7.5 ? "dawn" : h < 17.5 ? "day" : "dusk";
  const sky = skies[phase];
  const night = phase === "night";
  return (
    <div className="oc-scene relative h-48 overflow-hidden sm:h-40" style={{ background: sky.bg }}>
      {lm && (
        <div className="oc-art absolute inset-0">
          {/* Decoration: the office is named in the card's heading. */}
          <motion.img
            src={lm.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-[50%_35%]"
            style={{ filter: night ? "brightness(.55) saturate(.7) hue-rotate(-8deg)" : undefined }}
            initial={reduce ? false : { opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
        </div>
      )}
      <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: sky.tint }} />
      {night && (
        <>
          {STARS.map(([x, y], i) => (
            <span
              key={i}
              aria-hidden
              className="oc-star absolute size-[3px] rounded-full bg-on-brand"
              style={{ left: `${x}%`, top: `${y * 0.6}%`, animationDelay: `${(i % 5) * 0.6}s` }}
            />
          ))}
          <span aria-hidden className="oc-moon absolute left-[10%] top-[30%] size-5 rounded-full" />
        </>
      )}

      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
        <span
          className={cn(
            "label-caps rounded-full px-2.5 py-1 text-[0.62rem] backdrop-blur-sm",
            night ? "bg-on-brand/10 text-gold-on-brand" : "bg-surface/75 text-action",
          )}
        >
          {badge}
        </span>
        <LocalTime country={office.country} now={now} dark={night} />
      </div>
    </div>
  );
}

function OfficeCard({ office, now, badge, index }: { office: Office; now: Date | null; badge: string; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const [copied, setCopied] = useState(false);
  const { title, place } = splitName(office.name);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address ?? "")}`;

  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (!reduce) {
      ry.set((px - 0.5) * 7);
      rx.set((0.5 - py) * 7);
    }
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(office.email ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked; the mail link still works */
    }
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 34, rotateX: 10, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={ref}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="oc group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-border-subtle/70 bg-surface text-foreground shadow-glass transition-shadow duration-500 hover:shadow-glass-hover"
      >
        <span
          aria-hidden
          className="oc-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden
          className="oc-ring pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <Scene office={office} now={now} badge={badge} />
        <div className="relative flex flex-1 flex-col gap-5 p-6 pt-5">
          <div className="min-w-0">
            <h3 className="font-display text-[1.55rem] leading-[1.1]">
              {title}
              {place && <span className="ml-2 font-sans text-sm font-medium text-foreground-muted">{place}</span>}
            </h3>
            <p className="mt-1 text-[0.74rem] font-semibold leading-snug text-foreground-muted">{office.legalEntity}</p>
          </div>

          {office.address && (
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm leading-relaxed text-foreground-muted underline-offset-4 transition-colors hover:text-action hover:underline"
            >
              {office.address}
            </a>
          )}

          <div className="mt-auto flex flex-col gap-3">
            {office.email && (
              <div className="relative flex items-center justify-between rounded-2xl border border-border-subtle/70 bg-surface-subtle/50 pl-3.5">
                <a
                  href={`mailto:${office.email}`}
                  className="inline-flex min-h-11 min-w-0 items-center gap-2 truncate text-sm font-medium text-action hover:underline"
                >
                  <Mail aria-hidden size={15} className="shrink-0" />
                  <span className="truncate">{office.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={`Copy ${office.email}`}
                  className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-foreground-muted transition-colors hover:bg-surface hover:text-action"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "done" : "copy"}
                      initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {copied ? <Check size={16} className="text-feedback-success" /> : <Copy size={15} />}
                    </motion.span>
                  </AnimatePresence>
                </button>
                <AnimatePresence>
                  {copied && (
                    <motion.span
                      role="status"
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute -top-9 right-0 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-on-brand shadow-glass"
                    >
                      Email copied
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className={cn("grid gap-2", office.phone ? "grid-cols-2" : "grid-cols-1")}>
              {office.address && (
                <a
                  href={maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Directions to the ${office.name} office`}
                  className="oc-btn inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand text-sm font-semibold text-on-brand transition-colors hover:bg-action"
                >
                  Directions
                  <ArrowUpRight aria-hidden size={15} className="oc-arrow transition-transform duration-300" />
                </a>
              )}
              {office.phone && (
                <a
                  href={`tel:${office.phone.replace(/\s/g, "")}`}
                  aria-label={`Call the ${office.name} office`}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border-strong/50 text-sm font-semibold text-foreground transition-colors hover:border-action hover:text-action"
                >
                  <Phone aria-hidden size={14} /> Call
                </a>
              )}
            </div>
            {office.phone && (
              <p className="-mt-1 text-center text-xs tabular-nums text-foreground-muted">{office.phone}</p>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
    </span>
  );
}

function Rise({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE, delay: i * 0.09 }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ eyebrow, children, lead }: { eyebrow: string; children: ReactNode; lead?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="label-caps flex items-center gap-3 text-action">
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-action to-gold-soft" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[2.1rem] leading-[1.12] text-foreground md:text-[2.5rem]">{children}</h2>
      {lead && <p className="max-w-lg text-base leading-relaxed text-foreground-muted">{lead}</p>}
    </div>
  );
}

const Acc = ({ children }: { children: ReactNode }) => <em className="cd-accent">{children}</em>;

/** The enquiry form beside the India offices. */
export function ContactFormAndIndiaOffices({ offices }: { offices: Office[] }) {
  const now = useNow();
  const india = offices.filter((o) => o.kind.includes("india-office"));
  const centres = offices.filter((o) => o.kind.includes("delivery-centre")).length;
  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div className="flex flex-col gap-8">
        <Rise>
          <Heading
            eyebrow="Start your transformation"
            lead="Tell us about your priorities and the region you operate in, and we will connect you with the relevant practice."
          >
            A focused conversation, <Acc>not</Acc> a sales pitch.
          </Heading>
        </Rise>
        <Rise i={1}>
          <div className="cd-form rounded-[1.6rem] p-px">
            <div className="rounded-[calc(1.6rem-1px)] bg-surface p-7 shadow-glass md:p-9">
              <DemoForm />
            </div>
          </div>
        </Rise>
      </div>

      <div className="flex flex-col gap-8">
        <Rise>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading eyebrow="India offices">
              Where our delivery <Acc>begins</Acc>.
            </Heading>
            {centres > 0 && (
              <p className="flex items-baseline gap-2 pb-2 text-sm text-foreground-muted">
                <span className="font-display text-4xl text-foreground">
                  <CountUp to={centres} />
                </span>
                delivery centres
              </p>
            )}
          </div>
        </Rise>
        <div className="grid gap-5 sm:grid-cols-2">
          {india.map((o, i) => (
            <OfficeCard
              key={o.slug}
              office={o}
              now={now}
              index={i}
              badge={
                o.slug === HQ_SLUG ? "Headquarters" : o.kind.includes("delivery-centre") ? "Delivery centre" : "Office"
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** The registered entities outside India. */
export function GlobalEntities({ offices }: { offices: Office[] }) {
  const now = useNow();
  const global = offices.filter((o) => o.kind.includes("global-entity") || !o.kind.includes("india-office"));
  return (
    <div className="flex flex-col gap-12">
      <Rise>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading eyebrow="Global entities">
            A presence that follows your <Acc>operations</Acc>.
          </Heading>
          <p className="max-w-sm text-base leading-relaxed text-foreground-muted lg:pb-2">
            Registered companies in the Middle East, Africa and South-East Asia, with delivery from our centres in
            India.
          </p>
        </div>
      </Rise>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {global.map((o, i) => (
          <OfficeCard key={o.slug} office={o} now={now} index={i} badge={o.country} />
        ))}
      </div>
    </div>
  );
}
