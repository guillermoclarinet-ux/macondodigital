import Link from "next/link";
import { Icon } from "./Icon";
import { paginasVisibles } from "@/lib/utils";

interface PaginationProps {
  basePath: string;
  pagina: number;
  total: number;
  porPagina: number;
  params?: Record<string, string | undefined>;
}

function construirHref(
  basePath: string,
  pagina: number,
  params?: Record<string, string | undefined>,
) {
  const query = new URLSearchParams();
  Object.entries(params ?? {}).forEach(([clave, valor]) => {
    if (valor) query.set(clave, valor);
  });
  if (pagina > 1) query.set("pagina", String(pagina));
  const qs = query.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  basePath,
  pagina,
  total,
  porPagina,
  params,
}: PaginationProps) {
  const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
  if (totalPaginas <= 1) return null;
  const paginas = paginasVisibles(pagina, totalPaginas);

  return (
    <nav aria-label="Paginación de resultados" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {pagina > 1 ? (
        <Link
          href={construirHref(basePath, pagina - 1, params)}
          className="btn-outline btn-sm"
          rel="prev"
          aria-label="Página anterior"
        >
          <Icon name="arrow-left" size={16} />
          Anterior
        </Link>
      ) : (
        <span className="btn-outline btn-sm cursor-not-allowed opacity-40" aria-disabled="true">
          <Icon name="arrow-left" size={16} />
          Anterior
        </span>
      )}

      <ul className="flex items-center gap-1">
        {paginas[0] > 1 && (
          <li className="px-1 text-sm text-ink/50" aria-hidden="true">…</li>
        )}
        {paginas.map((numero) => (
          <li key={numero}>
            <Link
              href={construirHref(basePath, numero, params)}
              aria-label={`Ir a la página ${numero}`}
              aria-current={numero === pagina ? "page" : undefined}
              className={
                numero === pagina
                  ? "grid h-10 min-w-10 place-items-center rounded-full bg-jungle px-3 text-sm font-bold text-cream"
                  : "grid h-10 min-w-10 place-items-center rounded-full border border-jungle/15 bg-white px-3 text-sm font-semibold text-jungle transition hover:border-jungle"
              }
            >
              {numero}
            </Link>
          </li>
        ))}
        {paginas[paginas.length - 1] < totalPaginas && (
          <li className="px-1 text-sm text-ink/50" aria-hidden="true">…</li>
        )}
      </ul>

      {pagina < totalPaginas ? (
        <Link
          href={construirHref(basePath, pagina + 1, params)}
          className="btn-outline btn-sm"
          rel="next"
          aria-label="Página siguiente"
        >
          Siguiente
          <Icon name="arrow-right" size={16} />
        </Link>
      ) : (
        <span className="btn-outline btn-sm cursor-not-allowed opacity-40" aria-disabled="true">
          Siguiente
          <Icon name="arrow-right" size={16} />
        </span>
      )}
    </nav>
  );
}
