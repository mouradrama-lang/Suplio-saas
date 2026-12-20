export const orderStatusLabels: Record<string, string> = {
  pending: "En attente",
  accepted: "Acceptée",
  refused: "Refusée",
  preparing: "En préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
  confirmed: "Confirmée",
};

export const orderStatusStyles: Record<string, string> = {
  pending: "bg-accent-light text-accent-dark",
  accepted: "bg-brand-light text-brand-dark",
  refused: "bg-red-50 text-red-700",
  preparing: "bg-deep/5 text-deep/70",
  shipped: "bg-deep/5 text-deep/70",
  delivered: "bg-brand-light text-brand-dark",
  cancelled: "bg-red-50 text-red-700",
  confirmed: "bg-brand-light text-brand-dark",
};

export const deliveryStatusLabels: Record<string, string> = {
  pending: "Livraison en attente",
  preparing: "En préparation",
  shipped: "En cours de livraison",
  delivered: "Livré",
};

export function formatDateTime(value: string): string {
  return new Date(value).toLocaleString("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
