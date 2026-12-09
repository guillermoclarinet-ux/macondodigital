"use server";

import { revalidatePath } from "next/cache";
import { DISCIPLINAS, MUNICIPIOS } from "@/lib/constants";
import { slugify, urlExterna } from "@/lib/utils";
import {
  isServiceRoleConfigured,
  isSupabaseConfigured,
} from "@/lib/supabase/config";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { RegistroState } from "./state";

const MAX_IMAGEN = 5 * 1024 * 1024;
const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp", "image/avif"];

function normalizarTelefono(valor: string) {
  return valor.replace(/[^\d+]/g, "");
}

export async function registrarPerfil(
  _estadoAnterior: RegistroState,
  formData: FormData,
): Promise<RegistroState> {
  const texto = (campo: string) => String(formData.get(campo) ?? "").trim();

  // Honeypot anti-spam: si viene diligenciado, simulamos éxito.
  if (texto("empresa")) {
    return { status: "success", message: "Gracias. Tu registro fue recibido." };
  }

  const nombre = texto("nombre");
  const documento = texto("documento");
  const disciplinaSlug = texto("disciplina");
  const municipioSlug = texto("municipio");
  const zona = texto("zona");
  const descripcion = texto("descripcion");
  const biografia = texto("biografia");
  const email = texto("email");
  const telefono = normalizarTelefono(texto("telefono"));
  const whatsapp = normalizarTelefono(texto("whatsapp"));
  const instagram = texto("instagram");
  const facebook = texto("facebook");
  const sitioWeb = texto("sitio_web");
  const aceptaDatos = formData.get("acepta_datos") === "on";
  const foto = formData.get("foto");
  const galeria = formData
    .getAll("galeria")
    .filter((item): item is File => typeof File !== "undefined" && item instanceof File && item.size > 0);

  const errores: Record<string, string> = {};

  if (nombre.length < 3) errores.nombre = "Escribe el nombre del gestor o del colectivo (mínimo 3 caracteres).";
  if (nombre.length > 140) errores.nombre = "El nombre no puede superar 140 caracteres.";
  if (!disciplinaSlug) errores.disciplina = "Selecciona una disciplina.";
  if (!municipioSlug) errores.municipio = "Selecciona un municipio.";
  if (!["urbana", "rural"].includes(zona)) errores.zona = "Selecciona si el proyecto es urbano o rural.";
  if (descripcion.length < 20) errores.descripcion = "Cuéntanos qué haces en al menos 20 caracteres.";
  if (descripcion.length > 800) errores.descripcion = "La descripción admite máximo 800 caracteres.";
  if (biografia.length > 3000) errores.biografia = "La biografía admite máximo 3000 caracteres.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errores.email = "Escribe un correo electrónico válido.";
  if (telefono && !/^\+?\d{7,15}$/.test(telefono)) errores.telefono = "Escribe un número de teléfono válido.";
  if (whatsapp && !/^\+?\d{7,15}$/.test(whatsapp)) errores.whatsapp = "Escribe un número de WhatsApp válido.";
  if (!aceptaDatos) errores.acepta_datos = "Debes aceptar la política de tratamiento de datos personales.";

  if (foto && typeof File !== "undefined" && foto instanceof File && foto.size > 0) {
    if (!TIPOS_PERMITIDOS.includes(foto.type)) errores.foto = "La foto principal debe ser JPG, PNG, WEBP o AVIF.";
    if (foto.size > MAX_IMAGEN) errores.foto = "La foto principal no puede superar 5 MB.";
  }
  for (const archivo of galeria) {
    if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
      errores.galeria = "Las imágenes de la galería deben ser JPG, PNG, WEBP o AVIF.";
      break;
    }
    if (archivo.size > MAX_IMAGEN) {
      errores.galeria = "Cada imagen de la galería no puede superar 5 MB.";
      break;
    }
  }
  if (galeria.length > 4) errores.galeria = "Puedes subir máximo 4 imágenes adicionales.";

  if (Object.keys(errores).length > 0) {
    return {
      status: "error",
      message: "Revisa los campos marcados antes de enviar el formulario.",
      errores,
    };
  }

  if (!isSupabaseConfigured) {
    return {
      status: "success",
      demo: true,
      message:
        "Formulario validado correctamente. Estás en modo demostración: el registro no se almacenó. Al conectar Supabase, los envíos quedarán pendientes de aprobación.",
    };
  }

  if (!isServiceRoleConfigured) {
    return {
      status: "error",
      message:
        "El formulario no puede guardar registros porque falta SUPABASE_SERVICE_ROLE_KEY en el servidor. Consulta el README.",
    };
  }

  const admin = createSupabaseAdminClient();

  const { data: disciplina } = await admin
    .from("disciplinas")
    .select("id")
    .eq("slug", disciplinaSlug)
    .maybeSingle();
  const { data: municipio } = await admin
    .from("municipios")
    .select("id")
    .eq("slug", municipioSlug)
    .maybeSingle();

  if (!disciplina || !municipio) {
    return {
      status: "error",
      message:
        "La disciplina o el municipio seleccionado no existe en la base de datos. Actualiza la página e inténtalo de nuevo.",
    };
  }

  const id = crypto.randomUUID();
  const slug = `${slugify(nombre).slice(0, 55) || "perfil"}-${id.slice(0, 5)}`;
  const archivosSubidos: string[] = [];
  const bucket = admin.storage.from("imagenes");

  async function subir(archivo: File, etiqueta: string) {
    const extension = (archivo.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
    const ruta = `perfiles/${id}/${etiqueta}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${extension || "jpg"}`;
    const { error } = await bucket.upload(ruta, archivo, {
      cacheControl: "31536000",
      contentType: archivo.type,
      upsert: false,
    });
    if (error) throw new Error(`No se pudo subir la imagen: ${error.message}`);
    archivosSubidos.push(ruta);
    return bucket.getPublicUrl(ruta).data.publicUrl;
  }

  let fotoUrl: string | null = null;
  let galeriaUrls: string[] = [];
  try {
    if (foto && typeof File !== "undefined" && foto instanceof File && foto.size > 0) {
      fotoUrl = await subir(foto, "principal");
    }
    galeriaUrls = [];
    for (let i = 0; i < galeria.length; i += 1) {
      galeriaUrls.push(await subir(galeria[i], `galeria-${i + 1}`));
    }
  } catch (error) {
    await Promise.all(archivosSubidos.map((ruta) => bucket.remove([ruta])));
    return {
      status: "error",
      message:
        error instanceof Error
          ? `${error.message}. Verifica que exista el bucket público "imagenes" (ejecuta supabase/schema.sql).`
          : "No se pudieron subir las imágenes.",
    };
  }

  const { error: errorPerfil } = await admin.from("perfiles").insert({
    id,
    slug,
    nombre,
    documento: documento || null,
    disciplina_id: disciplina.id,
    municipio_id: municipio.id,
    zona,
    descripcion,
    biografia: biografia || null,
    foto_url: fotoUrl,
    telefono: telefono || null,
    whatsapp: whatsapp || null,
    email,
    instagram: urlExterna(instagram),
    facebook: urlExterna(facebook),
    sitio_web: urlExterna(sitioWeb),
    estado: "pendiente",
    destacado: false,
    es_ejemplo: false,
    acepta_datos: true,
    acepta_datos_en: new Date().toISOString(),
  });

  if (errorPerfil) {
    await Promise.all(archivosSubidos.map((ruta) => bucket.remove([ruta])));
    return {
      status: "error",
      message: `No se pudo guardar el registro: ${errorPerfil.message}`,
    };
  }

  const titulos = formData.getAll("servicio_titulo").map((v) => String(v).trim());
  const descripciones = formData.getAll("servicio_descripcion").map((v) => String(v).trim());
  const precios = formData.getAll("servicio_precio").map((v) => String(v).trim());

  const servicios = titulos
    .map((titulo, index) => {
      const precioTexto = (precios[index] ?? "").replace(/[^\d]/g, "");
      return {
        perfil_id: id,
        titulo,
        descripcion: descripciones[index] ?? "",
        precio_referencia: precioTexto ? Number(precioTexto) : null,
        moneda: "COP",
        orden: index,
      };
    })
    .filter((s) => s.titulo.length > 0 && s.descripcion.length > 0)
    .slice(0, 4);

  if (servicios.length > 0) {
    const { error: errorServicios } = await admin.from("servicios").insert(servicios);
    if (errorServicios) {
      await admin.from("perfiles").delete().eq("id", id);
      await Promise.all(archivosSubidos.map((ruta) => bucket.remove([ruta])));
      return {
        status: "error",
        message: `El perfil no se guardó porque fallaron sus servicios: ${errorServicios.message}`,
      };
    }
  }

  if (galeriaUrls.length > 0) {
    const media = galeriaUrls.map((url, index) => ({
      perfil_id: id,
      url,
      alt: `Imagen de la galería de ${nombre} ${index + 1}`,
      orden: index,
    }));
    const { error: errorMedia } = await admin.from("perfil_media").insert(media);
    if (errorMedia) {
      await admin.from("perfiles").delete().eq("id", id);
      await Promise.all(archivosSubidos.map((ruta) => bucket.remove([ruta])));
      return {
        status: "error",
        message: `El perfil no se guardó porque falló la galería: ${errorMedia.message}`,
      };
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/perfiles");

  return {
    status: "success",
    message:
      "¡Gracias! Tu perfil quedó registrado y está pendiente de revisión. El equipo administrativo lo aprobará o te contactará si necesita ajustes.",
  };
}
