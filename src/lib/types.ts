export type SupplierType =
  | "Fabricant"
  | "Grossiste"
  | "Distributeur"
  | "Importateur";

export type VerificationStatus = "verified" | "pending";

export type UserRole = "buyer" | "supplier" | "admin";

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string | null;
  company_name: string | null;
  phone: string | null;
  wilaya: string | null;
  commune: string | null;
  created_at: string;
}

export interface Category {
  slug: string;
  name: string;
  emoji: string;
  description: string;
}

export interface TieredPrice {
  minQuantity: number;
  price: number;
}

export interface Supplier {
  id: string;
  slug: string;
  name: string;
  type: SupplierType;
  wilaya: string;
  commune: string;
  verification: VerificationStatus;
  description: string;
  memberSince: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  reference: string | null;
  categorySlug: string;
  description: string | null;
  unit: string;
  price: number;
  tiers: TieredPrice[];
  minOrder: number;
  inStock: boolean;
  supplier?: Supplier | null;
}
