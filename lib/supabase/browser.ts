import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const isBrowserClientConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

let client: SupabaseClient | null = null;

/**
 * The signed-in Supabase client, for the team dashboard only; public pages use ./server. It uses
 * the public key, so what it may read or change is decided by the database's own rules
 * (supabase/phase13-dashboard.sql), never by this code.
 *
 * "implicit" lets someone ask for the link on one device and open it on another.
 */
export function getBrowserClient() {
  client ??= createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { flowType: "implicit", storageKey: "greenalaya-dashboard-session" } },
  );
  return client;
}
