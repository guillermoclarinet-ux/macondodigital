import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTodosPerfilesAdmin } from "@/lib/data";

export const dynamic = "force-dynamic";

function celda(valor: string | number | null | undefined) {
  const texto = valor === null || valor === undefined ? "" : String(valor);
  return `"${texto.replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
}

function fechaArchivo() {
  const ahora = new Date();
  const y = ahora.getFullYear();
  const m = String(ahora.getMonth() + 1).padStart(2, "0");
  const d = String(ahora.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export async function GET() {
  try {
    await requireAdmin();
  } catch {
    return new NextResponse("No autorizado. Inicia sesión en /admin/login.", {
      status: 401,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const perfiles = await getTodosPerfilesAdmin();

  const encabezados = [
    "id",
    "nombre",
    "documento",
    "disciplina",
    "municipio",
    "zona",
    "estado",
    "correo",
    "telefono",
    "whatsapp",
    "instagram",
    "facebook",
    "sitio_web",
    "descripcion",
    "biografia",
    "servicios",
    "destacado",
    "es_ejemplo",
    "fecha_registro",
  ];

  const filas = perfiles.map((perfil) => [
    perfil.id,
    perfil.nombre,
    perfil.documento ?? "",
    perfil.disciplina.nombre,
    perfil.municipio.nombre,
    perfil.zona,
    perfil.estado,
    perfil.email ?? "",
    perfil.telefono ?? "",
    perfil.whatsapp ?? "",
    perfil.instagram ?? "",
    perfil.facebook ?? "",
    perfil.web ?? "",
    perfil.descripcion,
    perfil.biografia,
    perfil.servicios
      .map((s) => `${s.titulo} (${s.precio === null ? "a convenir" : `${s.precio} ${s.moneda}`})`)
      .join(" | "),
    perfil.destacado ? "sí" : "no",
    perfil.esEjemplo ? "sí" : "no",
    perfil.createdAt,
  ]);

  const contenido = [encabezados, ...filas]
    .map((fila) => fila.map(celda).join(","))
    .join("\r\n");

  // BOM para que Excel reconozca UTF-8 y las tildes/eñes.
  const cuerpo = `\uFEFF${contenido}`;

  return new NextResponse(cuerpo, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="macondo-digital-perfiles-${fechaArchivo()}.csv"`,
      "cache-control": "no-store",
    },
  });
}
