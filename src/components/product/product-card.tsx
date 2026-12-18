import Link from "next/link";
import ProductImage, { categoryEmoji } from "@/components/ui/product-image";
import { formatDA, formatNumber } from "@/lib/format";
import { categories, getSupplier } from "@/lib/demo-data";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const supplier = getSupplier(product.supplierSlug);
  const emoji = categoryEmoji(categories, product.categorySlug);
  return (
    <Link
      href={`/produits/${product.slug}`}
      className="group overflow-hidden rounded-2xl border border-deep/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <ProductImage product={product} categoryEmoji={emoji} />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-deep group-hover:text-brand-dark">
            {product.name}
          </h3>
          {!product.inStock && (
            <span className="shrink-0 rounded-full bg-deep/5 px-2 py-0.5 text-[10px] font-semibold text-deep/50">
              Rupture
            </span>
          )}
        </div>
        {supplier && (
          <p className="mt-1 text-xs text-deep/50">
            {supplier.name} · {supplier.wilaya}
          </p>
        )}
        <p className="mt-2 text-base font-bold text-brand-dark">
          {formatDA(product.price)}
          <span className="text-xs font-medium text-deep/50">
            {" "}
            / {product.unit}
          </span>
        </p>
        <p className="mt-1 text-xs text-deep/60">
          Min. {formatNumber(product.minOrder)} {product.unit.toLowerCase()}
        </p>
      </div>
    </Link>
  );
}
