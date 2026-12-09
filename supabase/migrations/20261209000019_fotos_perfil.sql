-- Fotos de perfil (9-dic-2026).
-- La foto la sube el servidor (/api/avatar, con la clave secreta) después de comprobar quién eres, el tamaño y el
-- tipo de archivo; el navegador la recorta y la reduce antes (256×256, sin datos de ubicación).
-- Moderación: cualquiera con cuenta puede denunciar una foto; con 3 denuncias de personas distintas se oculta sola
-- hasta que un admin la revise.

alter table public.profiles
  add column avatar_path       text,          -- ruta dentro del almacén «avatars» (p. ej. <id>/<aleatorio>.webp)
  add column avatar_hidden     boolean not null default false,
  add column avatar_updated_at timestamptz,
  add column avatar_changes    smallint not null default 0,
  add column avatar_changes_on date;

-- Desde la app nadie puede tocar estos campos directamente: solo el servidor y las funciones de abajo.
create or replace function public.profiles_protect_avatar_fields()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.avatar_path := null;
      new.avatar_hidden := false;
      new.avatar_updated_at := null;
      new.avatar_changes := 0;
      new.avatar_changes_on := null;
    elsif new.avatar_path is distinct from old.avatar_path
       or new.avatar_hidden is distinct from old.avatar_hidden
       or new.avatar_updated_at is distinct from old.avatar_updated_at
       or new.avatar_changes is distinct from old.avatar_changes
       or new.avatar_changes_on is distinct from old.avatar_changes_on then
      raise exception 'forbidden' using hint = 'La foto se cambia desde el perfil.';
    end if;
  end if;
  return new;
end;
$$;
create trigger profiles_protect_avatar_fields
  before insert or update on public.profiles
  for each row execute function public.profiles_protect_avatar_fields();

create table public.avatar_reports (
  target_id   uuid not null references public.profiles (id) on delete cascade,
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (target_id, reporter_id)
);
create index avatar_reports_reporter_idx on public.avatar_reports (reporter_id, created_at);
alter table public.avatar_reports enable row level security;   -- solo vía funciones

-- La usa el servidor (clave secreta) al subir o quitar la foto. Devuelve la ruta anterior para borrarla del almacén.
create or replace function public.set_avatar(p_user_id uuid, p_path text)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare p public.profiles; v_old text;
begin
  select * into p from public.profiles where id = p_user_id for update;
  if p.id is null then return jsonb_build_object('status', 'no_profile'); end if;
  if p.banned_at is not null then return jsonb_build_object('status', 'banned'); end if;
  if p_path is not null then
    if p_path !~ ('^' || p_user_id::text || '/[A-Za-z0-9_-]{8,40}\.(webp|jpg)$') then
      return jsonb_build_object('status', 'invalid');
    end if;
    -- Como mucho 10 cambios al día.
    if p.avatar_changes_on = current_date and p.avatar_changes >= 10 then
      return jsonb_build_object('status', 'rate_limited');
    end if;
  end if;
  v_old := p.avatar_path;
  update public.profiles set
    avatar_path = p_path,
    avatar_hidden = false,
    avatar_updated_at = case when p_path is null then null else now() end,
    avatar_changes = case when p_path is null then avatar_changes
                          when avatar_changes_on = current_date then avatar_changes + 1 else 1 end,
    avatar_changes_on = case when p_path is null then avatar_changes_on else current_date end
  where id = p_user_id;
  -- Foto nueva: las denuncias de la anterior ya no cuentan.
  delete from public.avatar_reports where target_id = p_user_id;
  return jsonb_build_object('status', 'ok', 'old', v_old);
end;
$$;

-- Denunciar la foto de alguien. Con 3 denuncias distintas se oculta hasta que la revise un admin.
create or replace function public.report_avatar(p_username text)
returns text
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_target public.profiles; n int;
begin
  if v_uid is null then raise exception 'Tienes que entrar con tu cuenta'; end if;
  select * into v_target from public.profiles where lower(username) = lower(p_username);
  if v_target.id is null or v_target.avatar_path is null then return 'no_photo'; end if;
  if v_target.id = v_uid then return 'own'; end if;
  if (select count(*) from public.avatar_reports where reporter_id = v_uid and created_at > now() - interval '1 day') >= 20 then
    raise exception 'Has hecho muchas denuncias hoy. Inténtalo mañana.';
  end if;
  insert into public.avatar_reports (target_id, reporter_id) values (v_target.id, v_uid) on conflict do nothing;
  select count(*) into n from public.avatar_reports where target_id = v_target.id;
  if n >= 3 and not v_target.avatar_hidden then
    update public.profiles set avatar_hidden = true where id = v_target.id;
  end if;
  return 'reported';
end;
$$;

-- Panel de admin: fotos con denuncias.
create or replace function public.admin_avatar_reports()
returns table (username text, avatar_path text, avatar_hidden boolean, reports bigint, last_report timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.assert_admin();
  return query
    select p.username, p.avatar_path, p.avatar_hidden, count(r.*), max(r.created_at)
    from public.avatar_reports r join public.profiles p on p.id = r.target_id
    where p.avatar_path is not null
    group by p.id
    order by p.avatar_hidden desc, count(r.*) desc, max(r.created_at) desc
    limit 100;
end;
$$;

-- El admin decide: quitar la foto (p_keep = false) o dejarla (p_keep = true, borra las denuncias).
-- Devuelve la ruta de la foto quitada para que el servidor la borre del almacén.
create or replace function public.admin_moderate_avatar(p_username text, p_keep boolean)
returns text
language plpgsql security definer set search_path = public as $$
declare v_admin uuid := public.assert_admin(); v_target public.profiles;
begin
  select * into v_target from public.profiles where lower(username) = lower(p_username) for update;
  if v_target.id is null then raise exception 'No existe ese jugador'; end if;
  delete from public.avatar_reports where target_id = v_target.id;
  if p_keep then
    update public.profiles set avatar_hidden = false where id = v_target.id;
  else
    update public.profiles set avatar_path = null, avatar_hidden = false, avatar_updated_at = null where id = v_target.id;
  end if;
  insert into public.admin_log (admin_id, action, target, details)
    values (v_admin, case when p_keep then 'avatar_keep' else 'avatar_remove' end, v_target.username,
            jsonb_build_object('path', v_target.avatar_path));
  return case when p_keep then null else v_target.avatar_path end;
end;
$$;

revoke all on function public.set_avatar(uuid, text) from public, anon, authenticated;
grant execute on function public.set_avatar(uuid, text) to service_role;
revoke all on function public.report_avatar(text), public.admin_avatar_reports(), public.admin_moderate_avatar(text, boolean) from public, anon;
grant execute on function public.report_avatar(text), public.admin_avatar_reports(), public.admin_moderate_avatar(text, boolean) to authenticated;
revoke all on function public.profiles_protect_avatar_fields() from public, anon, authenticated;

-- Almacén público de fotos (solo existe en Supabase; en la base de pruebas no hay almacén).
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('avatars', 'avatars', true, 204800, array['image/webp', 'image/jpeg'])
    on conflict (id) do update set public = true, file_size_limit = 204800, allowed_mime_types = array['image/webp', 'image/jpeg'];
  end if;
end;
$$;

-- El perfil público incluye la foto (si no está oculta por denuncias).
drop function public.user_profile(text);
create function public.user_profile(p_username text)
returns table (username text, country char(2), created_at timestamptz,
               medals_total bigint, words_total bigint, medals_this_year bigint, avatar text)
language sql stable as $$
  select p.username, p.country, p.created_at,
         count(c.id) filter (where c.position = 1),
         count(c.id),
         count(c.id) filter (where c.position = 1 and c.year = public.current_game_year()),
         case when p.avatar_hidden then null else p.avatar_path end
  from public.profiles p left join public.claims c on c.user_id = p.id
  where lower(p.username) = lower(p_username)
  group by p.id
$$;
