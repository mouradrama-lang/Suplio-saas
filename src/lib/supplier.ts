import type { SupabaseClient } from "@supabase/supabase-js";
import type { Supplier } from "./types";
import { mapSupplierRow, slugify, randomSuffix } from "./marketplace";

interface DbSupplierRow {
  id: string;
  owner_id: string | null;
  slug: string;
  name: string;
  type: string;
  wilaya: string;
  commune: string | null;
  description: string | null;
  verification_status: string;
  member_since: number;
}

export async function ensureSupplier(
  supabase: SupabaseClient,
  user: { id: string },
  profile: {
    company_name: string | null;
    full_name: string | null;
    wilaya: string | null;
  } | null,
): Promise<Supplier | null> {
  const { data: existing } = await supabase
    .from("suppliers")
    .select("*")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (existing) return mapSupplierRow(existing as unknown as DbSupplierRow);

  const name =
    profile?.company_name || profile?.full_name || "Fournisseur SUPLIO";
  const slug = `${slugify(name) || "fournisseur"}-${randomSuffix()}`;

  const { data: created } = await supabase
    .from("suppliers")
    .insert({
      owner_id: user.id,
      slug,
      name,
      type: "Grossiste",
      wilaya: profile?.wilaya || "Alger",
      verification_status: "pending",
      member_since: new Date().getFullYear(),
    })
    .select("*")
    .maybeSingle();

  if (created) return mapSupplierRow(created as unknown as DbSupplierRow);

  const { data: retry } = await supabase
    .from("suppliers")
    .select("*")
    .eq("owner_id", user.id)
    .maybeSingle();
  return retry ? mapSupplierRow(retry as unknown as DbSupplierRow) : null;
}
