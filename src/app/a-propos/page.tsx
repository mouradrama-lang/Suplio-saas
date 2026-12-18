import type { Metadata } from "next";
import Link from "next/link";
import { btnPrimary } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "SUPLIO connecte les commerçants et fournisseurs d'Algérie sur une seule plateforme de commande B2B.",
};

const values = [
  {
    emoji: "🔗",
    title: "Connecter",
    text: "Un seul endroit pour découvrir des fournisseurs fiables et comparer leurs offres.",
  },
  {
    emoji: "📦",
    title: "Fournir",
    text: "Des catalogues complets, des prix dégressifs et des commandes passées directement en ligne.",
  },
  {
    emoji: "📈",
    title: "Grandir",
    text: "Aider les commerçants à mieux s'approvisionner et les fournisseurs à vendre davantage.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-bold tracking-[0.2em] text-accent">
        CONNECT. SUPPLY. GROW.
      </p>
      <h1 className="mt-3 text-3xl font-extrabold text-deep md:text-4xl">
        À propos de SUPLIO
      </h1>
      <p className="mt-4 leading-relaxed text-deep/75">
        SUPLIO est une marketplace B2B destinée au marché algérien. Elle
        connecte les fabricants, grossistes, distributeurs, importateurs et
        fournisseurs avec les commerçants, détaillants, petites épiceries et
        entreprises acheteuses.
      </p>
      <p className="mt-3 leading-relaxed text-deep/75">
        Notre objectif est simple : permettre à chaque commerçant de trouver
        le bon fournisseur, consulter ses catalogues, comparer les offres et
        commander ses marchandises depuis une seule plateforme — avec un
        paiement à la livraison (COD) et une livraison assurée par les
        fournisseurs.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {values.map((value) => (
          <div
            key={value.title}
            className="rounded-2xl border border-deep/10 bg-white p-5"
          >
            <span className="text-3xl" aria-hidden="true">
              {value.emoji}
            </span>
            <h2 className="mt-2 font-bold text-deep">{value.title}</h2>
            <p className="mt-1 text-sm text-deep/70">{value.text}</p>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-deep">
          Comment fonctionne SUPLIO ?
        </h2>
        <ol className="mt-4 space-y-3">
          {[
            "Le commerçant crée gratuitement son compte acheteur.",
            "Il explore le catalogue et les fiches des fournisseurs.",
            "Il compare les prix, les quantités minimales et les tarifs dégressifs.",
            "Il valide sa commande et paie à la livraison (COD).",
            "Le fournisseur vérifié prépare et livre la marchandise.",
          ].map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-2xl border border-deep/10 bg-white p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {index + 1}
              </span>
              <span className="text-sm text-deep/80">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-deep">Zones de lancement</h2>
        <p className="mt-2 text-sm leading-relaxed text-deep/75">
          SUPLIO lance d&apos;abord ses opérations à Alger, avant de s&apos;étendre
          progressivement aux autres wilayas du pays. La plateforme est
          gratuite au lancement ; des offres Premium pour les fournisseurs
          seront introduites plus tard.
        </p>
      </section>

      <div className="mt-10 rounded-3xl bg-deep p-8 text-center text-cream">
        <h2 className="text-xl font-extrabold">
          Prêt à rejoindre SUPLIO ?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-cream/75">
          Que vous soyez commerçant ou fournisseur, l&apos;inscription est
          gratuite au lancement.
        </p>
        <Link
          href="/contact"
          className={`${btnPrimary} mt-5`}
        >
          Nous contacter
        </Link>
      </div>
    </div>
  );
}
