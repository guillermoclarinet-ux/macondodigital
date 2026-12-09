import type { Disciplina, Municipio } from "./types";

export const SITE_NAME = "Macondo Digital";
export const SITE_DESCRIPTION =
  "Vitrina comercial, directorio y mapa cultural de gestores, artistas, artesanos y emprendedores culturales del departamento del Magdalena, Colombia.";
export const CREDITO_OFICIAL =
  "Proyecto beneficiado por el programa de estímulos Macondo Cultural 2026 – Gobernación del Magdalena";
export const CONTACTO_EMAIL =
  process.env.NEXT_PUBLIC_CONTACTO_EMAIL ?? "cultura@magdalena.gov.co";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const MUNICIPIOS: Municipio[] = [
  { id: "mun-santa-marta", nombre: "Santa Marta", slug: "santa-marta", lat: 11.2404, lng: -74.199 },
  { id: "mun-aracataca", nombre: "Aracataca", slug: "aracataca", lat: 10.5917, lng: -74.1875 },
  { id: "mun-ariguani", nombre: "Ariguaní", slug: "ariguani", lat: 10.0667, lng: -74.0167 },
  { id: "mun-cerro-san-antonio", nombre: "Cerro de San Antonio", slug: "cerro-de-san-antonio", lat: 10.3167, lng: -74.85 },
  { id: "mun-chibolo", nombre: "Chibolo", slug: "chibolo", lat: 10.0667, lng: -74.6167 },
  { id: "mun-cienaga", nombre: "Ciénaga", slug: "cienaga", lat: 11.0069, lng: -74.2478 },
  { id: "mun-concordia", nombre: "Concordia", slug: "concordia", lat: 10.2667, lng: -74.8333 },
  { id: "mun-el-banco", nombre: "El Banco", slug: "el-banco", lat: 9.0, lng: -73.975 },
  { id: "mun-el-pinon", nombre: "El Piñón", slug: "el-pinon", lat: 10.3333, lng: -74.5667 },
  { id: "mun-el-reten", nombre: "El Retén", slug: "el-reten", lat: 10.6167, lng: -74.2667 },
  { id: "mun-fundacion", nombre: "Fundación", slug: "fundacion", lat: 10.5167, lng: -74.1833 },
  { id: "mun-guamal", nombre: "Guamal", slug: "guamal", lat: 9.15, lng: -74.2333 },
  { id: "mun-nueva-granada", nombre: "Nueva Granada", slug: "nueva-granada", lat: 9.8, lng: -74.3833 },
  { id: "mun-pedraza", nombre: "Pedraza", slug: "pedraza", lat: 10.1833, lng: -74.9167 },
  { id: "mun-pijino-del-carmen", nombre: "Pijiño del Carmen", slug: "pijino-del-carmen", lat: 9.3167, lng: -74.4667 },
  { id: "mun-pivijay", nombre: "Pivijay", slug: "pivijay", lat: 10.4667, lng: -74.6167 },
  { id: "mun-plato", nombre: "Plato", slug: "plato", lat: 9.7833, lng: -74.7833 },
  { id: "mun-pueblo-viejo", nombre: "Pueblo Viejo", slug: "pueblo-viejo", lat: 11.0, lng: -74.2833 },
  { id: "mun-remolino", nombre: "Remolino", slug: "remolino", lat: 10.6667, lng: -74.6333 },
  { id: "mun-sabanas-de-san-angel", nombre: "Sabanas de San Ángel", slug: "sabanas-de-san-angel", lat: 10.15, lng: -74.3167 },
  { id: "mun-salamina", nombre: "Salamina", slug: "salamina", lat: 10.4833, lng: -74.8 },
  { id: "mun-san-sebastian-de-buenavista", nombre: "San Sebastián de Buenavista", slug: "san-sebastian-de-buenavista", lat: 9.2333, lng: -74.3833 },
  { id: "mun-san-zenon", nombre: "San Zenón", slug: "san-zenon", lat: 9.2667, lng: -74.5 },
  { id: "mun-santa-ana", nombre: "Santa Ana", slug: "santa-ana", lat: 9.3167, lng: -74.5667 },
  { id: "mun-santa-barbara-de-pinto", nombre: "Santa Bárbara de Pinto", slug: "santa-barbara-de-pinto", lat: 9.45, lng: -74.7 },
  { id: "mun-sitionuevo", nombre: "Sitionuevo", slug: "sitionuevo", lat: 10.7667, lng: -74.7167 },
  { id: "mun-tenerife", nombre: "Tenerife", slug: "tenerife", lat: 9.9, lng: -74.8667 },
  { id: "mun-zapayan", nombre: "Zapayán", slug: "zapayan", lat: 10.1667, lng: -74.5 },
  { id: "mun-zona-bananera", nombre: "Zona Bananera", slug: "zona-bananera", lat: 10.7667, lng: -74.15 },
  { id: "mun-algarrobo", nombre: "Algarrobo", slug: "algarrobo", lat: 10.2, lng: -74.0333 },
];

export const DISCIPLINAS: Disciplina[] = [
  { id: "dis-artesanias", nombre: "Artesanías y oficios", slug: "artesanias-y-oficios", icono: "pot", color: "clay" },
  { id: "dis-musica", nombre: "Música", slug: "musica", icono: "drum", color: "coral" },
  { id: "dis-danza", nombre: "Danza", slug: "danza", icono: "dance", color: "mango" },
  { id: "dis-literatura", nombre: "Literatura y oralidad", slug: "literatura-y-oralidad", icono: "book", color: "sky" },
  { id: "dis-gastronomia", nombre: "Gastronomía", slug: "gastronomia", icono: "food", color: "leaf" },
  { id: "dis-audiovisual", nombre: "Audiovisual", slug: "audiovisual", icono: "film", color: "jungle" },
  { id: "dis-artes-visuales", nombre: "Artes visuales", slug: "artes-visuales", icono: "palette", color: "sun" },
  { id: "dis-teatro", nombre: "Teatro y circo", slug: "teatro-y-circo", icono: "mask", color: "clay" },
  { id: "dis-patrimonio", nombre: "Patrimonio y memoria", slug: "patrimonio-y-memoria", icono: "spiral", color: "sky" },
  { id: "dis-diseno", nombre: "Diseño y moda", slug: "diseno-y-moda", icono: "needle", color: "mango" },
  { id: "dis-gestion", nombre: "Gestión cultural", slug: "gestion-cultural", icono: "hands", color: "leaf" },
];

export const ZONAS = [
  { value: "urbana", label: "Urbana" },
  { value: "rural", label: "Rural" },
];

export const ESTADOS = [
  { value: "pendiente", label: "Pendiente", color: "sun" },
  { value: "aprobado", label: "Aprobado", color: "leaf" },
  { value: "rechazado", label: "Rechazado", color: "coral" },
];

export const PERFILES_POR_PAGINA = 9;

export const REDES = [
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "facebook", label: "Facebook", icon: "facebook" },
  { key: "web", label: "Sitio web", icon: "globe" },
] as const;
