import { timingSafeEqual } from "node:crypto";
import { supabaseAdmin, supabaseConfigured } from "@/lib/supabase";
import { json } from "@/lib/api-guard";
import { kekaConfig, kekaPublicConfig } from "@/lib/keka/config";
import { runKekaSync } from "@/lib/keka/sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Keka Hire → job_openings, called every 15 minutes by the VM's cron on localhost:
 *   curl -fsS -X POST -H "x-keka-sync-secret: $KEKA_SYNC_SECRET" http://127.0.0.1:3107/api/keka-sync/
 * (with the trailing slash: the site redirects slash-less paths).
 * Without the secret it answers 404, so from the internet it looks like there is nothing here.
 * Uses the Keka API when its keys are set, otherwise Keka's public careers feed. While neither is
 * switched on it does nothing.
 */
export async function POST(request: Request) {
  const cfg = kekaConfig();
  const publicCfg = cfg ? null : kekaPublicConfig();
  const secret = cfg?.syncSecret ?? publicCfg?.syncSecret;
  if (!secret || !secretMatches(request.headers.get("x-keka-sync-secret"), secret))
    return json(404, { ok: false, error: "Not found." });
  if (!supabaseConfigured()) return json(503, { ok: false, error: "Database not configured." });
  const result = await runKekaSync({ db: supabaseAdmin(), trigger: "cron", cfg, publicCfg });
  return json(result.ok ? 200 : 502, result);
}

function secretMatches(given: string | null, expected: string) {
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
