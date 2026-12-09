import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import {
  getDisciplinas,
  getMunicipios,
  getPerfilAdminPorId,
} from "@/lib/data";
import {
  actualizarEstadoPerfil,
  actualizarPerfil,
  eliminarPerfil,
} from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { EstadoBadge } from "@/components/admin/EstadoBadge";
import { BotonConfirmar } from "@/components/admin/BotonConfirmar";
import { ProfileImage } from "@/components/ProfileImage";
import { Icon } from "@/components/Icon";
import { formatFecha } from "@/lib/utils";
import { ZONAS, ESTADOS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Editar perfil · Panel administrativo",
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function AdminPerfilEditarPage({ params, searchParams }: Props) {
  const { demo } = await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;

  const [perfil, municipios, disciplinas] = await Promise.all([
    getPerfilAdminPorId(id),
    getMunicipios(),
    getDisciplinas(),
  ]);

  if (!perfil) notFound();

  const returnTo = `/admin/perfiles/${id}`;

  return (
    <div>
      <nav aria-label="Migas de pan" className="mb-4 text-sm text-ink/55">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/admin/perfiles" className="hover:text-coral">Perfiles</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-[18rem] truncate font-semibold text-jungle">
            {perfil.nombre}
          </li>
        </ol>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-black text-jungle sm:text-4xl">
              {perfil.nombre}
            </h1>
            <EstadoBadge estado={perfil.estado} />
            {perfil.destacado && <span className="chip-sun"><Icon name="star" size={13} /> Destacado</span>}
            {perfil.esEjemplo && <span className="chip-sun">Datos de ejemplo</span>}
          </div>
          <p className="mt-2 text-sm text-ink/60">
            Registrado el {formatFecha(perfil.createdAt)} · {perfil.disciplina.nombre} ·{" "}
            {perfil.municipio.nombre}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {perfil.estado === "aprobado" && (
            <Link
              href={`/directorio/${perfil.slug}`}
              target="_blank"
              className="btn-outline btn-sm"
            >
              <Icon name="external" size={15} />
              Ver ficha pública
            </Link>
          )}
        </div>
      </div>

      <div className="mt-5">
        <AdminNotice ok={valor(sp.ok)} error={valor(sp.error)} />
        {demo && (
          <div className="mb-5 flex items-start gap-2 rounded-2xl border border-sun/60 bg-sun/20 p-4 text-sm text-ink/75">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
            <span>
              Edición desactivada en modo demostración. Con Supabase configurado podrás
              modificar los campos, aprobar el perfil y subir imágenes.
            </span>
          </div>
        )}
      </div>

      {!demo && (
        <div className="mb-5 flex flex-wrap gap-2 rounded-2xl border border-jungle/10 bg-white/80 p-4 shadow-card">
          <p className="mr-2 self-center text-xs font-bold uppercase tracking-wider text-ink/50">
            Cambio rápido de estado:
          </p>
          {ESTADOS.map((opcion) => (
            <form action={actualizarEstadoPerfil} key={opcion.value}>
              <input type="hidden" name="id" value={perfil.id} />
              <input type="hidden" name="estado" value={opcion.value} />
              <input type="hidden" name="returnTo" value={returnTo} />
              <button
                type="submit"
                disabled={perfil.estado === opcion.value}
                className={`btn btn-sm ${
                  perfil.estado === opcion.value
                    ? "bg-jungle/10 text-ink/35"
                    : "border border-jungle/15 bg-cream text-jungle hover:bg-jungle hover:text-cream"
                }`}
              >
                {opcion.label}
              </button>
            </form>
          ))}
        </div>
      )}

      <form action={actualizarPerfil} className="space-y-5" encType="multipart/form-data">
        <input type="hidden" name="id" value={perfil.id} />

        <fieldset disabled={demo} className="space-y-5">
          <section className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
            <p className="eyebrow">Información pública</p>
            <h2 className="mt-1 font-display text-xl font-black text-jungle">
              Datos del perfil
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="nombre" className="label">Nombre</label>
                <input id="nombre" name="nombre" defaultValue={perfil.nombre} required className="field" />
              </div>
              <div>
                <label htmlFor="documento" className="label">Documento (privado)</label>
                <input id="documento" name="documento" defaultValue={perfil.documento ?? ""} className="field" />
              </div>
              <div>
                <label htmlFor="email" className="label">Correo</label>
                <input id="email" name="email" type="email" defaultValue={perfil.email ?? ""} className="field" />
              </div>
              <div>
                <label htmlFor="disciplina" className="label">Disciplina</label>
                <select id="disciplina" name="disciplina" defaultValue={perfil.disciplina.slug} className="field">
                  {disciplinas.map((d) => (
                    <option key={d.id} value={d.slug}>{d.nombre}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="municipio" className="label">Municipio</label>
                <select id="municipio" name="municipio" defaultValue={perfil.municipio.slug} className="field">
                  {municipios.map((m) => (
                    <option key={m.id} value={m.slug}>{m.nombre}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="zona" className="label">Zona</label>
                <select id="zona" name="zona" defaultValue={perfil.zona} className="field">
                  {ZONAS.map((z) => (
                    <option key={z.value} value={z.value}>{z.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="estado" className="label">Estado de publicación</label>
                <select id="estado" name="estado" defaultValue={perfil.estado} className="field">
                  {ESTADOS.map((e) => (
                    <option key={e.value} value={e.value}>{e.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <input
                  id="destacado"
                  name="destacado"
                  type="checkbox"
                  defaultChecked={perfil.destacado}
                  className="h-4 w-4 accent-jungle"
                />
                <label htmlFor="destacado" className="text-sm font-semibold text-ink/75">
                  Mostrar como perfil destacado en la página de inicio
                </label>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="descripcion" className="label">Descripción breve</label>
                <textarea id="descripcion" name="descripcion" defaultValue={perfil.descripcion} required rows={3} className="field resize-y" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="biografia" className="label">Biografía / trayectoria</label>
                <textarea id="biografia" name="biografia" defaultValue={perfil.biografia} rows={7} className="field resize-y" />
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
            <p className="eyebrow">Contacto</p>
            <h2 className="mt-1 font-display text-xl font-black text-jungle">
              Canales y redes
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { name: "telefono", label: "Teléfono", value: perfil.telefono ?? "" },
                { name: "whatsapp", label: "WhatsApp", value: perfil.whatsapp ?? "" },
                { name: "instagram", label: "Instagram", value: perfil.instagram ?? "" },
                { name: "facebook", label: "Facebook", value: perfil.facebook ?? "" },
                { name: "sitio_web", label: "Sitio web", value: perfil.web ?? "" },
              ].map((campo) => (
                <div key={campo.name}>
                  <label htmlFor={campo.name} className="label">{campo.label}</label>
                  <input id={campo.name} name={campo.name} defaultValue={campo.value} className="field" />
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
            <p className="eyebrow">Multimedia</p>
            <h2 className="mt-1 font-display text-xl font-black text-jungle">
              Foto principal y galería
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-[180px_1fr]">
              <div>
                <ProfileImage
                  perfil={perfil}
                  minimal
                  className="aspect-[4/5] w-full rounded-2xl"
                  sizes="180px"
                />
                {perfil.foto && (
                  <label className="mt-2 flex items-center gap-2 text-xs text-ink/60">
                    <input type="checkbox" name="eliminar_foto" className="h-4 w-4 accent-coral" />
                    Quitar foto actual
                  </label>
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <label htmlFor="foto" className="label">Subir nueva foto principal</label>
                  <input
                    id="foto"
                    name="foto"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="field file:mr-3 file:rounded-full file:border-0 file:bg-jungle file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cream"
                  />
                </div>
                <div>
                  <label htmlFor="galeria" className="label">Agregar imágenes a la galería</label>
                  <input
                    id="galeria"
                    name="galeria"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="field file:mr-3 file:rounded-full file:border-0 file:bg-jungle file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cream"
                  />
                  <p className="mt-1 text-xs text-ink/45">Máximo 5 MB por imagen. Hasta 6 archivos por envío.</p>
                </div>
              </div>
            </div>

            {perfil.galeria.length > 0 && (
              <div className="mt-5">
                <p className="label">Galería actual</p>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {perfil.galeria.map((item) => (
                    <div key={item.id} className="overflow-hidden rounded-xl border border-jungle/10">
                      <div className="relative aspect-square">
                        <Image
                          src={item.url}
                          alt={item.alt}
                          fill
                          sizes="150px"
                          className="object-cover"
                        />
                      </div>
                      <label className="flex items-center gap-2 bg-cream p-2 text-[11px] font-semibold text-ink/65">
                        <input
                          type="checkbox"
                          name="media_eliminar"
                          value={item.id}
                          className="h-3.5 w-3.5 accent-coral"
                        />
                        Eliminar
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-ink/50">
              Los campos se publican de inmediato al guardar (según el estado elegido).
            </p>
            <button type="submit" className="btn-secondary min-w-48">
              <Icon name="check" size={17} />
              Guardar cambios
            </button>
          </div>
        </fieldset>
      </form>

      {!demo && (
        <section className="mt-8 rounded-3xl border border-coral/25 bg-coral/5 p-5">
          <h2 className="font-display text-lg font-bold text-coral">Zona de riesgo</h2>
          <p className="mt-1 text-xs text-ink/60">
            Eliminar el perfil borra también sus servicios, galería e imágenes del
            almacenamiento. Esta acción no se puede deshacer.
          </p>
          <form action={eliminarPerfil} className="mt-3">
            <input type="hidden" name="id" value={perfil.id} />
            <input type="hidden" name="returnTo" value="/admin/perfiles" />
            <BotonConfirmar
              mensaje={`¿Eliminar definitivamente "${perfil.nombre}" y todas sus imágenes?`}
              className="btn btn-sm bg-coral text-cream hover:bg-clay"
            >
              <Icon name="trash" size={15} />
              Eliminar perfil
            </BotonConfirmar>
          </form>
        </section>
      )}
    </div>
  );
}
