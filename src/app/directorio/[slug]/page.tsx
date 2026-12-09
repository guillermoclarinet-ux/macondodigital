import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPerfilPorSlug, getPerfilesRelacionados } from "@/lib/data";
import { formatFecha, formatPrecio, recortar } from "@/lib/utils";
import { ProfileImage } from "@/components/ProfileImage";
import { ProfileArt } from "@/components/ProfileArt";
import { ContactButtons } from "@/components/ContactButtons";
import { DemoBadge } from "@/components/DemoBadge";
import { Icon } from "@/components/Icon";
import { PerfilCard } from "@/components/PerfilCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const perfil = await getPerfilPorSlug(slug);
  if (!perfil) {
    return { title: "Perfil no encontrado" };
  }
  const descripcion = recortar(
    perfil.descripcion.replace(/^DATOS DE EJEMPLO\s*—\s*/, ""),
    160,
  );
  return {
    title: `${perfil.nombre} · ${perfil.disciplina.nombre}`,
    description: `${descripcion} ${perfil.municipio.nombre}, Magdalena.`,
    alternates: { canonical: `/directorio/${perfil.slug}` },
    openGraph: {
      type: "profile",
      title: `${perfil.nombre} · Macondo Digital`,
      description: descripcion,
      images: perfil.foto ? [{ url: perfil.foto }] : undefined,
    },
  };
}

export default async function PerfilPage({ params }: Props) {
  const { slug } = await params;
  const perfil = await getPerfilPorSlug(slug);
  if (!perfil) notFound();

  const relacionados = await getPerfilesRelacionados(perfil, 3);
  const galeria = perfil.galeria.slice(0, 6);
  const descripcionLimpia = perfil.descripcion.replace(/^DATOS DE EJEMPLO\s*—\s*/, "");

  return (
    <div className="container-page py-8 sm:py-12">
      <nav aria-label="Migas de pan" className="mb-6 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/directorio" className="hover:text-coral">Directorio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-[16rem] truncate font-semibold text-jungle">
            {perfil.nombre}
          </li>
        </ol>
      </nav>

      <article>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="overflow-hidden rounded-4xl border-[6px] border-white shadow-lift">
              <ProfileImage
                perfil={perfil}
                priority
                className="aspect-[4/5] w-full"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {perfil.destacado && (
                <span className="chip-sun">
                  <Icon name="star" size={14} />
                  Perfil destacado
                </span>
              )}
              {perfil.esEjemplo && <DemoBadge />}
              <span className="chip capitalize">
                <Icon name="map" size={13} />
                Zona {perfil.zona}
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <p className="eyebrow">
              <span className="h-px w-8 bg-coral" aria-hidden="true" />
              {perfil.disciplina.nombre}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.2rem)] font-black leading-[0.98] tracking-tight text-jungle">
              {perfil.nombre}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-base text-ink/65">
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink/80">
                <Icon name="pin" size={18} className="text-coral" />
                {perfil.municipio.nombre}, Magdalena
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="calendar" size={16} className="text-sky" />
                En el directorio desde {formatFecha(perfil.createdAt)}
              </span>
            </p>

            <p className="mt-6 text-lg leading-relaxed text-ink/80">{descripcionLimpia}</p>

            <div className="mt-7">
              <ContactButtons perfil={perfil} />
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3 border-t border-jungle/10 pt-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/70 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Disciplina
                </dt>
                <dd className="mt-1 text-sm font-semibold text-jungle">{perfil.disciplina.nombre}</dd>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Municipio
                </dt>
                <dd className="mt-1 text-sm font-semibold text-jungle">{perfil.municipio.nombre}</dd>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Zona
                </dt>
                <dd className="mt-1 text-sm font-semibold capitalize text-jungle">{perfil.zona}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <section aria-labelledby="biografia-titulo">
              <p className="eyebrow">Historia y trayectoria</p>
              <h2 id="biografia-titulo" className="title-section mt-2">
                Sobre este proyecto
              </h2>
              <div className="prose-macondo mt-5 max-w-3xl">
                {(perfil.biografia || descripcionLimpia)
                  .split(/\n{2,}/)
                  .map((parrafo, i) => (
                    <p key={i}>{parrafo}</p>
                  ))}
              </div>
            </section>

            <section className="mt-12" aria-labelledby="galeria-titulo">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Imágenes</p>
                  <h2 id="galeria-titulo" className="title-section mt-2">
                    Galería
                  </h2>
                </div>
                {perfil.esEjemplo && (
                  <p className="text-xs text-ink/50">Ilustraciones de referencia</p>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {galeria.length > 0
                  ? galeria.map((item, i) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group relative overflow-hidden rounded-2xl ${
                          i === 0 ? "col-span-2 aspect-[16/10] sm:col-span-2" : "aspect-square"
                        }`}
                        aria-label={`Ampliar imagen: ${item.alt}`}
                      >
                        <Image
                          src={item.url}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 640px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-jungle/70 to-transparent p-3 text-xs font-medium text-cream opacity-0 transition group-hover:opacity-100">
                          {item.alt}
                        </span>
                      </a>
                    ))
                  : [0, 1, 2].map((variant) => (
                      <ProfileArt
                        key={variant}
                        seed={perfil.slug}
                        disciplinaSlug={perfil.disciplina.slug}
                        disciplinaNombre={perfil.disciplina.nombre}
                        icono={perfil.disciplina.icono}
                        nombre={perfil.nombre}
                        variant={variant}
                        minimal
                        className={`rounded-2xl ${
                          variant === 0 ? "col-span-2 aspect-[16/10] sm:col-span-2" : "aspect-square"
                        }`}
                      />
                    ))}
              </div>
              {galeria.length === 0 && (
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-sand/60 p-3 text-xs leading-relaxed text-ink/65">
                  <Icon name="image" size={15} className="mt-0.5 shrink-0 text-clay" />
                  Este perfil de ejemplo aún no tiene fotografías. En un perfil real, aquí
                  se mostraría su galería cargada desde Supabase Storage.
                </p>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            <section
              aria-labelledby="servicios-titulo"
              className="rounded-3xl border border-jungle/10 bg-white/85 p-6 shadow-card"
            >
              <p className="eyebrow">Contrata o compra</p>
              <h2 id="servicios-titulo" className="mt-2 font-display text-2xl font-black text-jungle">
                Bienes y servicios
              </h2>
              {perfil.servicios.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {perfil.servicios.map((servicio) => (
                    <li key={servicio.id} className="border-b border-jungle/10 pb-4 last:border-0 last:pb-0">
                      <h3 className="text-sm font-bold leading-snug text-jungle">
                        {servicio.titulo}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink/65">
                        {servicio.descripcion}
                      </p>
                      <p className="mt-2 inline-flex rounded-full bg-sun/25 px-2.5 py-1 text-xs font-bold text-ink">
                        {formatPrecio(servicio.precio, servicio.moneda)}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-ink/60">
                  Este perfil aún no ha publicado bienes o servicios.
                </p>
              )}
              <Link href="/catalogo" className="link-underline mt-5 inline-flex items-center gap-1 text-sm">
                Ver todo el catálogo
                <Icon name="arrow-right" size={15} />
              </Link>
            </section>

            <div className="rounded-3xl bg-jungle p-6 text-cream">
              <p className="font-hand text-2xl text-sun">Cultura que se encuentra</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Comparte este perfil con otras personas y ayuda a que el trabajo de los
                gestores culturales del Magdalena circule.
              </p>
              <Link
                href={`/mapa?perfil=${perfil.slug}`}
                className="btn-secondary mt-4 w-full"
              >
                <Icon name="map" size={17} />
                Ver en el mapa
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {relacionados.length > 0 && (
        <section className="mt-16 border-t border-jungle/10 pt-10" aria-labelledby="relacionados-titulo">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Sigue explorando</p>
              <h2 id="relacionados-titulo" className="title-section mt-2">
                Perfiles relacionados
              </h2>
            </div>
            <Link href="/directorio" className="link-underline text-sm">
              Ver todo el directorio
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((item) => (
              <PerfilCard key={item.id} perfil={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
