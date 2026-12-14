begin;
create or replace function public.focusbill_profile_v4()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if nullif(new.email,'') is not null then
    insert into public.users(id,email,created_at)
    values(new.id,new.email,coalesce(new.created_at,now()))
    on conflict(id) do update set email=excluded.email
      where public.users.email is distinct from excluded.email;
  end if;
  return new;
exception when unique_violation then
  raise warning 'FocusBill profile email conflict. Reconcile by account ID.';
  return new;
end $$;
revoke all on function public.focusbill_profile_v4() from public,anon,authenticated;
create or replace trigger focusbill_profile_v4
after insert or update of email on auth.users
for each row execute function public.focusbill_profile_v4();
insert into public.users(id,email,created_at)
select id,email,coalesce(created_at,now()) from auth.users
where nullif(email,'') is not null on conflict do nothing;

-- Operator report. The ledger supersedes the legacy snapshot after initial sync.
create or replace view public.focusbill_time_logs with (security_invoker=true) as
select l.owner_id as user_id, e->>'id' as local_id, e->>'date' as date,
       e->>'client' as client, e->>'project' as project, e->>'task' as task,
       case when jsonb_typeof(e->'duration')='number' then (e->>'duration')::numeric end as duration,
       e->>'sessionType' as session_type, 'ledger' as source
from public.focusbill_ledger_v3 l cross join lateral jsonb_array_elements(l.payload->'timeLogs') e
where l.revision>0
union all
select t.user_id,t.local_id::text,t.date,t.client,t.project,t.task,t.duration::numeric,t.session_type,'legacy'
from public.time_logs t where not exists
(select 1 from public.focusbill_ledger_v3 l where l.owner_id=t.user_id and l.revision>0);
revoke all on public.focusbill_time_logs from public,anon,authenticated;
commit;
