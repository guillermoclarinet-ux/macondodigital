#!/usr/bin/env node
/**
 * Importador CSV de perfiles para Macondo Digital.
 * ----------------------------------------------------------------------------
 * Uso:
 *   node scripts/importar-csv.mjs ruta/al/archivo.csv
 *   node scripts/importar-csv.mjs ruta/al/archivo.csv --publicar
 *   node scripts/importar-csv.mjs ruta/al/archivo.csv --dry-run
 *
 * Requiere en .env.local (o en el entorno):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *
 * Columnas del CSV (cabecera obligatoria):
 *   nombre, disciplina, municipio, descripcion, email
 * Columnas opcionales:
 *   slug, documento, zona, biografia, telefono, whatsapp, instagram, facebook,
 *   sitio_web, estado, destacado, foto_url, servicios
 *
 * · disciplina y municipio aceptan el slug o el nombre exacto.
 * · servicios usa el formato:  Titulo :: Descripcion :: Precio | Titulo :: ...
 * · estado por defecto: pendiente (usa --publicar para aprobar todo).
 * · Si el slug ya existe, se actualiza el perfil y se reemplazan sus servicios.
 * ----------------------------------------------------------------------------
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const args = process.argv.slice(2);
const archivo = args.find((arg) => !arg.startsWith("--"));
const publicar = args.includes("--publicar");
const dryRun = args.includes("--dry-run");

if (!archivo) {
  console.error("Uso: node scripts/importar-csv.mjs <archivo.csv> [--publicar] [--dry-run]");
  process.exit(1);
}

// Carga .env.local sin dependencias externas (Node 20.6+).
for (const archivoEnv of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(path.join(process.cwd(), archivoEnv));
    break;
  } catch {
    // El archivo no existe o la versión de Node no soporta loadEnvFile.
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error(
    "Faltan variables de entorno. Define NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en .env.local.",
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** Parser CSV con soporte de comillas, comas y saltos de línea. */
function parsearCSV(texto) {
  const limpio = texto.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const filas = [];
  let fila = [];
  let campo = "";
  let entreComillas = false;

  for (let i = 0; i < limpio.length; i += 1) {
    const caracter = limpio[i];

    if (entreComillas) {
      if (caracter === '"') {
        if (limpio[i + 1] === '"') {
          campo += '"';
          i += 1;
        } else {
          entreComillas = false;
        }
      } else {
        campo += caracter;
      }
      continue;
    }

    if (caracter === '"') {
      entreComillas = true;
    } else if (caracter === ",") {
      fila.push(campo);
      campo = "";
    } else if (caracter === "\n") {
      fila.push(campo);
      filas.push(fila);
      fila = [];
      campo = "";
    } else {
      campo += caracter;
    }
  }

  if (campo.length > 0 || fila.length > 0) {
    fila.push(campo);
    filas.push(fila);
  }

  return filas.filter((f) => f.some((valor) => valor.trim() !== ""));
}

function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function slugify(texto) {
  return normalizar(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

function parsearServicios(valor) {
  if (!valor?.trim()) return [];
  return valor
    .split("|")
    .map((bloque) => bloque.trim())
    .filter(Boolean)
    .map((bloque, orden) => {
      const [titulo, descripcion, precio] = bloque.split("::").map((p) => p?.trim() ?? "");
      if (!titulo || !descripcion) return null;
      const numero = Number(String(precio).replace(/[^\d]/g, ""));
      return {
        titulo,
        descripcion,
        precio_referencia: precio && Number.isFinite(numero) && numero > 0 ? numero : null,
        moneda: "COP",
        orden,
      };
    })
    .filter(Boolean);
}

const textoCrudo = fs.readFileSync(path.resolve(process.cwd(), archivo), "utf8");
const filas = parsearCSV(textoCrudo);

if (filas.length < 2) {
  console.error("El CSV no contiene filas de datos.");
  process.exit(1);
}

const encabezados = filas[0].map((h) => normalizar(h).replace(/\s+/g, "_"));
const registros = filas.slice(1).map((fila) => {
  const objeto = {};
  encabezados.forEach((encabezado, i) => {
    objeto[encabezado] = (fila[i] ?? "").trim();
  });
  return objeto;
});

const obligatorias = ["nombre", "disciplina", "municipio", "descripcion", "email"];
const faltantes = obligatorias.filter((col) => !encabezados.includes(col));
if (faltantes.length > 0) {
  console.error(`Faltan columnas obligatorias: ${faltantes.join(", ")}`);
  process.exit(1);
}

const [{ data: disciplinas, error: errorDisciplinas }, { data: municipios, error: errorMunicipios }] =
  await Promise.all([
    supabase.from("disciplinas").select("id, nombre, slug"),
    supabase.from("municipios").select("id, nombre, slug"),
  ]);

if (errorDisciplinas || errorMunicipios) {
  console.error(
    "No se pudieron cargar catálogos:",
    errorDisciplinas?.message ?? errorMunicipios?.message,
  );
  process.exit(1);
}

const indiceDisciplinas = new Map();
for (const d of disciplinas ?? []) {
  indiceDisciplinas.set(normalizar(d.slug), d);
  indiceDisciplinas.set(normalizar(d.nombre), d);
}
const indiceMunicipios = new Map();
for (const m of municipios ?? []) {
  indiceMunicipios.set(normalizar(m.slug), m);
  indiceMunicipios.set(normalizar(m.nombre), m);
}

let creados = 0;
let actualizados = 0;
let errores = 0;

for (let i = 0; i < registros.length; i += 1) {
  const fila = registros[i];
  const numeroFila = i + 2;
  const etiqueta = fila.nombre || `fila ${numeroFila}`;

  const disciplina = indiceDisciplinas.get(normalizar(fila.disciplina));
  const municipio = indiceMunicipios.get(normalizar(fila.municipio));
  const servicios = parsearServicios(fila.servicios);

  if (!disciplina) {
    console.error(`✗ ${etiqueta}: disciplina no encontrada ("${fila.disciplina}").`);
    errores += 1;
    continue;
  }
  if (!municipio) {
    console.error(`✗ ${etiqueta}: municipio no encontrado ("${fila.municipio}").`);
    errores += 1;
    continue;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fila.email)) {
    console.error(`✗ ${etiqueta}: correo inválido ("${fila.email}").`);
    errores += 1;
    continue;
  }

  const zona = fila.zona === "rural" ? "rural" : "urbana";
  const estado = publicar
    ? "aprobado"
    : ["pendiente", "aprobado", "rechazado"].includes(fila.estado)
      ? fila.estado
      : "pendiente";
  const slug = slugify(fila.slug || fila.nombre);

  const registro = {
    slug,
    nombre: fila.nombre,
    documento: fila.documento || null,
    disciplina_id: disciplina.id,
    municipio_id: municipio.id,
    zona,
    descripcion: fila.descripcion,
    biografia: fila.biografia || null,
    foto_url: fila.foto_url || null,
    telefono: fila.telefono || null,
    whatsapp: fila.whatsapp || null,
    email: fila.email,
    instagram: fila.instagram || null,
    facebook: fila.facebook || null,
    sitio_web: fila.sitio_web || null,
    estado,
    destacado: normalizar(fila.destacado) === "si" || normalizar(fila.destacado) === "sí",
    es_ejemplo: false,
    acepta_datos: true,
    acepta_datos_en: new Date().toISOString(),
    aprobado_at: estado === "aprobado" ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  };

  if (dryRun) {
    console.log(`· ${etiqueta}: válido (${disciplina.nombre}, ${municipio.nombre}, ${servicios.length} servicios).`);
    continue;
  }

  const { data: existente } = await supabase
    .from("perfiles")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  const { data: guardado, error: errorPerfil } = await supabase
    .from("perfiles")
    .upsert(
      existente ? { ...registro, id: existente.id } : registro,
      { onConflict: "slug" },
    )
    .select("id")
    .single();

  if (errorPerfil || !guardado) {
    console.error(`✗ ${etiqueta}: ${errorPerfil?.message ?? "no se pudo guardar"}`);
    errores += 1;
    continue;
  }

  const { error: errorBorrado } = await supabase
    .from("servicios")
    .delete()
    .eq("perfil_id", guardado.id);
  if (errorBorrado) {
    console.error(`✗ ${etiqueta}: no se pudieron limpiar servicios (${errorBorrado.message}).`);
    errores += 1;
    continue;
  }

  if (servicios.length > 0) {
    const { error: errorServicios } = await supabase.from("servicios").insert(
      servicios.map((servicio) => ({ ...servicio, perfil_id: guardado.id })),
    );
    if (errorServicios) {
      console.error(`✗ ${etiqueta}: servicios no guardados (${errorServicios.message}).`);
      errores += 1;
      continue;
    }
  }

  if (existente) actualizados += 1;
  else creados += 1;
  console.log(`✓ ${etiqueta}: ${existente ? "actualizado" : "creado"} (${estado}).`);
}

console.log("");
console.log(
  `Resumen: ${creados} creados, ${actualizados} actualizados, ${errores} con error, ${registros.length} filas.`,
);
if (errores > 0) process.exitCode = 1;
