import type { Category, Product, Supplier } from "./types";

export const categories: Category[] = [
  {
    slug: "alimentation-generale",
    name: "Alimentation générale",
    emoji: "🛒",
    description: "Produits alimentaires de base pour épiceries et commerces.",
  },
  {
    slug: "boissons",
    name: "Boissons",
    emoji: "🥤",
    description: "Eaux, jus, sodas et boissons chaudes en gros.",
  },
  {
    slug: "epicerie",
    name: "Épicerie fine",
    emoji: "🫒",
    description: "Huiles, condiments, conserves et spécialités.",
  },
  {
    slug: "hygiene-entretien",
    name: "Hygiène & entretien",
    emoji: "🧼",
    description: "Détergents, savons et produits d'entretien professionnels.",
  },
  {
    slug: "emballages",
    name: "Emballages",
    emoji: "📦",
    description: "Sacs, cartons et conditionnement pour commerçants.",
  },
  {
    slug: "electronique",
    name: "Électronique",
    emoji: "🔌",
    description: "Accessoires, petit électroménager et matériel électronique.",
  },
  {
    slug: "textile",
    name: "Textile",
    emoji: "👕",
    description: "Vêtements, tissus et articles textile en gros.",
  },
  {
    slug: "fournitures-bureau",
    name: "Fournitures de bureau",
    emoji: "📎",
    description: "Papeterie et fournitures pour entreprises.",
  },
];

export const suppliers: Supplier[] = [
  {
    slug: "atlas-distribution",
    name: "Atlas Distribution",
    type: "Grossiste",
    wilaya: "Alger",
    commune: "Bab Ezzouar",
    verification: "verified",
    description:
      "Grossiste multi-catégories au service des épiceries et détaillants de la région d'Alger. Livraison rapide et tarifs dégressifs.",
    memberSince: 2024,
  },
  {
    slug: "milah-agroalimentaire",
    name: "Milah Agroalimentaire",
    type: "Fabricant",
    wilaya: "Blida",
    commune: "Ouled Yaïch",
    verification: "verified",
    description:
      "Fabricant algérien de produits alimentaires de base : semoules, farines et conserves pour la distribution.",
    memberSince: 2024,
  },
  {
    slug: "import-tech-dz",
    name: "Import Tech DZ",
    type: "Importateur",
    wilaya: "Alger",
    commune: "Hussein Dey",
    verification: "pending",
    description:
      "Importateur d'accessoires électroniques et de petit électroménager pour les revendeurs.",
    memberSince: 2025,
  },
  {
    slug: "condor-emballage",
    name: "Condor Emballage",
    type: "Fabricant",
    wilaya: "Alger",
    commune: "Rouiba",
    verification: "verified",
    description:
      "Fabricant d'emballages et de sacs d'emballage pour commerces et industries.",
    memberSince: 2025,
  },
  {
    slug: "el-djazair-hygiene",
    name: "El Djazaïr Hygiène",
    type: "Distributeur",
    wilaya: "Tipaza",
    commune: "Cherchell",
    verification: "pending",
    description:
      "Distributeur de produits d'hygiène et d'entretien pour commerces, restaurants et collectivités.",
    memberSince: 2025,
  },
  {
    slug: "sahel-textile",
    name: "Sahel Textile",
    type: "Grossiste",
    wilaya: "Alger",
    commune: "La Casbah",
    verification: "pending",
    description:
      "Grossiste en textile et prêt-à-porter pour détaillants de tout le territoire.",
    memberSince: 2025,
  },
];

export const products: Product[] = [
  {
    slug: "huile-de-tournesol-5l",
    name: "Huile de tournesol bidon 5 L",
    brand: "Milah",
    reference: "ML-HU5-001",
    categorySlug: "epicerie",
    supplierSlug: "milah-agroalimentaire",
    description:
      "Huile de tournesol raffinée, idéale pour la cuisson et la friture. Carton de 4 bidons de 5 L.",
    unit: "Carton (4 × 5 L)",
    price: 6400,
    tiers: [
      { minQuantity: 10, price: 6200 },
      { minQuantity: 50, price: 5900 },
      { minQuantity: 100, price: 5600 },
    ],
    minOrder: 5,
    inStock: true,
  },
  {
    slug: "semoule-sac-25kg",
    name: "Semoule extra sac 25 kg",
    brand: "Milah",
    reference: "ML-SM25-002",
    categorySlug: "alimentation-generale",
    supplierSlug: "milah-agroalimentaire",
    description:
      "Semoule extra de blé dur, qualité supérieure, conditionnée en sac de 25 kg.",
    unit: "Sac 25 kg",
    price: 2750,
    tiers: [
      { minQuantity: 20, price: 2650 },
      { minQuantity: 100, price: 2500 },
    ],
    minOrder: 10,
    inStock: true,
  },
  {
    slug: "eau-minerale-pack-6x15l",
    name: "Eau minérale pack 6 × 1,5 L",
    brand: "Aqua Nour",
    reference: "AT-EA6-003",
    categorySlug: "boissons",
    supplierSlug: "atlas-distribution",
    description:
      "Eau minérale naturelle, pack de 6 bouteilles de 1,5 L. Palette de 100 packs disponible.",
    unit: "Pack 6 × 1,5 L",
    price: 420,
    tiers: [
      { minQuantity: 50, price: 400 },
      { minQuantity: 200, price: 380 },
    ],
    minOrder: 24,
    inStock: true,
  },
  {
    slug: "cafe-moulu-pack-12x250g",
    name: "Café moulu pack 12 × 250 g",
    brand: "Kahwa DZ",
    reference: "AT-CA12-004",
    categorySlug: "boissons",
    supplierSlug: "atlas-distribution",
    description:
      "Café moulu torréfié à l'algérienne, pack de 12 paquets de 250 g.",
    unit: "Pack 12 × 250 g",
    price: 3800,
    tiers: [{ minQuantity: 20, price: 3600 }],
    minOrder: 6,
    inStock: true,
  },
  {
    slug: "sac-plastic-cabas-50u",
    name: "Sacs cabas plastifiés (lot de 50)",
    brand: "Condor",
    reference: "CE-SC50-005",
    categorySlug: "emballages",
    supplierSlug: "condor-emballage",
    description:
      "Sacs cabas avec anse renforcée, format commerçant, personnalisables sur commande.",
    unit: "Lot de 50",
    price: 950,
    tiers: [
      { minQuantity: 20, price: 890 },
      { minQuantity: 100, price: 820 },
    ],
    minOrder: 10,
    inStock: true,
  },
  {
    slug: "carton-double-canaux-60x40",
    name: "Cartons double canaux 60 × 40 cm",
    brand: "Condor",
    reference: "CE-CD60-006",
    categorySlug: "emballages",
    supplierSlug: "condor-emballage",
    description:
      "Cartons d'expédition double canaux, résistants, livrés à plats par lot de 25.",
    unit: "Lot de 25",
    price: 2200,
    tiers: [{ minQuantity: 10, price: 2050 }],
    minOrder: 5,
    inStock: true,
  },
  {
    slug: "detergent-liquide-5l",
    name: "Détergent liquide multi-usages 5 L",
    brand: "Net Plus",
    reference: "ED-DE5-007",
    categorySlug: "hygiene-entretien",
    supplierSlug: "el-djazair-hygiene",
    description:
      "Détergent concentré pour sols et surfaces, bidon 5 L, fabrication locale.",
    unit: "Bidon 5 L",
    price: 1250,
    tiers: [
      { minQuantity: 12, price: 1180 },
      { minQuantity: 60, price: 1090 },
    ],
    minOrder: 6,
    inStock: true,
  },
  {
    slug: "savon-liquide-mains-500ml",
    name: "Savon liquide pour les mains 500 ml",
    brand: "Net Plus",
    reference: "ED-SL50-008",
    categorySlug: "hygiene-entretien",
    supplierSlug: "el-djazair-hygiene",
    description:
      "Savon liquide doux, carton de 24 flacons de 500 ml avec pompe.",
    unit: "Carton 24 × 500 ml",
    price: 3400,
    tiers: [{ minQuantity: 10, price: 3200 }],
    minOrder: 4,
    inStock: false,
  },
  {
    slug: "chargeurs-usb-c-lot-20",
    name: "Chargeurs USB-C rapid charge (lot de 20)",
    brand: "TechLine",
    reference: "IT-CH20-009",
    categorySlug: "electronique",
    supplierSlug: "import-tech-dz",
    description:
      "Chargeurs USB-C 20 W rapid charge, garantis 6 mois, lot de 20 pièces.",
    unit: "Lot de 20",
    price: 6500,
    tiers: [{ minQuantity: 5, price: 6200 }],
    minOrder: 2,
    inStock: true,
  },
  {
    slug: "ecouteurs-filaires-lot-30",
    name: "Écouteurs filaires 3,5 mm (lot de 30)",
    brand: "TechLine",
    reference: "IT-EC30-010",
    categorySlug: "electronique",
    supplierSlug: "import-tech-dz",
    description:
      "Écouteurs filaires jack 3,5 mm, son stéréo, idéal pour revente en détail.",
    unit: "Lot de 30",
    price: 5400,
    tiers: [{ minQuantity: 10, price: 5100 }],
    minOrder: 2,
    inStock: true,
  },
  {
    slug: "t-shirts-coton-lot-50",
    name: "T-shirts coton unisexe (lot de 50)",
    brand: "Sahel Basic",
    reference: "ST-TS50-011",
    categorySlug: "textile",
    supplierSlug: "sahel-textile",
    description:
      "T-shirts coton 180 g/m², tailles assorties S à XXL, coloris au choix.",
    unit: "Lot de 50",
    price: 12500,
    tiers: [
      { minQuantity: 4, price: 12000 },
      { minQuantity: 10, price: 11500 },
    ],
    minOrder: 2,
    inStock: true,
  },
  {
    slug: "ramettes-papier-a4",
    name: "Ramettes papier A4 80 g (carton 5)",
    brand: "PaperDZ",
    reference: "FB-RAA4-012",
    categorySlug: "fournitures-bureau",
    supplierSlug: "atlas-distribution",
    description:
      "Papier A4 80 g/m², blanc, carton de 5 ramettes de 500 feuilles.",
    unit: "Carton 5 ramettes",
    price: 2900,
    tiers: [{ minQuantity: 10, price: 2750 }],
    minOrder: 4,
    inStock: true,
  },
];

export const DEMO_NOTE =
  "Version de démonstration : les produits et fournisseurs affichés sont fictifs et seront remplacés par les données réelles de la marketplace.";

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getSupplier(slug: string): Supplier | undefined {
  return suppliers.find((supplier) => supplier.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getSupplierProducts(supplierSlug: string): Product[] {
  return products.filter((product) => product.supplierSlug === supplierSlug);
}

export function getCategoryProducts(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function countCategoryProducts(categorySlug: string): number {
  return getCategoryProducts(categorySlug).length;
}

export function searchProducts(query: string, categorySlug?: string): Product[] {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) => {
    if (categorySlug && product.categorySlug !== categorySlug) return false;
    if (!normalized) return true;
    return (
      product.name.toLowerCase().includes(normalized) ||
      product.brand.toLowerCase().includes(normalized) ||
      product.reference.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized)
    );
  });
}

export function searchSuppliers(query: string): Supplier[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return suppliers;
  return suppliers.filter(
    (supplier) =>
      supplier.name.toLowerCase().includes(normalized) ||
      supplier.type.toLowerCase().includes(normalized) ||
      supplier.wilaya.toLowerCase().includes(normalized),
  );
}

export function verifiedSuppliers(): Supplier[] {
  return suppliers.filter((supplier) => supplier.verification === "verified");
}

export function priceForQuantity(product: Product, quantity: number): number {
  const applicable = product.tiers
    .filter((tier) => quantity >= tier.minQuantity)
    .sort((a, b) => b.minQuantity - a.minQuantity)[0];
  return applicable ? applicable.price : product.price;
}
