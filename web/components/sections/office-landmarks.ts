/**
 * A well-known public landmark for each office's city, shown as a watercolour at the top of the
 * office card on /contact/. Made in Adobe Firefly (Firefly Image 5) on 3 Dec 2026; each file has
 * a line in content/image-licences.ts and the Firefly originals are in assets/firefly/landmarks/.
 *
 * Keyed by the office slug in content/offices.ts. An office added in /admin/content without a
 * line here still gets a card, just with a plain sky in place of the picture.
 */
export const officeLandmarks: Record<string, { name: string; image: string }> = {
  bangalore: { name: "Vidhana Soudha, Bengaluru", image: "/contact/landmarks/bangalore.webp" },
  bhubaneswar: { name: "Konark Sun Temple, Odisha", image: "/contact/landmarks/bhubaneswar.webp" },
  hyderabad: { name: "Charminar, Hyderabad", image: "/contact/landmarks/hyderabad.webp" },
  "delhi-ncr": { name: "India Gate, New Delhi", image: "/contact/landmarks/delhi-ncr.webp" },
  singapore: { name: "Marina Bay, Singapore", image: "/contact/landmarks/singapore.webp" },
  dubai: { name: "Downtown Dubai", image: "/contact/landmarks/dubai.webp" },
  kenya: { name: "KICC, Nairobi", image: "/contact/landmarks/kenya.webp" },
  "south-africa": { name: "Gold-mine headframe, Johannesburg", image: "/contact/landmarks/south-africa.webp" },
};
