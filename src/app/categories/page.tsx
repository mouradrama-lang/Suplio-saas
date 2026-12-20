export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import CategoryCard from "@/components/product/category-card";
import { categories } from "@/lib/categories";
import { countCategoryProducts } from "@/lib/marketplace";

export const metadata: Metadata = {
  title: "Catégories",
  description:
    "Explorez toutes les catégories de produits professionnels sur SUPLIO.",
};

export default async function CategoriesPage() {
  const counts = await countCategoryProducts();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Catégories</h1>
      <p className="mt-2 max-w-2xl text-sm text-deep/60">
        Tous les secteurs de la marketplace SUPLIO. De nouvelles catégories
        sont ajoutées au fur et à mesure de l&apos;arrivée des fournisseurs.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard
            key={category.slug}
            category={category}
            count={counts[category.slug] ?? 0}
          />
        ))}
      </div>
    </div>
  );
}
