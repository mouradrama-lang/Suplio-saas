import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDA } from "@/lib/format";
import {
  formatDateTime,
  orderStatusLabels,
  orderStatusStyles,
  deliveryStatusLabels,
} from "@/lib/order-status";

export const metadata: Metadata = {
  title: "Détail de commande",
};

interface OrderItemRow {
  id: string;
  product_name: string;
  unit: string;
  price: number;
  quantity: number;
  line_total: number;
}

interface SubOrderRow {
  id: string;
  status: string;
  delivery_status: string;
  delivery_fee: number;
  subtotal: number;
  total: number;
  supplier: { name: string; slug: string } | null;
  items: OrderItemRow[];
}

interface OrderRow {
  id: string;
  status: string;
  payment_method: string;
  payment_status: string;
  delivery_address: string;
  delivery_wilaya: string;
  delivery_commune: string | null;
  delivery_phone: string;
  notes: string | null;
  total: number;
  created_at: string;
  sub_orders: SubOrderRow[];
}

export default async function OrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ nouveau?: string }>;
}) {
  const { id } = await params;
  const { nouveau } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion");

  const { data } = await supabase
    .from("orders")
    .select(
      "*, sub_orders(*, supplier:suppliers(name, slug), items:order_items(*))",
    )
    .eq("id", id)
    .maybeSingle();

  if (!data) notFound();

  const order = data as unknown as OrderRow;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/acheteur/commandes" className="hover:text-brand-dark">
          Mes commandes
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">
          {formatDateTime(order.created_at)}
        </span>
      </nav>

      {nouveau && (
        <div className="mt-4 rounded-2xl bg-brand-light p-4 text-center text-sm font-semibold text-brand-dark">
          🎉 Votre commande a été transmise aux fournisseurs ! Vous payerez à
          la livraison (COD).
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-deep">
          Commande du {formatDateTime(order.created_at)}
        </h1>
        <p className="text-2xl font-extrabold text-brand-dark">
          {formatDA(order.total)}
        </p>
      </div>
      <p className="mt-1 text-sm text-deep/60">
        💵 Paiement à la livraison (COD) ·{" "}
        {order.sub_orders.length} sous-commande
        {order.sub_orders.length > 1 ? "s" : ""} indépendante
        {order.sub_orders.length > 1 ? "s" : ""}
      </p>

      <div className="mt-6 rounded-2xl border border-deep/10 bg-white p-5">
        <h2 className="text-sm font-bold text-deep">Livraison</h2>
        <p className="mt-2 text-sm text-deep/75">
          {order.delivery_address}
          {order.delivery_commune ? `, ${order.delivery_commune}` : ""} —{" "}
          <strong>{order.delivery_wilaya}</strong>
        </p>
        <p className="text-sm text-deep/75">📞 {order.delivery_phone}</p>
        {order.notes && (
          <p className="mt-2 rounded-xl bg-cream p-3 text-xs text-deep/70">
            📝 {order.notes}
          </p>
        )}
      </div>

      <div className="mt-6 space-y-5">
        {order.sub_orders.map((sub) => (
          <div
            key={sub.id}
            className="overflow-hidden rounded-2xl border border-deep/10 bg-white"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-deep/10 bg-cream px-5 py-3">
              <p className="text-sm font-bold text-deep">
                🏭{" "}
                {sub.supplier ? (
                  <Link
                    href={`/fournisseurs/${sub.supplier.slug}`}
                    className="hover:text-brand-dark"
                  >
                    {sub.supplier.name}
                  </Link>
                ) : (
                  "Fournisseur"
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${orderStatusStyles[sub.status] ?? "bg-deep/5 text-deep/60"}`}
                >
                  {orderStatusLabels[sub.status] ?? sub.status}
                </span>
                <span className="rounded-full bg-deep/5 px-3 py-1 text-xs font-semibold text-deep/60">
                  {deliveryStatusLabels[sub.delivery_status] ?? sub.delivery_status}
                </span>
              </div>
            </div>
            <ul className="divide-y divide-deep/5">
              {sub.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                >
                  <span className="min-w-0 flex-1 text-deep/80">
                    {item.quantity} × {item.product_name}
                    <span className="block text-xs text-deep/40">
                      {formatDA(item.price)} / {item.unit}
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold text-deep">
                    {formatDA(item.line_total)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-deep/10 px-5 py-3 text-sm">
              <span className="text-deep/60">
                Sous-total{sub.delivery_fee > 0 ? " + livraison" : ""}
              </span>
              <span className="font-bold text-brand-dark">{formatDA(sub.total)}</span>
            </div>
          </div>
        ))}
      </div>

      <Link href="/acheteur/commandes" className="mt-8 inline-block text-sm font-semibold text-brand-dark hover:underline">
        ← Toutes mes commandes
      </Link>
    </div>
  );
}
