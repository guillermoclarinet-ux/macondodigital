import type { Metadata } from "next";
import Link from "next/link";
import { getDisciplinas, getMunicipios, getPerfiles } from "@/lib/data";
import { FiltrosDirectorio } from "@/components/FiltrosDirectorio";
import { PerfilCard } from "@/components/PerfilCard";
import { Pagination } from "@/components/Pagination";
import { Icon } from "@/components/Icon";
import { PERFILES_POR_PAGINA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Directorio de gestores culturales",
  description:
    "Busca y filtra gestores, artistas, artesanos y emprendedores culturales del Magdalena por municipio, disciplina y zona. Consulta sus fichas, servicios y canales de contacto.",
  alternates: { canonical: "/directorio" },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(valor: string | string[] | undefined) {
  return Array.isArray(valor) ? valor[0] : valor;
}

export default async function DirectorioPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = valor(params.q)?.trim() ?? "";
  const municipio = valor(params.municipio) ?? "";
  const disciplina = valor(params.disciplina) ?? "";
  const zona = valor(params.zona) ?? "";
  const pagina = Math.max(1, Number(valor(params.pagina) ?? "1") || 1);

  const [municipios, disciplinas, resultado] = await Promise.all([
    getMunicipios(),
    getDisciplinas(),
    getPerfiles({ q, municipio, disciplina, zona, pagina }),
  ]);

  const municipioActivo = municipios.find((m) => m.slug === municipio);
  const disciplinaActiva = disciplinas.find((d) => d.slug === disciplina);
  const totalPaginas = Math.max(1, Math.ceil(resultado.total / PERFILES_POR_PAGINA));

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Directorio</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">Talento de los 30 municipios</p>
        <h1 className="title-section mt-2">Directorio de gestores culturales</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink/70">
          Artesanos, músicos, cocineros, escritores, realizadores, bailarines y
          gestores que hacen cultura en el Magdalena. Usa los filtros para encontrar
          el talento que buscas y contactarlo directamente.
        </p>
      </header>

      <div className="mt-8">
        <FiltrosDirectorio
          municipios={municipios}
          disciplinas={disciplinas}
          valores={{ q, municipio, disciplina, zona }}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink/65" aria-live="polite">
          <strong className="text-jungle">{resultado.total}</strong>{" "}
          {resultado.total === 1 ? "perfil encontrado" : "perfiles encontrados"}
          {q ? (
            <>
              {" "}para <span className="font-semibold text-ink">“{q}”</span>
            </>
          ) : null}
          {municipioActivo ? <> en {municipioActivo.nombre}</> : null}
          {disciplinaActiva ? <> · {disciplinaActiva.nombre}</> : null}
          {resultado.total > 0 ? (
            <span className="text-ink/45"> · página {pagina} de {totalPaginas}</span>
          ) : null}
        </p>
        {(q || municipio || disciplina || zona) && (
          <div className="flex flex-wrap gap-2">
            {municipioActivo && (
              <span className="chip-sun">
                <Icon name="pin" size={13} />
                {municipioActivo.nombre}
              </span>
            )}
            {disciplinaActiva && (
              <span className="chip">
                <Icon name="sparkles" size={13} />
                {disciplinaActiva.nombre}
              </span>
            )}
            {zona && (
              <span className="chip capitalize">
                <Icon name="map" size={13} />
                Zona {zona}
              </span>
            )}
          </div>
        )}
      </div>

      {resultado.perfiles.length > 0 ? (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resultado.perfiles.map((perfil, index) => (
              <PerfilCard key={perfil.id} perfil={perfil} priority={index < 3} />
            ))}
          </div>
          <Pagination
            basePath="/directorio"
            pagina={pagina}
            total={resultado.total}
            porPagina={PERFILES_POR_PAGINA}
            params={{ q, municipio, disciplina, zona }}
          />
        </>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-jungle/25 bg-white/60 p-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sun/25 text-jungle">
            <Icon name="search" size={30} />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-jungle">
            No encontramos perfiles con esos filtros
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink/65">
            Prueba con otra palabra, revisa la ortografía o amplía la búsqueda a todos
            los municipios y disciplinas.
          </p>
          <Link href="/directorio" className="btn-primary mt-6">
            Ver todos los perfiles
          </Link>
        </div>
      )}

      <aside className="mt-12 rounded-3xl border border-jungle/10 bg-white/60 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-xl font-bold text-jungle">
            ¿Haces parte de la cultura del Magdalena?
          </h2>
          <p className="mt-1 text-sm text-ink/65">
            Inscribe tu perfil para que más personas encuentren tu trabajo.
          </p>
        </div>
        <Link href="/registro" className="btn-secondary mt-4 shrink-0 sm:mt-0">
          Registrar mi perfil
          <Icon name="plus" size={17} />
        </Link>
      </aside>
    </div>
  );
}
