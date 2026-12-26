import { handleReader } from "@/lib/reader-service";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  return handleReader(request);
}
