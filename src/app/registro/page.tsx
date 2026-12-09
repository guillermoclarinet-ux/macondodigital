import type { Metadata } from "next";
import Link from "next/link";
import { getDisciplinas, getMunicipios } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { RegistroForm } from "./RegistroForm";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Registro de gestores culturales",
  description:
    "Inscribe tu perfil de gestor, artista, artesano o emprendedor cultural del Magdalena. Publica tu historia, servicios y canales de contacto en Macondo Digital.",
  alternates: { canonical: "/registro" },
};

export default async function RegistroPage() {
  const [municipios, disciplinas] = await Promise.all([
    getMunicipios(),
    getDisciplinas(),
  ]);

  return (
    <div className="container-page py-10 sm:py-14">
      <nav aria-label="Migas de pan" className="mb-5 text-sm text-ink/60">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-coral">Inicio</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-jungle">Registro</li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <p className="eyebrow">
          <Icon name="plus" size={15} />
          Haz parte del directorio
        </p>
        <h1 className="title-section mt-2">Registra tu perfil cultural</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink/70">
          Cuéntanos quién eres, qué haces y cómo pueden contactarte. El registro es
          gratuito y toma entre 8 y 12 minutos. Tu ficha será revisada antes de
          publicarse.
        </p>
      </header>

      <div className="mt-9 grid gap-8 lg:grid-cols-[1.55fr_0.45fr]">
        <div>
          <RegistroForm
            municipios={municipios}
            disciplinas={disciplinas}
            demo={!isSupabaseConfigured}
          />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-3xl border border-jungle/10 bg-white/80 p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-jungle">
              Ten a mano
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink/70">
              {[
                "Tu nombre o el de tu colectivo",
                "Una descripción breve de tu trabajo",
                "Tu trayectoria o historia (opcional)",
                "Foto principal y hasta 4 imágenes de tu galería",
                "Datos de contacto y redes",
                "Tus bienes o servicios, si los ofreces",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon name="check" size={16} className="mt-0.5 shrink-0 text-leaf" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-jungle p-6 text-cream">
            <h2 className="font-display text-xl font-bold">Qué pasa después</h2>
            <ol className="mt-4 space-y-4 text-sm text-cream/80">
              <li className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-xs font-black text-ink">1</span>
                <span>Recibimos tu registro en estado <strong className="text-cream">pendiente</strong>.</span>
              </li>
              <li className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-xs font-black text-ink">2</span>
                <span>El equipo administrativo revisa la información y las imágenes.</span>
              </li>
              <li className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-xs font-black text-ink">3</span>
                <span>Si se aprueba, tu perfil aparece en el directorio, el mapa y el catálogo.</span>
              </li>
            </ol>
          </div>

          <div className="rounded-3xl border border-jungle/10 bg-white/80 p-6">
            <h2 className="font-display text-lg font-bold text-jungle">
              Protección de datos
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink/60">
              Tus datos se tratan conforme a la Ley 1581 de 2012. Puedes consultar,
              actualizar o solicitar la eliminación de tu información escribiendo al
              correo de contacto.
            </p>
            <Link href="/privacidad" className="link-underline mt-3 inline-flex text-xs">
              Leer la política completa
            </Link>
          </div>

          <div className="rounded-3xl border border-sun/50 bg-sun/20 p-5 text-sm text-ink/75">
            <p className="flex items-start gap-2">
              <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-coral" />
              <span>
                No publiques datos sensibles, documentos de menores de edad ni
                información que no tengas autorización para compartir.
              </span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
