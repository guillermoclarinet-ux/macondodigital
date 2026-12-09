"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "./Brand";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

const enlaces = [
  { href: "/", label: "Inicio" },
  { href: "/directorio", label: "Directorio" },
  { href: "/mapa", label: "Mapa" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/centenario", label: "Centenario Gabo" },
  { href: "/acerca", label: "Acerca" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    setAbierto(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setAbierto(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const activo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-jungle/10 bg-cream/90 backdrop-blur-md">
      <div className="bg-jungle text-cream">
        <div className="container-page flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5 text-[11px] font-medium tracking-wide">
          <p className="flex items-center gap-2">
            <Icon name="sparkles" size={13} className="text-sun" />
            <span>Macondo Cultural 2026 · Gobernación del Magdalena</span>
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-cream/85 transition hover:bg-cream/10 hover:text-cream"
          >
            <Icon name="grid" size={13} />
            Panel administrativo
          </Link>
        </div>
      </div>

      <div className="container-page flex min-h-[72px] items-center justify-between gap-4">
        <Brand />

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-semibold transition",
                activo(enlace.href)
                  ? "bg-jungle text-cream"
                  : "text-jungle/75 hover:bg-jungle/10 hover:text-jungle",
              )}
              aria-current={activo(enlace.href) ? "page" : undefined}
            >
              {enlace.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/registro" className="btn-secondary hidden sm:inline-flex">
            <Icon name="plus" size={17} />
            Registrar mi perfil
          </Link>
          <button
            type="button"
            className="btn-outline min-h-11 w-11 !px-0 lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((valor) => !valor)}
          >
            <Icon name={abierto ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        className={cn(
          "border-t border-jungle/10 bg-cream lg:hidden",
          abierto ? "block" : "hidden",
        )}
      >
        <nav aria-label="Navegación móvil" className="container-page grid gap-1 py-4">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              onClick={() => setAbierto(false)}
              className={cn(
                "flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold",
                activo(enlace.href)
                  ? "bg-jungle text-cream"
                  : "text-jungle hover:bg-jungle/10",
              )}
              aria-current={activo(enlace.href) ? "page" : undefined}
            >
              {enlace.label}
              <Icon name="chevron-right" size={18} />
            </Link>
          ))}
          <Link
            href="/registro"
            onClick={() => setAbierto(false)}
            className="btn-secondary mt-2 w-full"
          >
            <Icon name="plus" size={18} />
            Registrar mi perfil
          </Link>
          <Link
            href="/contacto"
            onClick={() => setAbierto(false)}
            className="btn-ghost mt-1 w-full"
          >
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}
