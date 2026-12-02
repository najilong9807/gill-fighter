-- 1.1.38 부하 점검(12/2, 동시 100명 가정): 랭킹(gf_top_cc2) · 내 왕관(gf_my_crown)이 부를 때마다 gf_week 전체(지난 모든 주)를 훑어
-- '주마다 1등'을 다시 계산함 → 1년치(15만 줄)면 한 번 0.16초, 동시 15명이면 1.4초, 100명이면 10초(anon 제한 3초에 걸려 랭킹이 안 뜸)
-- → 지난 주 1등은 바뀌지 않으니 gf_champ 표에 한 번만 적어 두고 읽기만. 새 주가 시작되면 첫 호출이 지난 주만 채움(따로 예약 작업 필요 없음)
create table if not exists public.gf_champ(mode text not null, wk text not null, pid text not null, primary key(mode, wk));
create index if not exists gf_champ_pid on public.gf_champ(pid);
alter table public.gf_champ enable row level security;

-- 아직 안 적힌 지난 주만 채움(이미 있으면 아무것도 안 함 · 동시에 불려도 on conflict 로 한 번만)
create or replace function public.gf_champ_fill() returns void language sql security definer set search_path to 'public' as $$
  insert into gf_champ(mode, wk, pid)
  select distinct on (g.mode, g.wk) g.mode, g.wk, g.pid from gf_week g
  where g.mode in ('single','multi','puz') and g.wk ~ '^[0-9]{4}-W[0-9]{2}$' and g.wk < gf_wk(false)
    and not exists(select 1 from gf_champ c where c.mode = g.mode and c.wk = g.wk)
  order by g.mode, g.wk, g.score desc, g.updated_at asc
  on conflict do nothing $$;

create or replace function public.gf_my_crown(p_pid text) returns table(w1 int, ws int, wm int, wp int) language plpgsql security definer set search_path to 'public' as $$
begin
  if not exists(select 1 from gf_champ where wk = gf_wk(true)) then perform gf_champ_fill(); end if;
  return query select count(*)::int, (count(*) filter (where mode = 'single'))::int, (count(*) filter (where mode = 'multi'))::int, (count(*) filter (where mode = 'puz'))::int
    from gf_champ where pid = p_pid;
end $$;

create or replace function public.gf_top_cc2(p_mode text, p_week boolean default false, p_prev boolean default false) returns table(nick text, fish text, score numeric, cc text, ct int, w1 int) language plpgsql security definer set search_path to 'public' as $$
begin
  if not exists(select 1 from gf_champ where wk = gf_wk(true)) then perform gf_champ_fill(); end if;
  return query
  with base as (
    select s.pid, s.nick, s.fish, s.score, coalesce(c.cc, '') as cc, s.updated_at as u from gf_scores s left join gf_cc c on c.pid = s.pid where not p_week and s.mode = p_mode
    union all
    select g.pid, g.nick, g.fish, g.score, coalesce(c.cc, ''), g.updated_at from gf_week g left join gf_cc c on c.pid = g.pid where p_week and g.mode = p_mode and g.wk = gf_wk(p_prev)
  ), top as (select * from base b order by b.score desc, b.u asc limit 30),
  wins as (select h.pid, count(*)::int as n from gf_champ h where h.pid in (select t0.pid from top t0) group by h.pid)
  select t.nick, t.fish, t.score, t.cc,
    (select count(*)::int from unnest(array[300,1000,2500,5000,10000,25000,60000,150000]) th where th <= coalesce((select s2.score from gf_scores s2 where s2.pid = t.pid and s2.mode = 'single'), 0)),
    coalesce(w.n, 0)
  from top t left join wins w on w.pid = t.pid order by t.score desc, t.u asc;
end $$;
-- 주의: 지난주 기록은 바뀌지 않는다는 전제(gf_submit_week 는 이번 주만 씀). 지난주 기록을 손으로 고쳤다면 delete from gf_champ where wk = '<그 주>'; 후 select gf_champ_fill();
