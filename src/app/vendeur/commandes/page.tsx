import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfileById, ensureProfile } from "@/lib/profiles";
import { ensureSupplier } from "@/lib/supplier";
import { formatDA } from "@/lib/format";
import {
  formatDateTime,
  orderStatusLabels,
  orderStatusStyles,
  deliveryStatusLabels,
} from "@/lib/order-status";
import SubOrderActions from "@/components/order/sub-order-actions";

export const metadata: Metadata = {
  title: "Commandes reçues",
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
  created_at: string;
  order: {
    delivery_address: string;
    delivery_wilaya: string;
    delivery_commune: string | null;
    delivery_phone: string;
    notes: string | null;
  } | null;
  items: OrderItemRow[];
}

export default async function SupplierOrdersPage() {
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
  if (!supplier) redirect("/vendeur");

  const { data } = await supabase
    .from("sub_orders")
    .select(
      "*, order:orders(delivery_address, delivery_wilaya, delivery_commune, delivery_phone, notes, created_at), items:order_items(*)",
    )
    .eq("supplier_id", supplier.id)
    .order("created_at", { ascending: false });

  const subOrders = (data ?? []) as unknown as SubOrderRow[];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav className="text-xs text-deep/50" aria-label="Fil d'Ariane">
        <Link href="/vendeur" className="hover:text-brand-dark">
          Espace fournisseur
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-deep/70">Commandes reçues</span>
      </nav>

      <h1 className="mt-4 text-2xl font-extrabold text-deep md:text-3xl">
        Commandes reçues
      </h1>
      <p className="mt-1 text-sm text-deep/60">
        Vous ne voyez que les sous-commandes destinées à{" "}
        <strong>{supplier.name}</strong>.
      </p>

      {subOrders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-deep/20 bg-white p-10 text-center">
          <p className="text-4xl" aria-hidden="true">
            🧾
          </p>
          <h2 className="mt-3 font-bold text-deep">Aucune commande reçue</h2>
          <p className="mt-1 text-sm text-deep/60">
            Les commandes des commerçants arriveront ici dès qu&apos;ils
            commanderont vos produits.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {subOrders.map((sub) => (
            <div
              key={sub.id}
              className="overflow-hidden rounded-2xl border border-deep/10 bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-deep/10 bg-cream px-5 py-3">
                <div>
                  <p className="text-sm font-bold text-deep">
                    Sous-commande du {formatDateTime(sub.created_at)}
                  </p>
                  <p className="text-xs text-deep/50">
                    💵 COD · Total {formatDA(sub.total)}
                  </p>
                </div>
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

              {sub.order && (
                <div className="border-t border-deep/10 bg-cream/50 px-5 py-3 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-deep/50">
                    Livraison au client
                  </p>
                  <p className="mt-1 text-deep/80">
                    {sub.order.delivery_address}
                    {sub.order.delivery_commune
                      ? `, ${sub.order.delivery_commune}`
                      : ""}{" "}
                    — <strong>{sub.order.delivery_wilaya}</strong>
                  </p>
                  <p className="text-deep/80">📞 {sub.order.delivery_phone}</p>
                  {sub.order.notes && (
                    <p className="mt-1 text-xs text-deep/60">📝 {sub.order.notes}</p>
                  )}
                </div>
              )}

              <div className="border-t border-deep/10 px-5 py-4">
                <SubOrderActions subOrderId={sub.id} status={sub.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
