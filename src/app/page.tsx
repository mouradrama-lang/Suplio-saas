export const dynamic = "force-dynamic";

import Link from "next/link";
import SearchBar from "@/components/search/search-bar";
import CategoryCard from "@/components/product/category-card";
import ProductCard from "@/components/product/product-card";
import SupplierCard from "@/components/supplier/supplier-card";
import { btnSecondary } from "@/components/ui/badge";
import { categories } from "@/lib/categories";
import {
  listProducts,
  listSuppliers,
  countCategoryProducts,
  countVerifiedSuppliers,
  countAll,
} from "@/lib/marketplace";
import { formatNumber } from "@/lib/format";

export default async function HomePage() {
  const [featured, verified, categoryCounts, totals] = await Promise.all([
    listProducts({ limit: 8 }),
    countVerifiedSuppliers(),
    countCategoryProducts(),
    countAll(),
  ]);
  const supplierCount = totals.suppliers || (await listSuppliers()).length;

  return (
    <div>
      <section className="bg-deep text-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
          <p className="text-sm font-bold tracking-[0.2em] text-accent">
            CONNECT. SUPPLY. GROW.
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            La marketplace B2B des commerçants et fournisseurs d&apos;Algérie
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-cream/75 md:text-lg">
            Découvrez des fournisseurs, comparez les catalogues et commandez
            vos marchandises depuis une seule plateforme. Premier lancement :
            Alger.
          </p>
          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar action="/catalogue" />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-cream/70">
            <span>
              <strong className="text-cream">{formatNumber(totals.products)}</strong>{" "}
              produits
            </span>
            <span className="hidden h-4 w-px bg-cream/25 md:block" />
            <span>
              <strong className="text-cream">{formatNumber(supplierCount)}</strong>{" "}
              fournisseurs
            </span>
            <span className="hidden h-4 w-px bg-cream/25 md:block" />
            <span>
              <strong className="text-cream">58</strong> wilayas couvertes à
              terme
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-deep">
              Parcourir par catégorie
            </h2>
            <p className="mt-1 text-sm text-deep/60">
              Toutes les catégories de produits professionnels.
            </p>
          </div>
          <Link
            href="/categories"
            className="hidden shrink-0 text-sm font-semibold text-brand-dark hover:underline md:block"
          >
            Voir tout →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              count={categoryCounts[category.slug] ?? 0}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-deep">
              Produits en vedette
            </h2>
            <p className="mt-1 text-sm text-deep/60">
              Une sélection de l&apos;offre disponible sur SUPLIO.
            </p>
          </div>
          <Link
            href="/catalogue"
            className="hidden shrink-0 text-sm font-semibold text-brand-dark hover:underline md:block"
          >
            Tout le catalogue →
          </Link>
        </div>
        {featured.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-deep/20 bg-white p-8 text-center text-sm text-deep/60">
            Le catalogue s&apos;ouvre dès l&apos;arrivée des premiers
            fournisseurs. Vous êtes fournisseur ?{" "}
            <Link href="/contact" className="font-semibold text-brand-dark">
              Rejoignez SUPLIO
            </Link>
          </p>
        )}
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-deep">
                Fournisseurs vérifiés
              </h2>
              <p className="mt-1 text-sm text-deep/60">
                Des entreprises dont l&apos;identité a été contrôlée par
                SUPLIO.
              </p>
            </div>
            <Link
              href="/fournisseurs"
              className="hidden shrink-0 text-sm font-semibold text-brand-dark hover:underline md:block"
            >
              Tous les fournisseurs →
            </Link>
          </div>
          {verified.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {verified.map((supplier) => (
                <SupplierCard key={supplier.slug} supplier={supplier} />
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-deep/20 bg-white p-8 text-center text-sm text-deep/60">
              Les premiers fournisseurs vérifiés apparaîtront ici très bientôt.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="overflow-hidden rounded-3xl bg-deep px-6 py-12 text-center text-cream md:px-12">
          <h2 className="text-2xl font-extrabold md:text-3xl">
            Vous êtes fabricant, grossiste ou importateur ?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-cream/75 md:text-base">
            Rejoignez les premiers fournisseurs de SUPLIO et présentez votre
            catalogue à des milliers de commerçants. L&apos;inscription est
            gratuite au lancement.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-bold text-deep transition hover:bg-accent-dark hover:text-white"
            >
              Devenir fournisseur
            </Link>
            <Link
              href="/a-propos"
              className={btnSecondary}
            >
              Découvrir SUPLIO
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
