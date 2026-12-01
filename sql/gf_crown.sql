-- 1.1.37 왕관: 랭킹에 왕관 등급(싱글 최고 점수 Ⅰ~Ⅷ)과 역대 주간 1위 횟수, 내 주간 1위 횟수(전용 꾸미기 열기)
-- 읽기만 하는 함수 2개 추가(기존 함수 · 표는 바꾸지 않음). 옛 앱은 gf_top_cc 를 그대로 씀
-- 주간 1위 = 끝난 주(gf_wk(false) 보다 앞, 'YYYY-Www' 꼴만 — 시험 '0000-TEST' 빠짐)마다 모드(single · multi · puz)별 1등(점수 높은 순, 같으면 먼저 올린 사람)
create or replace function public.gf_top_cc2(p_mode text, p_week boolean default false, p_prev boolean default false)
returns table(nick text, fish text, score numeric, cc text, ct int, w1 int)
language sql stable security definer set search_path to 'public' as $$
  with base as (
    select s.pid, s.nick, s.fish, s.score, coalesce(c.cc, '') as cc, s.updated_at as u
    from gf_scores s left join gf_cc c on c.pid = s.pid
    where not p_week and s.mode = p_mode
    union all
    select g.pid, g.nick, g.fish, g.score, coalesce(c.cc, ''), g.updated_at
    from gf_week g left join gf_cc c on c.pid = g.pid
    where p_week and g.mode = p_mode and g.wk = gf_wk(p_prev)
  ), top as (select * from base order by score desc, u asc limit 30),
  champ as (
    select distinct on (mode, wk) pid from gf_week
    where mode in ('single','multi','puz') and wk ~ '^[0-9]{4}-W[0-9]{2}$' and wk < gf_wk(false)
    order by mode, wk, score desc, updated_at asc
  ), wins as (select pid, count(*)::int as n from champ where pid in (select pid from top) group by pid)
  select t.nick, t.fish, t.score, t.cc,
    (select count(*)::int from unnest(array[300,1000,2500,5000,10000,25000,60000,150000]) th
      where th <= coalesce((select s2.score from gf_scores s2 where s2.pid = t.pid and s2.mode = 'single'), 0)),
    coalesce(w.n, 0)
  from top t left join wins w on w.pid = t.pid
  order by t.score desc, t.u asc
$$;

create or replace function public.gf_my_crown(p_pid text)
returns table(w1 int, ws int, wm int, wp int)
language sql stable security definer set search_path to 'public' as $$
  with champ as (
    select distinct on (mode, wk) pid, mode from gf_week
    where mode in ('single','multi','puz') and wk ~ '^[0-9]{4}-W[0-9]{2}$' and wk < gf_wk(false)
    order by mode, wk, score desc, updated_at asc
  )
  select count(*)::int, (count(*) filter (where mode = 'single'))::int, (count(*) filter (where mode = 'multi'))::int, (count(*) filter (where mode = 'puz'))::int
  from champ where pid = p_pid
$$;
