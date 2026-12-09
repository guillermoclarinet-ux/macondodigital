import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Butterflies } from "@/components/Butterflies";
import { Icon, type IconName } from "@/components/Icon";
import { AudioPlayer } from "@/components/AudioPlayer";
import { MapaCultural } from "@/components/MapaCultural";
import type { MapMarker } from "@/components/map-types";
import {
  CRONICAS,
  HITOS,
  NOTA_CENTENARIO,
  PATRIMONIO,
  RUTA_CENTENARIO,
} from "@/data/centenario";

export const metadata: Metadata = {
  title: "Centenario Gabo · Ruta del realismo mágico",
  description:
    "Módulo especial rumbo al centenario de Gabriel García Márquez (1927–2027): ruta interpretativa por el Magdalena, línea de tiempo, crónicas sonoras y patrimonio cultural inmaterial.",
  alternates: { canonical: "/centenario" },
  openGraph: {
    title: "Centenario Gabo · Macondo Digital",
    description:
      "Ruta del realismo mágico en el Magdalena: Aracataca, Ciénaga, Fundación, Santa Marta y la ribera del río Magdalena.",
    images: [{ url: "/images/aracataca-estacion-2.jpg", width: 1920, height: 993, alt: "Estación de Aracataca" }],
  },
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

const markers: MapMarker[] = RUTA_CENTENARIO.map((punto) => ({
  id: `centenario-${punto.slug}`,
  nombre: punto.nombre,
  lat: punto.lat,
  lng: punto.lng,
  etiqueta: punto.etiqueta,
  descripcion: punto.descripcion,
  href: `/directorio?municipio=${punto.slug}`,
  tipo: "centenario",
}));

export default function CentenarioPage() {
  return (
    <>
      {/* HERO */}
      <section className="surface-dark relative overflow-hidden">
        <Image
          src="/images/aracataca-estacion-2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jungle via-jungle/90 to-jungle/40" />
        <Butterflies />
        <div className="container-page relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sun/40 bg-sun/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sun">
              <Icon name="butterfly" size={15} />
              Módulo especial · 1927 – 2027
            </span>
            <h1 className="title-hero mt-6 text-cream">
              Cien años
              <br />
              de <span className="text-sun">Macondo</span>
            </h1>
            <p className="mt-3 font-hand text-3xl text-cream/90 sm:text-4xl">
              Rumbo al centenario de Gabriel García Márquez
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">
              Un itinerario interpretativo por el Magdalena que vio crecer al escritor
              y que sigue contando historias en sus oficios, sus ríos y sus voces.
              Recorre la ruta del realismo mágico, escucha crónicas sonoras y conoce
              seis expresiones del patrimonio cultural inmaterial del territorio.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#ruta" className="btn-secondary">
                <Icon name="map" size={18} />
                Explorar la ruta
              </Link>
              <Link
                href="#cronicas"
                className="btn border-2 border-cream/30 text-cream hover:bg-cream hover:text-jungle"
              >
                <Icon name="volume" size={18} />
                Escuchar crónicas
              </Link>
            </div>
            <p className="mt-8 max-w-xl text-xs leading-relaxed text-cream/50">
              Ruta cultural interpretativa, no oficial. Este módulo conmemora el
              centenario del nacimiento del escritor y pone en valor el territorio del
              Magdalena.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream to-transparent" />
      </section>

      {/* INTRO */}
      <section className="container-page py-14">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="eyebrow">Macondo como territorio</p>
            <h2 className="title-section mt-2">
              La literatura también se camina.
            </h2>
            <div className="prose-macondo mt-5">
              <p>
                Macondo es una invención literaria, pero se alimenta de un lugar con
                nombre propio: Aracataca, el Magdalena, el Caribe colombiano. Sus calles,
                sus estaciones de tren, sus ciénagas y sus cocinas aparecen transformadas
                en la obra de Gabriel García Márquez.
              </p>
              <p>
                Este módulo propone leer ese territorio con respeto y curiosidad. No
                busca fijar una única versión de los hechos ni convertir la vida del
                escritor en un itinerario turístico cerrado. Busca, más bien, abrir
                preguntas: ¿qué historias se cuentan aquí?, ¿quiénes las sostienen?,
                ¿qué queda por escribir?
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 self-start">
            {[
              { valor: "1927", texto: "Nace en Aracataca" },
              { valor: "1982", texto: "Premio Nobel de Literatura" },
              { valor: "2027", texto: "Centenario de su nacimiento" },
            ].map((dato) => (
              <div key={dato.valor} className="rounded-2xl border border-jungle/10 bg-white/75 p-4 text-center shadow-card">
                <p className="font-display text-2xl font-black text-coral">{dato.valor}</p>
                <p className="mt-1 text-[11px] font-semibold leading-snug text-ink/65">{dato.texto}</p>
              </div>
            ))}
            <div className="col-span-3 rounded-2xl bg-jungle p-4 text-cream">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-cream/75">
                <Icon name="alert" size={16} className="mt-0.5 shrink-0 text-sun" />
                {NOTA_CENTENARIO}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RUTA + MAPA */}
      <section id="ruta" className="container-page scroll-mt-24 py-10" aria-labelledby="ruta-titulo">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <Icon name="pin" size={15} />
              Ruta del realismo mágico
            </p>
            <h2 id="ruta-titulo" className="title-section mt-2">
              Cinco paradas para leer el Magdalena
            </h2>
            <p className="mt-3 text-ink/65">
              Un recorrido interpretativo que conecta paisajes literarios, memoria
              histórica y cultura viva. Cada parada enlaza con los gestores culturales
              del municipio.
            </p>
          </div>
          <span className="chip-sun">
            <Icon name="map" size={14} />
            Ruta interpretativa
          </span>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="overflow-hidden rounded-4xl border-[6px] border-white shadow-lift">
            <MapaCultural
              markers={markers}
              center={[10.25, -74.35]}
              zoom={8}
              className="h-[420px] w-full sm:h-[520px]"
              ariaLabel="Mapa de la ruta interpretativa del realismo mágico en el Magdalena"
            />
          </div>
          <ol className="space-y-3">
            {RUTA_CENTENARIO.map((punto, index) => (
              <li key={punto.slug} className="rounded-2xl border border-jungle/10 bg-white/80 p-4 shadow-card">
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-coral font-display text-sm font-black text-cream">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-tight text-jungle">
                      {punto.nombre}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-coral">
                      {punto.etiqueta}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/65">
                      {punto.descripcion}
                    </p>
                    <Link
                      href={`/directorio?municipio=${punto.slug}`}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-sky hover:text-coral"
                    >
                      Ver gestores de {punto.nombre}
                      <Icon name="arrow-right" size={13} />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-3 text-xs text-ink/50">
          Los puntos son referentes culturales y geográficos; no constituyen una ruta
          oficial ni un recorrido biográfico exhaustivo. Mapas © colaboradores de
          OpenStreetMap.
        </p>
      </section>

      {/* LÍNEA DE TIEMPO */}
      <section className="container-page py-14" aria-labelledby="linea-titulo">
        <div className="max-w-2xl">
          <p className="eyebrow">Línea de tiempo</p>
          <h2 id="linea-titulo" className="title-section mt-2">
            Una vida, muchos territorios
          </h2>
          <p className="mt-3 text-ink/65">
            Ocho momentos para situar la obra y el legado de Gabriel García Márquez en
            su contexto histórico y cultural.
          </p>
        </div>

        <ol className="relative mt-10 space-y-6 border-l-2 border-jungle/15 pl-6 sm:pl-10">
          {HITOS.map((hito, index) => (
            <li
              key={hito.anio + hito.titulo}
              className="relative animate-fade-up"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <span
                className="absolute -left-[35px] top-1 grid h-6 w-6 place-items-center rounded-full border-4 border-cream bg-sun sm:-left-[51px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-jungle" />
              </span>
              <div className="rounded-3xl border border-jungle/10 bg-white/80 p-5 shadow-card sm:p-6">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-3xl font-black text-coral">{hito.anio}</span>
                  <h3 className="font-display text-xl font-bold text-jungle">{hito.titulo}</h3>
                  {hito.lugar && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50">
                      <Icon name="pin" size={12} />
                      {hito.lugar}
                    </span>
                  )}
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink/70">{hito.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CRÓNICAS SONORAS */}
      <section id="cronicas" className="surface-dark scroll-mt-20 py-16" aria-labelledby="cronicas-titulo">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow !text-sun">
                <Icon name="volume" size={15} />
                Crónicas sonoras
              </p>
              <h2 id="cronicas-titulo" className="title-section mt-2 text-cream">
                Escuchar el territorio
              </h2>
              <p className="mt-3 text-cream/70">
                Tres paisajes sonoros para acompañar la lectura del Magdalena. Cada
                pieza incluye una transcripción breve y una invitación a imaginar el
                paisaje que la origina.
              </p>
            </div>
            <span className="chip border-cream/20 bg-cream/10 text-cream">
              <Icon name="alert" size={13} className="text-sun" />
              Audio de demostración
            </span>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {CRONICAS.map((cronica) => (
              <AudioPlayer
                key={cronica.id}
                src={cronica.audio}
                titulo={cronica.titulo}
                descripcion={cronica.descripcion}
                transcripcion={cronica.transcripcion}
                etiqueta={`Paisaje sonoro · ${cronica.duracion}`}
              />
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-cream/45">
            Las piezas sonoras son composiciones instrumentales sintetizadas para este
            prototipo. No son grabaciones de campo ni crónicas periodísticas reales.
            Para la versión final se recomienda incorporar audios originales, voces del
            territorio y sus respectivos créditos y consentimientos.
          </p>
        </div>
      </section>

      {/* PATRIMONIO */}
      <section className="container-page py-16" aria-labelledby="patrimonio-titulo">
        <div className="max-w-2xl">
          <p className="eyebrow">Patrimonio cultural inmaterial</p>
          <h2 id="patrimonio-titulo" className="title-section mt-2">
            Lo que se hereda y se sigue creando
          </h2>
          <p className="mt-3 text-ink/65">
            Seis fichas introductorias sobre expresiones culturales presentes en el
            Magdalena. Son una puerta de entrada, no un inventario exhaustivo.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PATRIMONIO.map((ficha, index) => (
            <article
              key={ficha.id}
              className="group rounded-3xl border border-jungle/10 bg-white/80 p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl ${colorClasses[ficha.color] ?? colorClasses.sun} transition group-hover:rotate-6`}
              >
                <Icon name={ficha.icono as IconName} size={24} />
              </span>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-coral">
                {ficha.categoria}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-jungle">
                {ficha.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{ficha.descripcion}</p>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-3xl rounded-2xl bg-sand/60 p-4 text-xs leading-relaxed text-ink/60">
          Las fichas de patrimonio son introductorias y de carácter divulgativo. No
          sustituyen los inventarios oficiales, los planes de salvaguardia ni la
          consulta con comunidades y portadores. Cualquier ajuste de contenido debe
          hacerse con fuentes especializadas y procesos de participación.
        </p>
      </section>

      {/* CIERRE */}
      <section className="container-page pb-16">
        <div className="relative overflow-hidden rounded-4xl bg-sun p-8 shadow-lift sm:p-12">
          <Butterflies />
          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow !text-jungle/70">El centenario se vive en el territorio</p>
            <h2 className="mt-2 font-display text-3xl font-black leading-tight text-ink sm:text-4xl">
              Hay miles de Macondos en el Magdalena.
            </h2>
            <p className="mt-3 text-ink/75">
              Encuentra a los gestores, artesanos, músicos y narradores que mantienen
              viva la cultura del departamento. La ruta continúa en sus talleres, sus
              cocinas y sus voces.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/directorio" className="btn-primary">
                Explorar el directorio
                <Icon name="arrow-right" size={17} />
              </Link>
              <Link href="/mapa" className="btn-outline">
                <Icon name="map" size={17} />
                Ver el mapa cultural
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
