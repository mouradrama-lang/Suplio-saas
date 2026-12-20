export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductImage, { categoryEmoji } from "@/components/ui/product-image";
import { VerificationBadge, Chip } from "@/components/ui/badge";
import AddToCartButton from "@/components/product/add-to-cart";
import { categories } from "@/lib/categories";
import {
  getProductBySlug,
  listProducts,
  priceForQuantity,
} from "@/lib/marketplace";
import { formatDA, formatNumber } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: product.name,
    description: product.description ?? undefined,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const supplier = product.supplier;
  const category = categories.find((c) => c.slug === product.categorySlug);
  const emoji = categoryEmoji(categories, product.categorySlug);
  const related = (
    await listProducts({ categorySlug: product.categorySlug, limit: 5 })
  )
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/catalogue" className="hover:text-brand-dark">
          Catalogue
        </Link>
        <span className="mx-1.5">/</span>
        {category && (
          <>
            <Link
              href={`/catalogue?categorie=${category.slug}`}
              className="hover:text-brand-dark"
            >
              {category.name}
            </Link>
            <span className="mx-1.5">/</span>
          </>
        )}
        <span className="text-deep/70">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-deep/10 bg-white shadow-sm">
          <ProductImage
            product={product}
            categoryEmoji={emoji}
            className="aspect-square w-full"
            emojiClassName="text-8xl"
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Chip>
                {category.emoji} {category.name}
              </Chip>
            )}
            {product.reference && <Chip>Réf. {product.reference}</Chip>}
            {product.brand && <Chip>Marque : {product.brand}</Chip>}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-deep md:text-3xl">
            {product.name}
          </h1>
          {product.description && (
            <p className="mt-3 text-sm leading-relaxed text-deep/70">
              {product.description}
            </p>
          )}

          <div className="mt-5 rounded-2xl border border-deep/10 bg-white p-5">
            <p className="text-sm text-deep/60">Prix de départ</p>
            <p className="text-3xl font-extrabold text-brand-dark">
              {formatDA(product.price)}
              <span className="text-sm font-medium text-deep/50">
                {" "}
                / {product.unit}
              </span>
            </p>
            <p className="mt-1 text-xs text-deep/60">
              Quantité minimale de commande :{" "}
              <strong>
                {formatNumber(product.minOrder)} {product.unit.toLowerCase()}
              </strong>
            </p>
            <p className="mt-1 text-xs">
              {product.inStock ? (
                <span className="font-semibold text-brand-dark">
                  ✓ En stock
                </span>
              ) : (
                <span className="font-semibold text-accent-dark">
                  Momentanément en rupture
                </span>
              )}
            </p>
            <AddToCartButton
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              unit: product.unit,
              price: product.price,
              minOrder: product.minOrder,
              inStock: product.inStock,
              supplierId: supplier?.id,
              supplierName: supplier?.name,
            }}
          />
          <p className="mt-2 text-center text-xs text-deep/50">
            Paiement à la livraison (COD) — commandes multi-vendeurs possibles.
          </p>
          </div>
        </div>
      </div>

      {product.tiers.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-deep">
            Tarifs dégressifs par quantité
          </h2>
          <div className="mt-3 overflow-hidden rounded-2xl border border-deep/10 bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-deep/10 bg-cream text-left text-xs uppercase tracking-wide text-deep/50">
                  <th className="px-5 py-3 font-semibold">Quantité</th>
                  <th className="px-5 py-3 font-semibold">
                    Prix unitaire
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-deep/5">
                  <td className="px-5 py-3 text-deep/70">À partir de 1</td>
                  <td className="px-5 py-3 font-semibold text-deep">
                    {formatDA(product.price)}
                  </td>
                </tr>
                {product.tiers.map((tier) => (
                  <tr key={tier.minQuantity} className="border-b border-deep/5 last:border-0">
                    <td className="px-5 py-3 text-deep/70">
                      Dès {formatNumber(tier.minQuantity)}
                    </td>
                    <td className="px-5 py-3 font-semibold text-brand-dark">
                      {formatDA(tier.price)}{" "}
                      <span className="text-xs font-medium text-deep/40">
                        (−
                        {Math.round(
                          (1 - priceForQuantity(product, tier.minQuantity) / product.price) *
                            100,
                        )}
                        %)
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {supplier && (
        <section className="mt-10 rounded-2xl border border-deep/10 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-deep text-lg font-extrabold text-cream">
                  {supplier.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-deep">{supplier.name}</h2>
                  <p className="text-xs text-deep/60">
                    {supplier.type} · {supplier.commune}, {supplier.wilaya} ·
                    Membre depuis {supplier.memberSince}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <VerificationBadge status={supplier.verification} />
              <Link
                href={`/fournisseurs/${supplier.slug}`}
                className="text-sm font-semibold text-brand-dark hover:underline"
              >
                Voir la fiche →
              </Link>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold text-deep">
            Autres produits de la catégorie
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/produits/${p.slug}`}
                className="group rounded-2xl border border-deep/10 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <p className="line-clamp-2 text-sm font-semibold text-deep group-hover:text-brand-dark">
                  {p.name}
                </p>
                <p className="mt-1 text-sm font-bold text-brand-dark">
                  {formatDA(p.price)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
