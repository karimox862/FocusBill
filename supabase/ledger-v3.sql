begin;
create table if not exists public.focusbill_ledger_v3 (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0,
  payload jsonb not null default '{}'::jsonb
);
alter table public.focusbill_ledger_v3 enable row level security;
revoke all on public.focusbill_ledger_v3 from public, anon, authenticated;

-- A single transaction serializes writes for this user only. The caller cannot choose another owner.
create or replace function public.focusbill_sync_v3(account_id uuid, expected bigint, proposed jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  current_row public.focusbill_ledger_v3%rowtype;
  k text;
begin
  if uid is null or uid is distinct from account_id then raise exception 'Account mismatch'; end if;
  insert into public.focusbill_ledger_v3(owner_id) values (uid) on conflict do nothing;
  select * into strict current_row from public.focusbill_ledger_v3 where owner_id=uid for update;
  if proposed is not null then
    if expected is distinct from current_row.revision then raise exception 'Revision changed. Sync again.'; end if;
    foreach k in array array['clients','projects','timeLogs','invoices','notes','expenses'] loop
      if jsonb_typeof(proposed->k) is distinct from 'array' or exists (
        select 1 from jsonb_array_elements(proposed->k) x group by x->>'id'
        having count(*)>1 or nullif(x->>'id','') is null
      ) then raise exception 'Invalid records in %', k; end if;
    end loop;
    if exists (
      select from jsonb_array_elements(current_row.payload->'invoices') old
      left join jsonb_array_elements(proposed->'invoices') n on old->>'id'=n->>'id'
      where old->>'status' is distinct from 'draft' and old is distinct from n
        and (n is null or n->>'status' is distinct from 'paid' or old->>'status'='paid'
          or old - array['status','paidAt','updated_at'] <> n - array['status','paidAt','updated_at'])
    ) then raise exception 'Finalized invoice history cannot be replaced'; end if;
    if exists (
      select from jsonb_array_elements(proposed->'invoices') inv
      cross join lateral jsonb_array_elements(inv->'items') item
      cross join lateral jsonb_array_elements_text(item->'sourceEntryIds') as src(id)
      left join jsonb_array_elements(proposed->'timeLogs') entry on entry->>'id'=src.id
      where inv->>'status' is distinct from 'draft'
      group by src.id having count(*)>1 or count(entry)=0
    ) then raise exception 'Duplicate or missing billed entry. Sync and review invoices.'; end if;
    if exists (
      select from jsonb_array_elements(current_row.payload->'invoices') inv
      cross join lateral jsonb_array_elements(inv->'items') item
      cross join lateral jsonb_array_elements_text(item->'sourceEntryIds') as src(id)
      join jsonb_array_elements(current_row.payload->'timeLogs') old on old->>'id'=src.id
      left join jsonb_array_elements(proposed->'timeLogs') n on n->>'id'=src.id
      where inv->>'status' is distinct from 'draft' and old is distinct from n
    ) then raise exception 'Billed entries cannot be edited'; end if;
    update public.focusbill_ledger_v3 set revision=revision+1, payload=proposed
      where owner_id=uid returning * into current_row;
  end if;
  return jsonb_build_object('revision', current_row.revision,'payload',current_row.payload);
end $$;
revoke all on function public.focusbill_sync_v3(uuid,bigint,jsonb) from public, anon;
grant execute on function public.focusbill_sync_v3(uuid,bigint,jsonb) to authenticated;
notify pgrst, 'reload schema';
commit;
