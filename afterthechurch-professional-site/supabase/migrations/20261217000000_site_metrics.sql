create table public.site_metrics (
  day date not null,
  page text not null check (length(page) between 1 and 150),
  dimension text not null,
  bucket text not null check (length(bucket) between 1 and 60),
  views bigint not null default 0,
  reads bigint not null default 0,
  primary key (day, page, dimension, bucket)
);
alter table public.site_metrics enable row level security;
revoke all on public.site_metrics from public, anon, authenticated;
grant select, insert, update, delete on public.site_metrics to service_role;

create function public.record_site_metric(p_page text, p_read boolean, p_buckets jsonb)
returns void language plpgsql security invoker set search_path = '' as $$
declare
  today date := (now() at time zone 'UTC')::date;
begin
  insert into public.site_metrics as m (day, page, dimension, bucket, views, reads)
  select today, p_page, key, case when key = 'day' then today::text else value end, (not p_read)::int, p_read::int
  from jsonb_each_text(p_buckets) order by key
  on conflict (day, page, dimension, bucket) do update
  set views = m.views + excluded.views, reads = m.reads + excluded.reads;

  delete from public.site_metrics where day < today - 364;
end;
$$;

create function public.site_metric_report(p_days integer)
returns jsonb language sql stable security invoker set search_path = '' as $$
  with counts as (
    select page, dimension, bucket as bucket, sum(views) as views, sum(reads) as reads
    from public.site_metrics
    where day >= (now() at time zone 'UTC')::date - (least(365, greatest(1, p_days)) - 1)
    group by 1, 2, 3
  )
  select jsonb_build_object(
    'today', (now() at time zone 'UTC')::date,
    'firstDay', (select min(day) from public.site_metrics),
    'rows', coalesce((select jsonb_agg(counts) from counts), '[]'::jsonb)
  );
$$;
revoke execute on function public.record_site_metric(text,boolean,jsonb), public.site_metric_report(integer) from public, anon, authenticated;
grant execute on function public.record_site_metric(text,boolean,jsonb), public.site_metric_report(integer) to service_role;
notify pgrst, 'reload schema';
