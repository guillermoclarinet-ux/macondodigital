"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registrarPerfil } from "@/app/registro/actions";
import { REGISTRO_INICIAL } from "@/app/registro/state";
import type { Disciplina, Municipio } from "@/lib/types";
import { Icon } from "@/components/Icon";

interface Props {
  municipios: Municipio[];
  disciplinas: Disciplina[];
  demo: boolean;
}

interface ServicioFila {
  key: number;
  titulo: string;
  descripcion: string;
  precio: string;
}

function MensajeError({ id, mensaje }: { id: string; mensaje?: string }) {
  if (!mensaje) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-coral">
      <Icon name="alert" size={13} className="mt-0.5 shrink-0" />
      {mensaje}
    </p>
  );
}

export function RegistroForm({ municipios, disciplinas, demo }: Props) {
  const [estado, accion, pendiente] = useActionState(registrarPerfil, REGISTRO_INICIAL);
  const [servicios, setServicios] = useState<ServicioFila[]>([
    { key: 1, titulo: "", descripcion: "", precio: "" },
  ]);

  const errores = estado.errores ?? {};

  if (estado.status === "success") {
    return (
      <div className="rounded-4xl border border-leaf/20 bg-white p-8 text-center shadow-card sm:p-12">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-leaf/10 text-leaf">
          <Icon name="check" size={40} strokeWidth={2.4} />
        </div>
        <h2 className="mt-6 font-display text-3xl font-black text-jungle">
          {estado.demo ? "Formulario validado" : "Registro recibido"}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ink/70">{estado.message}</p>
        {estado.demo && (
          <p className="mx-auto mt-4 max-w-xl rounded-2xl bg-sun/20 p-4 text-sm text-ink/75">
            Estás viendo la versión de demostración del sitio. Para guardar registros
            reales, configura las variables de Supabase y ejecuta el esquema SQL.
          </p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/directorio" className="btn-primary">
            Ver el directorio
            <Icon name="arrow-right" size={17} />
          </Link>
          <Link href="/" className="btn-outline">
            Volver al inicio
          </Link>
        </div>
        <p className="mt-5 text-xs text-ink/50">
          ¿Necesitas registrar otro perfil?{" "}
          <a href="/registro" className="font-semibold underline decoration-sun underline-offset-4">
            Abrir un formulario nuevo
          </a>
        </p>
      </div>
    );
  }

  return (
    <form action={accion} className="space-y-8" encType="multipart/form-data">
      {demo && (
        <div className="flex items-start gap-3 rounded-2xl border border-sun/60 bg-sun/20 p-4 text-sm text-ink/80" role="status">
          <Icon name="alert" size={20} className="mt-0.5 shrink-0 text-coral" />
          <p>
            <strong>Modo demostración:</strong> el formulario se valida, pero no guarda
            datos hasta que se conecte Supabase. En producción, cada envío queda en
            estado <strong>pendiente</strong> de aprobación.
          </p>
        </div>
      )}

      {estado.status === "error" && estado.message && (
        <div className="rounded-2xl border border-coral/30 bg-coral/10 p-4 text-sm font-medium text-ink" role="alert">
          <p className="flex items-start gap-2">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
            {estado.message}
          </p>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="empresa">No completar este campo</label>
        <input id="empresa" name="empresa" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          1. Identificación
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="nombre" className="label">
              Nombre del gestor o colectivo <span className="text-coral" aria-hidden="true">*</span>
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              maxLength={140}
              autoComplete="organization"
              className={`field ${errores.nombre ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.nombre)}
              aria-describedby={errores.nombre ? "error-nombre" : undefined}
              placeholder="Ej.: Taller La Ceiba"
            />
            <MensajeError id="error-nombre" mensaje={errores.nombre} />
          </div>

          <div>
            <label htmlFor="documento" className="label">
              Documento de identidad <span className="font-normal text-ink/45">(opcional)</span>
            </label>
            <input
              id="documento"
              name="documento"
              type="text"
              maxLength={30}
              className="field"
              placeholder="Cédula o NIT (uso interno)"
              aria-describedby="ayuda-documento"
            />
            <p id="ayuda-documento" className="mt-1 text-xs text-ink/45">
              No se publica en el sitio. Se usa solo para verificación interna.
            </p>
          </div>

          <div>
            <label htmlFor="email" className="label">
              Correo electrónico <span className="text-coral" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={`field ${errores.email ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.email)}
              aria-describedby={errores.email ? "error-email" : undefined}
              placeholder="tucorreo@ejemplo.com"
            />
            <MensajeError id="error-email" mensaje={errores.email} />
          </div>

          <div>
            <label htmlFor="telefono" className="label">Teléfono</label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              inputMode="tel"
              className={`field ${errores.telefono ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.telefono)}
              aria-describedby={errores.telefono ? "error-telefono" : undefined}
              placeholder="300 000 0000"
            />
            <MensajeError id="error-telefono" mensaje={errores.telefono} />
          </div>

          <div>
            <label htmlFor="whatsapp" className="label">WhatsApp</label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              className={`field ${errores.whatsapp ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.whatsapp)}
              aria-describedby={errores.whatsapp ? "error-whatsapp" : undefined}
              placeholder="300 000 0000"
            />
            <MensajeError id="error-whatsapp" mensaje={errores.whatsapp} />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          2. Tu práctica cultural
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="disciplina" className="label">
              Disciplina principal <span className="text-coral" aria-hidden="true">*</span>
            </label>
            <select
              id="disciplina"
              name="disciplina"
              required
              defaultValue=""
              className={`field ${errores.disciplina ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.disciplina)}
              aria-describedby={errores.disciplina ? "error-disciplina" : undefined}
            >
              <option value="" disabled>Selecciona una opción</option>
              {disciplinas.map((d) => (
                <option key={d.id} value={d.slug}>{d.nombre}</option>
              ))}
            </select>
            <MensajeError id="error-disciplina" mensaje={errores.disciplina} />
          </div>

          <div>
            <label htmlFor="municipio" className="label">
              Municipio <span className="text-coral" aria-hidden="true">*</span>
            </label>
            <select
              id="municipio"
              name="municipio"
              required
              defaultValue=""
              className={`field ${errores.municipio ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.municipio)}
              aria-describedby={errores.municipio ? "error-municipio" : undefined}
            >
              <option value="" disabled>Selecciona un municipio</option>
              {municipios.map((m) => (
                <option key={m.id} value={m.slug}>{m.nombre}</option>
              ))}
            </select>
            <MensajeError id="error-municipio" mensaje={errores.municipio} />
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="label">
              Zona <span className="text-coral" aria-hidden="true">*</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {[
                { valor: "urbana", label: "Urbana", desc: "Cabecera municipal" },
                { valor: "rural", label: "Rural", desc: "Corregimiento o vereda" },
              ].map((opcion) => (
                <label
                  key={opcion.valor}
                  className="flex flex-1 cursor-pointer items-center gap-3 rounded-2xl border border-jungle/15 bg-cream/60 px-4 py-3 transition has-[:checked]:border-jungle has-[:checked]:bg-jungle has-[:checked]:text-cream"
                >
                  <input
                    type="radio"
                    name="zona"
                    value={opcion.valor}
                    required
                    className="h-4 w-4 accent-sun"
                  />
                  <span>
                    <span className="block text-sm font-bold">{opcion.label}</span>
                    <span className="block text-xs opacity-65">{opcion.desc}</span>
                  </span>
                </label>
              ))}
            </div>
            <MensajeError id="error-zona" mensaje={errores.zona} />
          </fieldset>

          <div className="sm:col-span-2">
            <label htmlFor="descripcion" className="label">
              Descripción breve <span className="text-coral" aria-hidden="true">*</span>
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              required
              rows={3}
              minLength={20}
              maxLength={800}
              className={`field resize-y ${errores.descripcion ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.descripcion)}
              aria-describedby={`ayuda-descripcion${errores.descripcion ? " error-descripcion" : ""}`}
              placeholder="En dos o tres frases, cuéntanos qué haces, con quién y qué te hace único."
            />
            <p id="ayuda-descripcion" className="mt-1 text-xs text-ink/45">
              Esta descripción aparece en las tarjetas del directorio. Máximo 800 caracteres.
            </p>
            <MensajeError id="error-descripcion" mensaje={errores.descripcion} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="biografia" className="label">
              Trayectoria y biografía
            </label>
            <textarea
              id="biografia"
              name="biografia"
              rows={6}
              maxLength={3000}
              className={`field resize-y ${errores.biografia ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.biografia)}
              aria-describedby={errores.biografia ? "error-biografia" : "ayuda-biografia"}
              placeholder="Historia del proyecto, procesos, logros, alianzas, reconocimientos…"
            />
            <p id="ayuda-biografia" className="mt-1 text-xs text-ink/45">
              Aparece en la página de detalle del perfil. Máximo 3000 caracteres.
            </p>
            <MensajeError id="error-biografia" mensaje={errores.biografia} />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          3. Redes y enlaces
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="instagram" className="label">Instagram</label>
            <input
              id="instagram"
              name="instagram"
              type="url"
              inputMode="url"
              className="field"
              placeholder="https://instagram.com/tuperfil"
            />
          </div>
          <div>
            <label htmlFor="facebook" className="label">Facebook</label>
            <input
              id="facebook"
              name="facebook"
              type="url"
              className="field"
              placeholder="https://facebook.com/tupagina"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="sitio_web" className="label">Sitio web o portafolio</label>
            <input
              id="sitio_web"
              name="sitio_web"
              type="url"
              className="field"
              placeholder="https://tuportafolio.com"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          4. Fotos
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="foto" className="label">Foto principal</label>
            <input
              id="foto"
              name="foto"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className={`field file:mr-3 file:rounded-full file:border-0 file:bg-jungle file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cream ${errores.foto ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.foto)}
              aria-describedby={errores.foto ? "error-foto" : "ayuda-fotos"}
            />
            <MensajeError id="error-foto" mensaje={errores.foto} />
          </div>
          <div>
            <label htmlFor="galeria" className="label">Galería (hasta 4 imágenes)</label>
            <input
              id="galeria"
              name="galeria"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              className={`field file:mr-3 file:rounded-full file:border-0 file:bg-jungle file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-cream ${errores.galeria ? "field-error" : ""}`}
              aria-invalid={Boolean(errores.galeria)}
              aria-describedby={errores.galeria ? "error-galeria ayuda-fotos" : "ayuda-fotos"}
            />
            <MensajeError id="error-galeria" mensaje={errores.galeria} />
          </div>
          <p id="ayuda-fotos" className="text-xs text-ink/45 sm:col-span-2">
            Formatos JPG, PNG, WEBP o AVIF. Máximo 5 MB por imagen. Si no subes foto, se
            mostrará una ilustración de referencia. Al enviar el formulario aceptas que
            las imágenes sean publicadas en el sitio.
          </p>
        </div>
      </fieldset>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          5. Bienes y servicios <span className="font-sans text-sm font-normal text-ink/45">(opcional)</span>
        </legend>
        <p className="mt-3 text-sm text-ink/60">
          Publica hasta cuatro productos o servicios en el catálogo. Indica un precio de
          referencia si aplica; puedes dejarlo vacío para “precio a convenir”.
        </p>

        <div className="mt-4 space-y-4">
          {servicios.map((servicio, index) => (
            <div key={servicio.key} className="rounded-2xl border border-jungle/10 bg-cream/50 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-wider text-jungle/60">
                  Servicio {index + 1}
                </p>
                {servicios.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setServicios((lista) => lista.filter((s) => s.key !== servicio.key))}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-coral hover:underline"
                  >
                    <Icon name="trash" size={13} />
                    Quitar
                  </button>
                )}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_1.8fr_0.8fr]">
                <div>
                  <label htmlFor={`servicio-titulo-${servicio.key}`} className="label text-xs">Título</label>
                  <input
                    id={`servicio-titulo-${servicio.key}`}
                    name="servicio_titulo"
                    type="text"
                    maxLength={120}
                    className="field"
                    placeholder="Ej.: Taller de tejido"
                  />
                </div>
                <div>
                  <label htmlFor={`servicio-descripcion-${servicio.key}`} className="label text-xs">Descripción</label>
                  <input
                    id={`servicio-descripcion-${servicio.key}`}
                    name="servicio_descripcion"
                    type="text"
                    maxLength={300}
                    className="field"
                    placeholder="Qué incluye, duración, materiales…"
                  />
                </div>
                <div>
                  <label htmlFor={`servicio-precio-${servicio.key}`} className="label text-xs">Precio (COP)</label>
                  <input
                    id={`servicio-precio-${servicio.key}`}
                    name="servicio_precio"
                    type="number"
                    min={0}
                    step={1000}
                    className="field"
                    placeholder="Opcional"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {servicios.length < 4 && (
          <button
            type="button"
            onClick={() =>
              setServicios((lista) => [
                ...lista,
                { key: Date.now(), titulo: "", descripcion: "", precio: "" },
              ])
            }
            className="btn-outline btn-sm mt-4"
          >
            <Icon name="plus" size={15} />
            Agregar otro servicio
          </button>
        )}
      </fieldset>

      <fieldset className="rounded-3xl border border-jungle/10 bg-white/85 p-5 shadow-card sm:p-6">
        <legend className="px-2 font-display text-xl font-bold text-jungle">
          6. Autorización de datos
        </legend>
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-cream/60 p-4">
          <input
            type="checkbox"
            name="acepta_datos"
            required
            className="mt-1 h-5 w-5 shrink-0 accent-jungle"
            aria-invalid={Boolean(errores.acepta_datos)}
            aria-describedby={errores.acepta_datos ? "error-acepta" : undefined}
          />
          <span className="text-sm leading-relaxed text-ink/75">
            Autorizo el tratamiento de mis datos personales conforme a la{" "}
            <Link
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-jungle underline decoration-sun decoration-2 underline-offset-4"
            >
              política de tratamiento de datos
            </Link>{" "}
            (Ley 1581 de 2012 de Colombia) y acepto que la información del perfil y las
            imágenes sean publicadas en Macondo Digital.
          </span>
        </label>
        <MensajeError id="error-acepta" mensaje={errores.acepta_datos} />
      </fieldset>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-lg text-xs leading-relaxed text-ink/50">
          Los campos con <span className="text-coral">*</span> son obligatorios. Tu
          perfil será revisado por el equipo administrativo antes de publicarse.
        </p>
        <button type="submit" className="btn-secondary min-w-56" disabled={pendiente}>
          {pendiente ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
              Enviando…
            </>
          ) : (
            <>
              Enviar registro
              <Icon name="arrow-right" size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
