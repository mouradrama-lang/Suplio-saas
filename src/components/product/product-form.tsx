"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { btnPrimary, inputClasses } from "@/components/ui/badge";
import { categories } from "@/lib/categories";
import { slugify, randomSuffix } from "@/lib/marketplace";
import type { Product } from "@/lib/types";

const units = [
  "Carton",
  "Sac",
  "Lot",
  "Palette",
  "Bidon",
  "Pack",
  "Unité",
  "Kilogramme",
];

export default function ProductForm({
  supplierId,
  initial,
}: {
  supplierId: string;
  initial?: Product | null;
}) {
  const router = useRouter();
  const editing = Boolean(initial);
  const [name, setName] = useState(initial?.name ?? "");
  const [categorySlug, setCategorySlug] = useState(initial?.categorySlug ?? "");
  const [brand, setBrand] = useState(initial?.brand ?? "");
  const [reference, setReference] = useState(initial?.reference ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [unit, setUnit] = useState(initial?.unit ?? "");
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [minOrder, setMinOrder] = useState(initial ? String(initial.minOrder) : "1");
  const [inStock, setInStock] = useState(initial?.inStock ?? true);
  const [tier1Qty, setTier1Qty] = useState(
    initial?.tiers[0] ? String(initial.tiers[0].minQuantity) : "",
  );
  const [tier1Price, setTier1Price] = useState(
    initial?.tiers[0] ? String(initial.tiers[0].price) : "",
  );
  const [tier2Qty, setTier2Qty] = useState(
    initial?.tiers[1] ? String(initial.tiers[1].minQuantity) : "",
  );
  const [tier2Price, setTier2Price] = useState(
    initial?.tiers[1] ? String(initial.tiers[1].price) : "",
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSaving(true);

    const tiers: { minQuantity: number; price: number }[] = [];
    if (Number(tier1Qty) > 0 && Number(tier1Price) > 0) {
      tiers.push({ minQuantity: Number(tier1Qty), price: Number(tier1Price) });
    }
    if (Number(tier2Qty) > 0 && Number(tier2Price) > 0) {
      tiers.push({ minQuantity: Number(tier2Qty), price: Number(tier2Price) });
    }
    tiers.sort((a, b) => a.minQuantity - b.minQuantity);

    const supabase = createClient();

    if (editing && initial) {
      const { error } = await supabase
        .from("products")
        .update({
          name,
          category_slug: categorySlug,
          brand: brand || null,
          reference: reference || null,
          description: description || null,
          unit,
          price: Number(price),
          min_order: Number(minOrder),
          in_stock: inStock,
          tiers,
        })
        .eq("id", initial.id);
      if (error) {
        setError(error.message);
        setSaving(false);
        return;
      }
      router.push("/vendeur/produits");
      router.refresh();
      return;
    }

    const { error } = await supabase.from("products").insert({
      supplier_id: supplierId,
      slug: `${slugify(name) || "produit"}-${randomSuffix()}`,
      name,
      category_slug: categorySlug,
      brand: brand || null,
      reference: reference || null,
      description: description || null,
      unit,
      price: Number(price),
      min_order: Number(minOrder),
      in_stock: inStock,
      tiers,
    });
    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }
    router.push("/vendeur/produits");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-2xl border border-deep/10 bg-white p-6">
        <h2 className="text-sm font-bold text-deep">Informations produit</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-xs font-semibold text-deep/70">
              Nom du produit *
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClasses}
              placeholder="Ex. Huile de tournesol bidon 5 L"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="category" className="mb-1 block text-xs font-semibold text-deep/70">
                Catégorie *
              </label>
              <select
                id="category"
                required
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className={inputClasses}
              >
                <option value="" disabled>
                  Choisir…
                </option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.emoji} {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="brand" className="mb-1 block text-xs font-semibold text-deep/70">
                Marque
              </label>
              <input
                id="brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className={inputClasses}
                placeholder="Ex. Milah"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reference" className="mb-1 block text-xs font-semibold text-deep/70">
                Référence
              </label>
              <input
                id="reference"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className={inputClasses}
                placeholder="Ex. ML-HU5-001"
              />
            </div>
            <div>
              <label htmlFor="unit" className="mb-1 block text-xs font-semibold text-deep/70">
                Unité de vente *
              </label>
              <input
                id="unit"
                required
                list="units-list"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className={inputClasses}
                placeholder="Ex. Carton (4 × 5 L)"
              />
              <datalist id="units-list">
                {units.map((u) => (
                  <option key={u} value={u} />
                ))}
              </datalist>
            </div>
          </div>
          <div>
            <label htmlFor="description" className="mb-1 block text-xs font-semibold text-deep/70">
              Description
            </label>
            <textarea
              id="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClasses}
              placeholder="Décrivez le produit, le conditionnement, la qualité…"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-deep/10 bg-white p-6">
        <h2 className="text-sm font-bold text-deep">Prix et quantités</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="price" className="mb-1 block text-xs font-semibold text-deep/70">
              Prix unitaire (DA) *
            </label>
            <input
              id="price"
              type="number"
              required
              min={0}
              step={0.01}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={inputClasses}
              placeholder="Ex. 6400"
            />
          </div>
          <div>
            <label htmlFor="minOrder" className="mb-1 block text-xs font-semibold text-deep/70">
              Quantité minimale de commande *
            </label>
            <input
              id="minOrder"
              type="number"
              required
              min={1}
              step={1}
              value={minOrder}
              onChange={(e) => setMinOrder(e.target.value)}
              className={inputClasses}
            />
          </div>
        </div>

        <p className="mt-4 text-xs font-semibold text-deep/70">
          Tarifs dégressifs (optionnel) — réduction pour les grandes quantités
        </p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-cream p-3">
            <p className="mb-2 text-[11px] font-bold uppercase text-deep/50">
              Palier 1
            </p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={2}
                value={tier1Qty}
                onChange={(e) => setTier1Qty(e.target.value)}
                className={inputClasses}
                placeholder="Dès 10"
                aria-label="Quantité du palier 1"
              />
              <input
                type="number"
                min={0}
                step={0.01}
                value={tier1Price}
                onChange={(e) => setTier1Price(e.target.value)}
                className={inputClasses}
                placeholder="Prix DA"
                aria-label="Prix du palier 1"
              />
            </div>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="mb-2 text-[11px] font-bold uppercase text-deep/50">
              Palier 2
            </p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={2}
                value={tier2Qty}
                onChange={(e) => setTier2Qty(e.target.value)}
                className={inputClasses}
                placeholder="Dès 50"
                aria-label="Quantité du palier 2"
              />
              <input
                type="number"
                min={0}
                step={0.01}
                value={tier2Price}
                onChange={(e) => setTier2Price(e.target.value)}
                className={inputClasses}
                placeholder="Prix DA"
                aria-label="Prix du palier 2"
              />
            </div>
          </div>
        </div>

        <label className="mt-4 flex items-center gap-2 text-sm text-deep/80">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="h-4 w-4 accent-[#20a66a]"
          />
          Produit en stock
        </label>
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <button type="submit" disabled={saving} className={`${btnPrimary} flex-1 disabled:opacity-60`}>
          {saving ? "Enregistrement…" : editing ? "Enregistrer les modifications" : "Publier le produit"}
        </button>
      </div>
    </form>
  );
}
