-- 1.1.37 먹이사슬 퍼즐 랭킹: 클래식 'puz'(역대 · 이번 주, 한 판 최고 점수) · 스테이지 'puzs'(역대만, 깬 단계 수)
-- 표 모드 검사와 올리기 함수 두 개만 넓힘(나머지 모드 규칙 그대로) — 옛 앱은 영향 없음
alter table public.gf_scores drop constraint if exists gf_scores_mode_check;
alter table public.gf_scores add constraint gf_scores_mode_check check (mode = any (array['single','multi','camp','surv','puz','puzs']));
alter table public.gf_week drop constraint if exists gf_week_mode_check;
alter table public.gf_week add constraint gf_week_mode_check check (mode = any (array['single','multi','puz']));

create or replace function public.gf_submit(p_pid text, p_mode text, p_nick text, p_fish text, p_score numeric)
 returns table(rank bigint, total bigint, best numeric)
 language plpgsql security definer set search_path to 'public'
as $function$
declare cap numeric; cur public.gf_scores%rowtype; s numeric;
begin
  if p_mode not in ('single','multi','camp','surv','puz','puzs') then raise exception 'bad mode'; end if;
  if p_pid is null or p_pid !~ '^[a-z0-9]{12,40}$' then raise exception 'bad pid'; end if;
  -- 1.1.23: 심해 생존 30장까지(챕터×1000 + 초) · 더 좋은 기록은 20초 안이어도 받음(이름만 바꾸는 요청만 20초 제한)
  -- 1.1.37: 퍼즐 클래식 한 판 점수(최대 100만) · 스테이지 깬 단계 수(정수, 최대 10000)
  cap := case when p_mode in ('single','puz') then 1000000 when p_mode = 'camp' then 29799 when p_mode = 'surv' then 30999 when p_mode = 'puzs' then 10000 else 5000 end;
  s := round(coalesce(p_score,0)::numeric, 1);
  if s < 0 or s > cap then raise exception 'out of range'; end if;
  if p_mode = 'camp' and (s <> floor(s) or mod(s,100) > 99 or floor(s/100) > mod(s,100)*3) then raise exception 'out of range'; end if;
  if p_mode = 'surv' and (s <> floor(s) or s < 1000) then raise exception 'out of range'; end if;
  if p_mode in ('puz','puzs') and s <> floor(s) then raise exception 'out of range'; end if;
  select * into cur from public.gf_scores where pid = p_pid and mode = p_mode for update;
  if not found then
    insert into public.gf_scores(pid, mode, nick, fish, score) values (p_pid, p_mode, left(coalesce(p_nick,''),12), left(coalesce(p_fish,''),24), s);
  elsif s > cur.score then
    update public.gf_scores set score = s, nick = left(coalesce(p_nick,''),12), fish = left(coalesce(p_fish,''),24), updated_at = now() where pid = p_pid and mode = p_mode;
  elsif cur.updated_at > now() - interval '20 seconds' then
    null;
  elsif coalesce(p_nick,'') <> cur.nick then
    update public.gf_scores set nick = left(coalesce(p_nick,''),12) where pid = p_pid and mode = p_mode;
  end if;
  return query select (select count(*) + 1 from public.gf_scores g where g.mode = p_mode and g.score > m.score), (select count(*) from public.gf_scores g where g.mode = p_mode), m.score
    from public.gf_scores m where m.pid = p_pid and m.mode = p_mode;
end $function$;

create or replace function public.gf_submit_week(p_pid text, p_mode text, p_nick text, p_fish text, p_score numeric)
 returns table(rank bigint, total bigint, best numeric)
 language plpgsql security definer set search_path to 'public'
as $function$
declare cap numeric; cur public.gf_week%rowtype; s numeric; w text := public.gf_wk(false);
begin
  if p_mode not in ('single','multi','puz') then raise exception 'bad mode'; end if;
  if p_pid is null or p_pid !~ '^[a-z0-9]{12,40}$' then raise exception 'bad pid'; end if;
  cap := case when p_mode in ('single','puz') then 1000000 else 5000 end;
  s := round(coalesce(p_score,0)::numeric, 1);
  if s < 0 or s > cap then raise exception 'out of range'; end if;
  if p_mode = 'puz' and s <> floor(s) then raise exception 'out of range'; end if;
  select * into cur from public.gf_week where pid = p_pid and mode = p_mode and wk = w for update;
  if not found then
    insert into public.gf_week(pid, mode, wk, nick, fish, score) values (p_pid, p_mode, w, left(coalesce(p_nick,''),12), left(coalesce(p_fish,''),24), s);
  elsif s > cur.score then
    update public.gf_week set score = s, nick = left(coalesce(p_nick,''),12), fish = left(coalesce(p_fish,''),24), updated_at = now() where pid = p_pid and mode = p_mode and wk = w;
  elsif cur.updated_at > now() - interval '20 seconds' then
    null;
  elsif coalesce(p_nick,'') <> cur.nick then
    update public.gf_week set nick = left(coalesce(p_nick,''),12) where pid = p_pid and mode = p_mode and wk = w;
  end if;
  return query select (select count(*) + 1 from public.gf_week g where g.mode = p_mode and g.wk = w and g.score > m.score), (select count(*) from public.gf_week g where g.mode = p_mode and g.wk = w), m.score
    from public.gf_week m where m.pid = p_pid and m.mode = p_mode and m.wk = w;
end $function$;
