import Link from "next/link";
import type { Perfil } from "@/lib/types";
import { mailtoLink, urlExterna, whatsappLink } from "@/lib/utils";
import { Icon } from "./Icon";

export function ContactButtons({ perfil }: { perfil: Perfil }) {
  const wa = whatsappLink(perfil);
  const mail = mailtoLink(perfil.email);
  const instagram = urlExterna(perfil.instagram);
  const facebook = urlExterna(perfil.facebook);
  const web = urlExterna(perfil.web);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Icon name="whatsapp" size={18} />
            WhatsApp
          </a>
        ) : (
          <span
            className="btn bg-jungle/10 text-jungle/45"
            aria-disabled="true"
            title="Contacto no disponible en el perfil de ejemplo"
          >
            <Icon name="whatsapp" size={18} />
            WhatsApp
          </span>
        )}

        {mail ? (
          <a href={mail} className="btn-secondary">
            <Icon name="mail" size={18} />
            Escribir correo
          </a>
        ) : (
          <span className="btn bg-sun/30 text-ink/45" aria-disabled="true">
            <Icon name="mail" size={18} />
            Correo
          </span>
        )}
      </div>

      {(instagram || facebook || web || perfil.telefono) && (
        <div className="flex flex-wrap items-center gap-2">
          {instagram && (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="chip hover:border-coral hover:text-coral"
            >
              <Icon name="instagram" size={15} />
              Instagram
            </a>
          )}
          {facebook && (
            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="chip hover:border-sky hover:text-sky"
            >
              <Icon name="facebook" size={15} />
              Facebook
            </a>
          )}
          {web && (
            <a
              href={web}
              target="_blank"
              rel="noopener noreferrer"
              className="chip hover:border-leaf hover:text-leaf"
            >
              <Icon name="globe" size={15} />
              Sitio web
            </a>
          )}
          {perfil.telefono && (
            <a href={`tel:${perfil.telefono.replace(/\s/g, "")}`} className="chip hover:border-jungle">
              <Icon name="phone" size={15} />
              {perfil.telefono}
            </a>
          )}
        </div>
      )}

      {perfil.esEjemplo && (
        <p className="flex items-start gap-2 rounded-xl bg-sun/15 p-3 text-xs leading-relaxed text-ink/70">
          <Icon name="alert" size={15} className="mt-0.5 shrink-0 text-coral" />
          Perfil de demostración: los canales de contacto son ficticios o de ejemplo y
          no pertenecen a una persona real. Al conectar Supabase y aprobar perfiles reales,
          estos botones se activan con sus datos.
        </p>
      )}
    </div>
  );
}
