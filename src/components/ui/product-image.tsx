import type { Category, Product } from "@/lib/types";

const palettes = [
  "from-brand to-deep",
  "from-accent to-accent-dark",
  "from-deep-light to-deep-dark",
  "from-brand-dark to-deep",
  "from-accent-dark to-deep-light",
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function categoryEmoji(
  categories: Category[],
  categorySlug: string,
): string {
  return categories.find((category) => category.slug === categorySlug)
    ?.emoji ?? "🏷️";
}

export default function ProductImage({
  product,
  categoryEmoji,
  className = "aspect-[4/3] w-full",
  emojiClassName = "text-5xl",
}: {
  product: Product;
  categoryEmoji: string;
  className?: string;
  emojiClassName?: string;
}) {
  const palette = palettes[hashString(product.slug) % palettes.length];
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${palette} ${className}`}
      aria-hidden="true"
    >
      <span className={emojiClassName}>{categoryEmoji}</span>
      {product.brand && (
        <span className="absolute bottom-2 right-2 rounded-md bg-white/85 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-deep">
          {product.brand.toUpperCase()}
        </span>
      )}
    </div>
  );
}
