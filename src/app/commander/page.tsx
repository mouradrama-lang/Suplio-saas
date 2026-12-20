"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { createClient } from "@/lib/supabase/client";
import { btnPrimary, inputClasses } from "@/components/ui/badge";
import { wilayas } from "@/lib/wilayas";
import { formatDA } from "@/lib/format";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, ready, clear, total } = useCart();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [address, setAddress] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [commune, setCommune] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function check() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.replace("/connexion");
        return;
      }
      setCheckingAuth(false);
    }
    check();
  }, [router]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    const supabase = createClient();
    const { data, error } = await supabase.rpc("create_order", {
      p_items: items.map((item) => ({
        product_id: item.productId,
        quantity: item.quantity,
      })),
      p_delivery: { address, wilaya, commune, phone, notes },
    });
    if (error) {
      const code = error.message.split("—")[0]?.trim() ?? error.message;
      setError(
        code === "DUPLICATE_ORDER"
          ? "Une commande vient d'être validée. Vérifiez vos commandes — évitez les doubles clics."
          : code === "EMPTY_CART"
            ? "Votre panier est vide."
            : error.message,
      );
      setSubmitting(false);
      return;
    }
    clear();
    router.push(`/acheteur/commandes/${data}?nouveau=1`);
    router.refresh();
  }

  if (checkingAuth || !ready) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-deep/50">
        Chargement…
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
        <Link href="/catalogue" className={`${btnPrimary} mt-6`}>
          Découvrir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Validation de commande</h1>
      <p className="mt-2 text-sm text-deep/60">
        💵 Paiement à la livraison (COD) — vous payez en recevant la
        marchandise.
      </p>

      <div className="mt-6 rounded-2xl border border-deep/10 bg-white p-5">
        <h2 className="text-sm font-bold text-deep">Récapitulatif</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-3">
              <span className="min-w-0 flex-1 truncate text-deep/70">
                {item.quantity} × {item.name}
                <span className="text-deep/40"> · {item.supplierName}</span>
              </span>
              <span className="shrink-0 font-semibold text-deep">
                {formatDA(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-deep/10 pt-3 text-sm font-bold">
          <span>Total produits</span>
          <span className="text-brand-dark">{formatDA(total)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="rounded-2xl border border-deep/10 bg-white p-5">
          <h2 className="text-sm font-bold text-deep">Adresse de livraison</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="address" className="mb-1 block text-xs font-semibold text-deep/70">
                Adresse complète *
              </label>
              <input
                id="address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={inputClasses}
                placeholder="Rue, immeuble, point de repère…"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wilaya" className="mb-1 block text-xs font-semibold text-deep/70">
                  Wilaya *
                </label>
                <select
                  id="wilaya"
                  required
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className={inputClasses}
                >
                  <option value="" disabled>
                    Choisir…
                  </option>
                  {wilayas.map((w) => (
                    <option key={w.code} value={w.name}>
                      {String(w.code).padStart(2, "0")} — {w.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="commune" className="mb-1 block text-xs font-semibold text-deep/70">
                  Commune
                </label>
                <input
                  id="commune"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className={inputClasses}
                  placeholder="Ex. Bab Ezzouar"
                />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-xs font-semibold text-deep/70">
                Téléphone de livraison *
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClasses}
                placeholder="05 55 00 00 00"
              />
            </div>
            <div>
              <label htmlFor="notes" className="mb-1 block text-xs font-semibold text-deep/70">
                Note pour les fournisseurs (optionnel)
              </label>
              <textarea
                id="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={inputClasses}
                placeholder="Instructions de livraison…"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting} className={`${btnPrimary} w-full py-3.5 disabled:opacity-60`}>
          {submitting ? "Validation en cours…" : `✅ Valider ma commande — ${formatDA(total)} (COD)`}
        </button>
        <p className="text-center text-xs text-deep/50">
          Chaque vendeur recevra sa propre sous-commande avec ses produits.
        </p>
      </form>
    </div>
  );
}
