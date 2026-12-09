import type { Estado } from "@/lib/types";

const estilos: Record<Estado, string> = {
  aprobado: "bg-leaf/15 text-leaf border-leaf/30",
  pendiente: "bg-sun/25 text-ink border-sun/60",
  rechazado: "bg-coral/10 text-coral border-coral/30",
};

export function EstadoBadge({ estado }: { estado: Estado }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${estilos[estado]}`}
    >
      {estado}
    </span>
  );
}
