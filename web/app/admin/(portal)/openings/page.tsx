import { redirect } from "next/navigation";
import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin/session";
import { Badge, Notice, PageTitle, Table, primaryBtn, secondaryBtn, td, when } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { SelectAll } from "@/components/admin/select-all";
import { kekaEnabled, kekaJobsEnabled } from "@/lib/keka/config";
import { bulkOpenings, setOpeningStatus, syncKekaNow } from "./actions";
import { jobPath } from "@/lib/careers";

/** The form the ticked openings belong to (the checkboxes sit in the table, the buttons above it). */
const BULK = "bulk-openings";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "open", label: "Open (on the website)" },
  { key: "closed", label: "Closed" },
] as const;

export default async function OpeningsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; none?: string; status?: string; synced?: string }>;
}) {
  await requireAdmin("openings");
  if (kekaEnabled()) redirect("/admin/"); // Keka Hire handles this while it is connected.
  const { saved, none, synced, status = "all" } = await searchParams;
  const db = supabaseAdmin();
  let query = db
    .from("job_openings")
    // "*" so the Keka column (source) is read when present, without failing on an older database.
    .select("*")
    .order("status", { ascending: false })
    .order("sort_order");
  if (status === "open" || status === "closed") query = query.eq("status", status);
  const [{ data: openings }, { data: apps }] = await Promise.all([
    query,
    db.from("job_applications").select("opening_id"),
  ]);
  const keka = kekaJobsEnabled();
  const kekaApi = kekaEnabled();
  const lastRun = keka
    ? (
        await db
          .from("keka_sync_runs")
          .select("started_at, finished_at, ok, trigger, stats, error")
          .order("started_at", { ascending: false })
          .limit(1)
          .maybeSingle()
      ).data
    : null;
  const counts = new Map<string, number>();
  for (const a of apps ?? []) if (a.opening_id) counts.set(a.opening_id, (counts.get(a.opening_id) ?? 0) + 1);
  const link = "text-sm font-semibold text-action hover:underline";

  return (
    <>
      <PageTitle
        title="Job openings"
        intro="Open roles appear on Careers → Current Openings straight away, each with an Apply form. Close a role to take it off the site; its applications stay. Tick roles to open, close or delete several at once."
        actions={
          <Link href="/admin/openings/new/" className={primaryBtn}>
            Add opening
          </Link>
        }
      />
      {saved ? (
        <Notice tone="ok">
          {Number(saved) > 1 ? `${saved} openings updated.` : "Saved."} The careers page shows the change now.
        </Notice>
      ) : null}
      {none ? <Notice tone="warn">Tick at least one opening first.</Notice> : null}
      {synced ? (
        <Notice tone={synced === "1" ? "ok" : "warn"}>
          {synced === "1" ? "Synced with Keka." : "The Keka sync did not finish. The last good jobs are still shown."}
        </Notice>
      ) : null}
      {keka ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-subtle px-4 py-3 text-sm">
          <p className="text-foreground-muted">
            <strong className="text-foreground">
              {kekaApi ? "Keka Hire is connected." : "Keka careers page is connected (jobs only)."}
            </strong>{" "}
            Roles marked <span className="font-semibold">Keka</span> are edited in Keka; changes made here are replaced
            at the next sync (every 15 minutes).{" "}
            {lastRun ? (
              <>
                Last sync {when(lastRun.started_at as string)}
                {lastRun.ok ? "." : `, which failed: ${String(lastRun.error ?? "unknown error")}`}
              </>
            ) : (
              "No sync has run yet."
            )}
          </p>
          <form action={syncKekaNow}>
            <button type="submit" className={secondaryBtn}>
              Sync now
            </button>
          </form>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap gap-2" aria-label="Show openings">
          {FILTERS.map((f) => (
            <Link
              key={f.key}
              href={f.key === "all" ? "/admin/openings/" : `/admin/openings/?status=${f.key}`}
              aria-current={status === f.key ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                status === f.key ? "bg-brand text-on-brand" : "bg-surface-subtle text-foreground hover:bg-border-subtle"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </nav>
        {/* The bulk buttons: they act on the openings ticked below. */}
        <form id={BULK} action={bulkOpenings} className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-foreground-muted">Selected:</span>
          <button type="submit" name="bulk" value="open" className={secondaryBtn}>
            Show on website
          </button>
          <button type="submit" name="bulk" value="close" className={secondaryBtn}>
            Close
          </button>
          <ConfirmSubmit
            name="bulk"
            value="delete"
            message="Delete the selected openings for good? Applications already received are kept."
            className={`${secondaryBtn} text-red-700`}
          >
            Delete
          </ConfirmSubmit>
        </form>
      </div>

      <Table
        head={[
          <SelectAll key="all" form={BULK} name="ids" label="Select all openings" />,
          "Role",
          "Department",
          "Type",
          "Location",
          "Applications",
          "Status",
          "Updated",
          "Actions",
        ]}
        empty={!openings?.length}
      >
        {openings?.map((o) => (
          <tr key={o.id}>
            <td className={td}>
              <input
                type="checkbox"
                name="ids"
                value={o.id}
                form={BULK}
                aria-label={`Select ${o.title}`}
                className="h-4 w-4"
              />
            </td>
            <td className={td}>
              <Link href={`/admin/openings/${o.id}/`} className="font-semibold text-action hover:underline">
                {o.title}
              </Link>
              {o.source === "keka" ? (
                <span className="ml-2 align-middle">
                  <Badge>Keka</Badge>
                </span>
              ) : null}
            </td>
            <td className={td}>{o.department || "—"}</td>
            <td className={td}>{o.employment_type}</td>
            <td className={td}>{o.location}</td>
            <td className={td}>
              {counts.get(o.id) ? (
                <Link href={`/admin/applications/?opening=${o.id}`} className="text-action hover:underline">
                  {counts.get(o.id)}
                </Link>
              ) : (
                0
              )}
            </td>
            <td className={td}>
              <Badge>{o.status}</Badge>
            </td>
            <td className={`${td} whitespace-nowrap`}>{when(o.updated_at)}</td>
            <td className={`${td} whitespace-nowrap`}>
              <div className="flex items-center gap-3">
                <Link href={`/admin/openings/${o.id}/`} className={link}>
                  Edit
                </Link>
                {o.status === "open" ? (
                  <Link href={jobPath(o)} target="_blank" className={link}>
                    View
                  </Link>
                ) : null}
                <form action={setOpeningStatus}>
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="status" value={o.status === "open" ? "closed" : "open"} />
                  <button type="submit" className={link}>
                    {o.status === "open" ? "Close" : "Reopen"}
                  </button>
                </form>
              </div>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
