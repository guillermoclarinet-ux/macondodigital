"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/Icon";
import { cerrarSesion } from "@/app/admin/login/actions";
import { cn } from "@/lib/utils";

const enlaces: Array<{ href: string; label: string; icono: IconName; exacto?: boolean }> = [
  { href: "/admin", label: "Resumen", icono: "grid", exacto: true },
  { href: "/admin/perfiles", label: "Perfiles", icono: "users" },
  { href: "/admin/categorias", label: "Categorías", icono: "sparkles" },
  { href: "/admin/municipios", label: "Municipios", icono: "map" },
];

interface Props {
  usuario: string;
  demo: boolean;
}

export function AdminNav({ usuario, demo }: Props) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-3xl border border-jungle/10 bg-white/85 p-4 shadow-card">
        <div className="flex items-center gap-3 border-b border-jungle/10 pb-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-jungle text-sun">
            <Icon name="users" size={19} />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink/45">
              {demo ? "Sesión de demostración" : "Sesión activa"}
            </p>
            <p className="truncate text-xs font-semibold text-jungle" title={usuario}>
              {usuario}
            </p>
          </div>
        </div>

        <nav aria-label="Navegación del panel" className="mt-3">
          <ul className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {enlaces.map((enlace) => {
              const activo = enlace.exacto
                ? pathname === enlace.href
                : pathname.startsWith(enlace.href);
              return (
                <li key={enlace.href} className="shrink-0 lg:shrink">
                  <Link
                    href={enlace.href}
                    className={cn(
                      "flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition",
                      activo
                        ? "bg-jungle text-cream"
                        : "text-jungle/75 hover:bg-jungle/10",
                    )}
                    aria-current={activo ? "page" : undefined}
                  >
                    <Icon name={enlace.icono} size={17} />
                    {enlace.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-3 space-y-1 border-t border-jungle/10 pt-3">
          <a
            href="/admin/exportar"
            className="flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-jungle/75 transition hover:bg-jungle/10"
          >
            <Icon name="download" size={17} />
            Exportar CSV
          </a>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-jungle/75 transition hover:bg-jungle/10"
          >
            <Icon name="external" size={17} />
            Ver sitio público
          </Link>
          <form action={cerrarSesion}>
            <button
              type="submit"
              className="flex min-h-10 w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-coral transition hover:bg-coral/10"
            >
              <Icon name="logout" size={17} />
              Cerrar sesión
            </button>
          </form>
        </div>
      </div>

      {demo && (
        <div className="rounded-2xl border border-sun/60 bg-sun/20 p-4 text-xs leading-relaxed text-ink/75">
          <p className="flex items-center gap-1.5 font-bold text-jungle">
            <Icon name="alert" size={15} className="text-coral" />
            Modo demostración
          </p>
          <p className="mt-1">
            Los cambios están desactivados. Conecta Supabase para aprobar, editar y
            eliminar perfiles reales.
          </p>
        </div>
      )}
    </div>
  );
}
