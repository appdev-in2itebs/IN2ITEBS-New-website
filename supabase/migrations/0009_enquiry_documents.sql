-- "Plan your next change" (/contact/, December 2026): a brief can carry one document (an RFP, a
-- system landscape, a board paper). The file goes to a private bucket, read only through
-- short-lived signed links made by /admin, and its path is kept on the lead.
alter table public.leads add column if not exists document_path text;
alter table public.leads add column if not exists document_name text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('enquiry-documents', 'enquiry-documents', false, 10485760,
        array['application/pdf',
              'application/msword',
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
              'application/vnd.ms-powerpoint',
              'application/vnd.openxmlformats-officedocument.presentationml.presentation',
              'application/vnd.ms-excel',
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
on conflict (id) do nothing;
