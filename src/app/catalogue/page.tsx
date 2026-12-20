export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import SearchBar from "@/components/search/search-bar";
import ProductCard from "@/components/product/product-card";
import { Chip } from "@/components/ui/badge";
import { categories } from "@/lib/categories";
import { listProducts } from "@/lib/marketplace";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Parcourez tout le catalogue B2B de SUPLIO : produits, marques et références des fournisseurs algériens.",
};

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categorie?: string }>;
}) {
  const { q = "", categorie = "" } = await searchParams;
  const results = await listProducts({
    query: q,
    categorySlug: categorie || undefined,
  });
  const activeCategory = categories.find((c) => c.slug === categorie);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Catalogue</h1>
      <p className="mt-2 text-sm text-deep/60">
        {activeCategory
          ? `Catégorie : ${activeCategory.name}`
          : "Tous les produits des fournisseurs SUPLIO."}
      </p>

      <div className="mt-6">
        <SearchBar action="/catalogue" defaultValue={q} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link href={`/catalogue${q ? `?q=${encodeURIComponent(q)}` : ""}`}>
          <Chip>
            <span className={categorie ? "" : "font-bold text-brand-dark"}>
              Toutes
            </span>
          </Chip>
        </Link>
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/catalogue?categorie=${category.slug}${
              q ? `&q=${encodeURIComponent(q)}` : ""
            }`}
          >
            <Chip>
              <span
                className={
                  categorie === category.slug ? "font-bold text-brand-dark" : ""
                }
              >
                {category.emoji} {category.name}
              </span>
            </Chip>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-sm font-medium text-deep/70">
        {results.length} résultat{results.length > 1 ? "s" : ""}
        {q ? ` pour « ${q} »` : ""}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-deep/20 bg-white p-10 text-center">
          <p className="text-4xl" aria-hidden="true">
            🔍
          </p>
          <h2 className="mt-3 font-bold text-deep">Aucun produit trouvé</h2>
          <p className="mt-1 text-sm text-deep/60">
            Essayez un autre mot-clé ou explorez une autre catégorie.
          </p>
          <Link
            href="/catalogue"
            className="mt-4 inline-block text-sm font-semibold text-brand-dark hover:underline"
          >
            Réinitialiser la recherche
          </Link>
        </div>
      )}
    </div>
  );
}
