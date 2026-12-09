import type { Metadata } from "next";
import Link from "next/link";
import { CONTACTO_EMAIL } from "@/lib/constants";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Canales de contacto de Macondo Digital: registro de perfiles, alianzas, prensa, correcciones y solicitudes de tratamiento de datos personales.",
  alternates: { canonical: "/contacto" },
};

const canales = [
  {
    titulo: "Registro y perfiles",
    descripcion:
      "Dudas sobre el formulario, el estado de tu solicitud, actualización o retiro de tu ficha.",
    asunto: "Registro de perfil · Macondo Digital",
    icono: "users",
  },
  {
    titulo: "Alianzas y prensa",
    descripcion:
      "Propuestas de colaboración, cobertura, circulación de contenidos y articulación institucional.",
    asunto: "Alianzas y prensa · Macondo Digital",
    icono: "sparkles",
  },
  {
    titulo: "Correcciones y derechos de autor",
    descripcion:
      "Reporte de información inexacta, uso no autorizado de imágenes o solicitudes de retiro.",
    asunto: "Corrección o retiro de contenido · Macondo Digital",
    icono: "alert",
  },
  {
    titulo: "Protección de datos",
    descripcion:
      "Consulta, actualización, rectificación o supresión de datos personales (Ley 1581 de 2012).",
    asunto: "Solicitud de datos personales · Macondo Digital",
    icono: "heart",
  },
] as const;

export default function ContactoPage() {
  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Contacto</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="mail" size={15} />
          Estamos para escucharte
        </p>
        <h1 className="title-section mt-2">Contacto</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink/70">
          Escríbenos si tienes preguntas sobre el directorio, quieres proponer una
          alianza, necesitas corregir información o deseas ejercer tus derechos sobre
          datos personales.
        </p>
      </header>

      <div className="mt-9 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section aria-labelledby="canales" className="rounded-3xl border border-jungle/10 bg-white/80 p-6 shadow-card sm:p-8">
          <h2 id="canales" className="font-display text-2xl font-black text-jungle">
            Canales de atención
          </h2>
          <p className="mt-2 text-sm text-ink/60">
            Todos los mensajes se reciben en el correo institucional del proyecto.
            Responde a la mayor brevedad posible en horario laboral.
          </p>

          <div className="mt-6 space-y-3">
            {canales.map((canal) => (
              <a
                key={canal.titulo}
                href={`mailto:${CONTACTO_EMAIL}?subject=${encodeURIComponent(canal.asunto)}`}
                className="group flex items-start gap-4 rounded-2xl border border-jungle/10 bg-cream/50 p-4 transition hover:border-jungle/30 hover:bg-white"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sun/30 text-jungle">
                  <Icon name={canal.icono} size={20} />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-jungle">
                      {canal.titulo}
                    </span>
                    <Icon name="arrow-up-right" size={16} className="text-jungle/40 group-hover:text-coral" />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-ink/60">
                    {canal.descripcion}
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-jungle p-5 text-cream">
            <p className="text-xs font-bold uppercase tracking-wider text-sun">
              Correo institucional
            </p>
            <a
              href={`mailto:${CONTACTO_EMAIL}`}
              className="mt-1 block break-all font-display text-xl font-bold text-cream hover:text-sun sm:text-2xl"
            >
              {CONTACTO_EMAIL}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-cream/65">
              Este correo debe configurarse con la cuenta oficial del proyecto antes del
              lanzamiento (variable <code className="rounded bg-cream/10 px-1">NEXT_PUBLIC_CONTACTO_EMAIL</code>).
            </p>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="rounded-3xl border border-jungle/10 bg-white/80 p-6">
            <h2 className="font-display text-xl font-bold text-jungle">Cobertura</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              El proyecto tiene alcance departamental y trabaja con gestores culturales
              de los 30 municipios del Magdalena. La coordinación editorial se realiza
              desde Santa Marta.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm text-ink/65">
              <Icon name="pin" size={17} className="mt-0.5 shrink-0 text-coral" />
              Santa Marta, Magdalena, Colombia
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-ink/65">
              <Icon name="clock" size={17} className="mt-0.5 shrink-0 text-leaf" />
              Atención: lunes a viernes, 8:00 a.m. – 5:00 p.m.
            </p>
          </div>

          <div className="rounded-3xl border border-sun/60 bg-sun/20 p-6">
            <h2 className="font-display text-xl font-bold text-jungle">
              ¿Quieres hacer parte?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Si eres gestor, artista, artesano o emprendedor cultural, registra tu
              perfil y el equipo lo revisará.
            </p>
            <Link href="/registro" className="btn-primary mt-4 w-full">
              Registrar mi perfil
              <Icon name="plus" size={17} />
            </Link>
          </div>

          <div className="rounded-3xl border border-jungle/10 bg-white/80 p-6">
            <h2 className="font-display text-xl font-bold text-jungle">
              Preguntas frecuentes
            </h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  q: "¿El registro tiene costo?",
                  a: "No. El registro y la publicación del perfil son gratuitos para los gestores culturales del Magdalena.",
                },
                {
                  q: "¿Por qué mi perfil no aparece todavía?",
                  a: "Los registros nuevos quedan pendientes hasta que el equipo administrativo verifica la información y las imágenes.",
                },
                {
                  q: "¿Puedo actualizar mi ficha?",
                  a: "Sí. Escríbenos desde el correo registrado e indícanos los cambios que necesitas.",
                },
                {
                  q: "¿Cómo reporto una imagen o un dato incorrecto?",
                  a: "Usa el canal de correcciones y derechos de autor. Revisaremos el caso y, si corresponde, retiraremos el contenido.",
                },
              ].map((item) => (
                <details key={item.q} className="group rounded-xl border border-jungle/10 bg-cream/40 p-3">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-jungle marker:content-none">
                    <span className="flex items-center justify-between gap-2">
                      {item.q}
                      <Icon name="chevron-down" size={15} className="shrink-0 transition group-open:rotate-180" />
                    </span>
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-ink/65">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <p className="mt-10 rounded-2xl border border-jungle/10 bg-white/60 p-4 text-xs leading-relaxed text-ink/55">
        Para solicitudes relacionadas con datos personales, consulta la{" "}
        <Link href="/privacidad" className="font-semibold underline decoration-sun underline-offset-4">
          política de tratamiento de datos
        </Link>{" "}
        y escribe desde el correo asociado a tu registro para facilitar la verificación
        de identidad.
      </p>
    </div>
  );
}
