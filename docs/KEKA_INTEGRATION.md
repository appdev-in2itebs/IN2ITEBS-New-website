# Keka Hire integration

Jobs HR publishes in **Keka Hire** appear on **Careers → Current openings** and in the **In2IT EBS
assistant**. Applications made on the website (apply form or assistant) are saved in
**Admin → Applications** and then sent to the same job in Keka.

Plan and flow: the "Keka Careers Integration" page. API reference: <https://developers.keka.com/reference>.

## What is in the code

| Piece | File |
| --- | --- |
| Database columns and sync log | `supabase/migrations/0007_keka_hire.sql` |
| Settings (off by default) | `web/lib/keka/config.ts` |
| Keka API client (sign-in, jobs, candidate, CV) | `web/lib/keka/client.ts` |
| Keka job → our job post | `web/lib/keka/map.ts` |
| 15-minute sync | `web/lib/keka/sync.ts`, `web/app/api/keka-sync/route.ts` |
| Sending an application to Keka | `web/lib/keka/forward.ts`, `web/app/api/apply/route.ts`, `web/lib/assistant/tools.ts` |
| Closed role page | `web/app/careers/current-openings/[id]/page.tsx` |
| Assistant knows closed roles | `web/lib/assistant/context.ts`, `web/lib/assistant/knowledge.ts` |
| Admin: Keka badge, last sync, Sync now, Keka status | `web/app/admin/(portal)/openings/`, `web/app/admin/(portal)/applications/page.tsx` |
| Tests | `web/tests/keka.test.ts` |

## Two ways to run it

| | No API key (public feed) | With API keys |
| --- | --- | --- |
| Jobs on Current openings and in the assistant | ✅ from Keka's careers page | ✅ |
| Full job description on our page | Link to Keka's job page | ✅ |
| Closed roles ("This role closed on …") | ✅ | ✅ |
| Where the candidate applies (Keka roles) | Keka's own apply form for that job ("Apply on Keka"), CV uploaded there | Our form, CV uploaded here |
| Application and CV reach HR in Keka | ✅ directly (Keka's form) | ✅ sent by our server |
| Copy in Admin → Applications | ❌ (it never passes through our site) | ✅ |
| Roles typed in /admin | Our form, saved in Admin (+ HR email if set) | Same |

No-key settings: `KEKA_PUBLIC_FEED=true`, `KEKA_COMPANY=in2itebs`,
`KEKA_CAREERS_ID=e8d0f704-5505-4f9d-86f2-50f71665d03d`, `KEKA_SYNC_SECRET`. The feed is not a
documented Keka API, so it may change without notice; the API keys replace it.
HR email with the CV: `APPLICATION_NOTIFY_EMAIL` (needs the SMTP settings).
Jobs appear only once HR publishes them on the Keka careers page (on 30 Nov 2026 it listed none).

## Safety

- **Off by default.** Nothing changes until `KEKA_ENABLED=true` and every key is set.
- **Works before the migration.** Reads use `select("*")` and Keka columns are written only for Keka
  roles, so the site keeps working on a database without migration 0007.
- **Visitors never wait for Keka.** Pages and the assistant read our database; only the sync and the
  after-response forwarding call Keka, each with a 15-second timeout.
- **The sync never deletes** and only touches `source = 'keka'` rows. An empty answer from Keka closes
  nothing. A failed sync leaves the last good jobs in place.
- **Applications are saved first.** If Keka fails, the row is "Pending" and retried by the next sync
  (up to five tries), then "Failed" for HR to follow up in Admin.

## Switching it on (demo first)

1. Run the migration on the demo database:
   `docker exec -i supabase-db psql -U postgres -d postgres < supabase/migrations/0007_keka_hire.sql`
2. Add to the demo's env file: `KEKA_ENABLED=true`, `KEKA_COMPANY`, `KEKA_ENVIRONMENT`
   (`kekademo` to test in Keka's sandbox first), `KEKA_CLIENT_ID`, `KEKA_CLIENT_SECRET`,
   `KEKA_API_KEY`, `KEKA_SYNC_SECRET` (24+ random characters). Restart the app.
3. In Admin → Job openings press **Sync now**. Keka roles appear with a **Keka** badge.
4. Add the cron line (every 15 minutes, localhost only):
   `*/15 * * * * curl -fsS -X POST -H "x-keka-sync-secret: $KEKA_SYNC_SECRET" http://127.0.0.1:<port>/api/keka-sync/ >> /srv/in2it/logs/keka-sync.log 2>&1`
5. Apply for a test role on the demo; check Admin → Applications shows "Sent to Keka" and the
   candidate is in Keka. Then repeat for the live site after approval.

## Still to confirm with Keka

1. Does `POST /v1/hire/jobs/{jobId}/candidate` return the candidate id? (Needed to attach the CV.
   If not, the candidate is added and the CV stays in Admin; the row says so.)
2. Can the candidate's source be set on create?
3. Which `status` numbers mean published / closed / archived? (Then set `KEKA_OPEN_STATUSES`.)
4. Token URL: `login.keka.com` or `login.kekad.com`? (Set `KEKA_TOKEN_URL` if the second.)
5. Sandbox access, IP whitelisting (VM: 57.159.30.28), and Hire webhooks.
