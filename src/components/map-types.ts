export interface MapMarker {
  id: string;
  nombre: string;
  lat: number;
  lng: number;
  disciplina?: string;
  municipio?: string;
  descripcion?: string;
  href?: string;
  tipo?: "perfil" | "centenario";
  etiqueta?: string;
}
