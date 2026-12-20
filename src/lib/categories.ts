import type { Category } from "./types";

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

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
