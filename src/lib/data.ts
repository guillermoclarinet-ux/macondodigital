import "server-only";

import { DISCIPLINAS, MUNICIPIOS, PERFILES_POR_PAGINA } from "./constants";
import { PERFILES_DEMO } from "@/data/demo";
import type {
  Disciplina,
  Estadisticas,
  Municipio,
  PaginaPerfiles,
  Perfil,
  PerfilFiltros,
  ServicioCatalogo,
} from "./types";
import { normalizarTexto } from "./utils";
import { isSupabaseConfigured } from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";
import { createSupabaseAdminClient } from "./supabase/admin";

const SELECT_PERFIL =
  "*, disciplinas(*), municipios(*), servicios(*), perfil_media(*)";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Fila = any;

function mapPerfil(fila: Fila): Perfil {
  const disciplinaDb = fila.disciplinas ?? {};
  const municipioDb = fila.municipios ?? {};
  const disciplina =
    DISCIPLINAS.find((d) => d.slug === disciplinaDb.slug) ??
    ({
      id: String(disciplinaDb.id ?? "sin-disciplina"),
      nombre: String(disciplinaDb.nombre ?? "Sin disciplina"),
      slug: String(disciplinaDb.slug ?? "sin-disciplina"),
      icono: "sparkles",
      color: "sun",
    } satisfies Disciplina);
  const municipio =
    MUNICIPIOS.find((m) => m.slug === municipioDb.slug) ??
    ({
      id: String(municipioDb.id ?? "sin-municipio"),
      nombre: String(municipioDb.nombre ?? "Sin municipio"),
      slug: String(municipioDb.slug ?? "sin-municipio"),
      lat: Number(municipioDb.lat ?? 10.5),
      lng: Number(municipioDb.lng ?? -74.3),
    } satisfies Municipio);

  const servicios = Array.isArray(fila.servicios)
    ? [...fila.servicios]
        .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
        .map((s: Fila) => ({
          id: String(s.id),
          titulo: String(s.titulo ?? ""),
          descripcion: String(s.descripcion ?? ""),
          precio: s.precio_referencia === null || s.precio_referencia === undefined
            ? null
            : Number(s.precio_referencia),
          moneda: String(s.moneda ?? "COP"),
        }))
    : [];

  const galeria = Array.isArray(fila.perfil_media)
    ? [...fila.perfil_media]
        .sort((a, b) => Number(a.orden ?? 0) - Number(b.orden ?? 0))
        .map((m: Fila) => ({
          id: String(m.id),
          url: String(m.url),
          alt: String(m.alt ?? `Galería de ${fila.nombre}`),
        }))
    : [];

  return {
    id: String(fila.id),
    slug: String(fila.slug),
    nombre: String(fila.nombre),
    documento: fila.documento ?? null,
    disciplina,
    municipio,
    zona: fila.zona === "rural" ? "rural" : "urbana",
    descripcion: String(fila.descripcion ?? ""),
    biografia: String(fila.biografia ?? ""),
    foto: fila.foto_url || null,
    telefono: fila.telefono || null,
    whatsapp: fila.whatsapp || null,
    email: fila.email || null,
    instagram: fila.instagram || null,
    facebook: fila.facebook || null,
    web: fila.sitio_web || null,
    estado:
      fila.estado === "pendiente" || fila.estado === "rechazado"
        ? fila.estado
        : "aprobado",
    destacado: Boolean(fila.destacado),
    esEjemplo: Boolean(fila.es_ejemplo),
    aceptaDatos: Boolean(fila.acepta_datos),
    servicios,
    galeria,
    createdAt: String(fila.created_at ?? new Date().toISOString()),
  };
}

function filtrarDemo(filtros: PerfilFiltros) {
  const q = normalizarTexto(filtros.q?.trim() ?? "");
  return PERFILES_DEMO.filter((perfil) => {
    if (perfil.estado !== "aprobado") return false;
    if (filtros.municipio && perfil.municipio.slug !== filtros.municipio) return false;
    if (filtros.disciplina && perfil.disciplina.slug !== filtros.disciplina) return false;
    if (filtros.zona && perfil.zona !== filtros.zona) return false;
    if (!q) return true;
    const texto = normalizarTexto(
      `${perfil.nombre} ${perfil.descripcion} ${perfil.biografia} ${perfil.municipio.nombre} ${perfil.disciplina.nombre}`,
    );
    return texto.includes(q);
  });
}

export async function getMunicipios(): Promise<Municipio[]> {
  if (!isSupabaseConfigured) return MUNICIPIOS;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("municipios")
    .select("id, nombre, slug, lat, lng")
    .order("nombre");
  if (error || !data) throw error ?? new Error("No se pudieron cargar los municipios");
  return data.map((m) => ({
    id: String(m.id),
    nombre: String(m.nombre),
    slug: String(m.slug),
    lat: Number(m.lat ?? 10.5),
    lng: Number(m.lng ?? -74.3),
  }));
}

export async function getDisciplinas(): Promise<Disciplina[]> {
  if (!isSupabaseConfigured) return DISCIPLINAS;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("disciplinas")
    .select("id, nombre, slug, icono, color")
    .order("nombre");
  if (error || !data) throw error ?? new Error("No se pudieron cargar las disciplinas");
  return data.map((d) => ({
    id: String(d.id),
    nombre: String(d.nombre),
    slug: String(d.slug),
    icono: String(d.icono ?? "sparkles"),
    color: String(d.color ?? "sun"),
  }));
}

export async function getPerfiles(
  filtros: PerfilFiltros = {},
): Promise<PaginaPerfiles> {
  const pagina = Math.max(1, filtros.pagina ?? 1);
  const porPagina = PERFILES_POR_PAGINA;

  if (!isSupabaseConfigured) {
    const resultado = filtrarDemo(filtros).sort((a, b) => {
      if (a.destacado !== b.destacado) return a.destacado ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    });
    const inicio = (pagina - 1) * porPagina;
    return {
      perfiles: resultado.slice(inicio, inicio + porPagina),
      total: resultado.length,
      pagina,
      porPagina,
    };
  }

  const supabase = await createSupabaseServerClient();
  let consulta = supabase
    .from("perfiles")
    .select(SELECT_PERFIL, { count: "exact" })
    .eq("estado", "aprobado");

  if (filtros.municipio) {
    const { data: municipio } = await supabase
      .from("municipios")
      .select("id")
      .eq("slug", filtros.municipio)
      .maybeSingle();
    if (municipio) consulta = consulta.eq("municipio_id", municipio.id);
  }
  if (filtros.disciplina) {
    const { data: disciplina } = await supabase
      .from("disciplinas")
      .select("id")
      .eq("slug", filtros.disciplina)
      .maybeSingle();
    if (disciplina) consulta = consulta.eq("disciplina_id", disciplina.id);
  }
  if (filtros.zona) consulta = consulta.eq("zona", filtros.zona);
  if (filtros.q?.trim()) {
    // Solo letras, números y espacios: evita romper la sintaxis de PostgREST.
    const q = filtros.q.trim().replace(/[^\p{L}\p{N}\s]/gu, " ").slice(0, 80);
    if (q.trim()) {
      consulta = consulta.or(
        `nombre.ilike.%${q}%,descripcion.ilike.%${q}%,biografia.ilike.%${q}%`,
      );
    }
  }

  const desde = (pagina - 1) * porPagina;
  const { data, error, count } = await consulta
    .order("destacado", { ascending: false })
    .order("created_at", { ascending: false })
    .range(desde, desde + porPagina - 1);

  if (error) throw error;
  return {
    perfiles: (data ?? []).map(mapPerfil),
    total: count ?? 0,
    pagina,
    porPagina,
  };
}

export async function getPerfilPorSlug(slug: string): Promise<Perfil | null> {
  if (!isSupabaseConfigured) {
    return (
      PERFILES_DEMO.find(
        (p) => p.slug === slug && p.estado === "aprobado",
      ) ?? null
    );
  }
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("perfiles")
    .select(SELECT_PERFIL)
    .eq("slug", slug)
    .eq("estado", "aprobado")
    .maybeSingle();
  if (error) throw error;
  return data ? mapPerfil(data) : null;
}

export async function getPerfilesDestacados(limite = 6): Promise<Perfil[]> {
  if (!isSupabaseConfigured) {
    return PERFILES_DEMO.filter((p) => p.destacado && p.estado === "aprobado").slice(
      0,
      limite,
    );
  }
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("perfiles")
    .select(SELECT_PERFIL)
    .eq("estado", "aprobado")
    .eq("destacado", true)
    .order("created_at", { ascending: false })
    .limit(limite);
  if (error) throw error;
  return (data ?? []).map(mapPerfil);
}

export async function getPerfilesRelacionados(
  perfil: Perfil,
  limite = 3,
): Promise<Perfil[]> {
  if (!isSupabaseConfigured) {
    return PERFILES_DEMO.filter(
      (p) =>
        p.slug !== perfil.slug &&
        p.estado === "aprobado" &&
        (p.municipio.slug === perfil.municipio.slug ||
          p.disciplina.slug === perfil.disciplina.slug),
    ).slice(0, limite);
  }
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("perfiles")
    .select(SELECT_PERFIL)
    .eq("estado", "aprobado")
    .neq("slug", perfil.slug)
    .or(
      `municipio_id.eq.${perfil.municipio.id},disciplina_id.eq.${perfil.disciplina.id}`,
    )
    .limit(limite);
  if (error) throw error;
  return (data ?? []).map(mapPerfil);
}

export async function getTodosPerfilesAprobados(): Promise<Perfil[]> {
  if (!isSupabaseConfigured) {
    return PERFILES_DEMO.filter((p) => p.estado === "aprobado");
  }
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("perfiles")
    .select(SELECT_PERFIL)
    .eq("estado", "aprobado")
    .order("nombre")
    .limit(1000);
  if (error) throw error;
  return (data ?? []).map(mapPerfil);
}

export interface FiltrosCatalogo {
  q?: string;
  municipio?: string;
  disciplina?: string;
  pagina?: number;
}

export interface ResultadoCatalogo {
  items: ServicioCatalogo[];
  total: number;
  pagina: number;
  porPagina: number;
}

export async function getCatalogo(
  filtros: FiltrosCatalogo = {},
): Promise<ResultadoCatalogo> {
  const pagina = Math.max(1, filtros.pagina ?? 1);
  const porPagina = 12;

  const perfiles = await getTodosPerfilesAprobados();
  const q = normalizarTexto(filtros.q?.trim() ?? "");

  const items: ServicioCatalogo[] = [];
  for (const perfil of perfiles) {
    if (filtros.municipio && perfil.municipio.slug !== filtros.municipio) continue;
    if (filtros.disciplina && perfil.disciplina.slug !== filtros.disciplina) continue;
    for (const servicio of perfil.servicios) {
      if (q) {
        const texto = normalizarTexto(
          `${servicio.titulo} ${servicio.descripcion} ${perfil.nombre} ${perfil.municipio.nombre}`,
        );
        if (!texto.includes(q)) continue;
      }
      items.push({ ...servicio, perfil });
    }
  }

  items.sort((a, b) => a.perfil.nombre.localeCompare(b.perfil.nombre, "es"));
  const inicio = (pagina - 1) * porPagina;
  return {
    items: items.slice(inicio, inicio + porPagina),
    total: items.length,
    pagina,
    porPagina,
  };
}

export async function getEstadisticasAdmin(): Promise<Estadisticas> {
  if (!isSupabaseConfigured) {
    const estados = { pendiente: 0, aprobado: 0, rechazado: 0 };
    const porMunicipio = new Map<string, number>();
    const porDisciplina = new Map<string, number>();
    for (const p of PERFILES_DEMO) {
      estados[p.estado] += 1;
      porMunicipio.set(p.municipio.nombre, (porMunicipio.get(p.municipio.nombre) ?? 0) + 1);
      porDisciplina.set(
        p.disciplina.nombre,
        (porDisciplina.get(p.disciplina.nombre) ?? 0) + 1,
      );
    }
    return {
      total: PERFILES_DEMO.length,
      pendientes: estados.pendiente,
      aprobados: estados.aprobado,
      rechazados: estados.rechazado,
      porMunicipio: [...porMunicipio.entries()]
        .map(([nombre, total]) => ({ nombre, total }))
        .sort((a, b) => b.total - a.total),
      porDisciplina: [...porDisciplina.entries()]
        .map(([nombre, total]) => ({ nombre, total }))
        .sort((a, b) => b.total - a.total),
    };
  }

  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("perfiles")
    .select("estado, municipios(nombre), disciplinas(nombre)")
    .limit(5000);
  if (error) throw error;

  const porMunicipio = new Map<string, number>();
  const porDisciplina = new Map<string, number>();
  let pendientes = 0;
  let aprobados = 0;
  let rechazados = 0;

  for (const fila of data ?? []) {
    if (fila.estado === "pendiente") pendientes += 1;
    else if (fila.estado === "rechazado") rechazados += 1;
    else aprobados += 1;
    const mun = (fila.municipios as { nombre?: string } | null)?.nombre ?? "Sin municipio";
    const dis = (fila.disciplinas as { nombre?: string } | null)?.nombre ?? "Sin disciplina";
    porMunicipio.set(mun, (porMunicipio.get(mun) ?? 0) + 1);
    porDisciplina.set(dis, (porDisciplina.get(dis) ?? 0) + 1);
  }

  return {
    total: data?.length ?? 0,
    pendientes,
    aprobados,
    rechazados,
    porMunicipio: [...porMunicipio.entries()]
      .map(([nombre, total]) => ({ nombre, total }))
      .sort((a, b) => b.total - a.total),
    porDisciplina: [...porDisciplina.entries()]
      .map(([nombre, total]) => ({ nombre, total }))
      .sort((a, b) => b.total - a.total),
  };
}

export interface FiltrosAdmin {
  q?: string;
  estado?: string;
  pagina?: number;
}

export async function getPerfilesAdmin(
  filtros: FiltrosAdmin = {},
): Promise<PaginaPerfiles> {
  const pagina = Math.max(1, filtros.pagina ?? 1);
  const porPagina = 15;

  if (!isSupabaseConfigured) {
    const q = normalizarTexto(filtros.q?.trim() ?? "");
    const lista = PERFILES_DEMO.filter((p) => {
      if (filtros.estado && p.estado !== filtros.estado) return false;
      if (!q) return true;
      return normalizarTexto(
        `${p.nombre} ${p.municipio.nombre} ${p.disciplina.nombre} ${p.email ?? ""}`,
      ).includes(q);
    });
    const inicio = (pagina - 1) * porPagina;
    return {
      perfiles: lista.slice(inicio, inicio + porPagina),
      total: lista.length,
      pagina,
      porPagina,
    };
  }

  const admin = createSupabaseAdminClient();
  let consulta = admin
    .from("perfiles")
    .select(SELECT_PERFIL, { count: "exact" });

  if (filtros.estado) consulta = consulta.eq("estado", filtros.estado);
  if (filtros.q?.trim()) {
    const q = filtros.q.trim().replace(/[^\p{L}\p{N}\s]/gu, " ").slice(0, 80);
    if (q.trim()) {
      consulta = consulta.or(
        `nombre.ilike.%${q}%,email.ilike.%${q}%,descripcion.ilike.%${q}%`,
      );
    }
  }

  const desde = (pagina - 1) * porPagina;
  const { data, error, count } = await consulta
    .order("created_at", { ascending: false })
    .range(desde, desde + porPagina - 1);
  if (error) throw error;
  return {
    perfiles: (data ?? []).map(mapPerfil),
    total: count ?? 0,
    pagina,
    porPagina,
  };
}

export async function getPerfilAdminPorId(id: string): Promise<Perfil | null> {
  if (!isSupabaseConfigured) {
    return PERFILES_DEMO.find((p) => p.id === id) ?? null;
  }
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("perfiles")
    .select(SELECT_PERFIL)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapPerfil(data) : null;
}

export async function getTodosPerfilesAdmin(): Promise<Perfil[]> {
  if (!isSupabaseConfigured) return PERFILES_DEMO;
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("perfiles")
    .select(SELECT_PERFIL)
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error) throw error;
  return (data ?? []).map(mapPerfil);
}

export async function getMunicipiosAdmin(): Promise<Municipio[]> {
  return getMunicipios();
}

export async function getDisciplinasAdmin(): Promise<Disciplina[]> {
  return getDisciplinas();
}
