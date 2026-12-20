import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDA, formatNumber } from "@/lib/format";
import { formatDateTime, orderStatusLabels, orderStatusStyles } from "@/lib/order-status";
import { btnPrimary } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Mes commandes",
};

interface SubOrderPreview {
  id: string;
  status: string;
  delivery_status: string;
  total: number;
  supplier: { name: string; slug: string } | null;
}

interface OrderRow {
  id: string;
  status: string;
  total: number;
  created_at: string;
  sub_orders: SubOrderPreview[];
}

export default async function BuyerOrdersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion");

  const { data } = await supabase
    .from("orders")
    .select(
      "id, status, total, created_at, sub_orders(id, status, delivery_status, total, supplier:suppliers(name, slug))",
    )
    .order("created_at", { ascending: false });

  const orders = (data ?? []) as unknown as OrderRow[];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">
        Espace acheteur
      </p>
      <h1 className="mt-1 text-2xl font-extrabold text-deep md:text-3xl">
        Mes commandes
      </h1>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-deep/20 bg-white p-10 text-center">
          <p className="text-4xl" aria-hidden="true">
            📋
          </p>
          <h2 className="mt-3 font-bold text-deep">Aucune commande pour le moment</h2>
          <p className="mt-1 text-sm text-deep/60">
            Passez votre première commande depuis le catalogue.
          </p>
          <Link href="/catalogue" className={`${btnPrimary} mt-5`}>
            Découvrir le catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/acheteur/commandes/${order.id}`}
              className="block rounded-2xl border border-deep/10 bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-deep">
                  Commande du {formatDateTime(order.created_at)}
                </p>
                <p className="text-lg font-extrabold text-brand-dark">
                  {formatDA(order.total)}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {order.sub_orders.map((sub) => (
                  <span
                    key={sub.id}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${orderStatusStyles[sub.status] ?? "bg-deep/5 text-deep/60"}`}
                  >
                    {sub.supplier?.name ?? "Fournisseur"} :{" "}
                    {orderStatusLabels[sub.status] ?? sub.status}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-deep/50">
                {order.sub_orders.length} sous-commande
                {order.sub_orders.length > 1 ? "s" : ""} (une par vendeur) ·{" "}
                {formatNumber(order.sub_orders.reduce((s, x) => s + x.total, 0)) ===
                formatNumber(order.total)
                  ? "COD"
                  : ""}
                Voir le détail →
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
