"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_IMAGEN = 5 * 1024 * 1024;

function destino(valor: FormDataEntryValue | null, fallback: string) {
  const texto = String(valor ?? "");
  return texto.startsWith("/admin") ? texto : fallback;
}

function volver(destinoUrl: string, tipo: "ok" | "error", mensaje: string): never {
  const separador = destinoUrl.includes("?") ? "&" : "?";
  redirect(`${destinoUrl}${separador}${tipo}=${encodeURIComponent(mensaje)}`);
}

async function preparar(returnTo: string) {
  const { demo } = await requireAdmin();
  if (demo) {
    volver(returnTo, "error", "Modo demostración: configura Supabase para guardar cambios.");
  }
  if (!isServiceRoleConfigured) {
    volver(returnTo, "error", "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor.");
  }
  return createSupabaseAdminClient();
}

function revalidar(slug?: string) {
  revalidatePath("/");
  revalidatePath("/directorio");
  revalidatePath("/mapa");
  revalidatePath("/catalogo");
  revalidatePath("/admin");
  revalidatePath("/admin/perfiles");
  if (slug) revalidatePath(`/directorio/${slug}`);
}

function rutaStorage(url: string | null | undefined) {
  if (!url) return null;
  const marcador = "/storage/v1/object/public/imagenes/";
  const indice = url.indexOf(marcador);
  if (indice === -1) return null;
  return decodeURIComponent(url.slice(indice + marcador.length).split("?")[0]);
}

async function subirImagen(
  admin: ReturnType<typeof createSupabaseAdminClient>,
  archivo: File,
  perfilId: string,
  etiqueta: string,
) {
  if (!TIPOS_IMAGEN.includes(archivo.type)) {
    throw new Error("Formato de imagen no permitido (usa JPG, PNG, WEBP o AVIF).");
  }
  if (archivo.size > MAX_IMAGEN) {
    throw new Error("Cada imagen debe pesar máximo 5 MB.");
  }
  const extension = (archivo.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const ruta = `perfiles/${perfilId}/${etiqueta}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${extension || "jpg"}`;
  const { error } = await admin.storage.from("imagenes").upload(ruta, archivo, {
    cacheControl: "31536000",
    contentType: archivo.type,
    upsert: false,
  });
  if (error) throw new Error(`No se pudo subir la imagen: ${error.message}`);
  return admin.storage.from("imagenes").getPublicUrl(ruta).data.publicUrl;
}

export async function actualizarEstadoPerfil(formData: FormData) {
  const returnTo = destino(formData.get("returnTo"), "/admin/perfiles");
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  const estado = String(formData.get("estado") ?? "");

  if (!id || !["aprobado", "pendiente", "rechazado"].includes(estado)) {
    volver(returnTo, "error", "Solicitud de cambio de estado inválida.");
  }

  try {
    const { data: perfil, error: errorLectura } = await admin
      .from("perfiles")
      .select("slug")
      .eq("id", id)
      .maybeSingle();
    if (errorLectura) throw errorLectura;

    const { error } = await admin
      .from("perfiles")
      .update({
        estado,
        aprobado_at: estado === "aprobado" ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw error;

    revalidar(perfil?.slug);
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo actualizar el estado.",
    );
  }

  const etiquetas: Record<string, string> = {
    aprobado: "Perfil aprobado y publicado.",
    pendiente: "Perfil devuelto a pendientes.",
    rechazado: "Perfil rechazado.",
  };
  volver(returnTo, "ok", etiquetas[estado]);
}

export async function eliminarPerfil(formData: FormData) {
  const returnTo = destino(formData.get("returnTo"), "/admin/perfiles");
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  if (!id) volver(returnTo, "error", "Perfil no identificado.");

  try {
    const { data: perfil } = await admin
      .from("perfiles")
      .select("slug, foto_url, perfil_media(url)")
      .eq("id", id)
      .maybeSingle();

    const rutas: string[] = [];
    const foto = rutaStorage(perfil?.foto_url);
    if (foto) rutas.push(foto);
    for (const media of perfil?.perfil_media ?? []) {
      const ruta = rutaStorage((media as { url?: string }).url);
      if (ruta) rutas.push(ruta);
    }

    if (rutas.length > 0) {
      await admin.storage.from("imagenes").remove(rutas);
    }

    const { error } = await admin.from("perfiles").delete().eq("id", id);
    if (error) throw error;

    revalidar(perfil?.slug);
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo eliminar el perfil.",
    );
  }

  volver(returnTo, "ok", "Perfil eliminado definitivamente.");
}

export async function actualizarPerfil(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const returnTo = `/admin/perfiles/${id}`;
  const admin = await preparar(returnTo);

  const texto = (campo: string) => String(formData.get(campo) ?? "").trim();
  const nombre = texto("nombre");
  const descripcion = texto("descripcion");
  const biografia = texto("biografia");
  const email = texto("email");
  const disciplinaSlug = texto("disciplina");
  const municipioSlug = texto("municipio");
  const zona = texto("zona");
  const estado = texto("estado");

  if (!id) volver("/admin/perfiles", "error", "Perfil no identificado.");
  if (nombre.length < 3) volver(returnTo, "error", "El nombre debe tener al menos 3 caracteres.");
  if (descripcion.length < 20) volver(returnTo, "error", "La descripción debe tener al menos 20 caracteres.");
  if (!["urbana", "rural"].includes(zona)) volver(returnTo, "error", "Zona inválida.");
  if (!["aprobado", "pendiente", "rechazado"].includes(estado)) volver(returnTo, "error", "Estado inválido.");

  try {
    const { data: existente, error: errorExistente } = await admin
      .from("perfiles")
      .select("slug, foto_url, perfil_media(id, url)")
      .eq("id", id)
      .maybeSingle();
    if (errorExistente) throw errorExistente;
    if (!existente) throw new Error("El perfil no existe.");

    const { data: disciplina, error: errorDisciplina } = await admin
      .from("disciplinas")
      .select("id")
      .eq("slug", disciplinaSlug)
      .maybeSingle();
    const { data: municipio, error: errorMunicipio } = await admin
      .from("municipios")
      .select("id")
      .eq("slug", municipioSlug)
      .maybeSingle();
    if (errorDisciplina) throw errorDisciplina;
    if (errorMunicipio) throw errorMunicipio;
    if (!disciplina || !municipio) throw new Error("Disciplina o municipio no encontrado.");

    let fotoUrl = existente.foto_url as string | null;
    const nuevaFoto = formData.get("foto");
    if (nuevaFoto instanceof File && nuevaFoto.size > 0) {
      const nueva = await subirImagen(admin, nuevaFoto, id, "principal");
      const anterior = rutaStorage(fotoUrl);
      if (anterior) await admin.storage.from("imagenes").remove([anterior]);
      fotoUrl = nueva;
    }
    if (formData.get("eliminar_foto") === "on") {
      const anterior = rutaStorage(fotoUrl);
      if (anterior) await admin.storage.from("imagenes").remove([anterior]);
      fotoUrl = null;
    }

    const { error: errorUpdate } = await admin
      .from("perfiles")
      .update({
        nombre,
        documento: texto("documento") || null,
        disciplina_id: disciplina.id,
        municipio_id: municipio.id,
        zona,
        descripcion,
        biografia: biografia || null,
        foto_url: fotoUrl,
        telefono: texto("telefono") || null,
        whatsapp: texto("whatsapp") || null,
        email: email || null,
        instagram: texto("instagram") || null,
        facebook: texto("facebook") || null,
        sitio_web: texto("sitio_web") || null,
        estado,
        destacado: formData.get("destacado") === "on",
        aprobado_at: estado === "aprobado" ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (errorUpdate) throw errorUpdate;

    const eliminarMedia = formData
      .getAll("media_eliminar")
      .map((valor) => String(valor))
      .filter(Boolean);

    if (eliminarMedia.length > 0) {
      const { data: media } = await admin
        .from("perfil_media")
        .select("id, url")
        .eq("perfil_id", id)
        .in("id", eliminarMedia);
      const rutas = (media ?? [])
        .map((m) => rutaStorage((m as { url?: string }).url))
        .filter((r): r is string => Boolean(r));
      if (rutas.length > 0) await admin.storage.from("imagenes").remove(rutas);
      await admin.from("perfil_media").delete().eq("perfil_id", id).in("id", eliminarMedia);
    }

    const nuevasImagenes = formData
      .getAll("galeria")
      .filter((item): item is File => item instanceof File && item.size > 0)
      .slice(0, 6);

    if (nuevasImagenes.length > 0) {
      const existentesMedia = Array.isArray(existente.perfil_media)
        ? existente.perfil_media.length
        : 0;
      const nuevas = [];
      for (let i = 0; i < nuevasImagenes.length; i += 1) {
        const url = await subirImagen(admin, nuevasImagenes[i], id, `galeria-${Date.now()}-${i + 1}`);
        nuevas.push({
          perfil_id: id,
          url,
          alt: `Imagen de la galería de ${nombre}`,
          orden: existentesMedia + i,
        });
      }
      const { error: errorMedia } = await admin.from("perfil_media").insert(nuevas);
      if (errorMedia) throw errorMedia;
    }

    revalidar(existente.slug as string);
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo actualizar el perfil.",
    );
  }

  volver(returnTo, "ok", "Perfil actualizado correctamente.");
}

export async function crearDisciplina(formData: FormData) {
  const returnTo = "/admin/categorias";
  const admin = await preparar(returnTo);
  const nombre = String(formData.get("nombre") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || nombre);
  const icono = String(formData.get("icono") ?? "sparkles");
  const color = String(formData.get("color") ?? "sun");

  if (nombre.length < 3) volver(returnTo, "error", "El nombre de la categoría es obligatorio.");

  try {
    const { error } = await admin.from("disciplinas").insert({ nombre, slug, icono, color });
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo crear la categoría.",
    );
  }
  volver(returnTo, "ok", "Categoría creada.");
}

export async function actualizarDisciplina(formData: FormData) {
  const returnTo = "/admin/categorias";
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  const nombre = String(formData.get("nombre") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || nombre);
  const icono = String(formData.get("icono") ?? "sparkles");
  const color = String(formData.get("color") ?? "sun");
  if (!id || nombre.length < 3) volver(returnTo, "error", "Datos inválidos.");

  try {
    const { error } = await admin
      .from("disciplinas")
      .update({ nombre, slug, icono, color })
      .eq("id", id);
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo actualizar la categoría.",
    );
  }
  volver(returnTo, "ok", "Categoría actualizada.");
}

export async function eliminarDisciplina(formData: FormData) {
  const returnTo = "/admin/categorias";
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  if (!id) volver(returnTo, "error", "Categoría no identificada.");

  try {
    const { count } = await admin
      .from("perfiles")
      .select("id", { count: "exact", head: true })
      .eq("disciplina_id", id);
    if ((count ?? 0) > 0) {
      throw new Error("No se puede eliminar: hay perfiles asociados a esta categoría.");
    }
    const { error } = await admin.from("disciplinas").delete().eq("id", id);
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo eliminar la categoría.",
    );
  }
  volver(returnTo, "ok", "Categoría eliminada.");
}

export async function crearMunicipio(formData: FormData) {
  const returnTo = "/admin/municipios";
  const admin = await preparar(returnTo);
  const nombre = String(formData.get("nombre") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || nombre);
  const lat = Number(formData.get("lat"));
  const lng = Number(formData.get("lng"));

  if (nombre.length < 3) volver(returnTo, "error", "El nombre del municipio es obligatorio.");
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) volver(returnTo, "error", "Coordenadas inválidas.");

  try {
    const { error } = await admin.from("municipios").insert({ nombre, slug, lat, lng });
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo crear el municipio.",
    );
  }
  volver(returnTo, "ok", "Municipio creado.");
}

export async function actualizarMunicipio(formData: FormData) {
  const returnTo = "/admin/municipios";
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  const nombre = String(formData.get("nombre") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || nombre);
  const lat = Number(formData.get("lat"));
  const lng = Number(formData.get("lng"));
  if (!id || nombre.length < 3) volver(returnTo, "error", "Datos inválidos.");
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) volver(returnTo, "error", "Coordenadas inválidas.");

  try {
    const { error } = await admin
      .from("municipios")
      .update({ nombre, slug, lat, lng })
      .eq("id", id);
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo actualizar el municipio.",
    );
  }
  volver(returnTo, "ok", "Municipio actualizado.");
}

export async function eliminarMunicipio(formData: FormData) {
  const returnTo = "/admin/municipios";
  const admin = await preparar(returnTo);
  const id = String(formData.get("id") ?? "");
  if (!id) volver(returnTo, "error", "Municipio no identificado.");

  try {
    const { count } = await admin
      .from("perfiles")
      .select("id", { count: "exact", head: true })
      .eq("municipio_id", id);
    if ((count ?? 0) > 0) {
      throw new Error("No se puede eliminar: hay perfiles asociados a este municipio.");
    }
    const { error } = await admin.from("municipios").delete().eq("id", id);
    if (error) throw error;
    revalidar();
  } catch (error) {
    volver(
      returnTo,
      "error",
      error instanceof Error ? error.message : "No se pudo eliminar el municipio.",
    );
  }
  volver(returnTo, "ok", "Municipio eliminado.");
}
