"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";

/**
 * The reading gate (owner, 20 Dec 2026). The opening paragraphs fade to white; this form sits where
 * the text runs out. Once a reader gives an email, the cookie `in2it_reader` opens every article on
 * this device.
 *
 * The rest of the article is in the page already, hidden by CSS until <html data-reader="open">.
 * A small inline script in the article sets that attribute before the body paints, so a returning
 * reader never sees the form flash; this component sets it too, for an article reached by a
 * client-side navigation, where inline scripts do not run.
 *
 * The opening, once per reader: the card steps back (200ms), then the fade over the last
 * paragraph lifts and the rest of the article rises in (CSS, insights-v1.css "reading gate").
 * Focus moves to the first new heading so a keyboard or screen reader user carries on from there.
 */

export const READER_OPEN_SCRIPT = `try{if(/(?:^|;\\s*)in2it_reader=1/.test(document.cookie))document.documentElement.dataset.reader="open"}catch(e){}`;

const hasReaderCookie = () => /(?:^|;\s*)in2it_reader=1/.test(document.cookie);

type Props = {
  slug: string;
  /** "white paper" or "article", for the heading and the button. */
  noun: string;
  minutesLeft: number;
  /** The headings still to come, so the reader can see what the email opens. */
  sections: string[];
  /** Headings left out of the list for length. */
  more?: number;
};

export function ReadingGate({ slug, noun, minutesLeft, sections, more = 0 }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "opening">("idle");
  const [error, setError] = useState("");
  const [announce, setAnnounce] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    if (hasReaderCookie()) document.documentElement.dataset.reader = "open";
  }, []);

  function open() {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setState("opening");
    window.setTimeout(
      () => {
        html.dataset.readerOpening = "";
        html.dataset.reader = "open";
        setAnnounce(`The full ${noun} is open.`);
        const first = document.querySelector<HTMLElement>(".iv-rest > :first-child");
        if (first) {
          first.tabIndex = -1;
          first.focus({ preventScroll: true });
        }
        window.setTimeout(() => delete html.dataset.readerOpening, 1600);
      },
      reduce ? 0 : 200,
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter an email address, like name@company.com.");
      input.current?.focus();
      return;
    }
    setError("");
    setState("sending");
    try {
      const response = await fetch("/api/reader/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, slug, website: String(form.get("website") ?? "") }),
      });
      const body = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !body.ok) throw new Error(body.error || "We could not open the article. Please try again.");
      // The response sets the cookie; set it here too in case a proxy dropped the header.
      document.cookie = `in2it_reader=1; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      open();
    } catch (err) {
      setState("idle");
      setError(err instanceof Error && err.message ? err.message : "We could not open the article. Please try again.");
      input.current?.focus();
    }
  }

  return (
    <div className="iv-gate" data-state={state}>
      <div className="iv-gate__card">
        <h2 id={`${id}-title`} className="iv-gate__title">
          Read the full {noun}
        </h2>
        <p className="iv-gate__lede">
          Add your email and the rest opens on this page. Every other article on the site opens with it.
        </p>
        <form className="iv-gate__form" onSubmit={submit} noValidate aria-labelledby={`${id}-title`}>
          <div className="iv-gate__field">
            <label htmlFor={`${id}-email`} className="iv-gate__label">
              Work email
            </label>
            <input
              ref={input}
              id={`${id}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              placeholder="name@company.com"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${id}-error` : undefined}
              className="iv-gate__input"
            />
          </div>
          {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
          <div aria-hidden className="iv-gate__trap">
            <label>
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button type="submit" className="iv-gate__button" disabled={state !== "idle"}>
            <span>{state === "idle" ? `Read the full ${noun}` : "Opening"}</span>
            <svg aria-hidden viewBox="0 0 16 16" width="16" height="16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          {error ? (
            <p id={`${id}-error`} className="iv-gate__error" role="alert">
              {error}
            </p>
          ) : null}
        </form>
        <p className="iv-gate__fine">
          We use your email to follow up about our insights. See our{" "}
          <Link href="/legal/privacy-policy/">privacy policy</Link>.
        </p>
        {sections.length ? (
          <div className="iv-gate__next">
            <p className="iv-gate__next-head">
              <span>Still to read</span>
              <span>{minutesLeft} min</span>
            </p>
            <ol className="iv-gate__sections">
              {sections.map((s) => (
                <li key={s}>{s}</li>
              ))}
              {more ? <li className="iv-gate__more">And {more} more sections</li> : null}
            </ol>
          </div>
        ) : null}
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
