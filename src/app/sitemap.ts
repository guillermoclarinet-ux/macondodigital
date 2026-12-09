import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { getTodosPerfilesAprobados } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL.replace(/\/$/, "");
  const estaticas = [
    "",
    "/directorio",
    "/mapa",
    "/catalogo",
    "/centenario",
    "/registro",
    "/acerca",
    "/contacto",
    "/privacidad",
  ].map((ruta) => ({
    url: `${base}${ruta}`,
    lastModified: new Date(),
    changeFrequency: ruta === "" || ruta === "/directorio" ? ("weekly" as const) : ("monthly" as const),
    priority: ruta === "" ? 1 : ruta === "/directorio" ? 0.9 : 0.7,
  }));

  try {
    const perfiles = await getTodosPerfilesAprobados();
    return [
      ...estaticas,
      ...perfiles.map((perfil) => ({
        url: `${base}/directorio/${perfil.slug}`,
        lastModified: new Date(perfil.createdAt),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ];
  } catch {
    return estaticas;
  }
}
