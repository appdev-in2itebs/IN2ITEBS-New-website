-- Keka Hire integration (option C in the Keka Careers Integration plan).
--
-- Jobs HR publishes in Keka Hire are copied into job_openings every 15 minutes by /api/keka-sync,
-- and applications made on the website (apply form or assistant) are forwarded to the same job in
-- Keka after they are saved here. Everything below only ADDS columns, an index and a log table:
-- existing rows keep working unchanged, and openings typed in /admin keep source = 'admin'.
-- Safe to run more than once.

-- Openings: where a row came from, its Keka job, and when it closed.
alter table public.job_openings add column if not exists source      text not null default 'admin';
alter table public.job_openings add column if not exists keka_job_id text;
alter table public.job_openings add column if not exists closed_at   timestamptz;
alter table public.job_openings add column if not exists keka_url    text;        -- the job on Keka's careers site
-- A plain unique index (several NULLs are allowed) so the sync can upsert on keka_job_id.
create unique index if not exists job_openings_keka_job_id_key on public.job_openings (keka_job_id);

do $$ begin
  alter table public.job_openings add constraint job_openings_source_check check (source in ('admin', 'keka'));
exception when duplicate_object then null; end $$;

-- Applications: the candidate in Keka and how forwarding went.
--   keka_sync_status: null (role not from Keka, nothing to send) | pending | sent | failed
alter table public.job_applications add column if not exists keka_candidate_id text;
alter table public.job_applications add column if not exists keka_sync_status  text;
alter table public.job_applications add column if not exists keka_attempts     integer not null default 0;
alter table public.job_applications add column if not exists keka_error        text;
alter table public.job_applications add column if not exists keka_synced_at    timestamptz;
create index if not exists job_applications_keka_status_idx on public.job_applications (keka_sync_status) where keka_sync_status in ('pending', 'failed');

do $$ begin
  alter table public.job_applications add constraint job_applications_keka_status_check
    check (keka_sync_status is null or keka_sync_status in ('pending', 'sent', 'failed'));
exception when duplicate_object then null; end $$;

-- One row per sync run, so Admin can show "Last synced 4 min ago" and the last error.
create table if not exists public.keka_sync_runs (
  id           uuid primary key default gen_random_uuid(),
  started_at   timestamptz not null default now(),
  finished_at  timestamptz,
  ok           boolean     not null default false,
  trigger      text        not null default 'cron',   -- cron | admin
  stats        jsonb       not null default '{}'::jsonb,
  error        text
);
create index if not exists keka_sync_runs_started_idx on public.keka_sync_runs (started_at desc);
alter table public.keka_sync_runs enable row level security;
