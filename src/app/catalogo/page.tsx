import type { Metadata } from "next";
import Link from "next/link";
import { getCatalogo, getDisciplinas, getMunicipios } from "@/lib/data";
import { FiltrosDirectorio } from "@/components/FiltrosDirectorio";
import { Pagination } from "@/components/Pagination";
import { Icon } from "@/components/Icon";
import { ProfileArt } from "@/components/ProfileArt";
import { DemoBadge } from "@/components/DemoBadge";
import { formatPrecio } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Catálogo de bienes y servicios culturales",
  description:
    "Compra y contrata bienes y servicios de gestores culturales del Magdalena: artesanías, música, gastronomía, talleres, audiovisual, diseño y más.",
  alternates: { canonical: "/catalogo" },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function CatalogoPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = valor(params.q)?.trim() ?? "";
  const municipio = valor(params.municipio) ?? "";
  const disciplina = valor(params.disciplina) ?? "";
  const pagina = Math.max(1, Number(valor(params.pagina) ?? "1") || 1);

  const [municipios, disciplinas, catalogo] = await Promise.all([
    getMunicipios(),
    getDisciplinas(),
    getCatalogo({ q, municipio, disciplina, pagina }),
  ]);

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Catálogo</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="heart" size={15} />
          Compra local, cultura que circula
        </p>
        <h1 className="title-section mt-2">Bienes y servicios culturales</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink/70">
          Artesanías, talleres, presentaciones, experiencias gastronómicas, servicios
          audiovisuales y más. Cada producto o servicio te lleva directamente al perfil
          del gestor cultural que lo ofrece.
        </p>
      </header>

      <div className="mt-8">
        <FiltrosDirectorio
          municipios={municipios}
          disciplinas={disciplinas}
          valores={{ q, municipio, disciplina }}
          accion="/catalogo"
          mostrarZona={false}
          textoBoton="Filtrar catálogo"
        />
      </div>

      <p className="mt-7 text-sm text-ink/65" aria-live="polite">
        <strong className="text-jungle">{catalogo.total}</strong>{" "}
        {catalogo.total === 1 ? "bien o servicio publicado" : "bienes y servicios publicados"}
        {q ? <> para <span className="font-semibold text-ink">“{q}”</span></> : null}
      </p>

      {catalogo.items.length > 0 ? (
        <>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {catalogo.items.map((item) => (
              <article
                key={`${item.perfil.id}-${item.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-jungle/10 bg-white/85 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center gap-4 border-b border-jungle/10 p-4">
                  <ProfileArt
                    seed={`${item.perfil.slug}-${item.id}`}
                    disciplinaSlug={item.perfil.disciplina.slug}
                    disciplinaNombre={item.perfil.disciplina.nombre}
                    icono={item.perfil.disciplina.icono}
                    nombre={item.perfil.nombre}
                    minimal
                    className="h-16 w-16 shrink-0 rounded-2xl"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-coral">
                      {item.perfil.disciplina.nombre}
                    </p>
                    <Link
                      href={`/directorio/${item.perfil.slug}`}
                      className="mt-0.5 block truncate text-sm font-bold text-jungle hover:text-coral"
                    >
                      {item.perfil.nombre}
                    </Link>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-ink/55">
                      <Icon name="pin" size={12} className="text-leaf" />
                      {item.perfil.municipio.nombre}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex flex-wrap gap-2">
                    {item.perfil.esEjemplo && <DemoBadge />}
                  </div>
                  <h2 className="font-display text-xl font-bold leading-tight text-jungle">
                    {item.titulo}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {item.descripcion}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <p className="rounded-full bg-sun/25 px-3 py-1.5 text-xs font-bold text-ink">
                      {formatPrecio(item.precio, item.moneda)}
                    </p>
                    <Link
                      href={`/directorio/${item.perfil.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-jungle hover:text-coral"
                    >
                      Ver gestor
                      <Icon name="arrow-right" size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Pagination
            basePath="/catalogo"
            pagina={pagina}
            total={catalogo.total}
            porPagina={catalogo.porPagina}
            params={{ q, municipio, disciplina }}
          />
        </>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-jungle/25 bg-white/60 p-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sun/25 text-jungle">
            <Icon name="heart" size={30} />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-jungle">
            Aún no hay bienes o servicios con esos filtros
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink/65">
            Prueba otra búsqueda o consulta todo el catálogo. Los gestores pueden agregar
            sus productos y servicios al registrar su perfil.
          </p>
          <Link href="/catalogo" className="btn-primary mt-6">
            Ver todo el catálogo
          </Link>
        </div>
      )}

      <aside className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-jungle p-7 text-cream sm:flex-row sm:items-center">
        <div>
          <p className="font-hand text-2xl text-sun">¿Ofreces un bien o servicio cultural?</p>
          <p className="mt-1 max-w-xl text-sm text-cream/75">
            Agrégalo a tu ficha de registro. El equipo administrador revisará la
            información antes de publicarla.
          </p>
        </div>
        <Link href="/registro" className="btn-secondary shrink-0">
          Registrar mi perfil
          <Icon name="plus" size={17} />
        </Link>
      </aside>
    </div>
  );
}
