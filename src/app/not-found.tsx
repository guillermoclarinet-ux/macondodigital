import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-sun text-ink">
        <Icon name="butterfly" size={40} />
      </div>
      <p className="eyebrow mt-8 justify-center">Página 404</p>
      <h1 className="title-section mt-3">Esta historia aún no está escrita</h1>
      <p className="mx-auto mt-4 max-w-xl text-ink/70">
        La página que buscas no existe o cambió de lugar. Vuelve al directorio y sigue
        recorriendo la cultura del Magdalena.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/directorio" className="btn-primary">
          Ir al directorio
        </Link>
        <Link href="/" className="btn-outline">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
