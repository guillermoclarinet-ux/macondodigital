import { createClient } from "@supabase/supabase-js";
import {
  SUPABASE_SERVICE_ROLE_KEY,
  SUPABASE_URL,
  isServiceRoleConfigured,
} from "./config";

export function createSupabaseAdminClient() {
  if (!isServiceRoleConfigured) {
    throw new Error(
      "Falta SUPABASE_SERVICE_ROLE_KEY o la configuración de Supabase.",
    );
  }
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
