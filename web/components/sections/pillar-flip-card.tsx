"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export type PillarLink = { label: string; href: string };

/**
 * One "Who we are" pillar as a card that turns over to show the services inside it (owner's
 * pick, 1 December 2026, option C of the section review).
 *
 * A pointer turns it by resting on it; touch and keyboard use the "See the services" button, and
 * the back has its own button to turn it again. Only the face showing can be reached by keyboard
 * or read by assistive technology. Under reduced motion it swaps sides without turning.
 */
export function PillarFlipCard({
  icon,
  name,
  body,
  links,
  all,
}: {
  icon: ReactNode;
  name: string;
  body: string;
  links: PillarLink[];
  all: PillarLink;
}) {
  const [flipped, setFlipped] = useState(false);
  const backFirst = useRef<HTMLAnchorElement>(null);
  const frontButton = useRef<HTMLButtonElement>(null);
  const finePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div
      className="pillar-flip h-full"
      data-flipped={flipped ? "" : undefined}
      onMouseEnter={() => finePointer() && setFlipped(true)}
      onMouseLeave={() => finePointer() && setFlipped(false)}
    >
      <div className="pillar-flip__card">
        <div
          aria-hidden={flipped || undefined}
          inert={flipped}
          className="pillar-flip__face flex flex-col gap-5 rounded-feature border border-border-subtle/70 bg-surface p-8 shadow-glass md:p-10"
        >
          <span className="icon-tile h-12 w-12 rounded-surface">{icon}</span>
          <h3 className="text-h3 font-medium text-foreground">{name}</h3>
          <p className="text-[0.95rem] leading-relaxed text-foreground-muted">{body}</p>
          <button
            ref={frontButton}
            type="button"
            onClick={() => {
              setFlipped(true);
              setTimeout(() => backFirst.current?.focus(), 60);
            }}
            className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-action"
          >
            <RotateCcw aria-hidden size={15} /> See the services
          </button>
        </div>

        <div
          aria-hidden={!flipped || undefined}
          inert={!flipped}
          className="pillar-flip__face pillar-flip__back flex flex-col rounded-feature bg-brand p-8 text-on-brand md:p-10"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="label-caps text-gold-soft">{name}</p>
            <button
              type="button"
              aria-label={`Back to ${name}`}
              onClick={() => {
                setFlipped(false);
                setTimeout(() => frontButton.current?.focus(), 60);
              }}
              className="grid h-9 w-9 place-items-center rounded-full border border-on-brand/20 text-on-brand/80 hover:text-gold-soft"
            >
              <RotateCcw aria-hidden size={15} />
            </button>
          </div>
          <ul className="mt-4">
            {links.map((link, i) => (
              <li key={link.href}>
                <Link
                  ref={i === 0 ? backFirst : undefined}
                  href={link.href}
                  className="group/link flex min-h-11 items-center justify-between gap-3 border-b border-on-brand/10 text-[0.95rem] text-on-brand/90 transition-[color,padding] duration-300 hover:pl-1.5 hover:text-gold-soft"
                >
                  {link.label}
                  <ArrowRight aria-hidden size={15} className="shrink-0 text-gold-soft" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={all.href}
            className={cn(
              "mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-sm font-semibold text-gold-soft hover:underline",
            )}
          >
            {all.label} <ArrowRight aria-hidden size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
