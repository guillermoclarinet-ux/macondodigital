"use client";

import { useActionState } from "react";
import Link from "next/link";
import { iniciarSesion, type LoginState } from "./actions";
import { Icon } from "@/components/Icon";

const inicial: LoginState = {};

export function LoginForm() {
  const [estado, accion, pendiente] = useActionState(iniciarSesion, inicial);

  return (
    <form action={accion} className="mt-6 space-y-4">
      {estado.error && (
        <p
          className="flex items-start gap-2 rounded-xl border border-coral/30 bg-coral/10 p-3 text-sm font-medium text-ink"
          role="alert"
        >
          <Icon name="alert" size={17} className="mt-0.5 shrink-0 text-coral" />
          {estado.error}
        </p>
      )}
      <div>
        <label htmlFor="email" className="label">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
          placeholder="admin@tudominio.com"
        />
      </div>
      <div>
        <label htmlFor="password" className="label">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="field"
          placeholder="••••••••"
        />
      </div>
      <button type="submit" className="btn-primary w-full" disabled={pendiente}>
        {pendiente ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream" />
            Ingresando…
          </>
        ) : (
          <>
            Ingresar al panel
            <Icon name="arrow-right" size={17} />
          </>
        )}
      </button>
      <p className="text-center text-xs text-ink/50">
        <Link href="/" className="underline decoration-jungle/30 underline-offset-4 hover:text-jungle">
          Volver al sitio público
        </Link>
      </p>
    </form>
  );
}
