import type { KekaConfig } from "./config";

/**
 * A small client for the Keka Hire API (developers.keka.com/reference). Server-only.
 *
 * Every call has a timeout, and nothing on a visitor's page waits for Keka: only the background
 * sync and the after-response forwarding of an application use this client.
 */

/** One job as GET /v1/hire/jobs returns it (JobDTO). Fields we don't use are left out. */
export type KekaJob = {
  id: string;
  title?: string | null;
  description?: string | null;
  departmentName?: string | null;
  jobType?: string | number | null;
  jobLocations?:
    | { name?: string | null; city?: string | null; state?: string | null; countryName?: string | null }[]
    | null;
  careerPortalUrl?: string | null;
  status?: number | string | null;
  canListOnCareersSite?: boolean | null;
  createdOn?: string | null;
  publishedOn?: string | null;
  experience?: string | null;
  noOfOpenings?: number | null;
  customFields?: { fieldName?: string | null; value?: unknown }[] | null;
};

export type KekaCandidate = {
  firstName: string;
  lastName: string;
  email: string;
  phone: { countryCode: string; mobileNumber: string } | null;
  /** The job's own application fields (GET .../applicationfields), keyed by field id, in Keka's shape. */
  extra?: Record<string, unknown>;
};

/**
 * One question on a job's Keka application form (GET /v1/hire/jobs/{jobId}/applicationfields).
 * Keka requires every `required` one when a candidate is added, so the website asks them too.
 * fieldType, as Keka returned it for In2IT's jobs on 3 Dec 2026: 1 text, 5 one option from
 * fieldOptions, 9 number. Other numbers are not documented; with options they are treated as a choice,
 * 4 and 6 as several choices, anything else as text.
 */
export type KekaField = {
  id: string;
  fieldName: string;
  required: boolean;
  fieldType: number;
  fieldOptions: { id: string; value: string }[];
};

export class KekaError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "KekaError";
  }
}

type Fetch = typeof fetch;
const TIMEOUT_MS = 15_000;
const PAGE_SIZE = 200; // Keka's maximum
const MAX_PAGES = 25;

export function kekaClient(cfg: KekaConfig, fetchImpl: Fetch = fetch) {
  let token: { value: string; until: number } | null = null;

  async function call(input: string, init: RequestInit = {}): Promise<Response> {
    const res = await fetchImpl(input, {
      ...init,
      // Keka's docs: some clients get errors without a browser-like user agent.
      headers: { "user-agent": "Mozilla/5.0 (in2itebs.com careers sync)", ...(init.headers ?? {}) },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (res.status === 429) throw new KekaError("Keka rate limit reached (50 requests a minute).", 429);
    return res;
  }

  async function accessToken(): Promise<string> {
    if (token && Date.now() < token.until) return token.value;
    const body = new URLSearchParams({
      grant_type: "kekaapi",
      scope: "kekaapi",
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      api_key: cfg.apiKey,
    });
    const res = await call(cfg.tokenUrl, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
      body,
    });
    if (!res.ok) throw new KekaError(`Keka sign-in failed (HTTP ${res.status}).`, res.status);
    const data = (await res.json().catch(() => null)) as { access_token?: string; expires_in?: number } | null;
    if (!data?.access_token) throw new KekaError("Keka sign-in returned no access token.");
    const life = Math.max(60, Number(data.expires_in ?? 3600));
    // Renew five minutes early so a token never expires mid-sync.
    token = { value: data.access_token, until: Date.now() + (life - 300) * 1000 };
    return token.value;
  }

  async function api(path: string, init: RequestInit = {}): Promise<Response> {
    const auth = { authorization: `Bearer ${await accessToken()}`, accept: "application/json" };
    const res = await call(`${cfg.baseUrl}${path}`, { ...init, headers: { ...auth, ...(init.headers ?? {}) } });
    if (res.status === 401) {
      token = null; // expired or revoked: one retry with a fresh token
      const again = { authorization: `Bearer ${await accessToken()}`, accept: "application/json" };
      return call(`${cfg.baseUrl}${path}`, { ...init, headers: { ...again, ...(init.headers ?? {}) } });
    }
    return res;
  }

  return {
    /** All jobs Keka returns (published, confidential and archived), every page. */
    async listJobs(): Promise<KekaJob[]> {
      const all: KekaJob[] = [];
      for (let page = 1; page <= MAX_PAGES; page++) {
        const res = await api(`/v1/hire/jobs?pageNumber=${page}&pageSize=${PAGE_SIZE}`);
        if (!res.ok) throw new KekaError(`Keka job list failed (HTTP ${res.status}).`, res.status);
        const body = (await res.json().catch(() => null)) as unknown;
        const { items, hasNext } = readPage(body);
        all.push(...items);
        if (!hasNext || items.length === 0) break;
      }
      return all;
    },

    /** Adds a candidate to a Keka job. Returns the candidate id when Keka sends one back. */
    async createCandidate(jobId: string, c: KekaCandidate): Promise<string | null> {
      const body: Record<string, unknown> = { ...(c.extra ?? {}) };
      body.firstName = c.firstName;
      body.lastName = c.lastName;
      body.email = c.email;
      // Keka takes the phone as ["countryCode", "mobileNumber"]; an object is refused with
      // "Invalid phone field Format" (checked against in2itebs.keka.com, 3 Dec 2026).
      if (c.phone) body.phone = [c.phone.countryCode || "+91", c.phone.mobileNumber];
      const res = await api(`/v1/hire/jobs/${encodeURIComponent(jobId)}/candidate`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const text = await res.text();
      if (!res.ok)
        throw new KekaError(`Keka refused the candidate (HTTP ${res.status}): ${errorText(text)}`, res.status);
      return candidateId(text);
    },

    /** The questions on a job's Keka application form. */
    async applicationFields(jobId: string): Promise<KekaField[]> {
      const res = await api(`/v1/hire/jobs/${encodeURIComponent(jobId)}/applicationfields`);
      if (!res.ok) throw new KekaError(`Keka application fields failed (HTTP ${res.status}).`, res.status);
      return readFields(await res.json().catch(() => null));
    },

    /** Attaches the CV to a candidate in Keka. */
    async uploadResume(candidateId: string, file: { bytes: Uint8Array; name: string; type: string }): Promise<void> {
      const form = new FormData();
      form.append("fileName", new Blob([file.bytes as BlobPart], { type: file.type }), file.name);
      const res = await api(`/v1/hire/jobs/candidate/${encodeURIComponent(candidateId)}/resume`, {
        method: "POST",
        body: form,
      });
      if (!res.ok)
        throw new KekaError(`Keka refused the CV (HTTP ${res.status}): ${errorText(await res.text())}`, res.status);
    },
  };
}

export type KekaClient = ReturnType<typeof kekaClient>;

/** Keka pages either as a bare array or wrapped as { data, nextPage, ... }. Both are read. */
export function readPage(body: unknown): { items: KekaJob[]; hasNext: boolean } {
  if (Array.isArray(body)) return { items: body.filter(isJob), hasNext: body.length >= PAGE_SIZE };
  if (body && typeof body === "object") {
    const b = body as Record<string, unknown>;
    const list = [b.data, b.items, b.result, b.jobs].find(Array.isArray) as unknown[] | undefined;
    const items = (list ?? []).filter(isJob);
    const next = b.nextPage ?? b.next ?? b.nextPageUrl;
    const total = Number(b.totalPages);
    const page = Number(b.pageNumber);
    const hasNext =
      next != null && next !== "" ? true : Number.isFinite(total) && Number.isFinite(page) ? page < total : false;
    return { items, hasNext };
  }
  return { items: [], hasNext: false };
}

/** Keka's application fields, from { data: [...] } or a bare array; anything malformed is dropped. */
export function readFields(body: unknown): KekaField[] {
  const list = Array.isArray(body)
    ? body
    : body && typeof body === "object" && Array.isArray((body as { data?: unknown }).data)
      ? ((body as { data: unknown[] }).data as unknown[])
      : [];
  const out: KekaField[] = [];
  for (const f of list) {
    if (!f || typeof f !== "object") continue;
    const o = f as Record<string, unknown>;
    const id = typeof o.id === "string" ? o.id.trim() : "";
    if (!id || id.length > 80) continue;
    out.push({
      id,
      fieldName: String(o.fieldName ?? id).slice(0, 200),
      required: o.required === true,
      fieldType: Number(o.fieldType) || 0,
      fieldOptions: (Array.isArray(o.fieldOptions) ? o.fieldOptions : [])
        .filter((x): x is { id: unknown; value: unknown } => !!x && typeof x === "object")
        .map((x) => ({ id: String(x.id ?? ""), value: String(x.value ?? "").slice(0, 200) }))
        .filter((x) => x.id && x.value),
    });
  }
  return out;
}

const isJob = (j: unknown): j is KekaJob =>
  !!j && typeof j === "object" && typeof (j as { id?: unknown }).id === "string" && (j as { id: string }).id !== "";

/** The create-candidate response is documented only as "a string": a bare id, or JSON with one. */
export function candidateId(text: string): string | null {
  const t = text.trim();
  if (!t) return null;
  try {
    const v = JSON.parse(t) as unknown;
    if (typeof v === "string") return v.trim() || null;
    if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      const inner = o.data && typeof o.data === "object" ? (o.data as Record<string, unknown>) : o;
      for (const k of ["candidateId", "id", "identifier"]) {
        const val = inner[k] ?? o[k];
        if (typeof val === "string" && val.trim()) return val.trim();
      }
      if (typeof o.data === "string" && o.data.trim()) return o.data.trim();
    }
    return null;
  } catch {
    return /^[A-Za-z0-9-]{8,64}$/.test(t) ? t : null;
  }
}

function errorText(text: string): string {
  try {
    const v = JSON.parse(text) as { message?: string; errors?: { fieldName?: string; errorMessage?: string }[] };
    const parts = [v.message, ...(v.errors ?? []).map((e) => [e.fieldName, e.errorMessage].filter(Boolean).join(": "))];
    return parts.filter(Boolean).join("; ").slice(0, 300) || "no details";
  } catch {
    return text.slice(0, 300) || "no details";
  }
}
