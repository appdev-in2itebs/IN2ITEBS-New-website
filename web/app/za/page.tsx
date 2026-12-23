import { RegionPage, regionMetadata } from "@/components/regions-v1/region-page";

export const metadata = regionMetadata("za");
/** Open roles change in /admin at any time. */
export const revalidate = 300;

export default function Page() {
  return <RegionPage code="za" />;
}
