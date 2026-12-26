import { RegionPage, arabicMetadata } from "@/components/regions-v1/region-route";

/** The UAE page in Arabic: a draft until a native speaker has checked it (content/regions.ts). */
export const metadata = arabicMetadata();
export const revalidate = 300;

export default function Page() {
  return <RegionPage code="ae" lang="ar" />;
}
