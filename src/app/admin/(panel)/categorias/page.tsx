import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getDisciplinas } from "@/lib/data";
import {
  actualizarDisciplina,
  crearDisciplina,
  eliminarDisciplina,
} from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { BotonConfirmar } from "@/components/admin/BotonConfirmar";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Categorías · Panel administrativo",
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

const ICONOS: IconName[] = [
  "pot",
  "drum",
  "dance",
  "book",
  "food",
  "film",
  "palette",
  "mask",
  "spiral",
  "needle",
  "hands",
  "sparkles",
];

const COLORES = ["clay", "coral", "mango", "sky", "leaf", "jungle", "sun"];

export default async function AdminCategoriasPage({ searchParams }: Props) {
  const { demo } = await requireAdmin();
  const params = await searchParams;
  const disciplinas = await getDisciplinas();

  return (
    <div>
      <div>
        <p className="eyebrow">Configuración</p>
        <h1 className="title-section mt-2">Categorías y disciplinas</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          Las categorías agrupan las prácticas culturales del directorio. Cada perfil
          se asocia a una disciplina principal y aparece en los filtros públicos.
        </p>
      </div>

      <div className="mt-5">
        <AdminNotice ok={valor(params.ok)} error={valor(params.error)} />
        {demo && (
          <div className="mb-5 flex items-start gap-2 rounded-2xl border border-sun/60 bg-sun/20 p-4 text-sm text-ink/75">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
            <span>
              Modo demostración: puedes revisar las categorías, pero crear, editar o
              eliminar está desactivado hasta configurar Supabase.
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <section aria-labelledby="nueva-categoria" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <p className="eyebrow">Nueva categoría</p>
          <h2 id="nueva-categoria" className="mt-1 font-display text-2xl font-black text-jungle">
            Agregar disciplina
          </h2>

          <form action={crearDisciplina} className="mt-5 space-y-4">
            <fieldset disabled={demo} className="space-y-4">
              <div>
                <label htmlFor="nuevo-nombre" className="label">Nombre</label>
                <input
                  id="nuevo-nombre"
                  name="nombre"
                  required
                  minLength={3}
                  maxLength={80}
                  className="field"
                  placeholder="Ej.: Circo y artes escénicas"
                />
              </div>
              <div>
                <label htmlFor="nuevo-slug" className="label">Slug (opcional)</label>
                <input
                  id="nuevo-slug"
                  name="slug"
                  className="field"
                  placeholder="circo-y-artes-escenicas"
                />
                <p className="mt-1 text-xs text-ink/45">
                  Se usa en las URLs de los filtros. Si lo dejas vacío, se genera
                  automáticamente.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nuevo-icono" className="label">Icono</label>
                  <select id="nuevo-icono" name="icono" className="field" defaultValue="sparkles">
                    {ICONOS.map((icono) => (
                      <option key={icono} value={icono}>{icono}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="nuevo-color" className="label">Color</label>
                  <select id="nuevo-color" name="color" className="field" defaultValue="sun">
                    {COLORES.map((color) => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full" disabled={demo}>
                <Icon name="plus" size={17} />
                Crear categoría
              </button>
            </fieldset>
          </form>
        </section>

        <section aria-labelledby="lista-categorias" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Actuales</p>
              <h2 id="lista-categorias" className="mt-1 font-display text-2xl font-black text-jungle">
                {disciplinas.length} categorías
              </h2>
            </div>
          </div>

          <ul className="mt-4 space-y-3">
            {disciplinas.map((disciplina) => (
              <li key={disciplina.id} className="rounded-2xl border border-jungle/10 bg-cream/40 p-4">
                <form action={actualizarDisciplina} className="grid gap-3 sm:grid-cols-[1.3fr_1fr_0.7fr_0.7fr_auto]">
                  <input type="hidden" name="id" value={disciplina.id} />
                  <fieldset disabled={demo} className="contents">
                    <div>
                      <label htmlFor={`nombre-${disciplina.id}`} className="sr-only">Nombre</label>
                      <input
                        id={`nombre-${disciplina.id}`}
                        name="nombre"
                        defaultValue={disciplina.nombre}
                        className="field"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor={`slug-${disciplina.id}`} className="sr-only">Slug</label>
                      <input
                        id={`slug-${disciplina.id}`}
                        name="slug"
                        defaultValue={disciplina.slug}
                        className="field font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label htmlFor={`icono-${disciplina.id}`} className="sr-only">Icono</label>
                      <select
                        id={`icono-${disciplina.id}`}
                        name="icono"
                        defaultValue={disciplina.icono}
                        className="field"
                      >
                        {ICONOS.map((icono) => (
                          <option key={icono} value={icono}>{icono}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`color-${disciplina.id}`} className="sr-only">Color</label>
                      <select
                        id={`color-${disciplina.id}`}
                        name="color"
                        defaultValue={disciplina.color}
                        className="field"
                      >
                        {COLORES.map((color) => (
                          <option key={color} value={color}>{color}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="btn-outline btn-sm" disabled={demo}>
                      <Icon name="check" size={14} />
                      Guardar
                    </button>
                  </fieldset>
                </form>

                <form action={eliminarDisciplina} className="mt-2 flex justify-end">
                  <input type="hidden" name="id" value={disciplina.id} />
                  <BotonConfirmar
                    mensaje={`¿Eliminar la categoría "${disciplina.nombre}"? Solo es posible si no tiene perfiles asociados.`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-coral hover:underline disabled:opacity-40"
                    ariaLabel={`Eliminar categoría ${disciplina.nombre}`}
                  >
                    <Icon name="trash" size={12} />
                    Eliminar
                  </BotonConfirmar>
                </form>
              </li>
            ))}
          </ul>

          {disciplinas.length === 0 && (
            <p className="mt-4 text-sm text-ink/55">Aún no hay categorías configuradas.</p>
          )}
        </section>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink/45">
        Al cambiar el slug de una categoría, revisa los enlaces externos que apunten a
        ese filtro. Los perfiles conservan su disciplina por identificador interno.
        <Link href="/admin/perfiles" className="ml-1 font-semibold text-jungle underline decoration-sun underline-offset-4">
          Ver perfiles
        </Link>
      </p>
    </div>
  );
}
