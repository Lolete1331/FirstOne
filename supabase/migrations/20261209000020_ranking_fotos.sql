-- Ranking con foto de perfil: top_users devuelve también la ruta de la foto (null si no tiene o está oculta por denuncias).
drop function if exists public.top_users(int, int);
create function public.top_users(p_year int default null, p_limit int default 50)
returns table (rank bigint, username text, country char(2), medals bigint, words bigint, avatar text)
language sql stable as $$
  with y as (select coalesce(p_year, public.current_game_year()) as v),
  agg as (
    select c.user_id,
           count(*) filter (where c.position = 1) as medals,
           count(*) as words,
           min(c.claimed_at) filter (where c.position = 1) as first_medal
    from public.claims c, y where c.year = y.v and c.user_id is not null
    group by c.user_id
  )
  select rank() over (order by a.medals desc, a.words desc) as rank,
         p.username, p.country, a.medals, a.words,
         case when p.avatar_hidden then null else p.avatar_path end as avatar
  from agg a join public.profiles p on p.id = a.user_id
  order by a.medals desc, a.words desc, a.first_medal asc nulls last
  limit least(greatest(p_limit, 1), 200)
$$;
grant execute on function public.top_users(int, int) to anon, authenticated, service_role;
