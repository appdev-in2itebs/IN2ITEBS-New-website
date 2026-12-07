-- Keka Hire: each job's own application questions, and the candidate's answers to them.
--
-- Keka refuses a candidate unless every required field of the job's application form is sent, so the
-- sync stores the job's fields here (GET /v1/hire/jobs/{jobId}/applicationfields), the apply form asks
-- them, and the answers are kept with the application so a retry can send them again.
-- Only ADDS nullable columns. Safe to run more than once.

alter table public.job_openings     add column if not exists keka_fields  jsonb;
alter table public.job_applications add column if not exists keka_answers jsonb;
