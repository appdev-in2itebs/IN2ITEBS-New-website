"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GTM_ID, loadGoogleTagManager } from "./google-tag-manager";

/**
 * The cookie banner the Privacy Notice promises (Legal, 4 Dec 2026): required cookies always,
 * analytics cookies only with consent. Google Tag Manager is the only analytics tool, so it is not
 * loaded at all until the visitor accepts analytics.
 *
 * Layout follows the large IT-services sites (Wipro, Infosys, TCS), reviewed 4 Dec 2026: a full-width
 * bar along the bottom with "Cookie settings", "Reject all" and "Accept all". Reject and Accept have the
 * same weight and sit side by side, because the DPDP Act wants consent to be as easy to refuse as to
 * give. The page stays usable behind the bar (no full-screen wall, unlike TCS). "Cookie settings" opens
 * a small panel with one switch per category; the footer's "Cookie settings" link and the Privacy
 * Notice open that panel directly.
 *
 * The choice is kept in this browser as a first-party cookie, so it survives a cleared localStorage.
 */

export type Consent = "analytics" | "required";
const KEY = "in2it_consent";
const OPEN_EVENT = "in2it:cookie-settings";
const YEAR = 60 * 60 * 24 * 365;

function readConsent(): Consent | null {
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${KEY}=(analytics|required)`));
    return (match?.[1] as Consent | undefined) ?? null;
  } catch {
    return null;
  }
}

function saveConsent(value: Consent) {
  try {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${KEY}=${value}; Max-Age=${YEAR}; Path=/; SameSite=Lax${secure}`;
  } catch {
    /* a browser that blocks cookies simply sees the banner again next visit */
  }
}

/** Opens the cookie settings panel; used by "Cookie settings" links. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieSettingsButton({ className, label = "Cookie settings" }: { className?: string; label?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {label}
    </button>
  );
}

const solid =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-on-brand transition-colors hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2";
const outline =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2";

export function CookieConsent() {
  const [view, setView] = useState<"closed" | "bar" | "settings">("closed");
  const [analytics, setAnalytics] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const consent = readConsent();
    if (consent === "analytics") loadGoogleTagManager();
    if (consent === null) setView("bar");
    const open = () => {
      setAnalytics(readConsent() === "analytics");
      setView("settings");
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (view !== "settings") return;
    panelRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setView(readConsent() === null ? "bar" : "closed");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  const choose = (value: Consent) => {
    const before = readConsent();
    saveConsent(value);
    setView("closed");
    if (value === "analytics") loadGoogleTagManager();
    // Analytics already running cannot be unloaded from the page; a reload starts clean without it.
    else if (before === "analytics" && GTM_ID) location.reload();
  };

  const privacyLink = (
    <Link href="/legal/privacy-policy/#cookies" className="font-semibold text-action underline underline-offset-4">
      Privacy Notice
    </Link>
  );

  if (view === "bar") {
    return (
      <div
        role="region"
        aria-label="Cookie consent"
        className="fixed inset-x-0 bottom-0 z-[70] border-t border-border-subtle bg-surface shadow-[0_-8px_24px_rgba(7,24,51,0.12)]"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
          <p className="flex-1 text-sm leading-relaxed text-foreground-muted">
            We use required cookies to run this website. With your consent, we also use analytics cookies to understand
            how the website is used and to improve it. You can change your choice at any time from “Cookie settings” at
            the bottom of every page. See our {privacyLink}.
          </p>
          <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-3 lg:w-[34rem]">
            <button type="button" onClick={() => setView("settings")} className={outline}>
              Cookie settings
            </button>
            <button type="button" onClick={() => choose("required")} className={solid}>
              Reject all
            </button>
            <button type="button" onClick={() => choose("analytics")} className={solid}>
              Accept all
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === "settings") {
    return (
      <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[rgba(7,24,51,0.45)] p-4 sm:items-center">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          className="w-full max-w-lg rounded-feature bg-surface p-6 shadow-xl"
        >
          <h2 id="cookie-settings-title" className="text-lg font-semibold text-foreground">
            Cookie settings
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            Choose which cookies we may use. Required cookies cannot be switched off, because the website does not work
            without them. See our {privacyLink}.
          </p>

          <ul className="mt-5 divide-y divide-border-subtle rounded-card border border-border-subtle">
            <li className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Required cookies</p>
                <p className="mt-1 text-sm text-foreground-muted">
                  Keep the website working, secure and your choices remembered.
                </p>
              </div>
              <span className="shrink-0 pt-0.5 text-sm font-semibold text-foreground-muted">Always on</span>
            </li>
            <li className="flex items-start justify-between gap-4 p-4">
              <div>
                <label htmlFor="cookie-analytics" className="text-sm font-semibold text-foreground">
                  Analytics cookies
                </label>
                <p className="mt-1 text-sm text-foreground-muted">
                  Google Tag Manager measures which pages are visited, so we can improve the website.
                </p>
              </div>
              <input
                id="cookie-analytics"
                type="checkbox"
                role="switch"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="peer sr-only"
              />
              <label
                htmlFor="cookie-analytics"
                aria-hidden="true"
                className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-border-strong transition-colors peer-checked:bg-brand peer-focus-visible:ring-2 peer-focus-visible:ring-action peer-focus-visible:ring-offset-2 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-surface after:transition-transform peer-checked:after:translate-x-5"
              />
            </li>
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button type="button" onClick={() => choose("required")} className={solid}>
              Reject all
            </button>
            <button type="button" onClick={() => choose(analytics ? "analytics" : "required")} className={outline}>
              Save choices
            </button>
            <button type="button" onClick={() => choose("analytics")} className={solid}>
              Accept all
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
