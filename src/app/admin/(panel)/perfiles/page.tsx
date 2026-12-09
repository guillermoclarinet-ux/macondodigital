import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getDisciplinas, getMunicipios, getPerfilesAdmin } from "@/lib/data";
import { actualizarEstadoPerfil, eliminarPerfil } from "@/app/admin/actions";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { EstadoBadge } from "@/components/admin/EstadoBadge";
import { BotonConfirmar } from "@/components/admin/BotonConfirmar";
import { ProfileImage } from "@/components/ProfileImage";
import { Pagination } from "@/components/Pagination";
import { Icon } from "@/components/Icon";
import { formatFecha } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Perfiles · Panel administrativo",
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export default async function AdminPerfilesPage({ searchParams }: Props) {
  const { demo } = await requireAdmin();
  const params = await searchParams;
  const q = valor(params.q)?.trim() ?? "";
  const estado = valor(params.estado) ?? "";
  const pagina = Math.max(1, Number(valor(params.pagina) ?? "1") || 1);

  const [resultado, municipios, disciplinas] = await Promise.all([
    getPerfilesAdmin({ q, estado, pagina }),
    getMunicipios(),
    getDisciplinas(),
  ]);

  const query = new URLSearchParams();
  if (q) query.set("q", q);
  if (estado) query.set("estado", estado);
  if (pagina > 1) query.set("pagina", String(pagina));
  const returnTo = `/admin/perfiles${query.toString() ? `?${query.toString()}` : ""}`;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Moderación y edición</p>
          <h1 className="title-section mt-2">Perfiles</h1>
          <p className="mt-2 text-sm text-ink/60">
            {resultado.total} {resultado.total === 1 ? "perfil" : "perfiles"} en la
            base de datos. Aprueba, rechaza, edita o elimina registros.
          </p>
        </div>
        <a href="/admin/exportar" className="btn-primary btn-sm">
          <Icon name="download" size={16} />
          Exportar CSV
        </a>
      </div>

      <div className="mt-5">
        <AdminNotice ok={valor(params.ok)} error={valor(params.error)} />
      </div>

      <form
        action="/admin/perfiles"
        method="get"
        className="grid gap-3 rounded-2xl border border-jungle/10 bg-white/80 p-4 shadow-card sm:grid-cols-[1.5fr_1fr_auto]"
        role="search"
        aria-label="Buscar y filtrar perfiles"
      >
        <div>
          <label htmlFor="admin-q" className="label">Buscar</label>
          <input
            id="admin-q"
            name="q"
            type="search"
            defaultValue={q}
            className="field"
            placeholder="Nombre, correo o descripción"
          />
        </div>
        <div>
          <label htmlFor="admin-estado" className="label">Estado</label>
          <select id="admin-estado" name="estado" defaultValue={estado} className="field">
            <option value="">Todos los estados</option>
            <option value="pendiente">Pendientes</option>
            <option value="aprobado">Aprobados</option>
            <option value="rechazado">Rechazados</option>
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="btn-primary">
            <Icon name="search" size={17} />
            Filtrar
          </button>
          {(q || estado) && (
            <Link href="/admin/perfiles" className="btn-ghost">Limpiar</Link>
          )}
        </div>
      </form>

      <div className="mt-5 overflow-hidden rounded-3xl border border-jungle/10 bg-white/85 shadow-card">
        <div className="overflow-x-auto">
          <table className="admin-table w-full min-w-[920px]">
            <thead>
              <tr>
                <th scope="col">Perfil</th>
                <th scope="col">Práctica</th>
                <th scope="col">Municipio</th>
                <th scope="col">Estado</th>
                <th scope="col">Registro</th>
                <th scope="col" className="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {resultado.perfiles.map((perfil) => (
                <tr key={perfil.id} className="hover:bg-cream/40">
                  <td>
                    <div className="flex items-center gap-3">
                      <ProfileImage
                        perfil={perfil}
                        minimal
                        className="h-11 w-11 shrink-0 rounded-xl"
                        sizes="44px"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/admin/perfiles/${perfil.id}`}
                          className="block max-w-[220px] truncate font-semibold text-jungle hover:text-coral"
                        >
                          {perfil.nombre}
                        </Link>
                        <p className="max-w-[220px] truncate text-xs text-ink/50">
                          {perfil.email ?? "Sin correo"}
                        </p>
                        {perfil.esEjemplo && (
                          <span className="mt-1 inline-flex rounded-full bg-sun/30 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-ink">
                            Ejemplo
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-ink/70">{perfil.disciplina.nombre}</td>
                  <td className="text-ink/70">{perfil.municipio.nombre}</td>
                  <td><EstadoBadge estado={perfil.estado} /></td>
                  <td className="whitespace-nowrap text-xs text-ink/55">
                    {formatFecha(perfil.createdAt)}
                  </td>
                  <td>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <Link
                        href={`/admin/perfiles/${perfil.id}`}
                        className="btn-outline btn-sm !min-h-8 !px-2.5 !py-1 !text-[11px]"
                      >
                        <Icon name="edit" size={13} />
                        Editar
                      </Link>

                      {perfil.estado !== "aprobado" && (
                        <form action={actualizarEstadoPerfil}>
                          <input type="hidden" name="id" value={perfil.id} />
                          <input type="hidden" name="estado" value="aprobado" />
                          <input type="hidden" name="returnTo" value={returnTo} />
                          <button
                            type="submit"
                            disabled={demo}
                            className="btn btn-sm !min-h-8 bg-leaf/15 !px-2.5 !py-1 !text-[11px] text-leaf hover:bg-leaf hover:text-cream"
                            title={demo ? "Desactivado en demostración" : "Aprobar perfil"}
                          >
                            <Icon name="check" size={13} />
                            Aprobar
                          </button>
                        </form>
                      )}

                      {perfil.estado !== "rechazado" && (
                        <form action={actualizarEstadoPerfil}>
                          <input type="hidden" name="id" value={perfil.id} />
                          <input type="hidden" name="estado" value="rechazado" />
                          <input type="hidden" name="returnTo" value={returnTo} />
                          <button
                            type="submit"
                            disabled={demo}
                            className="btn btn-sm !min-h-8 bg-coral/10 !px-2.5 !py-1 !text-[11px] text-coral hover:bg-coral hover:text-cream"
                            title={demo ? "Desactivado en demostración" : "Rechazar perfil"}
                          >
                            <Icon name="close" size={13} />
                            Rechazar
                          </button>
                        </form>
                      )}

                      <form action={eliminarPerfil}>
                        <input type="hidden" name="id" value={perfil.id} />
                        <input type="hidden" name="returnTo" value={returnTo} />
                        <BotonConfirmar
                          mensaje={`¿Eliminar definitivamente el perfil "${perfil.nombre}"? Esta acción no se puede deshacer.`}
                          className="btn btn-sm !min-h-8 bg-jungle/5 !px-2.5 !py-1 !text-[11px] text-ink/60 hover:bg-coral hover:text-cream"
                          ariaLabel={`Eliminar ${perfil.nombre}`}
                        >
                          <Icon name="trash" size={13} />
                        </BotonConfirmar>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {resultado.perfiles.length === 0 && (
          <div className="p-10 text-center">
            <Icon name="search" size={30} className="mx-auto text-jungle/40" />
            <p className="mt-3 font-display text-xl font-bold text-jungle">
              No hay perfiles con esos filtros
            </p>
            <p className="mt-1 text-sm text-ink/55">
              Prueba con otro estado o limpia la búsqueda.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Pagination
          basePath="/admin/perfiles"
          pagina={pagina}
          total={resultado.total}
          porPagina={resultado.porPagina}
          params={{ q, estado }}
        />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink/45">
        {municipios.length} municipios y {disciplinas.length} categorías configuradas.
        {demo && " Los botones de escritura están desactivados en modo demostración."}
      </p>
    </div>
  );
}
