import Link from "next/link";
import { CREDITO_OFICIAL, CONTACTO_EMAIL } from "@/lib/constants";
import { Brand } from "./Brand";
import { Icon } from "./Icon";

export function SiteFooter() {
  return (
    <footer className="surface-dark mt-24">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand inverted />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
              Vitrina e itinerario cultural del Magdalena. Un directorio vivo para
              encontrar, contactar y celebrar a quienes crean y sostienen la cultura
              en los 30 municipios del departamento.
            </p>
            <a
              href={`mailto:${CONTACTO_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sun hover:text-cream"
            >
              <Icon name="mail" size={17} />
              {CONTACTO_EMAIL}
            </a>
          </div>

          <nav aria-label="Enlaces del sitio">
            <h2 className="font-display text-lg font-bold text-cream">Explora</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li><Link className="hover:text-sun" href="/directorio">Directorio de gestores</Link></li>
              <li><Link className="hover:text-sun" href="/mapa">Mapa cultural</Link></li>
              <li><Link className="hover:text-sun" href="/catalogo">Bienes y servicios</Link></li>
              <li><Link className="hover:text-sun" href="/centenario">Centenario Gabo</Link></li>
              <li><Link className="hover:text-sun" href="/registro">Registro de gestores</Link></li>
            </ul>
          </nav>

          <nav aria-label="Información del proyecto">
            <h2 className="font-display text-lg font-bold text-cream">Proyecto</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li><Link className="hover:text-sun" href="/acerca">Acerca del proyecto</Link></li>
              <li><Link className="hover:text-sun" href="/contacto">Contacto</Link></li>
              <li><Link className="hover:text-sun" href="/privacidad">Tratamiento de datos</Link></li>
              <li><Link className="hover:text-sun" href="/acerca#creditos">Créditos y fuentes</Link></li>
              <li><Link className="hover:text-sun" href="/admin">Panel administrativo</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 rounded-2xl border border-cream/15 bg-cream/5 p-5">
          <p className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-cream">
            <Icon name="sparkles" size={20} className="mt-0.5 shrink-0 text-sun" />
            {CREDITO_OFICIAL}
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Macondo Digital. Contenido cultural del Magdalena.</p>
          <p>
            Fotografías de referencia: ver{" "}
            <Link href="/acerca#creditos" className="underline decoration-sun/60 underline-offset-4 hover:text-cream">
              créditos y fuentes
            </Link>
            . Mapas © colaboradores de OpenStreetMap.
          </p>
        </div>
      </div>
    </footer>
  );
}
