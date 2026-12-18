begin;
create table if not exists public.frontier_workspaces (
 owner_id uuid primary key references auth.users(id) on delete cascade default auth.uid(),
 revision uuid not null default gen_random_uuid(),
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<3000000),
 updated_at timestamptz not null default now()
);
alter table public.frontier_workspaces enable row level security;
revoke all on public.frontier_workspaces from public, anon, authenticated;
grant select, insert, update on public.frontier_workspaces to authenticated;
drop policy if exists frontier_owner on public.frontier_workspaces;
create policy frontier_owner on public.frontier_workspaces for all to authenticated
 using ((select auth.uid()) = owner_id)
 with check ((select auth.uid()) = owner_id);
commit;
