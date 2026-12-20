import type { Product, Supplier } from "./types";
import { createPublicClient } from "./supabase/public";

interface DbSupplier {
  id: string;
  owner_id: string | null;
  slug: string;
  name: string;
  type: string;
  wilaya: string;
  commune: string | null;
  description: string | null;
  verification_status: string;
  member_since: number;
}

interface DbProduct {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  reference: string | null;
  category_slug: string;
  description: string | null;
  unit: string;
  price: number;
  tiers: { minQuantity: number; price: number }[] | null;
  min_order: number;
  in_stock: boolean;
  supplier: DbSupplier | null;
}

export interface TierInput {
  minQuantity: number;
  price: number;
}

export function mapSupplierRow(row: DbSupplier | null): Supplier | null {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    type: row.type as Supplier["type"],
    wilaya: row.wilaya,
    commune: row.commune ?? "",
    verification:
      row.verification_status === "verified" ? "verified" : "pending",
    description: row.description ?? "",
    memberSince: row.member_since,
  };
}

function mapProduct(row: DbProduct): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    reference: row.reference,
    categorySlug: row.category_slug,
    description: row.description,
    unit: row.unit,
    price: Number(row.price),
    tiers: (row.tiers ?? []).map((tier) => ({
      minQuantity: Number(tier.minQuantity),
      price: Number(tier.price),
    })),
    minOrder: row.min_order,
    inStock: row.in_stock,
    supplier: mapSupplierRow(row.supplier),
  };
}

const PRODUCT_SELECT = "*, supplier:suppliers(*)";

function sanitizeQuery(value: string): string {
  return value.trim().replace(/[,()%]/g, " ");
}

export async function listProducts(options?: {
  query?: string;
  categorySlug?: string;
  supplierId?: string;
  limit?: number;
}): Promise<Product[]> {
  const supabase = createPublicClient();
  let request = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("created_at", { ascending: false });

  if (options?.categorySlug) {
    request = request.eq("category_slug", options.categorySlug);
  }
  if (options?.supplierId) {
    request = request.eq("supplier_id", options.supplierId);
  }
  if (options?.query) {
    const term = sanitizeQuery(options.query);
    if (term) {
      request = request.or(
        `name.ilike.%${term}%,brand.ilike.%${term}%,reference.ilike.%${term}%,description.ilike.%${term}%`,
      );
    }
  }
  if (options?.limit) {
    request = request.limit(options.limit);
  }

  const { data, error } = await request;
  if (error) return [];
  return (data as unknown as DbProduct[]).map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  return data ? mapProduct(data as unknown as DbProduct) : null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("id", id)
    .maybeSingle();
  return data ? mapProduct(data as unknown as DbProduct) : null;
}

export async function listSuppliers(query?: string): Promise<Supplier[]> {
  const supabase = createPublicClient();
  let request = supabase
    .from("suppliers")
    .select("*")
    .order("created_at", { ascending: true });

  if (query) {
    const term = sanitizeQuery(query);
    if (term) {
      request = request.or(
        `name.ilike.%${term}%,type.ilike.%${term}%,wilaya.ilike.%${term}%`,
      );
    }
  }

  const { data, error } = await request;
  if (error) return [];
  return (data as unknown as DbSupplier[]).map(mapSupplierRow).filter((s): s is Supplier => s !== null);
}

export async function getSupplierBySlug(
  slug: string,
): Promise<Supplier | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("suppliers")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ? mapSupplierRow(data as unknown as DbSupplier) : null;
}

export async function countCategoryProducts(): Promise<Record<string, number>> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("products").select("category_slug");
  if (!data) return {};
  return (data as unknown as { category_slug: string }[]).reduce(
    (counts, row) => {
      counts[row.category_slug] = (counts[row.category_slug] ?? 0) + 1;
      return counts;
    },
    {} as Record<string, number>,
  );
}

export async function countVerifiedSuppliers(): Promise<Supplier[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("suppliers")
    .select("*")
    .eq("verification_status", "verified")
    .limit(3);
  if (!data) return [];
  return (data as unknown as DbSupplier[]).map(mapSupplierRow).filter((s): s is Supplier => s !== null);
}

export async function countAll(): Promise<{
  products: number;
  suppliers: number;
}> {
  const supabase = createPublicClient();
  const [products, suppliers] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("suppliers").select("id", { count: "exact", head: true }),
  ]);
  return {
    products: products.count ?? 0,
    suppliers: suppliers.count ?? 0,
  };
}

export function priceForQuantity(product: Product, quantity: number): number {
  const applicable = product.tiers
    .filter((tier) => quantity >= tier.minQuantity)
    .sort((a, b) => b.minQuantity - a.minQuantity)[0];
  return applicable ? applicable.price : product.price;
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 60);
}

export function randomSuffix(): string {
  return Math.random().toString(36).slice(2, 8);
}
