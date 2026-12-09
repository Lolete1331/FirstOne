-- Feed en vivo con foto de perfil: recent_claims y el aviso en tiempo real (broadcast_claim) llevan `avatar`
-- (null si no tiene foto o está oculta por denuncias).
drop function if exists public.recent_claims(int, boolean);
create function public.recent_claims(p_limit int default 30, p_only_firsts boolean default false)
returns table (id bigint, word text, year smallint, "position" int, claimed_at timestamptz, username text, country char(2), avatar text)
language sql stable as $$
  select c.id, c.word, c.year, c.position, c.claimed_at, p.username, p.country,
         case when p.avatar_hidden then null else p.avatar_path end
  from public.claims c left join public.profiles p on p.id = c.user_id
  where (not p_only_firsts or c.position = 1)
    and not exists (select 1 from public.hidden_words h where h.word = c.word)
  order by c.claimed_at desc
  limit least(greatest(p_limit, 1), 100)
$$;
grant execute on function public.recent_claims(int, boolean) to anon, authenticated, service_role;

create or replace function public.broadcast_claim()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_payload jsonb;
begin
  if exists (select 1 from public.hidden_words where word = new.word) then
    return null;
  end if;
  select jsonb_build_object(
    'id', new.id, 'word', new.word, 'year', new.year, 'position', new.position,
    'claimed_at', new.claimed_at, 'username', p.username, 'country', p.country,
    'avatar', case when p.avatar_hidden then null else p.avatar_path end
  ) into v_payload
  from public.profiles p where p.id = new.user_id;
  begin
    perform realtime.send(v_payload, 'claim', 'live-feed', false);
  exception when others then
    raise warning 'broadcast_claim: %', sqlerrm;
  end;
  return null;
end;
$$;
