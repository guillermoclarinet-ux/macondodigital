import fs from "node:fs";
import path from "node:path";

/**
 * Genera supabase/seed_demo.sql a partir de src/data/demo.ts.
 * Todas las filas quedan marcadas con es_ejemplo = true y correos .example.
 * Uso: node scripts/generar-seed.mjs
 */

const raiz = process.cwd();
const origen = fs.readFileSync(path.join(raiz, "src", "data", "demo.ts"), "utf8");
const inicio = origen.indexOf("const semillas: SemillaPerfil[] = [");
if (inicio === -1) throw new Error("No se encontró el arreglo de semillas en demo.ts");

const desdeCorchete = origen.indexOf("[", inicio);
const cierre = origen.indexOf("\n];", desdeCorchete);
if (desdeCorchete === -1 || cierre === -1) throw new Error("No se pudo delimitar el arreglo");

const arregloTexto = origen.slice(desdeCorchete, cierre + 2);
// El contenido es JavaScript válido dentro del arreglo (objetos y literales).
const semillas = eval(arregloTexto);

if (!Array.isArray(semillas) || semillas.length === 0) {
  throw new Error("El arreglo de semillas está vacío o mal formado");
}

const esc = (valor) =>
  String(valor ?? "")
    .replace(/'/g, "''")
    .replace(/\r?\n/g, " ");

const fechaBase = new Date("2026-02-15T12:00:00.000Z").getTime();

const lineas = [];
lineas.push("-- ============================================================================");
lineas.push("-- Macondo Digital · Datos de ejemplo (SOLO PARA DEMOSTRACIÓN)");
lineas.push("-- ----------------------------------------------------------------------------");
lineas.push("-- ATENCIÓN: estos 30 perfiles son ficticios. NO representan personas,");
lineas.push("-- colectivos ni trayectorias reales. Todos los correos usan el dominio");
lineas.push("-- reservado .example y los teléfonos están vacíos a propósito.");
lineas.push("-- Ejecuta primero supabase/schema.sql. Luego ejecuta este archivo en el");
lineas.push("-- editor SQL de Supabase. Para producción, bórralos o reemplázalos por");
lineas.push("-- datos verificados usando scripts/importar-csv.mjs.");
lineas.push("-- ============================================================================");
lineas.push("");
lineas.push("begin;");
lineas.push("");

semillas.forEach((semilla, index) => {
  const fecha = new Date(fechaBase - index * 86400000).toISOString();
  const destacado = semilla.destacado ? "true" : "false";
  const estado = ["pendiente", "aprobado", "rechazado"].includes(semilla.estado)
    ? semilla.estado
    : "aprobado";
  const aprobadoAt = estado === "aprobado" ? `'${fecha}'` : "null";

  lineas.push(`-- ${index + 1}. ${semilla.nombre} (${semilla.municipio})`);
  lineas.push(
    `insert into public.perfiles (` +
      `slug, nombre, disciplina_id, municipio_id, zona, descripcion, biografia, ` +
      `foto_url, telefono, whatsapp, email, instagram, facebook, sitio_web, ` +
      `estado, destacado, es_ejemplo, acepta_datos, acepta_datos_en, aprobado_at, created_at, updated_at` +
      `) values (` +
      `'${esc(semilla.slug)}', ` +
      `'${esc(semilla.nombre)}', ` +
      `(select id from public.disciplinas where slug = '${esc(semilla.disciplina)}'), ` +
      `(select id from public.municipios where slug = '${esc(semilla.municipio)}'), ` +
      `'${esc(semilla.zona)}', ` +
      `'${esc(semilla.descripcion)}', ` +
      `'${esc(semilla.biografia)}', ` +
      `null, null, null, ` +
      `'contacto@${esc(semilla.slug)}.example', ` +
      `null, null, 'https://example.com/macondo-digital', ` +
      `'${estado}', ${destacado}, true, true, '${fecha}', ${aprobadoAt}, '${fecha}', '${fecha}'` +
      `) on conflict (slug) do nothing;`,
  );
  lineas.push("");

  semilla.servicios.forEach(([titulo, descripcion, precio], orden) => {
    const precioSql =
      precio === null || precio === undefined ? "null" : String(Number(precio));
    lineas.push(
      `insert into public.servicios (perfil_id, titulo, descripcion, precio_referencia, moneda, orden) ` +
        `select p.id, '${esc(titulo)}', '${esc(descripcion)}', ${precioSql}, 'COP', ${orden} ` +
        `from public.perfiles p where p.slug = '${esc(semilla.slug)}' ` +
        `and not exists (select 1 from public.servicios s where s.perfil_id = p.id and s.titulo = '${esc(titulo)}');`,
    );
  });
  lineas.push("");
});

lineas.push("commit;");
lineas.push("");
lineas.push("-- Fin de los datos de ejemplo.");
lineas.push("-- Para eliminar SOLO los perfiles de ejemplo:");
lineas.push("-- delete from public.perfiles where es_ejemplo = true;");

const destino = path.join(raiz, "supabase", "seed_demo.sql");
fs.mkdirSync(path.dirname(destino), { recursive: true });
fs.writeFileSync(destino, lineas.join("\n"), "utf8");
console.log(`Generado ${path.relative(raiz, destino)} con ${semillas.length} perfiles.`);
