import { cn, hashSeed } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";

const paletas: Record<string, [string, string, string]> = {
  "artesanias-y-oficios": ["#5C2E1B", "#C4693B", "#F4B41A"],
  musica: ["#4A1510", "#D64F2E", "#F4B41A"],
  danza: ["#7A3A0C", "#EE8A23", "#F7D06B"],
  "literatura-y-oralidad": ["#0C3E48", "#287E8A", "#F4B41A"],
  gastronomia: ["#0E3B2C", "#1E6B4B", "#EE8A23"],
  audiovisual: ["#0A241C", "#14503C", "#EE8A23"],
  "artes-visuales": ["#7A4B00", "#F4B41A", "#D64F2E"],
  "teatro-y-circo": ["#4F2413", "#A9552F", "#F4B41A"],
  "patrimonio-y-memoria": ["#0B3A44", "#287E8A", "#EE8A23"],
  "diseno-y-moda": ["#71320E", "#EE8A23", "#287E8A"],
  "gestion-cultural": ["#0E3B2C", "#1E6B4B", "#F4B41A"],
};

const iconos: Record<string, IconName> = {
  pot: "pot",
  drum: "drum",
  dance: "dance",
  book: "book",
  food: "food",
  film: "film",
  palette: "palette",
  mask: "mask",
  spiral: "spiral",
  needle: "needle",
  hands: "hands",
};

interface ProfileArtProps {
  seed: string;
  disciplinaSlug: string;
  disciplinaNombre?: string;
  icono?: string;
  nombre: string;
  variant?: number;
  className?: string;
  minimal?: boolean;
}

export function ProfileArt({
  seed,
  disciplinaSlug,
  disciplinaNombre,
  icono = "sparkles",
  nombre,
  variant = 0,
  className,
  minimal = false,
}: ProfileArtProps) {
  const hash = hashSeed(`${seed}-${variant}`);
  const [oscuro, medio, calido] = paletas[disciplinaSlug] ?? paletas["gestion-cultural"];
  const id = `art-${hash}`;
  const sunX = 110 + (hash % 380);
  const sunY = 90 + (hash % 150);
  const sunR = 70 + (hash % 60);
  const wave = 20 + (hash % 45);
  const icon = iconos[icono] ?? "sparkles";

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-jungle", className)}
      role="img"
      aria-label={`Ilustración de referencia del perfil de ${nombre}. ${disciplinaNombre ?? "Gestión cultural"}.`}
    >
      <svg
        viewBox="0 0 600 750"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={oscuro} />
            <stop offset="60%" stopColor={medio} />
            <stop offset="100%" stopColor={oscuro} />
          </linearGradient>
          <radialGradient id={`${id}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={calido} />
            <stop offset="100%" stopColor={calido} stopOpacity="0.86" />
          </radialGradient>
          <pattern id={`${id}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="#FBF4E5" opacity="0.22" />
          </pattern>
        </defs>

        <rect width="600" height="750" fill={`url(#${id}-bg)`} />
        <rect width="600" height="750" fill={`url(#${id}-dots)`} />

        <circle cx={sunX} cy={sunY} r={sunR} fill={`url(#${id}-sun)`} opacity="0.95" />
        <circle cx={sunX} cy={sunY} r={sunR + 22} fill="none" stroke="#FBF4E5" strokeOpacity="0.25" strokeWidth="1.5" />

        <path
          d={`M0 ${500 + wave} C 110 ${400 - wave}, 210 ${560 + wave}, 320 ${460 - wave} S 500 ${420 + wave}, 600 ${500 - wave} L600 750 L0 750 Z`}
          fill="#FBF4E5"
          opacity="0.14"
        />
        <path
          d={`M0 ${590 - wave} C 140 ${500 + wave}, 250 ${650 - wave}, 390 ${540 + wave} S 540 ${500 - wave}, 600 ${570 + wave} L600 750 L0 750 Z`}
          fill={oscuro}
          opacity="0.55"
        />
        <path
          d={`M0 ${660 + wave} C 120 ${600 - wave}, 230 ${710 + wave}, 360 ${640 - wave} S 520 ${620 + wave}, 600 ${670 - wave}`}
          fill="none"
          stroke="#FBF4E5"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        <path
          d={`M0 ${700 + wave} C 140 ${650 - wave}, 260 ${750 + wave}, 400 ${690 - wave} S 540 ${680 + wave}, 600 ${710 - wave}`}
          fill="none"
          stroke={calido}
          strokeOpacity="0.5"
          strokeWidth="3"
        />

        <g opacity="0.5" fill="#FBF4E5">
          <circle cx="72" cy="340" r="3" />
          <circle cx="100" cy="310" r="2" />
          <circle cx="130" cy="350" r="2.5" />
          <circle cx="505" cy="300" r="3" />
          <circle cx="535" cy="340" r="2" />
          <circle cx="470" cy="360" r="2.5" />
        </g>
      </svg>

      {!minimal && (
        <div className="absolute inset-0 flex flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex rounded-full bg-cream/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-jungle shadow-sm">
              {disciplinaNombre ?? "Cultura"}
            </span>
            <span className="font-hand text-lg text-cream/90">Magdalena</span>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-cream/95 text-jungle shadow-card">
              <Icon name={icon} size={28} />
            </div>
            <span className="font-hand max-w-[10rem] text-right text-xl leading-tight text-cream/95">
              {nombre}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
