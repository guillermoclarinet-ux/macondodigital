import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { esAdminDemo, getUsuarioActual } from "@/lib/auth";
import { entrarDemo } from "./actions";
import { LoginForm } from "./LoginForm";
import { Brand } from "@/components/Brand";
import { Icon } from "@/components/Icon";
import { Butterflies } from "@/components/Butterflies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Acceso administrativo",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (isSupabaseConfigured) {
    const user = await getUsuarioActual();
    if (user) redirect("/admin");
  } else if (await esAdminDemo()) {
    redirect("/admin");
  }

  return (
    <div className="relative min-h-[70vh] overflow-hidden py-12 sm:py-20">
      <Butterflies />
      <div className="container-page relative z-10">
        <div className="mx-auto grid max-w-4xl overflow-hidden rounded-4xl border border-jungle/10 bg-white shadow-lift md:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-dark relative flex flex-col justify-between p-8 sm:p-10">
            <Brand inverted />
            <div className="mt-10">
              <p className="eyebrow !text-sun">Área restringida</p>
              <h1 className="mt-3 font-display text-4xl font-black leading-[1.03] text-cream">
                Panel de administración
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                Desde aquí se revisan los registros, se aprueban los perfiles, se
                gestionan categorías y municipios y se exporta el listado nominal para
                los informes del proyecto.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-cream/75">
                <li className="flex items-start gap-2.5">
                  <Icon name="check" size={17} className="mt-0.5 shrink-0 text-sun" />
                  Acceso con autenticación de Supabase
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon name="check" size={17} className="mt-0.5 shrink-0 text-sun" />
                  Aprobación y edición de perfiles
                </li>
                <li className="flex items-start gap-2.5">
                  <Icon name="check" size={17} className="mt-0.5 shrink-0 text-sun" />
                  Exportación CSV para informes
                </li>
              </ul>
            </div>
            <p className="mt-10 text-xs text-cream/45">
              Acceso exclusivo para personas autorizadas del proyecto.
            </p>
          </div>

          <div className="p-8 sm:p-10">
            {isSupabaseConfigured ? (
              <>
                <p className="eyebrow">Iniciar sesión</p>
                <h2 className="mt-2 font-display text-3xl font-black text-jungle">
                  Bienvenido de nuevo
                </h2>
                <p className="mt-2 text-sm text-ink/60">
                  Usa el correo y la contraseña creados en Supabase Auth.
                </p>
                <LoginForm />
                <p className="mt-6 rounded-xl bg-sand/60 p-3 text-xs leading-relaxed text-ink/60">
                  Solo deben tener cuenta las personas autorizadas. Crea los usuarios
                  desde el panel de Supabase (Authentication → Users) y desactiva el
                  registro público.
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow">Modo demostración</p>
                <h2 className="mt-2 font-display text-3xl font-black text-jungle">
                  Supabase aún no está configurado
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  Puedes recorrer el panel con los 30 perfiles de ejemplo. Las acciones
                  de escritura estarán desactivadas y los datos no se guardarán.
                </p>
                <form action={entrarDemo} className="mt-6">
                  <button type="submit" className="btn-primary w-full">
                    <Icon name="grid" size={18} />
                    Entrar al panel de demostración
                  </button>
                </form>

                <div className="mt-6 rounded-2xl border border-jungle/10 bg-cream/60 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-jungle">
                    Para activar el login real
                  </p>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-ink/65">
                    <li>Crea un proyecto en supabase.com.</li>
                    <li>Ejecuta <code className="rounded bg-white px-1">supabase/schema.sql</code> en el editor SQL.</li>
                    <li>Completa <code className="rounded bg-white px-1">.env.local</code> con las tres llaves.</li>
                    <li>Crea tu usuario en Authentication → Users.</li>
                  </ol>
                </div>
              </>
            )}

            <p className="mt-6 text-center text-xs text-ink/50">
              <Link href="/" className="underline decoration-jungle/30 underline-offset-4 hover:text-jungle">
                Volver al sitio público
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
