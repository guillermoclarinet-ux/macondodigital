import Image from "next/image";
import { ProfileArt } from "./ProfileArt";
import { cn } from "@/lib/utils";
import type { Perfil } from "@/lib/types";

interface ProfileImageProps {
  perfil: Perfil;
  className?: string;
  sizes?: string;
  priority?: boolean;
  variant?: number;
  minimal?: boolean;
}

export function ProfileImage({
  perfil,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  variant = 0,
  minimal = false,
}: ProfileImageProps) {
  if (perfil.foto) {
    return (
      <div className={cn("relative overflow-hidden bg-sand", className)}>
        <Image
          src={perfil.foto}
          alt={`Fotografía de ${perfil.nombre}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <ProfileArt
      seed={perfil.slug}
      disciplinaSlug={perfil.disciplina.slug}
      disciplinaNombre={perfil.disciplina.nombre}
      icono={perfil.disciplina.icono}
      nombre={perfil.nombre}
      variant={variant}
      minimal={minimal}
      className={className}
    />
  );
}
