import Link from "next/link";
import { Icon } from "./Icon";
import type { Disciplina, Municipio } from "@/lib/types";

interface Props {
  municipios: Municipio[];
  disciplinas: Disciplina[];
  valores: {
    q?: string;
    municipio?: string;
    disciplina?: string;
    zona?: string;
  };
  accion?: string;
  mostrarZona?: boolean;
  textoBoton?: string;
}

export function FiltrosDirectorio({
  municipios,
  disciplinas,
  valores,
  accion = "/directorio",
  mostrarZona = true,
  textoBoton = "Aplicar filtros",
}: Props) {
  const hayFiltros = Boolean(
    valores.q || valores.municipio || valores.disciplina || valores.zona,
  );

  return (
    <form
      action={accion}
      method="get"
      className="rounded-3xl border border-jungle/10 bg-white/85 p-4 shadow-card sm:p-5"
      role="search"
      aria-label="Filtrar resultados"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <label htmlFor="filtro-q" className="label">
            Buscar
          </label>
          <div className="relative">
            <Icon
              name="search"
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-jungle/45"
            />
            <input
              id="filtro-q"
              name="q"
              type="search"
              defaultValue={valores.q ?? ""}
              placeholder="Nombre, disciplina, palabra clave…"
              className="field pl-11"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filtro-municipio" className="label">
            Municipio
          </label>
          <select
            id="filtro-municipio"
            name="municipio"
            defaultValue={valores.municipio ?? ""}
            className="field"
          >
            <option value="">Todos los municipios</option>
            {municipios.map((municipio) => (
              <option key={municipio.id} value={municipio.slug}>
                {municipio.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filtro-disciplina" className="label">
            Disciplina
          </label>
          <select
            id="filtro-disciplina"
            name="disciplina"
            defaultValue={valores.disciplina ?? ""}
            className="field"
          >
            <option value="">Todas las disciplinas</option>
            {disciplinas.map((disciplina) => (
              <option key={disciplina.id} value={disciplina.slug}>
                {disciplina.nombre}
              </option>
            ))}
          </select>
        </div>

        {mostrarZona && (
          <div className="md:col-span-1">
            <label htmlFor="filtro-zona" className="label">
              Zona
            </label>
            <select
              id="filtro-zona"
              name="zona"
              defaultValue={valores.zona ?? ""}
              className="field"
            >
              <option value="">Urbana y rural</option>
              <option value="urbana">Urbana</option>
              <option value="rural">Rural</option>
            </select>
          </div>
        )}

        <div className="flex items-end gap-2 md:col-span-2 lg:col-span-1">
          <button type="submit" className="btn-primary flex-1">
            <Icon name="search" size={17} />
            {textoBoton}
          </button>
          {hayFiltros && (
            <Link href={accion} className="btn-ghost shrink-0">
              Limpiar
            </Link>
          )}
        </div>
      </div>
    </form>
  );
}
