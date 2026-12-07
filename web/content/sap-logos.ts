/**
 * SAP's partner logos, from the pack Marketing supplied on 2 December 2026 (SAP Partner Portal
 * files, unaltered). SAP gives us four: the SAP Gold Partner logo and the RISE with SAP, GROW
 * with SAP and SAP S/4HANA font treatments. Every other SAP product (SuccessFactors, Analytics
 * Cloud, BTP, Ariba, Concur, ...) is shown as its name in text, and the SAP corporate logo is
 * never used.
 *
 * SAP's rules this file and its callers keep:
 *  - The files are used as supplied: no recolouring, cropping, white box, shadow or animation.
 *  - The Gold Partner logo is never narrower than 92px on screen, with clear space of half its
 *    height, and links to our profile on sap.com.
 *  - RISE, GROW and S/4HANA appear only beside the matching service, on a page that also carries
 *    our own logo and the Gold Partner logo (the site footer has it on every page).
 */
export const SAP_LOGOS = {
  goldPartner: "/logos/sap/sap-gold-partner.svg",
  rise: "/logos/sap/rise-with-sap.svg",
  grow: "/logos/sap/grow-with-sap.svg",
  s4hana: "/logos/sap/sap-s4hana.png",
} as const;

/** Native aspect ratios (width / height) of the supplied files. */
const RATIO: Record<string, number> = {
  [SAP_LOGOS.goldPartner]: 97.7 / 57.3,
  [SAP_LOGOS.rise]: 82.46 / 78.77,
  [SAP_LOGOS.grow]: 103 / 51.05,
  [SAP_LOGOS.s4hana]: 935 / 105,
};

export function isSapLogo(src: string | null | undefined): src is string {
  return !!src && src in RATIO;
}

/**
 * Tailwind size classes for an SAP logo in a given slot. "tile" is a logo wall or pill,
 * "card" a homepage service card, "row" the product row on About > Partnerships.
 * The Gold Partner logo is always at least 56px tall (95px wide), over SAP's 92px minimum.
 */
export function sapLogoClass(src: string, slot: "tile" | "card" | "row"): string {
  if (src === SAP_LOGOS.goldPartner) return "h-14 w-auto max-w-none";
  if (src === SAP_LOGOS.s4hana)
    return slot === "card" ? "h-[0.95rem] w-auto max-w-none" : "h-[1.15rem] w-auto max-w-none";
  if (src === SAP_LOGOS.rise) return slot === "card" ? "h-10 w-auto max-w-none" : "h-12 w-auto max-w-none";
  return slot === "card" ? "h-8 w-auto max-w-none" : "h-10 w-auto max-w-none";
}

export function sapLogoSize(src: string, height: number) {
  return { width: Math.round(height * (RATIO[src] ?? 1)), height };
}

/** SAP's trademark notice, required wherever its logos appear (footer of every page). */
export const SAP_TRADEMARK_NOTICE =
  "SAP and other SAP products and services mentioned herein, as well as their respective logos, are trademarks or registered trademarks of SAP SE in Germany and other countries.";
