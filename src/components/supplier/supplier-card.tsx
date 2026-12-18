import Link from "next/link";
import { VerificationBadge } from "@/components/ui/badge";
import { getSupplierProducts } from "@/lib/demo-data";
import type { Supplier } from "@/lib/types";

const typeColors: Record<Supplier["type"], string> = {
  Fabricant: "bg-brand-light text-brand-dark",
  Grossiste: "bg-accent-light text-accent-dark",
  Distributeur: "bg-deep/5 text-deep/70",
  Importateur: "bg-deep/5 text-deep/70",
};

export default function SupplierCard({ supplier }: { supplier: Supplier }) {
  const productCount = getSupplierProducts(supplier.slug).length;
  return (
    <Link
      href={`/fournisseurs/${supplier.slug}`}
      className="group rounded-2xl border border-deep/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-deep text-lg font-extrabold text-cream">
          {supplier.name.charAt(0)}
        </div>
        <VerificationBadge status={supplier.verification} />
      </div>
      <h3 className="mt-3 font-semibold text-deep group-hover:text-brand-dark">
        {supplier.name}
      </h3>
      <p className="mt-1 text-xs text-deep/60">
        {supplier.type} · {supplier.commune}, {supplier.wilaya}
      </p>
      <p className="mt-2 line-clamp-2 text-sm text-deep/70">
        {supplier.description}
      </p>
      <p className="mt-3 text-xs font-semibold text-brand-dark">
        {productCount > 0
          ? `${productCount} produit${productCount > 1 ? "s" : ""} au catalogue`
          : "Catalogue en préparation"}
      </p>
    </Link>
  );
}

export { typeColors };
