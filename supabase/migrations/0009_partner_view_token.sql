-- 0007 added a `token` column to partner_links, and partner_view() has a parameter with the same
-- name. Inside the function `token` then means both, Postgres refuses to choose ("column reference
-- "token" is ambiguous") and every shared link fails to open. Name the parameter by its function.
-- The signature does not change, so the client keeps calling rpc('partner_view', { token }).
create or replace function public.partner_view(token text)
returns table (cycle_start date, cycle_length int, orientative boolean)
language plpgsql
stable
security definer
set search_path = public, extensions
as $$
declare
  owner uuid;
  starts date[];
  lengths int[];
  declared int;
  contra text;
  spread int;
begin
  select l.user_id into owner
  from partner_links l
  where l.token_hash = encode(digest(partner_view.token, 'sha256'), 'hex')
    and l.revoked_at is null
    and l.expires_at > now();

  if owner is null then
    return;
  end if;

  select array_agg(p.start_date order by p.start_date desc) into starts
  from periods p where p.user_id = owner;

  select pr.declared_cycle_length, pr.contraception into declared, contra
  from profiles pr where pr.user_id = owner;

  if starts is null then
    return;
  end if;

  select array_agg(len order by i) into lengths
  from (
    select i, starts[i] - starts[i + 1] as len
    from generate_subscripts(starts, 1) as i
    where i < array_length(starts, 1)
  ) d
  where len between 21 and 45;

  lengths := lengths[1:6];
  spread := case when array_length(lengths, 1) >= 2
    then (select max(x) - min(x) from unnest(lengths) x) end;

  return query select
    starts[1],
    coalesce(
      (select round(percentile_cont(0.5) within group (order by x))::int from unnest(lengths) x),
      declared,
      28
    ),
    contra = 'si' or coalesce(spread > 7, false);
end;
$$;

revoke all on function public.partner_view(text) from public;
grant execute on function public.partner_view(text) to anon, authenticated;
