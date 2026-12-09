export type Zona = "urbana" | "rural";
export type Estado = "pendiente" | "aprobado" | "rechazado";

export interface Municipio {
  id: string;
  nombre: string;
  slug: string;
  lat: number;
  lng: number;
}

export interface Disciplina {
  id: string;
  nombre: string;
  slug: string;
  icono: string;
  color: string;
}

export interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  precio: number | null;
  moneda: string;
}

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
}

export interface Perfil {
  id: string;
  slug: string;
  nombre: string;
  documento?: string | null;
  disciplina: Disciplina;
  municipio: Municipio;
  zona: Zona;
  descripcion: string;
  biografia: string;
  foto: string | null;
  telefono?: string | null;
  whatsapp?: string | null;
  email?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  web?: string | null;
  estado: Estado;
  destacado: boolean;
  esEjemplo: boolean;
  aceptaDatos: boolean;
  servicios: Servicio[];
  galeria: MediaItem[];
  createdAt: string;
}

export interface PerfilFiltros {
  q?: string;
  municipio?: string;
  disciplina?: string;
  zona?: string;
  pagina?: number;
}

export interface PaginaPerfiles {
  perfiles: Perfil[];
  total: number;
  pagina: number;
  porPagina: number;
}

export interface ServicioCatalogo extends Servicio {
  perfil: Perfil;
}

export interface Estadisticas {
  total: number;
  pendientes: number;
  aprobados: number;
  rechazados: number;
  porMunicipio: { nombre: string; total: number }[];
  porDisciplina: { nombre: string; total: number }[];
}
