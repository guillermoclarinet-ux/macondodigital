import { Icon } from "./Icon";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-ink/15 bg-sun px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink shadow-sm ${className}`}
      title="Contenido de demostración. No corresponde a una persona u organización real."
    >
      <Icon name="alert" size={12} />
      Datos de ejemplo
    </span>
  );
}
