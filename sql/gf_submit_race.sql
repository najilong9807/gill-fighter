-- 1.1.38 부하 점검(12/2): 같은 사람(pid)의 '첫 기록'이 동시에 두 번 들어오면(재시도 · 두 기기 · 판 끝 + 다시 보내기)
-- select ... for update 가 둘 다 '없음'을 보고 둘 다 insert → 하나가 duplicate key 오류로 실패(첫 기록이 랭킹에 안 들어갈 수 있음).
-- 로컬 복제본에 100명 동시 부하에서 20초에 2번 재현. → 처음 넣을 때 on conflict 로 더 높은 점수만 남김(나머지 규칙 그대로)
create or replace function public.gf_submit(p_pid text, p_mode text, p_nick text, p_fish text, p_score numeric) returns table(rank bigint, total bigint, best numeric) language plpgsql security definer set search_path to 'public' as $$
declare cap numeric; cur public.gf_scores%rowtype; s numeric;
begin
  if p_mode not in ('single','multi','camp','surv','puz','puzs') then raise exception 'bad mode'; end if;
  if p_pid is null or p_pid !~ '^[a-z0-9]{12,40}$' then raise exception 'bad pid'; end if;
  cap := case when p_mode in ('single','puz') then 1000000 when p_mode = 'camp' then 29799 when p_mode = 'surv' then 30999 when p_mode = 'puzs' then 10000 else 5000 end;
  s := round(coalesce(p_score,0)::numeric, 1);
  if s < 0 or s > cap then raise exception 'out of range'; end if;
  if p_mode = 'camp' and (s <> floor(s) or mod(s,100) > 99 or floor(s/100) > mod(s,100)*3) then raise exception 'out of range'; end if;
  if p_mode = 'surv' and (s <> floor(s) or s < 1000) then raise exception 'out of range'; end if;
  if p_mode in ('puz','puzs') and s <> floor(s) then raise exception 'out of range'; end if;
  select * into cur from public.gf_scores where pid = p_pid and mode = p_mode for update;
  if not found then
    insert into public.gf_scores(pid, mode, nick, fish, score) values (p_pid, p_mode, left(coalesce(p_nick,''),12), left(coalesce(p_fish,''),24), s)
      on conflict (pid, mode) do update set score = excluded.score, nick = excluded.nick, fish = excluded.fish, updated_at = now() where gf_scores.score < excluded.score;
  elsif s > cur.score then
    update public.gf_scores set score = s, nick = left(coalesce(p_nick,''),12), fish = left(coalesce(p_fish,''),24), updated_at = now() where pid = p_pid and mode = p_mode;
  elsif cur.updated_at > now() - interval '20 seconds' then null;
  elsif coalesce(p_nick,'') <> cur.nick then
    update public.gf_scores set nick = left(coalesce(p_nick,''),12) where pid = p_pid and mode = p_mode;
  end if;
  return query select (select count(*) + 1 from public.gf_scores g where g.mode = p_mode and g.score > m.score), (select count(*) from public.gf_scores g where g.mode = p_mode), m.score
    from public.gf_scores m where m.pid = p_pid and m.mode = p_mode;
end $$;

create or replace function public.gf_submit_week(p_pid text, p_mode text, p_nick text, p_fish text, p_score numeric) returns table(rank bigint, total bigint, best numeric) language plpgsql security definer set search_path to 'public' as $$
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
    insert into public.gf_week(pid, mode, wk, nick, fish, score) values (p_pid, p_mode, w, left(coalesce(p_nick,''),12), left(coalesce(p_fish,''),24), s)
      on conflict (pid, mode, wk) do update set score = excluded.score, nick = excluded.nick, fish = excluded.fish, updated_at = now() where gf_week.score < excluded.score;
  elsif s > cur.score then
    update public.gf_week set score = s, nick = left(coalesce(p_nick,''),12), fish = left(coalesce(p_fish,''),24), updated_at = now() where pid = p_pid and mode = p_mode and wk = w;
  elsif cur.updated_at > now() - interval '20 seconds' then null;
  elsif coalesce(p_nick,'') <> cur.nick then
    update public.gf_week set nick = left(coalesce(p_nick,''),12) where pid = p_pid and mode = p_mode and wk = w;
  end if;
  return query select (select count(*) + 1 from public.gf_week g where g.mode = p_mode and g.wk = w and g.score > m.score), (select count(*) from public.gf_week g where g.mode = p_mode and g.wk = w), m.score
    from public.gf_week m where m.pid = p_pid and m.mode = p_mode and m.wk = w;
end $$;
