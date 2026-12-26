/**
 * Google Tag Manager — container GTM-PWV2BPZH.
 *
 * Since 4 Dec 2026 it loads only after the visitor accepts analytics cookies in the cookie banner
 * (components/layout/cookie-consent.tsx), as the Privacy Notice says. There is no <noscript>
 * fallback any more: a visitor without JavaScript cannot give consent, so they are not tracked.
 *
 * The container id is read from NEXT_PUBLIC_GTM_ID where it is set, so a preview deployment can
 * point at a different container (or at none) without a code change. It falls back to the live
 * container. Set NEXT_PUBLIC_GTM_ID to an empty string to disable tagging entirely — which is what
 * a local development machine should do.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-PWV2BPZH";

let loaded = false;

/** Adds the GTM script once. Call only after the visitor has accepted analytics cookies. */
export function loadGoogleTagManager() {
  if (loaded || !GTM_ID || typeof window === "undefined") return;
  loaded = true;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(script);
}
