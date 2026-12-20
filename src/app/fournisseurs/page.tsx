export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import SearchBar from "@/components/search/search-bar";
import SupplierCard from "@/components/supplier/supplier-card";
import { listSuppliers } from "@/lib/marketplace";

export const metadata: Metadata = {
  title: "Fournisseurs",
  description:
    "Découvrez les fabricants, grossistes, distributeurs et importateurs inscrits sur SUPLIO.",
};

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const suppliers = await listSuppliers(q);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Fournisseurs</h1>
      <p className="mt-2 max-w-2xl text-sm text-deep/60">
        Fabricants, grossistes, distributeurs et importateurs vérifiés ou en
        cours de vérification par SUPLIO.
      </p>

      <div className="mt-6">
        <SearchBar
          action="/fournisseurs"
          defaultValue={q}
          placeholder="Rechercher un fournisseur, un type, une wilaya…"
        />
      </div>

      {suppliers.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {suppliers.map((supplier) => (
            <SupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-deep/20 bg-white p-10 text-center">
          <p className="text-4xl" aria-hidden="true">
            🏭
          </p>
          <h2 className="mt-3 font-bold text-deep">Aucun fournisseur trouvé</h2>
          <p className="mt-1 text-sm text-deep/60">
            Essayez un autre mot-clé, ou contactez-nous pour rejoindre SUPLIO.
          </p>
        </div>
      )}
    </div>
  );
}
