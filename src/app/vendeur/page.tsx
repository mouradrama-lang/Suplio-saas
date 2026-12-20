import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfileById, ensureProfile } from "@/lib/profiles";
import { ensureSupplier } from "@/lib/supplier";
import { btnPrimary, Chip } from "@/components/ui/badge";
import { listProducts } from "@/lib/marketplace";

export const metadata: Metadata = {
  title: "Mon espace fournisseur",
};

const upcoming = [
  { emoji: "🚚", label: "Zones et frais de livraison" },
  { emoji: "📊", label: "Statistiques" },
  { emoji: "🖼️", label: "Photos des produits" },
];

export default async function SupplierDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion");

  const profile = (await getProfileById(supabase, user.id)) ?? (await ensureProfile(supabase, user));
  if (profile && profile.role !== "supplier" && profile.role !== "admin") {
    redirect("/acheteur");
  }

  const supplier = await ensureSupplier(supabase, user, profile);
  const products = supplier
    ? await listProducts({ supplierId: supplier.id })
    : [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-accent-dark">
        Espace fournisseur
      </p>
      <h1 className="mt-1 text-2xl font-extrabold text-deep md:text-3xl">
        {profile?.company_name || profile?.full_name || user.email}
      </h1>

      <div className="mt-3 flex flex-wrap gap-2">
        <Chip>
          🕐 Vérification en cours — l&apos;équipe SUPLIO contrôle votre
          entreprise
        </Chip>
        <Chip>Paiement à la livraison (COD)</Chip>
      </div>

      <div className="mt-6 rounded-2xl border border-deep/10 bg-white p-6">
        <h2 className="text-sm font-bold text-deep">Mon entreprise</h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-deep/50">Responsable</dt>
            <dd className="font-semibold text-deep">
              {profile?.full_name || "—"}
            </dd>
          </div>
          <div>
            <dt className="text-deep/50">E-mail</dt>
            <dd className="font-semibold text-deep">{user.email}</dd>
          </div>
          <div>
            <dt className="text-deep/50">Wilaya</dt>
            <dd className="font-semibold text-deep">{profile?.wilaya || "—"}</dd>
          </div>
          <div>
            <dt className="text-deep/50">Téléphone</dt>
            <dd className="font-semibold text-deep">{profile?.phone || "—"}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Link href="/vendeur/produits" className={btnPrimary}>
          📦 Gérer mes produits ({products.length})
        </Link>
        <Link href="/vendeur/commandes" className={btnPrimary}>
          🧾 Commandes reçues
        </Link>
        <Link
          href={`/fournisseurs/${supplier?.slug ?? ""}`}
          className="text-sm font-semibold text-brand-dark hover:underline"
        >
          Voir ma fiche publique →
        </Link>
      </div>

      <h2 className="mt-8 text-sm font-bold text-deep">
        Fonctionnalités de l&apos;espace fournisseur
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {upcoming.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-dashed border-deep/20 bg-white p-4 text-center"
          >
            <span className="text-2xl" aria-hidden="true">
              {item.emoji}
            </span>
            <p className="mt-2 text-xs font-semibold text-deep/70">
              {item.label}
            </p>
            <p className="text-[10px] text-deep/40">Bientôt disponible</p>
          </div>
        ))}
      </div>
    </div>
  );
}
