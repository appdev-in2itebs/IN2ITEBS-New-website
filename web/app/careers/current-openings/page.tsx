import { permanentRedirect } from "next/navigation";

/**
 * Current openings became part of the Careers page (v1, December 2026), where the same roles are
 * listed live from Keka. Old links go to that list. A job's own post, used while the Keka API sync
 * is on, still lives under this address (./[id]/page.tsx).
 */
export default function CurrentOpeningsPage() {
  permanentRedirect("/careers/#roles");
}
