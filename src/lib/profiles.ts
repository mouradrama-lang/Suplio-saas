import type { Profile } from "./types";

type SupabaseLike = {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: string) => {
        maybeSingle: () => Promise<{ data: Profile | null }>;
      };
    };
    insert: (values: Record<string, unknown>) => Promise<{ error: unknown }>;
  };
};

export async function getProfileById(
  supabase: SupabaseLike,
  userId: string,
): Promise<Profile | null> {
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  return data;
}

export async function ensureProfile(
  supabase: SupabaseLike,
  user: { id: string; email?: string; user_metadata?: Record<string, string | undefined> },
): Promise<Profile | null> {
  const existing = await getProfileById(supabase, user.id);
  if (existing) return existing;

  const metadata = user.user_metadata ?? {};
  await supabase.from("profiles").insert({
    id: user.id,
    role:
      metadata.role === "supplier" || metadata.role === "admin"
        ? metadata.role
        : "buyer",
    full_name: metadata.full_name || null,
    company_name: metadata.company_name || null,
    phone: metadata.phone || null,
    wilaya: metadata.wilaya || null,
  });

  return getProfileById(supabase, user.id);
}

export function dashboardPathForRole(role: string | undefined): string {
  return role === "supplier" ? "/vendeur" : "/acheteur";
}
