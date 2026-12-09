import Link from "next/link";
import type { Perfil } from "@/lib/types";
import { mailtoLink, recortar, whatsappLink } from "@/lib/utils";
import { Icon } from "./Icon";
import { ProfileImage } from "./ProfileImage";
import { DemoBadge } from "./DemoBadge";

export function PerfilCard({ perfil, priority = false }: { perfil: Perfil; priority?: boolean }) {
  const wa = whatsappLink(perfil);
  const mail = mailtoLink(perfil.email);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-jungle/10 bg-white/85 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/directorio/${perfil.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={`Ver ficha de ${perfil.nombre}`}
        tabIndex={-1}
      >
        <ProfileImage
          perfil={perfil}
          priority={priority}
          className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {perfil.destacado && (
            <span className="inline-flex items-center gap-1 rounded-full bg-jungle px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cream shadow-sm">
              <Icon name="star" size={12} className="text-sun" />
              Destacado
            </span>
          )}
          {perfil.esEjemplo && <DemoBadge />}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-coral">
          {perfil.disciplina.nombre}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight text-jungle">
          <Link href={`/directorio/${perfil.slug}`} className="hover:text-coral">
            {perfil.nombre}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink/60">
          <Icon name="pin" size={15} className="text-leaf" />
          {perfil.municipio.nombre}
          <span className="text-ink/30">·</span>
          <span className="capitalize">Zona {perfil.zona}</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          {recortar(
            perfil.descripcion.replace(/^DATOS DE EJEMPLO\s*—\s*/, ""),
            125,
          )}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <div className="flex items-center gap-1.5">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full bg-leaf/10 text-leaf transition hover:bg-leaf hover:text-cream"
                aria-label={`Escribir por WhatsApp a ${perfil.nombre}`}
                title="WhatsApp"
              >
                <Icon name="whatsapp" size={17} />
              </a>
            ) : null}
            {mail ? (
              <a
                href={mail}
                className="grid h-9 w-9 place-items-center rounded-full bg-sky/10 text-sky transition hover:bg-sky hover:text-cream"
                aria-label={`Enviar correo a ${perfil.nombre}`}
                title="Correo electrónico"
              >
                <Icon name="mail" size={17} />
              </a>
            ) : null}
            {perfil.instagram ? (
              <a
                href={perfil.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full bg-coral/10 text-coral transition hover:bg-coral hover:text-cream"
                aria-label={`Instagram de ${perfil.nombre}`}
                title="Instagram"
              >
                <Icon name="instagram" size={17} />
              </a>
            ) : null}
          </div>
          <Link
            href={`/directorio/${perfil.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-jungle hover:text-coral"
          >
            Ver ficha
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
