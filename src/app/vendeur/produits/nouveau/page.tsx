import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfileById, ensureProfile } from "@/lib/profiles";
import { ensureSupplier } from "@/lib/supplier";
import ProductForm from "@/components/product/product-form";

export const metadata: Metadata = {
  title: "Ajouter un produit",
};

export default async function NewProductPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion");

  const profile = (await getProfileById(supabase, user.id)) ?? (await ensureProfile(supabase, user));
  if (profile && profile.role !== "supplier" && profile.role !== "admin") {
    redirect("/acheteur");
  }

  const supplier = await ensureSupplier(supabase, user, profile);
  if (!supplier) redirect("/vendeur");

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/vendeur/produits" className="hover:text-brand-dark">
          Mes produits
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">Nouveau produit</span>
      </nav>
      <h1 className="mt-4 text-2xl font-extrabold text-deep md:text-3xl">
        Ajouter un produit
      </h1>
      <p className="mt-1 text-sm text-deep/60">
        Il sera visible immédiatement dans le catalogue public.
      </p>
      <div className="mt-6">
        <ProductForm supplierId={supplier.id} />
      </div>
    </div>
  );
}
