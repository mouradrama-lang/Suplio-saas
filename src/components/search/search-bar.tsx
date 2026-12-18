import { inputClasses } from "@/components/ui/badge";

export default function SearchBar({
  action,
  placeholder = "Rechercher un produit, une marque, une référence…",
  queryName = "q",
  defaultValue = "",
  hiddenFields,
}: {
  action: string;
  placeholder?: string;
  queryName?: string;
  defaultValue?: string;
  hiddenFields?: Record<string, string>;
}) {
  return (
    <form action={action} className="flex w-full gap-2">
      {hiddenFields &&
        Object.entries(hiddenFields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
      <div className="relative flex-1">
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-deep/40"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M13.5 13.5L17 17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <input
          type="search"
          name={queryName}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className={`${inputClasses} pl-10`}
          aria-label="Recherche"
        />
      </div>
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-deep px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-deep-dark"
      >
        Rechercher
      </button>
    </form>
  );
}
