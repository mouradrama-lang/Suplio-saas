import type { Profile } from "./types";

export async function getProfileById(
  supabase: { from: (table: string) => any },
  userId: string,
): Promise<Profile | null> {
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  return (data as Profile | null) ?? null;
}

export function dashboardPathForRole(role: string | undefined): string {
  return role === "supplier" ? "/vendeur" : "/acheteur";
}
