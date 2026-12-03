"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export type LegalSection = { id: string; label: string };

/** Distance from the top of the window at which a section counts as the one being read. */
const READ_LINE = 160;

function useActiveSection(sections: LegalSection[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top - READ_LINE <= 0) current = s.id;
      }
      // At the very bottom of the page the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const last = [...sections].reverse().find((s) => document.getElementById(s.id));
        if (last) current = last.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);
  return active;
}

/**
 * The contents list beside a legal page (privacy policy, disclaimer). On a wide screen it sits in
 * a sticky column and marks the section being read; on a phone it is a closed "On this page" list
 * above the text, so the policy itself comes first.
 */
export function LegalContents({ sections }: { sections: LegalSection[] }) {
  const active = useActiveSection(sections);
  const links = (
    <ol className="space-y-1">
      {sections.map((s, i) => {
        const current = s.id === active;
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={current ? "location" : undefined}
              className={cn(
                "group flex items-baseline gap-3 rounded-lg border-l-2 px-3 py-2 text-sm leading-snug transition-colors",
                current
                  ? "border-gold bg-surface-subtle font-semibold text-foreground"
                  : "border-transparent text-foreground-muted hover:border-border-subtle hover:text-foreground",
              )}
            >
              <span className={cn("tabular-nums text-xs", current ? "text-gold" : "text-foreground-muted")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{s.label}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="group/toc rounded-surface border border-border-subtle bg-surface-subtle lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown aria-hidden className="size-4 transition-transform group-open/toc:rotate-180" />
        </summary>
        <nav aria-label="On this page" className="px-2 pb-3">
          {links}
        </nav>
      </details>
      <nav aria-label="On this page" className="hidden lg:sticky lg:top-32 lg:block">
        <p className="label-caps px-3 text-gold">On this page</p>
        <div className="mt-4">{links}</div>
      </nav>
    </>
  );
}

/** One numbered section of a legal page: a gold number, the heading, then the text as prose. */
export function LegalBlock({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32 border-t border-border-subtle py-12 first:border-t-0 first:pt-0">
      <p className="label-caps tabular-nums text-gold">{String(index).padStart(2, "0")}</p>
      <h2 className="mt-2 font-display text-[1.75rem] font-medium leading-tight text-foreground md:text-[2rem]">
        {title}
      </h2>
      <div className="legal-prose prose prose-neutral mt-6 max-w-none">{children}</div>
    </section>
  );
}

/** The legal@ mailbox as a card with a mail button, at the end of a legal page. */
export function LegalContact() {
  return (
    <div className="not-prose mt-6 flex flex-col gap-4 rounded-feature border border-border-subtle bg-surface-subtle p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface text-gold ring-1 ring-gold/30">
          <Mail aria-hidden className="size-5" />
        </span>
        <div>
          <p className="text-sm text-foreground-muted">Legal and privacy</p>
          <p className="font-semibold text-foreground">legal@in2itebs.com</p>
        </div>
      </div>
      <a
        href="mailto:legal@in2itebs.com"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-action px-6 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover"
      >
        Write to us
      </a>
    </div>
  );
}
