import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getEstadisticasAdmin, getPerfilesAdmin } from "@/lib/data";
import { AdminNotice } from "@/components/admin/AdminNotice";
import { EstadoBadge } from "@/components/admin/EstadoBadge";
import { Icon, type IconName } from "@/components/Icon";
import { formatFecha } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resumen · Panel administrativo",
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function valor(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

const accesos: Array<{ href: string; titulo: string; descripcion: string; icono: IconName }> = [
  {
    href: "/admin/perfiles?estado=pendiente",
    titulo: "Revisar pendientes",
    descripcion: "Aprueba o rechaza los registros recibidos.",
    icono: "users",
  },
  {
    href: "/admin/categorias",
    titulo: "Categorías",
    descripcion: "Gestiona disciplinas y oficios del directorio.",
    icono: "sparkles",
  },
  {
    href: "/admin/municipios",
    titulo: "Municipios",
    descripcion: "Administra los 30 municipios y sus coordenadas.",
    icono: "map",
  },
  {
    href: "/admin/exportar",
    titulo: "Exportar CSV",
    descripcion: "Descarga el listado nominal para informes.",
    icono: "download",
  },
];

export default async function AdminDashboardPage({ searchParams }: Props) {
  const { demo } = await requireAdmin();
  const params = await searchParams;
  const [estadisticas, pendientes] = await Promise.all([
    getEstadisticasAdmin(),
    getPerfilesAdmin({ estado: "pendiente", pagina: 1 }),
  ]);

  const maxMunicipio = Math.max(1, ...estadisticas.porMunicipio.map((m) => m.total));
  const maxDisciplina = Math.max(1, ...estadisticas.porDisciplina.map((d) => d.total));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Panel administrativo</p>
          <h1 className="title-section mt-2">Resumen</h1>
          <p className="mt-2 text-sm text-ink/60">
            Estado del directorio cultural, moderación de perfiles y estadísticas del
            proyecto.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/admin/exportar" className="btn-primary btn-sm">
            <Icon name="download" size={16} />
            Exportar CSV
          </a>
          <Link href="/directorio" target="_blank" className="btn-outline btn-sm">
            <Icon name="external" size={16} />
            Ver directorio
          </Link>
        </div>
      </div>

      <div className="mt-5">
        <AdminNotice ok={valor(params.ok)} error={valor(params.error)} />
        {demo && (
          <div className="mb-5 flex items-start gap-2 rounded-2xl border border-sun/60 bg-sun/20 p-4 text-sm text-ink/75">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
            <span>
              Estás en el panel de demostración. Puedes consultar todas las vistas, pero
              las acciones de escritura están desactivadas hasta configurar Supabase.
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { etiqueta: "Perfiles totales", valor: estadisticas.total, icono: "users", color: "bg-jungle text-cream" },
          { etiqueta: "Aprobados", valor: estadisticas.aprobados, icono: "check", color: "bg-leaf/15 text-leaf" },
          { etiqueta: "Pendientes", valor: estadisticas.pendientes, icono: "clock", color: "bg-sun/25 text-ink" },
          { etiqueta: "Rechazados", valor: estadisticas.rechazados, icono: "alert", color: "bg-coral/10 text-coral" },
        ].map((tarjeta) => (
          <div key={tarjeta.etiqueta} className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/50">
                {tarjeta.etiqueta}
              </p>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tarjeta.color}`}>
                <Icon name={tarjeta.icono as IconName} size={19} />
              </span>
            </div>
            <p className="mt-3 font-display text-4xl font-black text-jungle">{tarjeta.valor}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section aria-labelledby="pendientes-titulo" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Moderación</p>
              <h2 id="pendientes-titulo" className="mt-1 font-display text-2xl font-black text-jungle">
                Perfiles pendientes
              </h2>
            </div>
            <Link href="/admin/perfiles?estado=pendiente" className="link-underline text-xs">
              Ver todos
            </Link>
          </div>

          {pendientes.perfiles.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-jungle/20 bg-cream/50 p-6 text-center">
              <Icon name="check" size={28} className="mx-auto text-leaf" />
              <p className="mt-2 text-sm font-semibold text-jungle">
                No hay perfiles pendientes
              </p>
              <p className="mt-1 text-xs text-ink/55">
                {demo
                  ? "En la demostración, los 30 perfiles de ejemplo están aprobados."
                  : "Los nuevos registros aparecerán aquí para su revisión."}
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-jungle/10">
              {pendientes.perfiles.slice(0, 5).map((perfil) => (
                <li key={perfil.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/perfiles/${perfil.id}`}
                      className="block truncate text-sm font-bold text-jungle hover:text-coral"
                    >
                      {perfil.nombre}
                    </Link>
                    <p className="text-xs text-ink/55">
                      {perfil.disciplina.nombre} · {perfil.municipio.nombre} ·{" "}
                      {formatFecha(perfil.createdAt)}
                    </p>
                  </div>
                  <EstadoBadge estado={perfil.estado} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="accesos-titulo" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <p className="eyebrow">Gestión</p>
          <h2 id="accesos-titulo" className="mt-1 font-display text-2xl font-black text-jungle">
            Accesos rápidos
          </h2>
          <div className="mt-4 grid gap-2.5">
            {accesos.map((acceso) => (
              <Link
                key={acceso.href}
                href={acceso.href}
                className="group flex items-center gap-3 rounded-2xl border border-jungle/10 bg-cream/40 p-3 transition hover:border-jungle/30 hover:bg-white"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sun/25 text-jungle">
                  <Icon name={acceso.icono} size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-jungle group-hover:text-coral">
                    {acceso.titulo}
                  </span>
                  <span className="block text-[11px] leading-snug text-ink/55">
                    {acceso.descripcion}
                  </span>
                </span>
                <Icon name="chevron-right" size={15} className="text-jungle/35" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="por-municipio" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <p className="eyebrow">Territorio</p>
          <h2 id="por-municipio" className="mt-1 font-display text-2xl font-black text-jungle">
            Perfiles por municipio
          </h2>
          <ul className="mt-4 space-y-3">
            {estadisticas.porMunicipio.slice(0, 8).map((item) => (
              <li key={item.nombre}>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-ink/75">{item.nombre}</span>
                  <span className="font-bold text-jungle">{item.total}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-jungle/10">
                  <div
                    className="h-full rounded-full bg-leaf"
                    style={{ width: `${Math.max(6, (item.total / maxMunicipio) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {estadisticas.porMunicipio.length === 0 && (
            <p className="mt-4 text-sm text-ink/55">Aún no hay datos.</p>
          )}
        </section>

        <section aria-labelledby="por-disciplina" className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
          <p className="eyebrow">Prácticas</p>
          <h2 id="por-disciplina" className="mt-1 font-display text-2xl font-black text-jungle">
            Perfiles por disciplina
          </h2>
          <ul className="mt-4 space-y-3">
            {estadisticas.porDisciplina.slice(0, 8).map((item) => (
              <li key={item.nombre}>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-ink/75">{item.nombre}</span>
                  <span className="font-bold text-jungle">{item.total}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-jungle/10">
                  <div
                    className="h-full rounded-full bg-coral"
                    style={{ width: `${Math.max(6, (item.total / maxDisciplina) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          {estadisticas.porDisciplina.length === 0 && (
            <p className="mt-4 text-sm text-ink/55">Aún no hay datos.</p>
          )}
        </section>
      </div>

      <div className="mt-6 rounded-2xl border border-jungle/10 bg-cream/60 p-4 text-xs leading-relaxed text-ink/55">
        <p className="flex items-start gap-2">
          <Icon name="alert" size={15} className="mt-0.5 shrink-0 text-coral" />
          El CSV incluye el documento de identidad cuando existe y debe tratarse como
          información confidencial. Úsalo únicamente para los informes del programa y
          elimínalo de tus dispositivos cuando ya no sea necesario.
        </p>
      </div>
    </div>
  );
}
