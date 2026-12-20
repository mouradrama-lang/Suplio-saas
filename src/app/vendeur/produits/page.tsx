import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfileById, ensureProfile } from "@/lib/profiles";
import { ensureSupplier } from "@/lib/supplier";
import { listProducts } from "@/lib/marketplace";
import DeleteProductButton from "@/components/product/delete-product-button";
import { btnPrimary, VerificationBadge } from "@/components/ui/badge";
import { formatDA, formatNumber } from "@/lib/format";
import { categories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Mes produits",
};

export default async function SupplierProductsPage() {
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

  const products = await listProducts({ supplierId: supplier.id });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/vendeur" className="hover:text-brand-dark">
          Espace fournisseur
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">Mes produits</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-deep md:text-3xl">
            Mes produits
          </h1>
          <p className="mt-1 text-sm text-deep/60">
            Catalogue de <strong>{supplier.name}</strong>{" "}
            <VerificationBadge status={supplier.verification} />
          </p>
        </div>
        <Link href="/vendeur/produits/nouveau" className={btnPrimary}>
          + Ajouter un produit
        </Link>
      </div>

      {products.length > 0 ? (
        <div className="mt-6 space-y-3">
          {products.map((product) => {
            const category = categories.find(
              (c) => c.slug === product.categorySlug,
            );
            return (
              <div
                key={product.id}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-deep/10 bg-white p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-xl">
                  {category?.emoji ?? "🏷️"}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/produits/${product.slug}`}
                    className="line-clamp-1 text-sm font-semibold text-deep hover:text-brand-dark"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-deep/50">
                    {category?.name ?? product.categorySlug} ·{" "}
                    {formatDA(product.price)} / {product.unit} · Min.{" "}
                    {formatNumber(product.minOrder)}
                  </p>
                </div>
                {product.inStock ? (
                  <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-semibold text-brand-dark">
                    En stock
                  </span>
                ) : (
                  <span className="rounded-full bg-deep/5 px-2.5 py-0.5 text-xs font-semibold text-deep/50">
                    Rupture
                  </span>
                )}
                <div className="flex items-center gap-1">
                  <Link
                    href={`/vendeur/produits/${product.id}`}
                    className="rounded-lg px-2 py-1 text-xs font-semibold text-deep/70 transition hover:bg-deep/5 hover:text-deep"
                  >
                    Modifier
                  </Link>
                  <DeleteProductButton
                    productId={product.id}
                    productName={product.name}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-deep/20 bg-white p-10 text-center">
          <p className="text-4xl" aria-hidden="true">
            📦
          </p>
          <h2 className="mt-3 font-bold text-deep">
            Aucun produit dans votre catalogue
          </h2>
          <p className="mt-1 text-sm text-deep/60">
            Ajoutez votre premier produit : les commerçants le verront
            immédiatement dans le catalogue public.
          </p>
          <Link href="/vendeur/produits/nouveau" className={`${btnPrimary} mt-5`}>
            + Ajouter mon premier produit
          </Link>
        </div>
      )}
    </div>
  );
}
