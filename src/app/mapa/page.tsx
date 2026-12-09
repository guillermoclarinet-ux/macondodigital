import type { Metadata } from "next";
import Link from "next/link";
import { getDisciplinas, getMunicipios, getTodosPerfilesAprobados } from "@/lib/data";
import { MapaCultural } from "@/components/MapaCultural";
import { Icon } from "@/components/Icon";
import { DemoBadge } from "@/components/DemoBadge";
import { hashSeed } from "@/lib/utils";
import type { MapMarker } from "@/components/map-types";

export const metadata: Metadata = {
  title: "Mapa cultural del Magdalena",
  description:
    "Mapa interactivo de gestores, artistas, artesanos y emprendedores culturales del Magdalena. Explora los 30 municipios, filtra por disciplina y abre la ficha de cada perfil.",
  alternates: { canonical: "/mapa" },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function MapaPage({ searchParams }: Props) {
  const params = await searchParams;
  const disciplina = valor(params.disciplina) ?? "";
  const municipio = valor(params.municipio) ?? "";
  const perfilSeleccionado = valor(params.perfil) ?? "";

  const [perfiles, municipios, disciplinas] = await Promise.all([
    getTodosPerfilesAprobados(),
    getMunicipios(),
    getDisciplinas(),
  ]);

  const filtrados = perfiles.filter((perfil) => {
    if (disciplina && perfil.disciplina.slug !== disciplina) return false;
    if (municipio && perfil.municipio.slug !== municipio) return false;
    return true;
  });

  const markers: MapMarker[] = filtrados.map((perfil) => {
    const hash = hashSeed(perfil.slug);
    const offsetLat = ((hash % 60) - 30) / 1000;
    const offsetLng = (((hash >> 3) % 60) - 30) / 1000;
    return {
      id: perfil.slug,
      nombre: perfil.nombre,
      lat: perfil.municipio.lat + offsetLat,
      lng: perfil.municipio.lng + offsetLng,
      disciplina: perfil.disciplina.nombre,
      municipio: perfil.municipio.nombre,
      descripcion: perfil.descripcion.replace(/^DATOS DE EJEMPLO\s*—\s*/, "").slice(0, 110),
      href: `/directorio/${perfil.slug}`,
      tipo: "perfil",
      etiqueta: perfil.esEjemplo ? "Datos de ejemplo" : undefined,
    };
  });

  const conteoMunicipios = new Map<string, number>();
  for (const perfil of perfiles) {
    conteoMunicipios.set(
      perfil.municipio.nombre,
      (conteoMunicipios.get(perfil.municipio.nombre) ?? 0) + 1,
    );
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Mapa cultural</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="map" size={15} />
          Del mar a la ribera
        </p>
        <h1 className="title-section mt-2">Mapa cultural del Magdalena</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink/70">
          Cada marcador es una historia. Explora talleres, escuelas, cocinas y
          colectivos en los 30 municipios. Pulsa un punto para ver la ficha resumida y
          abrir el perfil completo.
        </p>
        {perfiles.some((p) => p.esEjemplo) && (
          <div className="mt-4"><DemoBadge /></div>
        )}
      </header>

      <form
        action="/mapa"
        method="get"
        className="mt-7 grid gap-3 rounded-2xl border border-jungle/10 bg-white/80 p-4 shadow-card sm:grid-cols-[1fr_1fr_auto]"
        role="search"
        aria-label="Filtrar perfiles del mapa"
      >
        <div>
          <label htmlFor="mapa-disciplina" className="label">Disciplina</label>
          <select id="mapa-disciplina" name="disciplina" defaultValue={disciplina} className="field">
            <option value="">Todas las disciplinas</option>
            {disciplinas.map((d) => (
              <option key={d.id} value={d.slug}>{d.nombre}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="mapa-municipio" className="label">Municipio</label>
          <select id="mapa-municipio" name="municipio" defaultValue={municipio} className="field">
            <option value="">Todos los municipios</option>
            {municipios.map((m) => (
              <option key={m.id} value={m.slug}>{m.nombre}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="btn-primary flex-1">
            <Icon name="search" size={17} />
            Filtrar mapa
          </button>
          {(disciplina || municipio) && (
            <Link href="/mapa" className="btn-ghost shrink-0">Limpiar</Link>
          )}
        </div>
      </form>

      <div className="mt-5 overflow-hidden rounded-4xl border-[6px] border-white shadow-lift">
        <div className="relative">
          <MapaCultural
            markers={markers}
            selectedId={perfilSeleccionado}
            className="h-[440px] w-full sm:h-[560px] lg:h-[620px]"
            ariaLabel="Mapa de gestores culturales del departamento del Magdalena"
          />
          <div className="pointer-events-none absolute left-3 top-3 z-[400] max-w-[220px] rounded-2xl border border-jungle/10 bg-cream/95 p-3 shadow-card backdrop-blur">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-jungle">
              <Icon name="pin" size={13} className="text-coral" />
              {markers.length} perfiles en el mapa
            </p>
            <p className="mt-1 text-[11px] leading-snug text-ink/60">
              Los marcadores se agrupan por municipio. Pulsa uno para ver su ficha.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink/50">
        Mapas y datos geográficos © colaboradores de{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-jungle/30 underline-offset-2 hover:text-jungle"
        >
          OpenStreetMap
        </a>
        . Las coordenadas de los perfiles son aproximadas al municipio.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <section aria-labelledby="listado-mapa" className="rounded-3xl border border-jungle/10 bg-white/70 p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Alternativa accesible</p>
              <h2 id="listado-mapa" className="mt-1 font-display text-2xl font-black text-jungle">
                Perfiles visibles en el mapa
              </h2>
            </div>
            <span className="chip">{filtrados.length} resultados</span>
          </div>
          {filtrados.length > 0 ? (
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {filtrados.map((perfil) => (
                <li key={perfil.id} className="border-b border-jungle/10 pb-2.5 last:border-0">
                  <Link
                    href={`/directorio/${perfil.slug}`}
                    className="group flex items-start justify-between gap-3"
                  >
                    <span>
                      <span className="block text-sm font-bold leading-tight text-jungle group-hover:text-coral">
                        {perfil.nombre}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink/55">
                        {perfil.disciplina.nombre} · {perfil.municipio.nombre}
                      </span>
                    </span>
                    <Icon name="arrow-up-right" size={15} className="mt-0.5 shrink-0 text-jungle/40 group-hover:text-coral" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-ink/60">
              No hay perfiles con esos filtros. Prueba con otra disciplina o municipio.
            </p>
          )}
        </section>

        <aside className="rounded-3xl border border-jungle/10 bg-white/70 p-6">
          <p className="eyebrow">Presencia territorial</p>
          <h2 className="mt-1 font-display text-2xl font-black text-jungle">
            Perfiles por municipio
          </h2>
          <ul className="mt-4 space-y-2.5">
            {[...conteoMunicipios.entries()]
              .sort((a, b) => b[1] - a[1])
              .slice(0, 12)
              .map(([nombre, total]) => (
                <li key={nombre}>
                  <Link
                    href={`/mapa?municipio=${municipios.find((m) => m.nombre === nombre)?.slug ?? ""}`}
                    className="flex items-center justify-between gap-3 text-sm hover:text-coral"
                  >
                    <span className="font-medium">{nombre}</span>
                    <span className="chip min-w-9 justify-center">{total}</span>
                  </Link>
                </li>
              ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-ink/50">
            Se muestran los municipios con perfiles publicados. El directorio cubre
            potencialmente los 30 municipios del departamento.
          </p>
        </aside>
      </div>
    </div>
  );
}
