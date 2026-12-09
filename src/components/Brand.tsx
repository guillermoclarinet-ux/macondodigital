import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

export function Brand({
  compact = false,
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-offset-4"
      aria-label="Macondo Digital, ir al inicio"
    >
      <span
        className={cn(
          "relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl shadow-card transition group-hover:rotate-6",
          inverted ? "bg-cream text-jungle" : "bg-jungle text-sun",
        )}
      >
        <Icon name="sun" size={24} strokeWidth={2} />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-coral ring-2 ring-cream" />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-xl font-black tracking-tight",
            inverted ? "text-cream" : "text-jungle",
          )}
        >
          Macondo <span className="text-coral">Digital</span>
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 block text-[10px] font-bold uppercase tracking-[0.2em]",
              inverted ? "text-cream/60" : "text-jungle/60",
            )}
          >
            Magdalena · Cultura viva
          </span>
        )}
      </span>
    </Link>
  );
}
