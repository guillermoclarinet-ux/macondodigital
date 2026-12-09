import type { Perfil } from "./types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function slugify(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function formatPrecio(precio: number | null, moneda = "COP") {
  if (precio === null || Number.isNaN(precio)) return "Precio a convenir";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: moneda || "COP",
    maximumFractionDigits: 0,
  }).format(precio);
}

export function formatFecha(fecha: string) {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(fecha));
}

export function whatsappLink(perfil: Pick<Perfil, "whatsapp" | "telefono">) {
  const numero = (perfil.whatsapp || perfil.telefono || "").replace(/\D/g, "");
  if (!numero) return null;
  const internacional = numero.startsWith("57") ? numero : `57${numero}`;
  return `https://wa.me/${internacional}?text=${encodeURIComponent(
    "Hola, los contacté desde Macondo Digital. Me interesa conocer más sobre su trabajo cultural.",
  )}`;
}

export function mailtoLink(email?: string | null) {
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(
    "Contacto desde Macondo Digital",
  )}`;
}

export function urlExterna(url?: string | null) {
  if (!url) return null;
  const limpia = url.trim();
  if (!limpia) return null;
  return /^https?:\/\//i.test(limpia) ? limpia : `https://${limpia}`;
}

export function normalizarTexto(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function recortar(texto: string, max = 150) {
  if (texto.length <= max) return texto;
  return `${texto.slice(0, max).trimEnd()}…`;
}

export function hashSeed(texto: string) {
  let hash = 0;
  for (let i = 0; i < texto.length; i += 1) {
    hash = (hash << 5) - hash + texto.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function paginasVisibles(actual: number, total: number) {
  const paginas: number[] = [];
  const inicio = Math.max(1, Math.min(actual - 2, total - 4));
  const fin = Math.min(total, inicio + 4);
  for (let i = inicio; i <= fin; i += 1) paginas.push(i);
  return paginas;
}

export function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}
