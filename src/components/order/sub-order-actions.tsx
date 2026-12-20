"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SubOrderActions({
  subOrderId,
  status,
}: {
  subOrderId: string;
  status: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function update(patch: { status?: string; delivery_status?: string }) {
    setBusy(true);
    const supabase = createClient();
    await supabase.from("sub_orders").update(patch).eq("id", subOrderId);
    router.refresh();
    setBusy(false);
  }

  const buttonClass =
    "rounded-xl px-4 py-2 text-xs font-semibold transition disabled:opacity-50";

  if (status === "pending") {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => update({ status: "accepted" })}
          className={`${buttonClass} bg-brand text-white hover:bg-brand-dark`}
        >
          ✓ Accepter
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => update({ status: "refused" })}
          className={`${buttonClass} bg-red-50 text-red-700 hover:bg-red-100`}
        >
          ✕ Refuser
        </button>
      </div>
    );
  }

  if (status === "accepted") {
    return (
      <button
        type="button"
        disabled={busy}
        onClick={() => update({ status: "preparing", delivery_status: "preparing" })}
        className={`${buttonClass} bg-deep text-cream hover:bg-deep-dark`}
      >
        📦 Démarrer la préparation
      </button>
    );
  }

  if (status === "preparing") {
    return (
      <button
        type="button"
        disabled={busy}
        onClick={() => update({ status: "shipped", delivery_status: "shipped" })}
        className={`${buttonClass} bg-deep text-cream hover:bg-deep-dark`}
      >
        🚚 Marquer expédiée
      </button>
    );
  }

  if (status === "shipped") {
    return (
      <button
        type="button"
        disabled={busy}
        onClick={() =>
          update({
            status: "delivered",
            delivery_status: "delivered",
          })
        }
        className={`${buttonClass} bg-brand text-white hover:bg-brand-dark`}
      >
        ✅ Marquer livrée (payée à la livraison)
      </button>
    );
  }

  return null;
}
