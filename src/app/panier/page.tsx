"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { btnPrimary, btnSecondary } from "@/components/ui/badge";
import { formatDA } from "@/lib/format";
import type { CartItem } from "@/lib/cart-context";

export default function CartPage() {
  const { items, ready, setQuantity, removeItem, total } = useCart();

  if (!ready) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-deep/50">
        Chargement du panier…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-5xl" aria-hidden="true">
          🧺
        </p>
        <h1 className="mt-4 text-2xl font-extrabold text-deep">
          Votre panier est vide
        </h1>
        <p className="mt-2 text-sm text-deep/60">
          Parcourez le catalogue et ajoutez des produits de plusieurs
          fournisseurs : SUPLIO sépare automatiquement les commandes par
          vendeur.
        </p>
        <Link href="/catalogue" className={`${btnPrimary} mt-6`}>
          Découvrir le catalogue
        </Link>
      </div>
    );
  }

  const bySupplier = new Map<string, CartItem[]>();
  for (const item of items) {
    const list = bySupplier.get(item.supplierId) ?? [];
    list.push(item);
    bySupplier.set(item.supplierId, list);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Mon panier</h1>
      <p className="mt-2 text-sm text-deep/60">
        {bySupplier.size} vendeur{bySupplier.size > 1 ? "s" : ""} ·{" "}
        {items.length} article{items.length > 1 ? "s" : ""} — une
        sous-commande sera créée par vendeur.
      </p>

      <div className="mt-6 space-y-6">
        {[...bySupplier.entries()].map(([supplierId, supplierItems]) => {
          const supplierTotal = supplierItems.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0,
          );
          return (
            <div
              key={supplierId}
              className="overflow-hidden rounded-2xl border border-deep/10 bg-white"
            >
              <div className="flex items-center justify-between border-b border-deep/10 bg-cream px-5 py-3">
                <p className="text-sm font-bold text-deep">
                  🏭 {supplierItems[0].supplierName || "Fournisseur"}
                </p>
                <p className="text-sm font-bold text-brand-dark">
                  {formatDA(supplierTotal)}
                </p>
              </div>
              <div className="divide-y divide-deep/5">
                {supplierItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex flex-wrap items-center gap-3 px-5 py-4"
                  >
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/produits/${item.slug}`}
                        className="line-clamp-1 text-sm font-semibold text-deep hover:text-brand-dark"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-deep/50">
                        {formatDA(item.price)} / {item.unit} · Min.{" "}
                        {item.minOrder}
                      </p>
                    </div>
                    <div className="flex items-center rounded-xl border border-deep/15">
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity(
                            item.productId,
                            Math.max(item.minOrder, item.quantity - 1),
                          )
                        }
                        className="px-3 py-1.5 font-bold text-deep/60"
                        aria-label="Diminuer"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1.5 font-bold text-deep/60"
                        aria-label="Augmenter"
                      >
                        +
                      </button>
                    </div>
                    <p className="w-24 text-right text-sm font-bold text-deep">
                      {formatDA(item.price * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Retirer
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl bg-deep p-6 text-cream">
        <div className="flex items-center justify-between">
          <p className="text-sm text-cream/70">Total du panier (hors livraison)</p>
          <p className="text-2xl font-extrabold">{formatDA(total)}</p>
        </div>
        <p className="mt-1 text-xs text-cream/60">
          💵 Paiement à la livraison (COD) — les frais éventuels par vendeur
          s&apos;ajoutent à la validation.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/commander"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-bold text-deep transition hover:bg-accent-dark hover:text-white"
          >
            Passer la commande →
          </Link>
          <Link href="/catalogue" className={btnSecondary}>
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}
