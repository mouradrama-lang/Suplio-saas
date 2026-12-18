import Link from "next/link";
import { countCategoryProducts } from "@/lib/demo-data";
import type { Category } from "@/lib/types";

export default function CategoryCard({ category }: { category: Category }) {
  const count = countCategoryProducts(category.slug);
  return (
    <Link
      href={`/catalogue?categorie=${category.slug}`}
      className="group rounded-2xl border border-deep/10 bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
    >
      <span className="text-4xl" aria-hidden="true">
        {category.emoji}
      </span>
      <h3 className="mt-3 text-sm font-semibold text-deep group-hover:text-brand-dark">
        {category.name}
      </h3>
      <p className="mt-1 text-xs text-deep/50">
        {count > 0
          ? `${count} produit${count > 1 ? "s" : ""}`
          : "Bientôt disponible"}
      </p>
    </Link>
  );
}
