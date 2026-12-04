import Link from "next/link";
import { Badge, Notice, Table, secondaryBtn, td, when } from "@/components/admin/ui";

export type KekaRun = { started_at: string; finished_at: string | null; ok: boolean | null; error: unknown } | null;
export type KekaStuck = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  role_applied: string | null;
  resume_path: string | null;
  keka_sync_status: string | null;
  keka_error: string | null;
};

/**
 * The dashboard's Keka Hire card, shown instead of Job openings and Applications while Keka is
 * connected: when Keka was last synced, and any application that has not reached Keka yet (with the
 * candidate's email and CV, so HR can add them in Keka by hand if one stays failed).
 */
export function KekaCard({
  run,
  stuck,
  syncAction,
}: {
  run: KekaRun;
  stuck: KekaStuck[];
  syncAction: () => Promise<void>;
}) {
  return (
    <section className="aura-card aura-rise mt-6 p-5" style={{ "--i": 6 } as React.CSSProperties}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="aura-overline mb-1">Keka Hire</p>
          <p className="text-sm text-foreground-muted">
            Jobs are posted and candidates handled in Keka. The website picks up Keka&apos;s jobs on its own every few
            minutes and sends every application to Keka.
          </p>
          <p className="mt-2 text-sm">
            {run ? (
              <>
                Last sync <b>{when((run.finished_at ?? run.started_at) as string)}</b>
                {run.ok ? " · finished" : run.finished_at ? " · did not finish" : " · running"}
                {!run.ok && run.error ? (
                  <span className="block text-xs text-foreground-muted">{String(run.error)}</span>
                ) : null}
              </>
            ) : (
              "No sync has run yet."
            )}
          </p>
        </div>
        <form action={syncAction}>
          <button type="submit" className={secondaryBtn}>
            Sync now
          </button>
        </form>
      </div>
      {stuck.length ? (
        <div className="mt-4">
          <Notice tone="warn">
            {stuck.length === 1 ? "1 application has" : `${stuck.length} applications have`} not reached Keka yet. The
            website tries each one up to five times; if one still shows Failed, add the candidate in Keka by hand.
          </Notice>
          <Table head={["Received", "Candidate", "Role", "Keka", "CV"]}>
            {stuck.map((a) => (
              <tr key={a.id}>
                <td className={td}>{when(a.created_at)}</td>
                <td className={td}>
                  <Link href={`/admin/applications/${a.id}/`} className="font-semibold text-action hover:underline">
                    {a.name}
                  </Link>
                  <span className="block text-xs text-foreground-muted">{a.email}</span>
                </td>
                <td className={td}>{a.role_applied}</td>
                <td className={td}>
                  <Badge>{a.keka_sync_status === "failed" ? "Failed" : "Pending"}</Badge>
                  {a.keka_error ? <span className="block text-xs text-foreground-muted">{a.keka_error}</span> : null}
                </td>
                <td className={td}>
                  {a.resume_path ? (
                    <a href={`/admin/applications/${a.id}/cv/`} className="text-action hover:underline">
                      Download
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </Table>
        </div>
      ) : (
        <p className="mt-4 text-sm font-semibold text-success">All applications delivered to Keka.</p>
      )}
    </section>
  );
}
