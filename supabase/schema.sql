-- ============================================================================
-- Macondo Digital · Esquema de base de datos para Supabase (PostgreSQL)
-- Programa de estímulos Macondo Cultural 2026 · Gobernación del Magdalena
-- ----------------------------------------------------------------------------
-- Cómo usarlo:
--   1. Crea un proyecto en https://supabase.com
--   2. Abre el editor SQL (SQL Editor) del proyecto.
--   3. Pega y ejecuta TODO este archivo.
--   4. (Opcional) Ejecuta supabase/seed_demo.sql para cargar 30 perfiles de
--      ejemplo marcados como "DATOS DE EJEMPLO".
--   5. Crea el usuario administrador en Authentication > Users y agrégalo a
--      la tabla public.admins (ver README).
-- ============================================================================

-- Extensiones necesarias para UUID y búsquedas sin tildes.
create extension if not exists "pgcrypto";
create extension if not exists "unaccent";

-- ============================================================================
-- 1. Tablas
-- ============================================================================

create table if not exists public.municipios (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  slug text not null unique,
  lat double precision not null,
  lng double precision not null,
  created_at timestamptz not null default now()
);

create table if not exists public.disciplinas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  slug text not null unique,
  icono text not null default 'sparkles',
  color text not null default 'sun',
  created_at timestamptz not null default now()
);

create table if not exists public.perfiles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nombre text not null,
  -- El documento es de uso interno: nunca se muestra en el sitio público.
  documento text,
  disciplina_id uuid not null references public.disciplinas(id) on update cascade,
  municipio_id uuid not null references public.municipios(id) on update cascade,
  zona text not null default 'urbana' check (zona in ('urbana', 'rural')),
  descripcion text not null,
  biografia text,
  foto_url text,
  telefono text,
  whatsapp text,
  email text,
  instagram text,
  facebook text,
  sitio_web text,
  estado text not null default 'pendiente'
    check (estado in ('pendiente', 'aprobado', 'rechazado')),
  destacado boolean not null default false,
  es_ejemplo boolean not null default false,
  acepta_datos boolean not null default false,
  acepta_datos_en timestamptz,
  aprobado_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.servicios (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid not null references public.perfiles(id) on delete cascade,
  titulo text not null,
  descripcion text not null,
  precio_referencia numeric(12, 2),
  moneda text not null default 'COP',
  orden integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.perfil_media (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid not null references public.perfiles(id) on delete cascade,
  url text not null,
  alt text not null default '',
  orden integer not null default 0,
  created_at timestamptz not null default now()
);

-- Lista de personas autorizadas para administrar el panel. Se apoya en
-- Supabase Auth: user_id debe existir en auth.users.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  nombre text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 2. Índices
-- ============================================================================

create index if not exists perfiles_estado_idx on public.perfiles (estado);
create index if not exists perfiles_destacado_idx on public.perfiles (destacado);
create index if not exists perfiles_disciplina_idx on public.perfiles (disciplina_id);
create index if not exists perfiles_municipio_idx on public.perfiles (municipio_id);
create index if not exists perfiles_created_at_idx on public.perfiles (created_at desc);
create index if not exists servicios_perfil_idx on public.servicios (perfil_id);
create index if not exists perfil_media_perfil_idx on public.perfil_media (perfil_id);

-- Búsqueda de texto sencilla para el directorio.
create index if not exists perfiles_busqueda_idx on public.perfiles
  using gin (to_tsvector('spanish', coalesce(nombre, '') || ' ' || coalesce(descripcion, '') || ' ' || coalesce(biografia, '')));

-- ============================================================================
-- 3. Funciones y disparadores
-- ============================================================================

create or replace function public.actualizar_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists perfiles_updated_at on public.perfiles;
create trigger perfiles_updated_at
before update on public.perfiles
for each row execute function public.actualizar_updated_at();

-- Devuelve true si el usuario autenticado está en la lista de administradores.
create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- ============================================================================
-- 4. Seguridad a nivel de fila (RLS)
-- ============================================================================
-- El sitio público lee únicamente perfiles aprobados. Las escrituras del
-- formulario y del panel administrativo se hacen desde el servidor con la
-- llave de servicio (service_role), que evita RLS. Las políticas siguientes
-- protegen además el acceso directo con la llave anónima.

alter table public.municipios enable row level security;
alter table public.disciplinas enable row level security;
alter table public.perfiles enable row level security;
alter table public.servicios enable row level security;
alter table public.perfil_media enable row level security;
alter table public.admins enable row level security;

-- Limpieza idempotente de políticas.
drop policy if exists "municipios lectura publica" on public.municipios;
drop policy if exists "municipios escritura admin" on public.municipios;
drop policy if exists "disciplinas lectura publica" on public.disciplinas;
drop policy if exists "disciplinas escritura admin" on public.disciplinas;
drop policy if exists "perfiles lectura publica" on public.perfiles;
drop policy if exists "perfiles escritura admin" on public.perfiles;
drop policy if exists "servicios lectura publica" on public.servicios;
drop policy if exists "servicios escritura admin" on public.servicios;
drop policy if exists "media lectura publica" on public.perfil_media;
drop policy if exists "media escritura admin" on public.perfil_media;
drop policy if exists "admins lectura propia" on public.admins;

-- Catálogos: lectura pública, escritura solo administradores.
create policy "municipios lectura publica"
  on public.municipios for select
  to anon, authenticated
  using (true);

create policy "municipios escritura admin"
  on public.municipios for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

create policy "disciplinas lectura publica"
  on public.disciplinas for select
  to anon, authenticated
  using (true);

create policy "disciplinas escritura admin"
  on public.disciplinas for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

-- Perfiles: el público solo ve los aprobados. Los administradores ven todo.
create policy "perfiles lectura publica"
  on public.perfiles for select
  to anon, authenticated
  using (estado = 'aprobado' or public.es_admin());

create policy "perfiles escritura admin"
  on public.perfiles for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

-- Servicios y galería: visibles si el perfil asociado está aprobado.
create policy "servicios lectura publica"
  on public.servicios for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.perfiles p
      where p.id = servicios.perfil_id
        and (p.estado = 'aprobado' or public.es_admin())
    )
  );

create policy "servicios escritura admin"
  on public.servicios for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

create policy "media lectura publica"
  on public.perfil_media for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.perfiles p
      where p.id = perfil_media.perfil_id
        and (p.estado = 'aprobado' or public.es_admin())
    )
  );

create policy "media escritura admin"
  on public.perfil_media for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

-- La tabla de administradores solo es legible por su propio titular.
-- La escritura se realiza desde el panel de Supabase o con service_role.
create policy "admins lectura propia"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

-- ============================================================================
-- 5. Almacenamiento de imágenes
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'imagenes',
  'imagenes',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "imagenes lectura publica" on storage.objects;
drop policy if exists "imagenes escritura admin" on storage.objects;
drop policy if exists "imagenes actualizacion admin" on storage.objects;
drop policy if exists "imagenes borrado admin" on storage.objects;

create policy "imagenes lectura publica"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'imagenes');

create policy "imagenes escritura admin"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'imagenes' and public.es_admin());

create policy "imagenes actualizacion admin"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'imagenes' and public.es_admin())
  with check (bucket_id = 'imagenes' and public.es_admin());

create policy "imagenes borrado admin"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'imagenes' and public.es_admin());

-- ============================================================================
-- 6. Datos base: 30 municipios del Magdalena
-- ============================================================================

insert into public.municipios (nombre, slug, lat, lng) values
  ('Santa Marta', 'santa-marta', 11.2404, -74.1990),
  ('Aracataca', 'aracataca', 10.5917, -74.1875),
  ('Ariguaní', 'ariguani', 10.0667, -74.0167),
  ('Cerro de San Antonio', 'cerro-de-san-antonio', 10.3167, -74.8500),
  ('Chibolo', 'chibolo', 10.0667, -74.6167),
  ('Ciénaga', 'cienaga', 11.0069, -74.2478),
  ('Concordia', 'concordia', 10.2667, -74.8333),
  ('El Banco', 'el-banco', 9.0000, -73.9750),
  ('El Piñón', 'el-pinon', 10.3333, -74.5667),
  ('El Retén', 'el-reten', 10.6167, -74.2667),
  ('Fundación', 'fundacion', 10.5167, -74.1833),
  ('Guamal', 'guamal', 9.1500, -74.2333),
  ('Nueva Granada', 'nueva-granada', 9.8000, -74.3833),
  ('Pedraza', 'pedraza', 10.1833, -74.9167),
  ('Pijiño del Carmen', 'pijino-del-carmen', 9.3167, -74.4667),
  ('Pivijay', 'pivijay', 10.4667, -74.6167),
  ('Plato', 'plato', 9.7833, -74.7833),
  ('Pueblo Viejo', 'pueblo-viejo', 11.0000, -74.2833),
  ('Remolino', 'remolino', 10.6667, -74.6333),
  ('Sabanas de San Ángel', 'sabanas-de-san-angel', 10.1500, -74.3167),
  ('Salamina', 'salamina', 10.4833, -74.8000),
  ('San Sebastián de Buenavista', 'san-sebastian-de-buenavista', 9.2333, -74.3833),
  ('San Zenón', 'san-zenon', 9.2667, -74.5000),
  ('Santa Ana', 'santa-ana', 9.3167, -74.5667),
  ('Santa Bárbara de Pinto', 'santa-barbara-de-pinto', 9.4500, -74.7000),
  ('Sitionuevo', 'sitionuevo', 10.7667, -74.7167),
  ('Tenerife', 'tenerife', 9.9000, -74.8667),
  ('Zapayán', 'zapayan', 10.1667, -74.5000),
  ('Zona Bananera', 'zona-bananera', 10.7667, -74.1500),
  ('Algarrobo', 'algarrobo', 10.2000, -74.0333)
on conflict (slug) do update
  set nombre = excluded.nombre,
      lat = excluded.lat,
      lng = excluded.lng;

-- ============================================================================
-- 7. Datos base: disciplinas
-- ============================================================================

insert into public.disciplinas (nombre, slug, icono, color) values
  ('Artesanías y oficios', 'artesanias-y-oficios', 'pot', 'clay'),
  ('Música', 'musica', 'drum', 'coral'),
  ('Danza', 'danza', 'dance', 'mango'),
  ('Literatura y oralidad', 'literatura-y-oralidad', 'book', 'sky'),
  ('Gastronomía', 'gastronomia', 'food', 'leaf'),
  ('Audiovisual', 'audiovisual', 'film', 'jungle'),
  ('Artes visuales', 'artes-visuales', 'palette', 'sun'),
  ('Teatro y circo', 'teatro-y-circo', 'mask', 'clay'),
  ('Patrimonio y memoria', 'patrimonio-y-memoria', 'spiral', 'sky'),
  ('Diseño y moda', 'diseno-y-moda', 'needle', 'mango'),
  ('Gestión cultural', 'gestion-cultural', 'hands', 'leaf')
on conflict (slug) do update
  set nombre = excluded.nombre,
      icono = excluded.icono,
      color = excluded.color;

-- ============================================================================
-- 8. Notas finales
-- ============================================================================
-- · Para convertir a una persona en administradora:
--     insert into public.admins (user_id, email, nombre)
--     select id, email, 'Nombre' from auth.users where email = 'admin@dominio.com'
--     on conflict (user_id) do nothing;
-- · No desactives RLS. El servidor usa SUPABASE_SERVICE_ROLE_KEY para las
--   operaciones administrativas y de registro público.
-- · Revisa la política de tratamiento de datos (página /privacidad) con la
--   oficina jurídica antes de publicar el sitio.
