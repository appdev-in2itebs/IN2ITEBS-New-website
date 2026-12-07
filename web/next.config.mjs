import { redirects as redirectMap, goneSources } from "./content/redirects.mjs";

const siteEnv = process.env.SITE_ENV;
const indexingEnabled =
  siteEnv === "production" || (process.env.NODE_ENV === "production" && process.env.CI !== "true");

// Where uploaded media is served from: the hosted project (https://<ref>.supabase.co) or, on the VM,
// the site's own origin in front of self-hosted Supabase. Read at build time like the rest of this file.
const mediaOrigin = (process.env.SUPABASE_PUBLIC_URL || process.env.SUPABASE_URL || "https://x.supabase.co")
  .trim()
  .replace(/\/rest\/v1\/?$/, "")
  .replace(/\/+$/, "");
const mediaHost = new URL(mediaOrigin).hostname;
const mediaProtocol = new URL(mediaOrigin).protocol.replace(":", "");
if (process.env.NODE_ENV === "production" && siteEnv !== "production" && siteEnv !== "preview") {
  throw new Error(
    "SITE_ENV must be set to 'production' or 'preview' for next build and next start. " +
      "It is read at build time and decides robots.txt and the X-Robots-Tag header. See docs/REMEDIATION_RUNBOOK.md.",
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The year the build ran, inlined into server and client bundles alike so figures derived from it
  // (years in business, content/site.ts) cannot differ between the two.
  // BUILT_AT: when this release was built, reported by /api/health/ so anyone can tell which
  // build a server is running (the demo is built on the VM from a git archive, with no git history).
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getUTCFullYear()), BUILT_AT: new Date().toISOString() },
  // `next dev` writes into its own folder so it can never overwrite a production build in .next
  // (running it on the server once took the live site down with "Could not find a production build").
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  async headers() {
    const dev = process.env.NODE_ENV === "development";
    // Google Tag Manager (container GTM-PWV2BPZH) and whatever GA4 tag it fires. Without these
    // hosts the browser blocks gtm.js outright and every measurement signal is lost silently —
    // the page still renders, so nobody notices until a month of analytics is missing.
    const gtmScript = "https://www.googletagmanager.com";
    // GA4 also sends to google.com/ccm, doubleclick.net and the visitor's regional Google domain
    // (google.co.in for India) once Google signals is on; blocked, they filled every page's console
    // with CSP errors and the conversion signals were lost (found 1 Dec 2026 on all 92 pages). The bare
    // analytics.google.com host is listed too: `*.` does not match the domain itself.
    const gtmBeacon =
      "https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.google.com https://*.doubleclick.net https://www.google.co.in";
    const csp = [
      "default-src 'self'",
      `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com ${gtmScript}`,
      `script-src 'self' 'unsafe-inline' ${gtmScript}${dev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      // Uploaded images live in the Supabase "media" bucket (the admin previews them directly).
      `img-src 'self' data: blob: https://*.supabase.co ${mediaOrigin} ${gtmBeacon}`,
      "font-src 'self' data:",
      // The chat assistant plays its spoken replies (MP3 from /api/voice/tts) from blob: URLs.
      "media-src 'self' blob:",
      `connect-src 'self' ${gtmBeacon}${dev ? " ws: wss:" : ""}`,
      // 'self', not 'none': the admin's visual editor and page builder show this site's own pages
      // in a frame. No other site may frame them.
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      ...(dev ? [] : ["upgrade-insecure-requests"]),
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // The chat assistant's microphone button needs the microphone on this site's own pages
          // (and nowhere else); the camera and location stay off.
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
          ...(indexingEnabled ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
        ],
      },
      // Pictures, logos and the hero footage were sent with `max-age=0`, so every visit asked the
      // server again for each one. A replaced hero picture always gets a new file name (the image
      // cache keys on the URL), so a week in the browser is safe; a day for the rest.
      ...["/hero/:path*", "/video/:path*", "/brand/:path*", "/logos/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      })),
      ...[
        "/team/:path*",
        "/partners/:path*",
        "/awards/:path*",
        "/events/:path*",
        "/testimonials/:path*",
        "/youtube/:path*",
        "/diagrams/:path*",
        "/heroes/:path*",
        // These three share their names with page routes, so only image files match, never a page.
        "/about/:file(.*\\.(?:webp|png|jpe?g|svg|avif))",
        "/industries/:file(.*\\.(?:webp|png|jpe?g|svg|avif))",
        "/insights/:file(.*\\.(?:webp|png|jpe?g|svg|avif))",
      ].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=86400" }],
      })),
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Resized copies were kept for 60 seconds, so the small demo server kept re-encoding the same
    // hero pictures. Thirty days: a replaced picture gets a new file name, and uploads a new URL.
    minimumCacheTTL: 2592000,
    // Images uploaded in /admin/media: served from the public bucket, resized by next/image.
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/media/**" },
      { protocol: mediaProtocol, hostname: mediaHost, pathname: "/storage/v1/object/public/media/**" },
    ],
  },
  async redirects() {
    return redirectMap;
  },
  async rewrites() {
    return { beforeFiles: goneSources.map((source) => ({ source, destination: "/api/gone/" })) };
  },
};

export default nextConfig;
