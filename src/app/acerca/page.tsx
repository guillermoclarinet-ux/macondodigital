import type { Metadata } from "next";
import Link from "next/link";
import { CREDITO_OFICIAL, CONTACTO_EMAIL } from "@/lib/constants";
import { Icon } from "@/components/Icon";
import { Butterflies } from "@/components/Butterflies";

export const metadata: Metadata = {
  title: "Acerca del proyecto",
  description:
    "Conoce Macondo Digital, vitrina e itinerario cultural del Magdalena: objetivos, alcance, créditos, fuentes de imágenes y funcionamiento del modo demostración.",
  alternates: { canonical: "/acerca" },
};

const objetivos = [
  {
    icono: "users",
    titulo: "Visibilizar a los creadores",
    texto:
      "Reunir en un solo lugar a gestores, artistas, artesanos y emprendedores culturales de los 30 municipios del Magdalena, tanto urbanos como rurales.",
  },
  {
    icono: "heart",
    titulo: "Fortalecer la economía creativa",
    texto:
      "Facilitar el contacto directo, la compra de bienes y servicios y la circulación del trabajo cultural sin intermediarios innecesarios.",
  },
  {
    icono: "map",
    titulo: "Conectar territorio y cultura",
    texto:
      "Ofrecer un mapa y un directorio que permitan entender la cultura del Magdalena como una red de lugares, oficios y saberes.",
  },
  {
    icono: "butterfly",
    titulo: "Conmemorar el centenario",
    texto:
      "Abrir un módulo especial rumbo al centenario de Gabriel García Márquez, con una ruta interpretativa, crónicas sonoras y patrimonio inmaterial.",
  },
] as const;

export default function AcercaPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Acerca del proyecto</li>
        </ol>
      </nav>

      <header className="relative overflow-hidden rounded-4xl border border-jungle/10 bg-white/75 p-7 shadow-card sm:p-10">
        <Butterflies />
        <div className="relative z-10 max-w-3xl">
          <p className="eyebrow">Acerca del proyecto</p>
          <h1 className="title-section mt-2">
            Una vitrina para la cultura viva del Magdalena
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            Macondo Digital es un directorio cultural y una vitrina comercial para
            gestores, artistas, artesanos y emprendedores culturales del departamento.
            Nace del programa de estímulos Macondo Cultural 2026 y se propone conectar
            el talento del territorio con nuevas audiencias, compradores y aliados.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip"><Icon name="pin" size={13} /> 30 municipios</span>
            <span className="chip"><Icon name="users" size={13} /> Urbano y rural</span>
            <span className="chip"><Icon name="heart" size={13} /> Economía creativa</span>
            <span className="chip"><Icon name="butterfly" size={13} /> Centenario Gabo</span>
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <section aria-labelledby="objetivos">
            <p className="eyebrow">Para qué existe</p>
            <h2 id="objetivos" className="title-section mt-2">Objetivos</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {objetivos.map((objetivo) => (
                <article key={objetivo.titulo} className="rounded-3xl border border-jungle/10 bg-white/75 p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sun/25 text-jungle">
                    <Icon name={objetivo.icono} size={21} />
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-jungle">
                    {objetivo.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {objetivo.texto}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12" aria-labelledby="que-puedes-hacer">
            <p className="eyebrow">Cómo usar el sitio</p>
            <h2 id="que-puedes-hacer" className="title-section mt-2">
              Cuatro formas de recorrerlo
            </h2>
            <div className="prose-macondo mt-4">
              <ul>
                <li>
                  <strong>Explora el directorio:</strong> busca por texto, municipio,
                  disciplina y zona; abre cada ficha para conocer la historia, la galería
                  y los bienes o servicios del gestor.
                </li>
                <li>
                  <strong>Recorre el mapa:</strong> ubica los perfiles en el territorio y
                  consulta su ficha resumida al pulsar cada marcador.
                </li>
                <li>
                  <strong>Compra y contrata:</strong> el catálogo reúne productos,
                  talleres y servicios con precios de referencia y enlaces directos al
                  gestor.
                </li>
                <li>
                  <strong>Conmemora el centenario:</strong> visita la ruta del realismo
                  mágico, la línea de tiempo, las crónicas sonoras y las fichas de
                  patrimonio cultural inmaterial.
                </li>
              </ul>
            </div>
          </section>

          <section id="modo-demostracion" className="mt-12 scroll-mt-28" aria-labelledby="demo">
            <p className="eyebrow">Transparencia</p>
            <h2 id="demo" className="title-section mt-2">
              Sobre el modo demostración
            </h2>
            <div className="mt-4 rounded-3xl border border-sun/60 bg-sun/15 p-6">
              <p className="text-sm leading-relaxed text-ink/75">
                Mientras el sitio no tenga configuradas las variables de Supabase, se
                muestra un conjunto de <strong>30 perfiles de ejemplo</strong> creados
                exclusivamente para probar el diseño y las funciones. Todos llevan la
                etiqueta <strong>“Datos de ejemplo”</strong> y sus descripciones comienzan
                con la misma advertencia. No representan personas, colectivos,
                trayectorias ni afirmaciones reales.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                Los textos de las crónicas sonoras y las fichas de patrimonio son
                material divulgativo de demostración. Los audios son composiciones
                instrumentales sintetizadas, no grabaciones de campo. Las imágenes de
                referencia y sus licencias se detallan en{" "}
                <a href="#creditos" className="font-semibold underline decoration-jungle/30 underline-offset-4">
                  créditos y fuentes
                </a>
                .
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                Para publicar contenido real, el equipo administrador debe conectar
                Supabase, importar el CSV verificado, revisar cada perfil y sustituir los
                audios e imágenes de demostración. El README del repositorio explica el
                procedimiento.
              </p>
            </div>
          </section>

          <section className="mt-12" aria-labelledby="programa">
            <p className="eyebrow">Contexto institucional</p>
            <h2 id="programa" className="title-section mt-2">
              Macondo Cultural 2026
            </h2>
            <div className="prose-macondo mt-4">
              <p>
                El proyecto se inscribe en el programa de estímulos Macondo Cultural 2026
                de la Gobernación del Magdalena, una convocatoria orientada a fortalecer
                las prácticas culturales y la economía creativa del departamento.
              </p>
              <p>
                Macondo Digital no es un sitio oficial de la Gobernación ni de los
                herederos de Gabriel García Márquez. Es una propuesta cultural
                independiente beneficiada por el programa de estímulos, y su contenido es
                responsabilidad del equipo del proyecto.
              </p>
            </div>
          </section>

          <section id="creditos" className="mt-12 scroll-mt-28" aria-labelledby="creditos-titulo">
            <p className="eyebrow">Reconocimientos</p>
            <h2 id="creditos-titulo" className="title-section mt-2">
              Créditos y fuentes
            </h2>

            <div className="mt-5 rounded-3xl border border-jungle/10 bg-white/75 p-6">
              <h3 className="font-display text-xl font-bold text-jungle">Proyecto</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink/70">
                <li><strong>Idea, curaduría y contenidos:</strong> equipo del proyecto Macondo Digital.</li>
                <li><strong>Diseño y desarrollo web:</strong> equipo del proyecto Macondo Digital.</li>
                <li><strong>Programa:</strong> Macondo Cultural 2026 – Gobernación del Magdalena.</li>
                <li><strong>Tecnología:</strong> Next.js, Supabase, Leaflet y OpenStreetMap.</li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">
                Los nombres del equipo directivo, editorial y de desarrollo deben
                completarse antes del lanzamiento oficial, de acuerdo con los créditos
                exigidos por la convocatoria.
              </p>
            </div>

            <div className="mt-4 rounded-3xl border border-jungle/10 bg-white/75 p-6">
              <h3 className="font-display text-xl font-bold text-jungle">
                Fotografías de referencia
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-ink/70">
                <li>
                  <strong>Estación del tren de Aracataca</strong> — Daniel Méndez Morán.
                  Licencia CC BY-SA 4.0.{" "}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Aracataca_train_station.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    Ver fuente
                  </a>
                </li>
                <li>
                  <strong>Río Magdalena</strong> — Bernard Gagnon. Licencia CC BY-SA 4.0.{" "}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Rio_Magdalena,_Colombia_01.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    Ver fuente
                  </a>
                </li>
                <li>
                  <strong>Calle del centro histórico de Santa Marta</strong> — Felipe
                  Restrepo Acosta. Licencia CC BY-SA 4.0.{" "}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:2019_Santa_Marta_-_Esquina_calle_11_con_carrera_3.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    Ver fuente
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink/50">
                Las ilustraciones de los perfiles de ejemplo son composiciones
                generadas por el propio sitio, no fotografías de personas reales. Los
                audios son paisajes sonoros sintetizados para esta demostración.
              </p>
            </div>

            <div className="mt-4 rounded-3xl border border-jungle/10 bg-white/75 p-6">
              <h3 className="font-display text-xl font-bold text-jungle">
                Fuentes y recomendaciones
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink/70">
                <li>Cartografía base: colaboradores de OpenStreetMap (ODbL).</li>
                <li>
                  Datos biográficos del módulo Centenario: fuentes públicas y
                  enciclopédicas; deben verificarse y ampliarse con bibliografía
                  especializada antes del lanzamiento.
                </li>
                <li>
                  Fichas de patrimonio inmaterial: material introductorio; no sustituyen
                  inventarios oficiales ni procesos de salvaguardia.
                </li>
                <li>
                  Fotografías de perfiles reales: se publicarán únicamente con
                  autorización de sus autores o titulares.
                </li>
              </ul>
            </div>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-3xl bg-jungle p-6 text-cream">
            <p className="font-hand text-2xl text-sun">Un proyecto con alas</p>
            <p className="mt-2 text-sm leading-relaxed text-cream/75">
              Si representas una organización, un medio o una institución y quieres
              proponer una alianza, escríbenos.
            </p>
            <a href={`mailto:${CONTACTO_EMAIL}`} className="btn-secondary mt-4 w-full">
              <Icon name="mail" size={17} />
              Contacto
            </a>
          </div>
          <div className="rounded-3xl border border-jungle/10 bg-white/80 p-6">
            <h2 className="font-display text-xl font-bold text-jungle">Enlaces útiles</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li><Link href="/directorio" className="link-underline">Directorio</Link></li>
              <li><Link href="/mapa" className="link-underline">Mapa cultural</Link></li>
              <li><Link href="/catalogo" className="link-underline">Catálogo</Link></li>
              <li><Link href="/centenario" className="link-underline">Centenario Gabo</Link></li>
              <li><Link href="/privacidad" className="link-underline">Tratamiento de datos</Link></li>
              <li><Link href="/contacto" className="link-underline">Contacto</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-12 rounded-3xl border border-jungle/10 bg-white/70 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <p className="max-w-2xl text-sm font-semibold leading-relaxed text-jungle">
          {CREDITO_OFICIAL}
        </p>
        <Link href="/contacto" className="btn-primary mt-4 shrink-0 sm:mt-0">
          Hablemos
          <Icon name="arrow-right" size={17} />
        </Link>
      </div>
    </div>
  );
}
