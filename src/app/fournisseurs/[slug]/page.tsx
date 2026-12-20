export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VerificationBadge, Chip } from "@/components/ui/badge";
import ProductCard from "@/components/product/product-card";
import { getSupplierBySlug, listProducts } from "@/lib/marketplace";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supplier = await getSupplierBySlug(slug);
  if (!supplier) return { title: "Fournisseur introuvable" };
  return {
    title: supplier.name,
    description: supplier.description || undefined,
  };
}

export default async function SupplierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supplier = await getSupplierBySlug(slug);
  if (!supplier) notFound();

  const supplierProducts = await listProducts({ supplierId: supplier.id });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/fournisseurs" className="hover:text-brand-dark">
          Fournisseurs
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">{supplier.name}</span>
      </nav>

      <header className="mt-6 rounded-3xl bg-deep p-8 text-cream">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-2xl font-extrabold text-deep">
              {supplier.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold md:text-3xl">
                {supplier.name}
              </h1>
              <p className="mt-1 text-sm text-cream/70">
                {supplier.type} · {supplier.commune}, {supplier.wilaya} ·
                Membre depuis {supplier.memberSince}
              </p>
            </div>
          </div>
          <VerificationBadge status={supplier.verification} />
        </div>
        {supplier.description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/80">
            {supplier.description}
          </p>
        )}
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        <Chip>{supplierProducts.length} produit(s) au catalogue</Chip>
        <Chip>Livraison assurée par le fournisseur</Chip>
        <Chip>Paiement à la livraison (COD)</Chip>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-extrabold text-deep">
          Catalogue de {supplier.name}
        </h2>
        {supplierProducts.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {supplierProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl border border-dashed border-deep/20 bg-white p-8 text-center text-sm text-deep/60">
            Ce fournisseur prépare actuellement son catalogue sur SUPLIO.
          </p>
        )}
      </section>
    </div>
  );
}
