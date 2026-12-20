import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfileById, ensureProfile } from "@/lib/profiles";
import { ensureSupplier } from "@/lib/supplier";
import { getProductById } from "@/lib/marketplace";
import ProductForm from "@/components/product/product-form";

export const metadata: Metadata = {
  title: "Modifier un produit",
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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

  const product = await getProductById(id);
  if (!product || product.supplier?.id !== supplier.id) notFound();

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/vendeur/produits" className="hover:text-brand-dark">
          Mes produits
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">Modifier</span>
      </nav>
      <h1 className="mt-4 text-2xl font-extrabold text-deep md:text-3xl">
        Modifier le produit
      </h1>
      <p className="mt-1 text-sm text-deep/60">{product.name}</p>
      <div className="mt-6">
        <ProductForm supplierId={supplier.id} initial={product} />
      </div>
    </div>
  );
}
