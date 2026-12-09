"use client";

import type { ReactNode } from "react";

interface Props {
  mensaje: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function BotonConfirmar({ mensaje, children, className, ariaLabel }: Props) {
  return (
    <button
      type="submit"
      className={className}
      aria-label={ariaLabel}
      onClick={(event) => {
        if (!window.confirm(mensaje)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
