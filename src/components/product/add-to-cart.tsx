"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { btnPrimary } from "@/components/ui/badge";

export default function AddToCartButton({
  product,
}: {
  product: {
    id: string;
    slug: string;
    name: string;
    unit: string;
    price: number;
    minOrder: number;
    inStock: boolean;
    supplierId?: string;
    supplierName?: string;
  };
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(product.minOrder);
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return (
      <button
        type="button"
        disabled
        className="mt-4 w-full cursor-not-allowed rounded-xl bg-deep/10 px-5 py-3 text-sm font-semibold text-deep/40"
      >
        Produit momentanément en rupture
      </button>
    );
  }

  if (!product.supplierId) {
    return (
      <button
        type="button"
        disabled
        className="mt-4 w-full cursor-not-allowed rounded-xl bg-deep/10 px-5 py-3 text-sm font-semibold text-deep/40"
      >
        Commande bientôt disponible pour ce produit
      </button>
    );
  }

  function handleAdd() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        unit: product.unit,
        price: product.price,
        minOrder: product.minOrder,
        supplierId: product.supplierId!,
        supplierName: product.supplierName ?? "",
      },
      quantity,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center gap-3">
        <label htmlFor="qty" className="text-xs font-semibold text-deep/70">
          Quantité
        </label>
        <div className="flex items-center rounded-xl border border-deep/15 bg-white">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(product.minOrder, q - 1))}
            className="px-3 py-2 text-lg font-bold text-deep/60"
            aria-label="Diminuer"
          >
            −
          </button>
          <input
            id="qty"
            type="number"
            min={product.minOrder}
            value={quantity}
            onChange={(e) =>
              setQuantity(Math.max(product.minOrder, Number(e.target.value) || product.minOrder))
            }
            className="w-16 border-0 bg-transparent text-center text-sm font-semibold text-deep focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-2 text-lg font-bold text-deep/60"
            aria-label="Augmenter"
          >
            +
          </button>
        </div>
        <span className="text-xs text-deep/50">{product.unit.toLowerCase()}</span>
      </div>
      {added ? (
        <div className="flex gap-2">
          <Link
            href="/panier"
            className={`${btnPrimary} w-full !bg-deep hover:!bg-deep-dark`}
          >
            Voir le panier →
          </Link>
        </div>
      ) : (
        <button type="button" onClick={handleAdd} className={`${btnPrimary} w-full`}>
          🧺 Ajouter au panier
        </button>
      )}
    </div>
  );
}
