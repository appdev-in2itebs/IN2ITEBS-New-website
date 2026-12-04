"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Compass,
  HeartHandshake,
  PartyPopper,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/motion/words";

/**
 * Our Culture, "Reasons of Success" and "Join our team" (3 Dec 2026), with the same words as
 * before. Reasons are three connected pillars; the Join cards keep the rail's layout with an icon
 * each, a light that follows the pointer, a slight tilt, and a navy fill from the bottom on hover.
 * Under reduced motion everything is simply in place.
 */

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ shared pointer effects */

function usePointer(reduce: boolean) {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const rx = useSpring(0, { stiffness: 150, damping: 18 });
  const ry = useSpring(0, { stiffness: 150, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, var(--cs-glow), transparent 65%)`;
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    x.set(px);
    y.set(py);
    if (!reduce) {
      rx.set(((py - 50) / 50) * -2.5);
      ry.set(((px - 50) / 50) * 2.5);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };
  return { glow, rx, ry, onMove, onLeave };
}

const reasonIcons: LucideIcon[] = [HeartHandshake, BookOpenCheck, Users];

/* ------------------------------------------------------------------ Reasons of Success */

/**
 * Three connected pillars (chosen 3 Dec 2026): navy icons joined by a line that draws itself as the
 * section arrives, with a dot travelling along it; the cards rise in one after another, and on
 * hover a light runs round the card border and the rule under the title grows.
 */

export function CultureReasons({ items }: { items: { title: string; body: string }[] }) {
  const reduce = !!useReducedMotion();
  return (
    <div className="relative">
      {/* The line that joins the three icons, drawn as the section arrives. */}
      <div aria-hidden className="absolute left-[16.66%] right-[16.66%] top-8 hidden h-px md:block">
        <span className="absolute inset-0 bg-border-subtle" />
        <motion.span
          className="absolute inset-0 origin-left bg-gold"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease, delay: 0.3 }}
        />
        {!reduce ? (
          <motion.span
            className="absolute -top-[3px] size-[7px] rounded-full bg-gold shadow-[0_0_12px_oklch(var(--color-gold)/0.8)]"
            animate={{ left: ["0%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
          />
        ) : null}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => {
          const Icon = reasonIcons[i % reasonIcons.length];
          return (
            <motion.div
              key={item.title}
              className="flex flex-col items-center text-center"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.25 }}
            >
              <span className="relative z-10 grid size-16 place-items-center rounded-full bg-brand text-gold-on-brand shadow-glass ring-8 ring-canvas">
                <Icon aria-hidden className="size-7" strokeWidth={1.5} />
              </span>
              <div className="group relative mt-6 w-full flex-1 overflow-hidden rounded-feature p-[1.5px]">
                {/* A light that runs round the border on hover. */}
                <span aria-hidden className="absolute inset-0 rounded-feature bg-border-subtle" />
                <motion.span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 size-[200%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, oklch(var(--color-gold)) 60deg, transparent 120deg)",
                  }}
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
                <div className="relative flex h-full flex-col items-center rounded-[calc(var(--radius-feature)-1.5px)] bg-surface px-7 pb-9 pt-8 transition-transform duration-500 group-hover:-translate-y-0.5">
                  <span className="label-caps tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-[1.55rem] font-medium leading-tight text-foreground">
                    {item.title}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-4 block h-[2px] w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-24"
                  />
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-foreground-muted">{item.body}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Join our team */

const railIcons: Record<string, LucideIcon> = {
  "/careers/events-celebrations/": PartyPopper,
  "/careers/current-openings/": BriefcaseBusiness,
  "/careers/": Compass,
};

export function CultureRail({
  id = "related",
  eyebrow,
  heading,
  items,
}: {
  id?: string;
  eyebrow: string;
  heading: string;
  items: { label: string; href: string }[];
}) {
  const reduce = !!useReducedMotion();
  return (
    <section id={id} className="relative bg-canvas py-20 md:py-24">
      <Container>
        <motion.div
          className="mb-10"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="label-caps text-gold">{eyebrow}</span>
          <h2 className="mt-4 text-h2 font-medium">
            <Words variant="bloom">{heading}</Words>
          </h2>
        </motion.div>
        <motion.ul
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}
        >
          {items.map((item, i) => (
            <motion.li
              key={item.href}
              className="[perspective:1000px]"
              variants={{
                hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 30, rotateX: 8 },
                show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease } },
              }}
            >
              <RailCard
                index={i}
                label={item.label}
                href={item.href}
                Icon={railIcons[item.href] ?? Compass}
                reduce={reduce}
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

function RailCard({
  index,
  label,
  href,
  Icon,
  reduce,
}: {
  index: number;
  label: string;
  href: string;
  Icon: LucideIcon;
  reduce: boolean;
}) {
  const { glow, rx, ry, onMove, onLeave } = usePointer(reduce);
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry }} className="h-full">
      <Link
        href={href}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="group relative flex h-full min-h-44 flex-col justify-between overflow-hidden rounded-feature border border-border-subtle/70 bg-surface p-7 outline-none transition-[box-shadow,border-color,transform] duration-500 [--cs-glow:oklch(var(--color-gold-on-brand)/0.22)] hover:-translate-y-1.5 hover:border-transparent hover:shadow-glass-hover focus-visible:ring-4 focus-visible:ring-gold/40"
      >
        {/* Navy fills the card from the bottom on hover. */}
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
        />
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />
        <Row>
          <span className="grid size-12 place-items-center rounded-full bg-surface-subtle text-gold ring-1 ring-gold/25 transition-colors duration-500 group-hover:bg-on-brand/10 group-hover:text-gold-on-brand group-hover:ring-gold-on-brand/40">
            <Icon
              aria-hidden
              className="size-5 transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1.6}
            />
          </span>
          <span className="text-xs font-semibold tabular-nums tracking-[0.2em] text-foreground-muted transition-colors duration-500 group-hover:text-gold-on-brand">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Row>
        <span className="relative mt-8 block">
          <span className="block font-display text-[1.45rem] font-medium leading-snug text-foreground transition-colors duration-500 group-hover:text-on-brand">
            {label}
          </span>
          <span className="mt-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-action transition-colors duration-500 group-hover:text-gold-on-brand">
              Open
            </span>
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-full border border-border-subtle text-action transition-all duration-500 group-hover:translate-x-0.5 group-hover:border-transparent group-hover:bg-on-brand group-hover:text-brand"
            >
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" />
            </span>
          </span>
        </span>
      </Link>
    </motion.div>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <span className="relative flex items-center justify-between">{children}</span>;
}
