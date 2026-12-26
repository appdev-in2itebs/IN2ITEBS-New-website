"use client";

import { useEffect, useState } from "react";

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
 * The contents list beside a legal page (Privacy Notice, Disclaimer). On a wide screen it stays in
 * view and marks the section being read with the triangle from the logo mark; on a phone it is a
 * closed "On this page" list above the text. The numbers are the notice's own section numbers.
 */
export function LegalContents({ sections }: { sections: LegalSection[] }) {
  const active = useActiveSection(sections);
  const links = (
    <ol className="lg-toc__list">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} aria-current={s.id === active ? "location" : undefined} className="lg-toc__link">
            <span className="lg-toc__n">{i + 1}</span>
            <span>{s.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="lg-toc lg-toc--fold">
        <summary>
          On this page
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <nav aria-label="On this page">{links}</nav>
      </details>
      <nav aria-label="On this page" className="lg-toc lg-toc--side">
        <p className="lg-toc__title">On this page</p>
        {links}
      </nav>
    </>
  );
}
