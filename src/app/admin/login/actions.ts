"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DEMO_ADMIN_COOKIE } from "@/lib/demo-auth";

export interface LoginState {
  error?: string;
}

export async function iniciarSesion(
  _estadoAnterior: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isSupabaseConfigured) {
    return {
      error:
        "Supabase no está configurado. Usa el acceso de demostración o completa .env.local.",
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Escribe tu correo y contraseña." };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: "Correo o contraseña incorrectos. Verifica tus credenciales." };
    }
  } catch {
    return { error: "No se pudo conectar con el servicio de autenticación." };
  }

  redirect("/admin");
}

export async function entrarDemo(): Promise<void> {
  if (isSupabaseConfigured) redirect("/admin/login");
  const cookieStore = await cookies();
  cookieStore.set(DEMO_ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  redirect("/admin");
}

export async function cerrarSesion(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_ADMIN_COOKIE);

  if (isSupabaseConfigured) {
    try {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
    } catch {
      // Si la sesión ya expiró, continuamos con la salida.
    }
  }

  redirect("/admin/login");
}
