-- 1.1.43 랭킹 꾸미기: 기록을 세운 당시 그 물고기에 입힌 꾸미기(모자 · 얼굴 · 효과 · 펫 · 망토)를 랭킹에 보여 줌
-- 새 표 1개 · 새 함수 2개만 추가(기존 표 · 함수는 그대로라 옛 앱은 영향 없음)
-- 기록과 꾸미기가 어긋나지 않게: 올릴 때 지금 서버 기록(점수 · 물고기)과 같을 때만 받고, 보여 줄 때도 점수 · 물고기가 같을 때만 붙임
create table if not exists public.gf_look(
  pid text not null,
  mode text not null,
  scope text not null,          -- 'all'(역대) 또는 주 'YYYY-Www'
  fish text not null,
  score numeric not null,
  q jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (pid, mode, scope)
);
alter table public.gf_look enable row level security; -- 정책 없음: 아래 함수로만

create or replace function public.gf_set_look(p_pid text, p_mode text, p_week boolean, p_score numeric, p_fish text, p_q jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare sc text; k text; v jsonb; s numeric := round(coalesce(p_score, 0)::numeric, 1);
begin
  if p_pid is null or p_pid !~ '^[a-z0-9]{12,40}$' then return false; end if;
  if p_mode not in ('single', 'multi', 'camp', 'surv') then return false; end if;
  if p_week and p_mode not in ('single', 'multi') then return false; end if;
  if p_fish is null or p_fish !~ '^[a-z0-9_]{1,24}$' then return false; end if;
  if p_q is null or jsonb_typeof(p_q) <> 'object' or length(p_q::text) > 300 then return false; end if;
  for k, v in select * from jsonb_each(p_q) loop
    if k not in ('head', 'face', 'fx', 'pet', 'cape') then return false; end if;
    if jsonb_typeof(v) <> 'string' or (v #>> '{}') !~ '^[a-z0-9_]{1,24}$' then return false; end if;
  end loop;
  if p_week then
    sc := gf_wk(false);
    if not exists(select 1 from gf_week g where g.pid = p_pid and g.mode = p_mode and g.wk = sc and abs(g.score - s) < 0.05 and g.fish = p_fish) then return false; end if;
  else
    sc := 'all';
    if not exists(select 1 from gf_scores g where g.pid = p_pid and g.mode = p_mode and abs(g.score - s) < 0.05 and g.fish = p_fish) then return false; end if;
  end if;
  insert into gf_look(pid, mode, scope, fish, score, q, updated_at) values (p_pid, p_mode, sc, p_fish, s, p_q, now())
  on conflict (pid, mode, scope) do update set fish = excluded.fish, score = excluded.score, q = excluded.q, updated_at = now();
  return true;
end $$;

-- gf_top_cc2 + lk(그 기록 당시 꾸미기, 없으면 null). 기기 번호는 돌려주지 않음
create or replace function public.gf_top_cc3(p_mode text, p_week boolean default false, p_prev boolean default false)
returns table(nick text, fish text, score numeric, cc text, ct int, w1 int, lk jsonb)
language plpgsql security definer set search_path to 'public' as $$
begin
  if not exists(select 1 from gf_champ where wk = gf_wk(true)) then perform gf_champ_fill(); end if;
  return query
  with base as (
    select s.pid, s.nick, s.fish, s.score, coalesce(c.cc, '') as cc, s.updated_at as u, 'all'::text as sc from gf_scores s left join gf_cc c on c.pid = s.pid where not p_week and s.mode = p_mode
    union all
    select g.pid, g.nick, g.fish, g.score, coalesce(c.cc, ''), g.updated_at, g.wk from gf_week g left join gf_cc c on c.pid = g.pid where p_week and g.mode = p_mode and g.wk = gf_wk(p_prev)
  ), top as (select * from base b order by b.score desc, b.u asc limit 30),
  wins as (select h.pid, count(*)::int as n from gf_champ h where h.pid in (select t0.pid from top t0) group by h.pid)
  select t.nick, t.fish, t.score, t.cc,
    (select count(*)::int from unnest(array[300,1000,2500,5000,10000,25000,60000,150000]) th where th <= coalesce((select s2.score from gf_scores s2 where s2.pid = t.pid and s2.mode = 'single'), 0)),
    coalesce(w.n, 0),
    (select l.q from gf_look l where l.pid = t.pid and l.mode = p_mode and l.scope = t.sc and l.fish = t.fish and abs(l.score - t.score) < 0.05)
  from top t left join wins w on w.pid = t.pid order by t.score desc, t.u asc;
end $$;

grant execute on function public.gf_set_look(text, text, boolean, numeric, text, jsonb) to anon, authenticated;
grant execute on function public.gf_top_cc3(text, boolean, boolean) to anon, authenticated;
