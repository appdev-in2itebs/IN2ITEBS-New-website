import type { ClosedOpening, OpeningRow } from "@/lib/cms/store";

/**
 * Sample Keka jobs for checking the Keka flow on a developer's machine while Keka's careers page
 * lists no jobs. Shown ONLY by `next dev` with KEKA_SAMPLE_JOBS=true: never in a production build,
 * never written to the database. The "Apply on Keka" links point at Keka's real apply address for
 * in2itebs, so they open Keka, but these sample job ids do not exist there.
 */
export function kekaSamplesOn(env: Record<string, string | undefined> = process.env) {
  return env.NODE_ENV !== "production" && (env.KEKA_SAMPLE_JOBS ?? "").trim().toLowerCase() === "true";
}

const day = (daysAgo: number) => new Date(Date.now() - daysAgo * 86_400_000).toISOString();
const keka = (id: string) => `https://in2itebs.keka.com/careers/jobdetails/${id}`;

const base = {
  description: "",
  requirements: "",
  overview: "",
  responsibilities: "",
  skills: "",
  source: "keka",
};

export function sampleKekaOpenings(): OpeningRow[] {
  return [
    {
      ...base,
      id: "5a3c1f00-0000-4000-8000-0000000000a1",
      title: "SAP ABAP Developer (sample from Keka)",
      location: "Bhubaneswar",
      employment_type: "Full Time",
      department: "SAP",
      experience: "3+ years",
      posted_at: day(2),
      status: "open",
      closed_at: null,
      keka_url: keka("5a3c1f00-0000-4000-8000-0000000000a1"),
    },
    {
      ...base,
      id: "5a3c1f00-0000-4000-8000-0000000000a2",
      title: "SuccessFactors Consultant (sample from Keka)",
      location: "Bengaluru, Hyderabad",
      employment_type: "Full Time",
      department: "SAP HCM",
      experience: "5+ years",
      posted_at: day(6),
      status: "open",
      closed_at: null,
      keka_url: keka("5a3c1f00-0000-4000-8000-0000000000a2"),
    },
  ];
}

export function sampleClosedKekaOpening(): OpeningRow {
  return {
    ...base,
    id: "5a3c1f00-0000-4000-8000-0000000000c1",
    title: "SAP MM Lead (sample, closed in Keka)",
    location: "Bengaluru",
    employment_type: "Full Time",
    department: "SAP",
    experience: "8+ years",
    posted_at: day(30),
    status: "closed",
    closed_at: day(8),
    keka_url: keka("5a3c1f00-0000-4000-8000-0000000000c1"),
  };
}

export const sampleClosedList = (): ClosedOpening[] => {
  const c = sampleClosedKekaOpening();
  return [{ id: c.id, title: c.title, location: c.location, closed_at: c.closed_at as string }];
};
