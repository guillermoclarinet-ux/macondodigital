import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "./supabase/config";
import { createSupabaseServerClient } from "./supabase/server";
import { DEMO_ADMIN_COOKIE } from "./demo-auth";

export async function getUsuarioActual(): Promise<User | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function esAdminDemo() {
  if (isSupabaseConfigured) return false;
  const cookieStore = await cookies();
  return cookieStore.get(DEMO_ADMIN_COOKIE)?.value === "1";
}

export async function requireAdmin(): Promise<{
  user: User | null;
  demo: boolean;
}> {
  if (!isSupabaseConfigured) {
    const demo = await esAdminDemo();
    if (!demo) redirect("/admin/login");
    return { user: null, demo: true };
  }

  const user = await getUsuarioActual();
  if (!user) redirect("/admin/login");
  return { user, demo: false };
}
