import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { PerfilCard } from "@/components/PerfilCard";
import { Butterflies } from "@/components/Butterflies";
import { ProfileArt } from "@/components/ProfileArt";
import { getPerfilesDestacados, getTodosPerfilesAprobados } from "@/lib/data";
import { DISCIPLINAS, MUNICIPIOS } from "@/lib/constants";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Descubre y contacta a gestores, artistas, artesanos y emprendedores culturales de los 30 municipios del Magdalena. Directorio, mapa cultural, catálogo y ruta del Centenario de Gabriel García Márquez.",
  alternates: { canonical: "/" },
};

const colorClasses: Record<string, string> = {
  clay: "bg-clay/10 text-clay",
  coral: "bg-coral/10 text-coral",
  mango: "bg-mango/15 text-mango",
  sky: "bg-sky/10 text-sky",
  leaf: "bg-leaf/10 text-leaf",
  jungle: "bg-jungle/10 text-jungle",
  sun: "bg-sun/20 text-ink",
};

export default async function HomePage() {
  const [destacados, perfiles] = await Promise.all([
    getPerfilesDestacados(4),
    getTodosPerfilesAprobados(),
  ]);

  const conteoDisciplinas = new Map<string, number>();
  for (const perfil of perfiles) {
    conteoDisciplinas.set(
      perfil.disciplina.slug,
      (conteoDisciplinas.get(perfil.disciplina.slug) ?? 0) + 1,
    );
  }
  const heroPerfil = destacados[0] ?? perfiles[0];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-jungle/10">
        <Butterflies />
        <div className="container-page grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="relative z-10">
            <p className="eyebrow">
              <span className="h-px w-8 bg-coral" aria-hidden="true" />
              Macondo Cultural 2026 · Magdalena
            </p>
            <h1 className="title-hero mt-4 text-jungle">
              Macondo no es
              <br />
              un lugar.
              <br />
              <span className="relative inline-block text-coral">
                Es su gente.
                <svg
                  className="absolute -bottom-2 left-0 w-full text-sun"
                  viewBox="0 0 300 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M4 13C70 5 150 4 296 9" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/75">
              La vitrina y el itinerario cultural del Magdalena. Encuentra a quienes
              crean, cultivan, cantan y sostienen la cultura en los 30 municipios del
              departamento, y conecta directamente con su trabajo.
            </p>

            <form
              action="/directorio"
              method="get"
              role="search"
              className="mt-8 flex flex-col gap-2 rounded-2xl border border-jungle/15 bg-white/90 p-2 shadow-card sm:flex-row"
            >
              <label htmlFor="busqueda-inicio" className="sr-only">
                Buscar gestores culturales por nombre, disciplina o municipio
              </label>
              <div className="flex flex-1 items-center gap-2 px-3">
                <Icon name="search" size={20} className="shrink-0 text-leaf" />
                <input
                  id="busqueda-inicio"
                  name="q"
                  type="search"
                  placeholder="Busca un taller, una disciplina, un municipio…"
                  className="min-h-11 w-full bg-transparent text-sm text-ink placeholder:text-ink/45 focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary shrink-0">
                Explorar directorio
                <Icon name="arrow-right" size={17} />
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/65">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="pin" size={16} className="text-coral" />
                30 municipios
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="users" size={16} className="text-leaf" />
                {perfiles.length} perfiles publicados
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="sparkles" size={16} className="text-sky" />
                {DISCIPLINAS.length} disciplinas
              </span>
            </div>
          </div>

          {/* Composición visual */}
          <div className="relative mx-auto h-[430px] w-full max-w-[520px] sm:h-[540px]" aria-hidden="true">
            <div className="absolute right-0 top-0 h-[74%] w-[78%] rotate-2 overflow-hidden rounded-[2.5rem] border-[6px] border-cream shadow-lift">
              <Image
                src="/images/santa-marta-calle.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jungle/55 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 font-hand text-2xl text-cream">
                Calles que cuentan historias
              </p>
            </div>

            <div className="absolute bottom-2 left-0 w-[58%] -rotate-3 rounded-[2rem] border-[6px] border-cream bg-white p-2 shadow-lift">
              {heroPerfil ? (
                <Link href={`/directorio/${heroPerfil.slug}`} aria-label={`Ver perfil de ${heroPerfil.nombre}`}>
                  <ProfileArt
                    seed={heroPerfil.slug}
                    disciplinaSlug={heroPerfil.disciplina.slug}
                    disciplinaNombre={heroPerfil.disciplina.nombre}
                    icono={heroPerfil.disciplina.icono}
                    nombre={heroPerfil.nombre}
                    className="aspect-[4/5] rounded-[1.4rem]"
                  />
                </Link>
              ) : null}
              <p className="px-2 pb-1 pt-2 text-center font-hand text-xl text-jungle">
                Talento del Magdalena
              </p>
            </div>

            <div className="absolute right-2 top-[58%] grid h-24 w-24 -rotate-6 place-items-center rounded-full bg-sun p-2 text-center font-display text-sm font-black leading-tight text-ink shadow-card sm:h-28 sm:w-28">
              Cultura
              <br />
              viva
              <br />
              todo el año
            </div>

            <div className="absolute bottom-[8%] right-[3%] max-w-[190px] rotate-3 rounded-2xl bg-jungle p-3 text-cream shadow-lift">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sun">
                <Icon name="map" size={14} />
                Itinerario
              </p>
              <p className="mt-1 text-xs leading-snug text-cream/80">
                Del mar Caribe a la ribera del Magdalena.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DISCIPLINAS */}
      <section className="container-page py-14" aria-labelledby="disciplinas-titulo">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Explora por disciplina</p>
            <h2 id="disciplinas-titulo" className="title-section mt-2">
              Un mapa de oficios y saberes
            </h2>
          </div>
          <Link href="/directorio" className="link-underline text-sm">
            Ver todo el directorio
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {DISCIPLINAS.map((disciplina) => (
            <li key={disciplina.id}>
              <Link
                href={`/directorio?disciplina=${disciplina.slug}`}
                className="group flex h-full items-center gap-3 rounded-2xl border border-jungle/10 bg-white/75 p-3.5 transition hover:-translate-y-0.5 hover:border-jungle/30 hover:shadow-card sm:p-4"
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition group-hover:rotate-6 ${colorClasses[disciplina.color] ?? colorClasses.sun}`}
                >
                  <Icon name={disciplina.icono as IconName} size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-tight text-jungle">
                    {disciplina.nombre}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-ink/50">
                    {conteoDisciplinas.get(disciplina.slug) ?? 0} perfiles
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* DESTACADOS */}
      <section className="container-page py-6" aria-labelledby="destacados-titulo">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Hecho en el Magdalena</p>
            <h2 id="destacados-titulo" className="title-section mt-2">
              Perfiles destacados
            </h2>
            <p className="mt-3 max-w-2xl text-ink/65">
              Una muestra del talento urbano y rural que hace parte del directorio.
              Cada ficha incluye historia, servicios y canales de contacto directo.
            </p>
          </div>
          <Link href="/directorio" className="btn-outline hidden sm:inline-flex">
            Ver todos
            <Icon name="arrow-right" size={17} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((perfil, index) => (
            <PerfilCard key={perfil.id} perfil={perfil} priority={index === 0} />
          ))}
        </div>
        <div className="mt-7 sm:hidden">
          <Link href="/directorio" className="btn-outline w-full">
            Ver todos los perfiles
            <Icon name="arrow-right" size={17} />
          </Link>
        </div>
      </section>

      {/* CENTENARIO */}
      <section className="container-page py-14" aria-labelledby="centenario-home">
        <div className="surface-dark relative overflow-hidden rounded-4xl border border-jungle/20 shadow-lift">
          <Butterflies />
          <div className="grid items-stretch lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[430px]">
              <Image
                src="/images/aracataca-estacion-2.jpg"
                alt="Estación del ferrocarril de Aracataca, Magdalena."
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jungle/75 via-jungle/10 to-transparent" />
              <p className="absolute bottom-5 left-6 right-6 font-hand text-2xl text-cream">
                Aracataca, donde todo comenzó a nombrarse.
              </p>
            </div>
            <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="eyebrow !text-sun">Módulo especial · 1927 – 2027</p>
              <h2 id="centenario-home" className="title-section mt-3 text-cream">
                Rumbo al centenario de Gabo
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-cream/80">
                Una ruta interpretativa por el territorio que alimentó el realismo
                mágico: estaciones, ciénagas, ríos, palabras y memorias. Incluye una
                línea de tiempo, un mapa literario, crónicas sonoras y fichas de
                patrimonio cultural inmaterial del Magdalena.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Aracataca", "Ciénaga", "Santa Marta", "Ribera del Magdalena"].map((lugar) => (
                  <span key={lugar} className="chip border-cream/20 bg-cream/10 text-cream">
                    <Icon name="pin" size={13} className="text-sun" />
                    {lugar}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/centenario" className="btn-secondary">
                  Recorrer el centenario
                  <Icon name="arrow-right" size={17} />
                </Link>
                <Link
                  href="/centenario#cronicas"
                  className="btn border-2 border-cream/30 text-cream hover:bg-cream hover:text-jungle"
                >
                  <Icon name="volume" size={17} />
                  Crónicas sonoras
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAPA + CTA */}
      <section className="container-page py-6" aria-labelledby="mapa-home">
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative overflow-hidden rounded-4xl border border-jungle/10 bg-white/80 p-7 shadow-card sm:p-9">
            <p className="eyebrow">Recorre el territorio</p>
            <h2 id="mapa-home" className="title-section mt-2">
              Del mar a la ribera,
              <br />
              30 municipios por descubrir.
            </h2>
            <p className="mt-4 max-w-lg text-ink/65">
              Ubica talleres, escuelas, cocinas y colectivos en el mapa cultural del
              Magdalena. Filtra por disciplina y abre la ficha de cada gestor sin salir
              del mapa.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" aria-hidden="true">
              {["Santa Marta", "Aracataca", "Ciénaga", "Fundación", "El Banco", "Plato", "Pivijay"].map(
                (municipio, i) => (
                  <span
                    key={municipio}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      i % 3 === 0 ? "bg-jungle text-cream" : "bg-sand text-jungle"
                    }`}
                  >
                    <Icon name="pin" size={13} />
                    {municipio}
                  </span>
                ),
              )}
            </div>
            <Link href="/mapa" className="btn-primary mt-7">
              Abrir mapa cultural
              <Icon name="map" size={18} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-4xl border border-jungle/10">
            <Image
              src="/images/rio-magdalena.jpg"
              alt="Vista del río Magdalena y sus riberas."
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jungle/85 via-jungle/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
              <p className="font-hand text-3xl">El río también es un archivo.</p>
              <p className="mt-2 max-w-sm text-sm text-cream/80">
                Historias, oficios y paisajes que conectan a los municipios del sur del
                Magdalena con el Caribe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA REGISTRO */}
      <section className="container-page py-14">
        <div className="relative overflow-hidden rounded-4xl bg-sun p-7 shadow-lift sm:p-10">
          <div className="texture-dots absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow !text-jungle/70">Haz parte del directorio</p>
              <h2 className="mt-2 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
                ¿Tienes un oficio, una obra o un saber para compartir?
              </h2>
              <p className="mt-3 text-ink/75">
                Regístrate en pocos minutos. Tu ficha será revisada por el equipo
                administrador antes de publicarse.
              </p>
            </div>
            <Link href="/registro" className="btn-primary shrink-0">
              Registrar mi perfil
              <Icon name="plus" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* MUNICIPIOS */}
      <section className="container-page pb-16" aria-labelledby="municipios-home">
        <div className="rounded-4xl border border-jungle/10 bg-white/60 p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Cobertura departamental</p>
              <h2 id="municipios-home" className="mt-2 font-display text-2xl font-black text-jungle sm:text-3xl">
                Los 30 municipios del Magdalena
              </h2>
            </div>
            <Link href="/mapa" className="link-underline text-sm">
              Ver mapa cultural
            </Link>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {MUNICIPIOS.map((municipio) => (
              <li key={municipio.id}>
                <Link
                  href={`/directorio?municipio=${municipio.slug}`}
                  className="inline-flex rounded-full border border-jungle/10 bg-cream px-3 py-1.5 text-xs font-semibold text-jungle transition hover:border-coral hover:text-coral"
                >
                  {municipio.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
